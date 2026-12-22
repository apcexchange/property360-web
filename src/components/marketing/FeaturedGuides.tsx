import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calculator, CalendarClock, PiggyBank } from "lucide-react";
import { guides } from "@/content/guides";

const TOOLS = [
  {
    href: "/guides/tools/move-in-cost-calculator",
    title: "Move-in Cost Calculator",
    description:
      "Total your quoted rent, agency, agreement, caution fee and service charge before paying.",
    icon: Calculator,
  },
  {
    href: "/guides/tools/rent-affordability-calculator",
    title: "Annual Rent Savings Planner",
    description:
      "Work out how much to set aside monthly for annual Nigerian rent and recurring bills.",
    icon: PiggyBank,
  },
  {
    href: "/guides/tools/quit-notice-calculator",
    title: "Notice Period & Lease Timeline",
    description:
      "Check standard statutory quit notice periods and key renewal dates for your tenancy.",
    icon: CalendarClock,
  },
];

export function FeaturedGuides() {
  const featured = guides.slice(0, 6);

  return (
    <section
      id="guides"
      className="border-y border-foundation-700/10 bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Guides &amp; free tools</p>
            <h2 className="mt-3 max-w-xl font-display text-[clamp(2rem,4vw,2.9rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-foundation-700">
              Practical Nigerian property guides.
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-[1.6] text-ink-muted">
              Plain-English articles, checklists, and free calculators for
              Nigerian tenants, landlords, and agents — covering rent budgets,
              tenancy agreements, service charges, inspections, and legal
              notices.
            </p>
          </div>
          <Link
            href="/guides"
            className="group inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-foundation-700/20 bg-surface px-5 py-2.5 text-[13px] font-semibold text-foundation-700 transition hover:border-foundation-700/40 sm:self-auto"
          >
            Read all {guides.length} guides
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map(({ meta }) => (
            <Link
              key={meta.slug}
              href={`/guides/${meta.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-foundation-700/10 bg-surface transition hover:border-cryola-400"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-paper-deep">
                <Image
                  src={meta.coverImage.src}
                  alt={meta.coverImage.alt}
                  fill
                  sizes="(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) 46vw, 31vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[12px] font-semibold uppercase tracking-wide text-ink-muted">
                  {meta.category} · {meta.readingMinutes} min read
                </p>
                <h3 className="mt-2 font-display text-[18px] font-bold leading-snug text-foundation-700 group-hover:text-foundation-900">
                  {meta.heading}
                </h3>
                <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-ink-muted">
                  {meta.description}
                </p>
                <span className="mt-auto pt-4 text-[13px] font-semibold text-foundation-700 underline decoration-cryola-400 underline-offset-4">
                  Read guide
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex items-start gap-4 rounded-2xl border border-foundation-700/10 bg-paper-deep/50 p-5 transition hover:border-foundation-700/30"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-foundation-700 text-cryola-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[14.5px] font-bold text-foundation-700">
                    {tool.title}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">
                    {tool.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
