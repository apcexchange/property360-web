import Link from "next/link";
import { GuideTable } from "@/components/marketing/GuideTable";
import { guidePhotos } from "./photos";
import { guideSources } from "./sources";
import type { GuideMeta } from "./types";

export const meta: GuideMeta = {
  slug: "shortlet-vs-annual-rent-nigeria",
  coverImage: guidePhotos.lagos,
  title: "Shortlet vs Annual Rent in Nigeria: Cost Breakdown & When Each Makes Sense",
  heading: "Shortlet vs annual rent in Nigeria: which actually costs less for your stay?",
  description:
    "Compare furnished shortlets and annual unfurnished rentals in Lagos, Abuja, and Port Harcourt. See the real cost break-even point, hidden fees, and who each option suits best.",
  keywords: [
    "shortlet vs annual rent Nigeria",
    "shortlet apartments Lagos cost",
    "monthly rent vs shortlet Abuja",
    "furnished apartment Nigeria cost",
    "relocating to Lagos housing",
  ],
  datePublished: "2026-12-18",
  readingMinutes: 6,
  category: "Renting",
  author: "Property360 Editorial Team",
  standfirst:
    "A furnished shortlet avoids upfront agency fees, furniture bills, and generator headaches — but costs far more per night. Here is how to calculate the exact break-even point before choosing.",
  scopeNote:
    "Illustrative cost comparison to help renters, returnees, and corporate travellers evaluate shortlet versus annual leases in Nigeria. Use current local quotes for your own decision.",
  tags: ["shortlet", "annual rent", "furnished apartment", "Lagos", "Abuja"],
  takeaways: [
    {
      title: "Under 3–4 months, shortlets usually win on total cash",
      body: "Once you add agency, agreement, caution, furnishing, inverter/backup power, and internet installation to an annual lease, staying under 4 months in a shortlet is often cheaper and far less stressful.",
    },
    {
      title: "Beyond 5–6 months, annual rent becomes dramatically cheaper",
      body: "Nightly shortlet rates compound quickly. If you are staying 6 months or longer in one city, an annual lease usually cuts your effective monthly housing cost in half.",
    },
  ],
  faqs: [
    {
      question: "Do shortlets in Nigeria require a caution fee?",
      answer:
        "Yes, most reputable shortlet hosts collect a refundable caution deposit (commonly ₦50,000–₦200,000 depending on the property) at check-in and refund it after checkout inspection if there is no damage.",
    },
    {
      question: "Is 24-hour electricity always included in a Nigerian shortlet?",
      answer:
        "Most serviced shortlets advertise 24/7 power (grid + inverter + generator), but some budget shortlets cap generator hours or charge extra for heavy AC use. Always confirm the power policy in writing before booking.",
    },
    {
      question: "Can I negotiate a discounted monthly rate on a shortlet?",
      answer:
        "Yes. Hosts often discount nightly rates by 15%–30% for stays of 14 to 30+ nights, especially outside peak December holiday periods.",
    },
  ],
  sources: [guideSources.marketTrends],
  checklist: [
    "Clarify how many months you realistically expect to stay in the city before signing a lease.",
    "Compare the full shortlet quote (nightly rate + cleaning + caution) against first-year annual move-in + furnishing costs.",
    "Verify whether the shortlet includes 24/7 power, Wi-Fi, housekeeping, and estate security.",
    "Inspect the unit or verify host reviews and refund policies before sending a booking deposit.",
    "Use the Move-in Cost Calculator to see the true upfront cash required for an annual lease.",
  ],
};

export function Body() {
  return (
    <>
      <p>
        Whether you are relocating to Lagos or Abuja for a new job, visiting
        from the diaspora for a three-month project, or waiting for a new home
        to be completed, one question comes up immediately: should you book a
        furnished shortlet or commit to a standard annual rental? Looking only
        at the headline nightly rate versus annual rent gives a distorted
        picture—because an annual Nigerian rental carries heavy first-year setup
        costs that a shortlet bundles into its price.
      </p>

      <h2>Side-by-side comparison: shortlet vs annual lease</h2>
      <p>
        Here is how the two options stack up across the factors that actually
        affect your wallet and daily life:
      </p>

      <GuideTable
        caption="Shortlet vs annual rental in Nigeria"
        columns={["Factor", "Furnished shortlet", "Standard annual rental"]}
        rows={[
          [
            "Upfront cash required",
            "Stay total + refundable caution deposit",
            "1 year rent + agency + agreement + caution + service charge + furnishing",
          ],
          [
            "Electricity & internet",
            "Usually bundled (confirm generator hours in writing)",
            "Tenant buys prepaid tokens, diesel/inverter setup, and fibre/router",
          ],
          [
            "Furniture & appliances",
            "Move-in ready (bed, sofa, AC, fridge, kitchenware)",
            "Usually empty; furnishing a 1–2 bed flat adds significant first-year cost",
          ],
          [
            "Flexibility",
            "High — extend or leave with minimal notice",
            "Low — rent is paid upfront for 12 months and rarely refunded early",
          ],
          [
            "Best suited for",
            "Stays of 1 week to 3–4 months, trial relocations, corporate visits",
            "Stays of 6+ months, families, long-term residents",
          ],
        ]}
      />

      <h2>The real break-even math (illustrative example)</h2>
      <p>
        Consider an illustrative comparison for a 1-bedroom apartment in a
        mid-range Lagos or Abuja neighbourhood (these are example figures to
        illustrate the calculation, not fixed market quotes):
      </p>
      <ul>
        <li>
          <strong>Option A — Annual rental:</strong> ₦1,800,000 annual rent +
          ₦360,000 agency/agreement + ₦150,000 caution + ₦300,000 service charge
          + ₦1,500,000 basic furniture, AC, inverter, and kitchen setup ={" "}
          <strong>₦4,110,000 first-year cash outlay</strong> (plus ongoing
          monthly power and internet).
        </li>
        <li>
          <strong>Option B — Negotiated monthly shortlet:</strong> At a
          negotiated monthly rate of ₦950,000/month all-inclusive, a{" "}
          <strong>3-month stay costs ₦2,850,000</strong> with zero furnishing
          hassle and zero lease lock-in. Over <strong>12 months</strong>,
          however, the same shortlet would cost <strong>₦11,400,000</strong>—nearly
          three times the annual lease!
        </li>
      </ul>
      <p>
        The takeaway is clear: shortlets are a smart financial bridge for stays
        under 3 to 4 months—especially if you want to test a neighbourhood
        before signing a 12-month contract. Once you know you are staying 6
        months or longer, transitioning to an annual lease saves substantial
        money.
      </p>

      <h2>Smart strategy for newcomers relocating to a Nigerian city</h2>
      <p>
        Many experienced relocators combine both options: book a{" "}
        <strong>2-to-4-week shortlet</strong> in your target area first, use
        those weeks to inspect annual apartments in person during weekday rush
        hour, check estate power and water firsthand, and negotiate without
        panic. That small shortlet investment frequently prevents a costly
        12-month mistake.
      </p>
      <p>
        Ready to run your own numbers? Use our{" "}
        <Link href="/guides/tools/move-in-cost-calculator">
          Move-in Cost Calculator
        </Link>{" "}
        to price an annual lease accurately, or browse verified{" "}
        <Link href="/listings">rentals and shortlets on Property360</Link>.
      </p>
    </>
  );
}
