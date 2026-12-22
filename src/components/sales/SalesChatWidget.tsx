"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, MessageCircle, Send, Sparkles, X } from "lucide-react";
import {
  salesApi,
  SalesAction,
  getSalesSessionId,
} from "@/lib/sales-api";

// PostHog shim: capture if the SDK is present, no-op otherwise (the SDK
// lands with the analytics branch; events start flowing automatically).
function track(event: string, props?: object) {
  if (typeof window === "undefined") return;
  (
    window as unknown as {
      posthog?: { capture?: (e: string, p?: object) => void };
    }
  ).posthog?.capture?.(event, props);
}

const QUICK_QUESTIONS = [
  "What does Property360 cost?",
  "How does rent collection work?",
  "I manage properties for landlords. What's in it for me?",
];

// Logged-in surfaces have the account assistant; hide the sales bot there.
// /chat is the standalone full-page assistant, so the floating bubble is hidden
// there too (the page renders its own chat).
const HIDDEN_PREFIXES = ["/app", "/me", "/admin", "/chat", "/email", "/peter"];

// Set once the pre-chat lead form has been completed on this browser.
const LEAD_DONE_KEY = "p360.salesbot.leadDone";

// Set once the visitor has opened (or dismissed) the chat, so the proactive
// "unread message" nudge shows only until they first engage, never again.
const OPENED_KEY = "p360.salesbot.opened";

// Set the first time the proactive nudge auto-pops, so it appears at most once
// per browser instead of re-popping on every page the visitor loads.
const TEASER_SHOWN_KEY = "p360.salesbot.teaserShown";

// Proactive teaser shown on the launcher on a first visit, styled to read like
// an unread incoming message so it invites a click.
const TEASER =
  "👋 Hi there! Have a question about Property360? Ask me anything, I'm here to help.";

// Real team member (not the WhatsApp assistant bot). Used when the API is
// unreachable so the visitor can still reach a person.
const WHATSAPP_FALLBACK =
  "https://wa.me/2348130416934?text=" +
  encodeURIComponent("Hi, I have a question about Property360.");

const GREETING =
  "Hi! I'm the Property360 assistant. I help landlords and property " +
  "managers collect rent on time and run their properties without the " +
  "spreadsheet stress. What would you like to know?";

interface Msg {
  role: "user" | "assistant";
  content: string;
  actions?: SalesAction[];
  failed?: boolean;
}

export function SalesChatWidget() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);
  const [leadDone, setLeadDone] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [pendingText, setPendingText] = useState<string | null>(null);
  const [gName, setGName] = useState("");
  const [gPhone, setGPhone] = useState("");
  const [gEmail, setGEmail] = useState("");
  const [gateBusy, setGateBusy] = useState(false);
  const [gateError, setGateError] = useState<string | null>(null);
  const [teaser, setTeaser] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const hidden = HIDDEN_PREFIXES.some((p) => pathname?.startsWith(p));
  // Listing detail pages pin a "Message the owner" bar to the bottom on
  // mobile; sit above it instead of covering the button.
  const aboveListingBar = /^\/listings\/(?!in\/)[^/]+$/.test(pathname ?? "");

  // One enabled-probe + transcript restore per mount. The GET is cheap (no
  // LLM); cache the kill-switch verdict for the tab session.
  useEffect(() => {
    if (hidden) return;
    const cached = sessionStorage.getItem("p360.salesbot.enabled");
    if (cached === "false") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- cached kill-switch read, not derived render state
      setEnabled(false);
      return;
    }
    let cancelled = false;
    getSalesSessionId(); // ensure the id exists before any send
    if (localStorage.getItem(LEAD_DONE_KEY) === "1") setLeadDone(true);
    salesApi
      .getHistory()
      .then((h) => {
        if (cancelled) return;
        sessionStorage.setItem("p360.salesbot.enabled", String(h.enabled));
        setEnabled(h.enabled);
        if (h.leadCaptured) {
          localStorage.setItem(LEAD_DONE_KEY, "1");
          setLeadDone(true);
        }
        if (h.messages.length > 0) {
          setMessages(
            h.messages.map((m) => ({ role: m.role, content: m.content }))
          );
        }
      })
      .catch(() => {
        if (!cancelled) setEnabled(true); // fail open for the bubble; sends have their own errors
      });
    return () => {
      cancelled = true;
    };
  }, [hidden]);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages.length, pending, open]);

  // Proactive "unread message" nudge: on a first visit (chat never opened,
  // no restored conversation), pop the teaser a beat after the widget is
  // enabled so it feels like an incoming message rather than a static badge.
  useEffect(() => {
    if (hidden || enabled !== true || open) return;
    if (messages.length > 0) return; // returning visitor with history
    if (localStorage.getItem(OPENED_KEY) === "1") return;
    if (localStorage.getItem(TEASER_SHOWN_KEY) === "1") return; // auto-pop once per browser, not on every page
    const t = setTimeout(() => {
      setTeaser(true);
      try {
        localStorage.setItem(TEASER_SHOWN_KEY, "1");
      } catch {
        /* private mode: teaser may reappear next load */
      }
      track("salesbot_teaser_shown");
    }, 1200);
    return () => clearTimeout(t);
  }, [hidden, enabled, open, messages.length]);

  if (hidden || enabled === false) return null;

  async function fire(raw: string) {
    const value = raw.trim();
    if (!value || pending || gateBusy) return;
    setMessages((m) => [...m, { role: "user", content: value }]);
    if (!leadDone) {
      // Lura-style gate: hold the first message, collect the lead, then
      // deliver the answer.
      setPendingText(value);
      setGateOpen(true);
      track("salesbot_gate_shown");
      return;
    }
    await deliver(value);
  }

  async function deliver(value: string) {
    setLastFailedText(null);
    setPending(true);
    track("salesbot_message_sent");
    try {
      const res = await salesApi.send(value, pathname ?? "/");
      setMessages((m) => [
        ...m,
        { role: "assistant", content: res.reply, actions: res.actions },
      ]);
      if (res.leadCaptured) track("salesbot_lead_captured");
    } catch {
      setLastFailedText(value);
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "Sorry, I couldn't reach our servers just now. Try again in a " +
            "moment, or chat with our team on WhatsApp.",
          failed: true,
        },
      ]);
    } finally {
      setPending(false);
    }
  }

  async function submitGate() {
    const name = gName.trim();
    const phone = gPhone.trim();
    const email = gEmail.trim();
    if (!name) {
      setGateError("Please enter your name");
      return;
    }
    if (!phone && !email) {
      setGateError("Add your WhatsApp number or email");
      return;
    }
    setGateBusy(true);
    setGateError(null);
    try {
      await salesApi.captureLead({
        name,
        phone: phone || undefined,
        email: email || undefined,
      });
      localStorage.setItem(LEAD_DONE_KEY, "1");
      setLeadDone(true);
      setGateOpen(false);
      track("salesbot_lead_captured", { via: "gate" });
      const value = pendingText;
      setPendingText(null);
      if (value) await deliver(value);
    } catch (e) {
      const msg = (
        e as { response?: { data?: { message?: string } } }
      )?.response?.data?.message;
      setGateError(msg ?? "Could not save your details. Please try again.");
    } finally {
      setGateBusy(false);
    }
  }

  function onAction(a: SalesAction) {
    if (a.key === "signup") track("salesbot_signup_clicked");
    if (a.web.startsWith("http")) {
      window.open(a.web, "_blank", "noopener,noreferrer");
    } else {
      router.push(a.web);
    }
  }

  // Mark the widget as engaged so the unread nudge never shows again.
  function markSeen() {
    setTeaser(false);
    try {
      localStorage.setItem(OPENED_KEY, "1");
    } catch {
      /* private mode: nudge simply reappears next session */
    }
  }

  function openChat() {
    markSeen();
    setOpen(true);
    track("salesbot_opened", { page: pathname });
  }

  return (
    <div className={`fixed right-5 z-50 flex flex-col items-end ${aboveListingBar ? "bottom-24 lg:bottom-5" : "bottom-5"}`}>
      {open && (
        <div className="relative mb-3 flex h-[min(70vh,560px)] w-[min(92vw,380px)] flex-col overflow-hidden rounded-2xl border border-foundation-700/10 bg-paper shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-foundation-700 px-4 py-3 text-paper">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-paper/15">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[13.5px] font-semibold leading-tight">
                  Property360
                </p>
                <p className="flex items-center gap-1.5 text-[11px] text-paper/70 leading-tight">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                  </span>
                  Online 24/7
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
              className="rounded-full p-1 transition hover:bg-paper/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Thread */}
          <div ref={scrollRef} className="flex-1 space-y-2 overflow-y-auto p-3">
            <Bubble role="assistant" content={GREETING} />
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-1.5 pl-9">
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => fire(q)}
                    disabled={pending}
                    className="rounded-full border border-foundation-700/15 px-3 py-1.5 text-left text-[12px] text-foundation-700 transition hover:bg-foundation-700/5 disabled:opacity-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i}>
                <Bubble role={m.role} content={m.content} />
                {m.role === "assistant" && m.actions && m.actions.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5 pl-9">
                    {m.actions.map((a) => (
                      <button
                        key={a.key}
                        type="button"
                        onClick={() => onAction(a)}
                        className="inline-flex items-center gap-1 rounded-full bg-foundation-700 px-3 py-1.5 text-[12px] font-medium text-paper transition hover:bg-foundation-800"
                      >
                        {a.label}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                )}
                {m.failed && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5 pl-9">
                    {lastFailedText && (
                      <button
                        type="button"
                        onClick={() => deliver(lastFailedText)}
                        className="rounded-full border border-foundation-700/15 px-3 py-1.5 text-[12px] font-medium text-foundation-700 transition hover:bg-foundation-700/5"
                      >
                        Try again
                      </button>
                    )}
                    <a
                      href={WHATSAPP_FALLBACK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-foundation-700/15 px-3 py-1.5 text-[12px] font-medium text-foundation-700 transition hover:bg-foundation-700/5"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                )}
              </div>
            ))}
            {pending && (
              <div className="flex items-end gap-2">
                <BotAvatar />
                <div className="rounded-2xl bg-foundation-700/5 px-3 py-2 text-[13px] text-ink-muted">
                  <span className="animate-pulse">Typing…</span>
                </div>
              </div>
            )}
          </div>

          {/* Composer */}
          <form
            className="flex items-center gap-2 border-t border-foundation-700/10 p-2.5"
            onSubmit={(e) => {
              e.preventDefault();
              const value = text.trim();
              if (!value || pending) return;
              setText("");
              fire(value);
            }}
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={1000}
              placeholder="Type your question…"
              className="flex-1 rounded-full border border-foundation-700/15 bg-paper px-4 py-2 text-[13.5px] text-foundation-700 focus:border-foundation-700/40 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send"
              disabled={text.trim().length === 0 || pending}
              className="grid h-9 w-9 place-items-center rounded-full bg-foundation-700 text-paper transition hover:bg-foundation-800 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          {gateOpen && (
            <div className="absolute inset-0 z-10 flex flex-col justify-end bg-foundation-900/40">
              <div className="rounded-t-2xl bg-paper p-5 shadow-2xl">
                <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-foundation-700/15" />
                <h4 className="text-center text-[17px] font-semibold text-foundation-700">
                  Let&apos;s get started
                </h4>
                <p className="mt-1 text-center text-[12.5px] text-ink-muted">
                  Enter your details so I can give you priority service.
                </p>
                <div className="mt-4 space-y-2.5">
                  <input
                    value={gName}
                    onChange={(e) => setGName(e.target.value)}
                    maxLength={80}
                    placeholder="What's your name?"
                    className="w-full rounded-xl border border-foundation-700/15 bg-paper px-4 py-2.5 text-[13.5px] text-foundation-700 focus:border-foundation-700/40 focus:outline-none"
                  />
                  <input
                    value={gPhone}
                    onChange={(e) => setGPhone(e.target.value)}
                    inputMode="tel"
                    maxLength={16}
                    placeholder="WhatsApp number (080...)"
                    className="w-full rounded-xl border border-foundation-700/15 bg-paper px-4 py-2.5 text-[13.5px] text-foundation-700 focus:border-foundation-700/40 focus:outline-none"
                  />
                  <input
                    value={gEmail}
                    onChange={(e) => setGEmail(e.target.value)}
                    inputMode="email"
                    maxLength={120}
                    placeholder="Email address (optional)"
                    className="w-full rounded-xl border border-foundation-700/15 bg-paper px-4 py-2.5 text-[13.5px] text-foundation-700 focus:border-foundation-700/40 focus:outline-none"
                  />
                </div>
                {gateError && (
                  <p className="mt-2 text-center text-[12px] text-red-600">{gateError}</p>
                )}
                <button
                  type="button"
                  onClick={submitGate}
                  disabled={gateBusy}
                  className="mt-4 w-full rounded-full bg-foundation-700 py-2.5 text-[13.5px] font-semibold text-paper transition hover:bg-foundation-800 disabled:opacity-50"
                >
                  {gateBusy ? "Saving…" : "Start chatting"}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Proactive unread nudge: a dismissible teaser bubble above the launcher */}
      {!open && teaser && (
        <div className="mb-3 flex w-[min(80vw,270px)] items-start gap-2 rounded-2xl border border-foundation-700/10 bg-paper p-3 shadow-2xl">
          <BotAvatar />
          <button
            type="button"
            onClick={openChat}
            className="flex-1 text-left text-[12.5px] leading-snug text-foundation-700"
          >
            {TEASER}
          </button>
          <button
            type="button"
            aria-label="Dismiss"
            onClick={markSeen}
            className="-mr-1 -mt-1 rounded-full p-1 text-foundation-700/40 transition hover:bg-foundation-700/5 hover:text-foundation-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <button
        type="button"
        aria-label={open ? "Close chat" : "Chat with us"}
        onClick={() => {
          if (open) {
            setOpen(false);
          } else {
            openChat();
          }
        }}
        className="relative grid h-14 w-14 place-items-center rounded-full bg-foundation-700 text-paper shadow-lg transition hover:bg-foundation-800"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        {!open &&
          (teaser ? (
            <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-red-500 text-[11px] font-bold text-white ring-2 ring-paper">
              1
            </span>
          ) : (
            // Persistent "online" presence dot so the launcher reads as staffed 24/7
            <span className="absolute right-0 top-0 flex h-3.5 w-3.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
              <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-green-500 ring-2 ring-paper" />
            </span>
          ))}
      </button>
    </div>
  );
}

function BotAvatar() {
  return (
    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-foundation-700 text-paper">
      <Sparkles className="h-3.5 w-3.5" />
    </span>
  );
}

function Bubble({ role, content }: { role: "user" | "assistant"; content: string }) {
  const mine = role === "user";
  return (
    <div className={`flex items-end gap-2 ${mine ? "justify-end" : "justify-start"}`}>
      {!mine && <BotAvatar />}
      <div
        className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-[13px] ${
          mine
            ? "bg-foundation-700 text-paper"
            : "bg-foundation-700/5 text-foundation-700"
        }`}
      >
        {content}
      </div>
    </div>
  );
}
