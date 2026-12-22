import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/landing/Nav";
import { Footer } from "@/components/landing/Footer";
import { PageHero } from "@/components/marketing/PageHero";
import { RentAffordabilityCalculator } from "@/components/marketing/RentAffordabilityCalculator";
import { AdSenseScript } from "@/components/marketing/AdSenseScript";

export const metadata: Metadata = {
  title: "Nigeria Annual Rent & Monthly Savings Calculator",
  description:
    "Plan how much to save each month for annual Nigerian rent, service charge, and utilities, and check whether a quoted apartment fits your monthly take-home income.",
  alternates: { canonical: "/guides/tools/rent-affordability-calculator" },
  openGraph: {
    title: "Nigeria Annual Rent & Monthly Savings Calculator | Property360",
    description:
      "Calculate your monthly rent savings target and housing-to-income ratio for Nigerian annual rent.",
    url: "https://property360.africa/guides/tools/rent-affordability-calculator",
    type: "website",
  },
};

export default function RentAffordabilityCalculatorPage() {
  return (
    <div className="min-h-screen bg-paper text-foundation-700">
      <Nav />
      <PageHero
        eyebrow="Free rental tool"
        title={
          <>
            Can you comfortably afford
            <br />
            <span className="text-cryola-500">that annual rent?</span>
          </>
        }
        subtitle="Because most Nigerian landlords collect rent annually upfront, monthly salary earners need a realistic monthly savings target that includes service charge and power costs."
      />
      <main className="mx-auto max-w-5xl px-6 pb-20">
        <RentAffordabilityCalculator />

        <section className="mt-10 rounded-2xl border border-foundation-700/10 bg-white p-6 md:p-8">
          <h2 className="font-display text-[22px] font-bold text-foundation-700">
            How Nigerian renters avoid renewal-month stress
          </h2>
          <div className="mt-4 grid gap-4 text-[14px] leading-relaxed text-ink-muted md:grid-cols-2">
            <p>
              <strong className="text-foundation-700">Separate your rent account:</strong>{" "}
              Automate a monthly transfer on payday into a dedicated savings wallet
              so annual rent never competes with daily spending.
            </p>
            <p>
              <strong className="text-foundation-700">Include service charge and power:</strong>{" "}
              In serviced Lagos and Abuja estates, annual service charge plus
              Band A prepaid electricity or diesel can add 25%–50% on top of base rent.
            </p>
            <p>
              <strong className="text-foundation-700">Plan for renewal increases:</strong>{" "}
              Adding a 10%–15% buffer to your monthly savings target protects you if
              the landlord proposes a rent review at renewal.
            </p>
            <p>
              <strong className="text-foundation-700">Check first-year move-in fees:</strong>{" "}
              First-year tenants pay extra one-off charges (agency, legal/agreement,
              and caution). Use our{" "}
              <Link
                href="/guides/tools/move-in-cost-calculator"
                className="font-semibold text-foundation-700 underline decoration-cryola-400 underline-offset-4"
              >
                Move-in Cost Calculator
              </Link>{" "}
              to plan that upfront cash separately.
            </p>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap gap-4 text-[13px] font-semibold">
          <Link
            href="/guides/cost-of-renting-in-lagos"
            className="text-foundation-700 underline decoration-cryola-400 underline-offset-4"
          >
            Cost of renting in Lagos
          </Link>
          <Link
            href="/guides/service-charge-in-nigeria-explained"
            className="text-foundation-700 underline decoration-cryola-400 underline-offset-4"
          >
            Service charge explained
          </Link>
          <Link
            href="/guides/tools/move-in-cost-calculator"
            className="text-foundation-700 underline decoration-cryola-400 underline-offset-4"
          >
            Move-in cost calculator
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
