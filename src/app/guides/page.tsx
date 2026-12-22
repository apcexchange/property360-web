import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/landing/Nav";
import { Footer } from "@/components/landing/Footer";
import { PageHero } from "@/components/marketing/PageHero";
import { NewsletterBlock } from "@/components/marketing/NewsletterBlock";
import { GuidesSearch } from "@/components/marketing/GuidesSearch";
import { AdSenseScript } from "@/components/marketing/AdSenseScript";
import { guides } from "@/content/guides";

const SITE_URL = "https://property360.africa";

export const metadata: Metadata = {
  title: "Property guides for Nigerian landlords, tenants & agents",
  description:
    "Practical property guides for Nigeria: apartment inspections, rent and fees, tenancy agreements, maintenance, and move-in checklists for tenants and landlords.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Property360 Guides, renting in Nigeria, explained",
    description:
      "Practical, plain-English guides for Nigerian landlords, tenants, and agents.",
    url: `${SITE_URL}/guides`,
    type: "website",
  },
};

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: guides.map((g, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${SITE_URL}/guides/${g.meta.slug}`,
    name: g.meta.heading,
  })),
};

export default function GuidesIndexPage() {
  return (
    <div className="min-h-[100dvh] bg-paper text-foundation-700">
      <Nav />
      <main>
        <PageHero
          eyebrow="Blog"
          title={
            <>
              Renting in Nigeria,
              <br />
              <span className="text-cryola-500">explained simply.</span>
            </>
          }
          subtitle="From your first viewing to everyday property care. Practical guides, clear checklists and useful tools for Nigerian tenants, landlords and agents."
        />

        <section
          className="mx-auto max-w-6xl px-6 pb-24"
          aria-label="Property guides"
        >
          <GuidesSearch
            guides={guides.map(({ meta }) => ({
              slug: meta.slug,
              heading: meta.heading,
              description: meta.description,
              standfirst: meta.standfirst,
              category: meta.category,
              readingMinutes: meta.readingMinutes,
              coverImage: meta.coverImage,
              datePublished: meta.datePublished,
              tags: meta.tags,
            }))}
          />

          <div className="mt-14">
            <p className="eyebrow">Free Nigerian rental tools</p>
            <h2 className="mt-2 font-display text-[24px] font-bold text-foundation-700">
              Calculators built for how Nigeria rents
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <Link
                href="/guides/tools/move-in-cost-calculator"
                className="group rounded-2xl bg-foundation-700 p-6 text-paper transition hover:bg-foundation-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foundation-700"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cryola-300">
                  Move-in budget
                </p>
                <h3 className="mt-3 font-display text-[21px] font-bold leading-tight">
                  Move-in Cost Calculator
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/75">
                  Total your quoted rent, agency, agreement, caution fee and
                  service charge before you pay.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cryola-300">
                  Open calculator →
                </span>
              </Link>

              <Link
                href="/guides/tools/rent-affordability-calculator"
                className="group rounded-2xl border border-foundation-700/10 bg-white p-6 transition hover:border-cryola-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foundation-700"
              >
                <p className="eyebrow">Monthly planning</p>
                <h3 className="mt-3 font-display text-[21px] font-bold leading-tight text-foundation-700">
                  Annual Rent Savings Planner
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Work out your monthly rent savings target and housing-to-income
                  ratio for annual rent.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-foundation-700 underline decoration-cryola-400 underline-offset-4">
                  Plan your rent →
                </span>
              </Link>

              <Link
                href="/guides/tools/quit-notice-calculator"
                className="group rounded-2xl border border-foundation-700/10 bg-white p-6 transition hover:border-cryola-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foundation-700"
              >
                <p className="eyebrow">Lease timelines</p>
                <h3 className="mt-3 font-display text-[21px] font-bold leading-tight text-foundation-700">
                  Notice Period Calculator
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Check standard Nigerian statutory quit notice dates and 7-day
                  recovery windows.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-foundation-700 underline decoration-cryola-400 underline-offset-4">
                  Check notice dates →
                </span>
              </Link>
            </div>

            <div className="mt-4 rounded-2xl border border-foundation-700/10 bg-white p-6 md:flex md:items-center md:justify-between">
              <div>
                <p className="eyebrow">Editorial standards</p>
                <h3 className="mt-1 font-display text-[20px] font-bold text-foundation-700">
                  How we write, source, and update our guides
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  Read our standards on authorship, primary legal references, and
                  how to submit a correction.
                </p>
              </div>
              <Link
                href="/editorial-policy"
                className="mt-4 inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-foundation-700 underline decoration-cryola-400 underline-offset-4 md:mt-0"
              >
                Read our editorial policy →
              </Link>
            </div>
          </div>
        </section>

        <NewsletterBlock
          source="newsletter-guides"
          heading="Get the next guide by email"
        />
      </main>

      <Footer />

      <AdSenseScript />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
    </div>
  );
}
