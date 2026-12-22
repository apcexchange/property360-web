import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/landing/Nav";
import { Footer } from "@/components/landing/Footer";
import { PageHero } from "@/components/marketing/PageHero";
import { QuitNoticeCalculator } from "@/components/marketing/QuitNoticeCalculator";
import { AdSenseScript } from "@/components/marketing/AdSenseScript";

export const metadata: Metadata = {
  title: "Nigeria Tenancy Notice Period & Quit Notice Calculator",
  description:
    "Check standard statutory quit notice periods and lease timeline dates in Nigeria for weekly, monthly, quarterly, half-yearly, yearly, and fixed-term tenancies.",
  alternates: { canonical: "/guides/tools/quit-notice-calculator" },
  openGraph: {
    title: "Nigeria Tenancy Notice Period Calculator | Property360",
    description:
      "Calculate statutory Notice to Quit dates and 7-day recovery notice windows for Nigerian tenancies.",
    url: "https://property360.africa/guides/tools/quit-notice-calculator",
    type: "website",
  },
};

export default function QuitNoticeCalculatorPage() {
  return (
    <div className="min-h-screen bg-paper text-foundation-700">
      <Nav />
      <PageHero
        eyebrow="Free rental tool"
        title={
          <>
            Tenancy notice period
            <br />
            <span className="text-cryola-500">&amp; lease timeline.</span>
          </>
        }
        subtitle="Check standard Nigerian statutory notice periods and key dates for Notice to Quit and the 7-day Notice of Owner's Intention to Recover Possession."
      />
      <main className="mx-auto max-w-5xl px-6 pb-20">
        <QuitNoticeCalculator />

        <section className="mt-10 rounded-2xl border border-foundation-700/10 bg-white p-6 md:p-8">
          <h2 className="font-display text-[22px] font-bold text-foundation-700">
            Key points landlords and tenants should remember
          </h2>
          <ul className="mt-4 grid gap-3 text-[14px] leading-relaxed text-ink-muted md:grid-cols-2">
            <li>
              <strong className="text-foundation-700">Self-help eviction is illegal:</strong>{" "}
              Locking out a tenant, removing roof sheets, or disconnecting
              utilities without a court order exposes a landlord to legal
              liability.
            </li>
            <li>
              <strong className="text-foundation-700">Service must be verifiable:</strong>{" "}
              Written notices should be served properly (personal service or
              lawful substituted service) with proof of delivery.
            </li>
            <li>
              <strong className="text-foundation-700">Written terms come first:</strong>{" "}
              If your signed tenancy agreement states a specific notice period,
              that clause usually governs over statutory defaults.
            </li>
            <li>
              <strong className="text-foundation-700">State laws vary:</strong>{" "}
              Lagos State Tenancy Law 2011 exempts certain areas (Apapa, Ikeja
              GRA, Ikoyi, Victoria Island) which fall under the Recovery of
              Premises Law.
            </li>
          </ul>
        </section>

        <div className="mt-8 flex flex-wrap gap-4 text-[13px] font-semibold">
          <Link
            href="/guides/how-to-evict-a-tenant-legally-nigeria"
            className="text-foundation-700 underline decoration-cryola-400 underline-offset-4"
          >
            How to evict a tenant legally in Nigeria
          </Link>
          <Link
            href="/guides/how-to-write-tenancy-agreement-nigeria"
            className="text-foundation-700 underline decoration-cryola-400 underline-offset-4"
          >
            How to write a tenancy agreement
          </Link>
          <Link
            href="/guides"
            className="text-foundation-700 underline decoration-cryola-400 underline-offset-4"
          >
            Browse all guides
          </Link>
        </div>
      </main>
      <Footer />
      <AdSenseScript />
    </div>
  );
}
