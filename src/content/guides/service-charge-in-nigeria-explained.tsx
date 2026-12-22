import Link from "next/link";
import { GuideTable } from "@/components/marketing/GuideTable";
import { guidePhotos } from "./photos";
import { guideSources } from "./sources";
import type { GuideMeta } from "./types";

export const meta: GuideMeta = {
  slug: "service-charge-in-nigeria-explained",
  coverImage: guidePhotos.budget,
  title: "Service Charge in Nigeria Explained: What It Covers & Red Flags",
  heading: "Service charge in Nigeria: what it covers, what it shouldn't, and how to audit it",
  description:
    "Understand estate and apartment service charges in Lagos, Abuja, and across Nigeria. Learn what is normally included, how diesel deposits work, and how to ask for a fair breakdown.",
  keywords: [
    "service charge in Nigeria",
    "estate service charge Lagos",
    "what does service charge cover Nigeria",
    "diesel deposit apartment Lagos",
    "facility management fee Nigeria",
  ],
  datePublished: "2026-12-03",
  readingMinutes: 7,
  category: "Renting",
  author: "Property360 Editorial Team",
  standfirst:
    "In serviced Nigerian flats and gated estates, the service charge can add 15% to 40% to your true annual housing cost. Here is how to verify what you are actually paying for before you sign.",
  scopeNote:
    "Practical guidance for tenants, landlords, and facility managers in Nigeria. Specific obligations depend on the signed tenancy agreement and estate rules.",
  tags: ["service charge", "estate dues", "diesel deposit", "Lagos rent"],
  takeaways: [
    {
      title: "Separate service charge from power deposit",
      body: "Most Nigerian serviced estates bill routine upkeep (security, waste, water, cleaning) separately from diesel or power tariffs. Ask for both figures before signing.",
    },
    {
      title: "Demand an itemised annual schedule",
      body: "A lump-sum figure with no breakdown makes disputes inevitable. Request a written schedule showing what is covered, what is excluded, and how surpluses or deficits are handled.",
    },
  ],
  faqs: [
    {
      question: "Does service charge include electricity or generator diesel?",
      answer:
        "Usually not. In most serviced buildings in Lagos and Abuja, base service charge covers security, waste disposal, water treatment, and common-area cleaning, while generator diesel and prepaid electricity are billed separately either per kilowatt-hour or through a separate power deposit.",
    },
    {
      question: "Can a landlord increase the service charge mid-year?",
      answer:
        "A landlord or facility manager can only adjust charges in line with the tenancy agreement or estate bylaws. Where shared costs such as diesel or waste tariffs rise sharply, transparent facility managers present invoices and reconcile actual spend rather than imposing arbitrary surcharges.",
    },
    {
      question: "Who pays for major structural repairs — the landlord or the service charge?",
      answer:
        "Routine common-area maintenance (lighting, compound cleaning, pump servicing) normally sits inside the service charge. Major capital works such as roof replacement, external repainting, or structural cracks are typically the landlord's responsibility unless expressly agreed otherwise.",
    },
  ],
  sources: [guideSources.tenancyLaw, guideSources.marketTrends],
  checklist: [
    "Request a written, line-by-line service charge schedule before paying rent.",
    "Confirm whether generator diesel, inverter maintenance, and estate dues are included or billed separately.",
    "Ask existing residents how many hours of backup power the estate actually delivers.",
    "Clarify how end-of-year surpluses or deficits are reconciled and reported.",
    "Ensure the service charge amount, due date, and renewal rules are written into the tenancy agreement.",
  ],
};

export function Body() {
  return (
    <>
      <p>
        Many first-time renters in Lagos, Abuja, and Port Harcourt focus on the
        base annual rent and get blindsided two weeks later by a hefty service
        charge invoice. In modern multi-unit blocks and gated estates, the
        service charge is not an optional tip—it is a recurring obligation that
        can rival several months of rent. Knowing what legitimately belongs in a
        service charge, and what does not, protects both tenants and landlords
        from bitter mid-lease disputes.
      </p>

      <h2>What a service charge is meant to fund</h2>
      <p>
        In a shared residential compound, several essential services keep the
        building livable for everyone rather than just one flat. The service
        charge pools contributions from every occupied unit so those shared
        systems stay funded throughout the year.
      </p>
      <p>
        In a typical Nigerian serviced apartment or gated estate, the base
        service charge covers compound security (24/7 guards and gate access),
        refuse disposal (LAWMA or AEPB private waste operators), borehole and
        water treatment plant maintenance, sewage evacuation, common-area
        cleaning and gardening, estate or street lighting, and routine servicing
        of shared pumps or gates. In high-rise blocks, it may also include
        elevator servicing contracts and swimming pool or gym upkeep.
      </p>

      <h2>What is usually billed separately</h2>
      <p>
        One of the biggest sources of friction is assuming &ldquo;serviced&rdquo;
        means &ldquo;all-inclusive.&rdquo; In practice, three high-cost items
        are almost always billed outside the standard annual service charge:
      </p>
      <ul>
        <li>
          <strong>Grid electricity (EKEDC, IKEDC, AEDC, PHED):</strong> Paid
          directly by the tenant through an individual prepaid meter or
          sub-meter.
        </li>
        <li>
          <strong>Backup generator diesel and power tariffs:</strong> Because
          fuel prices fluctuate, most facility managers collect a separate
          quarterly or monthly power deposit, or charge a per-kilowatt-hour
          tariff on a check meter.
        </li>
        <li>
          <strong>Internal apartment repairs:</strong> Replacing bulbs, AC
          servicing, plumbing washers, and wear-and-tear inside your flat are
          normally the tenant&apos;s own expense, not covered by the building
          pool.
        </li>
      </ul>

      <h2>Typical service charge breakdown (illustrative example)</h2>
      <p>
        Before you commit to an apartment, ask the landlord or facility manager
        for an itemised breakdown. Below is an illustrative example for a
        10-unit serviced block to show the line items you should expect to see
        and the questions worth asking on each line.
      </p>

      <GuideTable
        caption="Illustrative annual service charge schedule (per flat in a 10-unit block)"
        columns={["Cost category", "Example annual share", "What to verify"]}
        rows={[
          ["24/7 compound security", "₦180,000", "Number of guards per shift and vetted security firm"],
          ["Waste disposal & sewage", "₦48,000", "Weekly collection frequency and septic evacuation schedule"],
          ["Water treatment & pump upkeep", "₦72,000", "Filter changes, salt/chemical dosing, and backup pump"],
          ["Common-area cleaning & lighting", "₦60,000", "Stairwell cleaning frequency and compound security lights"],
          ["Facility management & admin", "₦40,000", "Whether an external manager handles repairs and reporting"],
          ["Total base service charge", "₦400,000", "Confirm whether power/diesel is billed separately"],
        ]}
      />

      <p>
        Use our{" "}
        <Link href="/guides/tools/rent-affordability-calculator">
          Annual Rent &amp; Savings Planner
        </Link>{" "}
        to combine your quoted rent, annual service charge, and monthly power
        estimate into one realistic monthly number before signing.
      </p>

      <h2>Five service charge red flags to watch out for</h2>
      <p>
        Most disagreements happen when expectations are left vague at move-in.
        Pause and ask tougher questions if you notice any of these warning signs:
      </p>
      <ul>
        <li>
          <strong>Refusal to show a breakdown:</strong> If an agent quotes
          &ldquo;₦600,000 service charge&rdquo; but cannot list what it covers,
          you have no baseline to hold anyone accountable when the water pump
          breaks or waste piles up.
        </li>
        <li>
          <strong>Hidden estate development levies:</strong> Some gated estates
          charge separate resident association dues, access-card fees, or road
          levies. Clarify whether those sit inside the service charge or are
          billed directly to the tenant.
        </li>
        <li>
          <strong>Unmetered flat-rate diesel billing:</strong> Splitting diesel
          equally across flats regardless of consumption often leads to disputes
          between single occupants and large households running multiple air
          conditioners. Individual check meters are far fairer.
        </li>
        <li>
          <strong>No reconciliation policy:</strong> Ask whether the service
          charge is a fixed fee or a managed float. If it is a managed float,
          residents should receive periodic statements showing collections and
          expenses.
        </li>
        <li>
          <strong>Capital repairs disguised as routine maintenance:</strong>{" "}
          Replacing a collapsed perimeter fence or buying a brand-new estate
          transformer is a capital improvement that benefits the property owner,
          not a routine tenant operating expense.
        </li>
      </ul>

      <h2>How landlords and estate managers can avoid disputes</h2>
      <p>
        For landlords and property managers, transparent service charge
        administration is one of the fastest ways to keep good tenants renewing
        on time. Publish the annual budget at the start of the lease year, keep
        service charge funds separate from personal rent accounts, and share a
        short quarterly or semi-annual summary of major expenses (security
        invoices, waste receipts, pump servicing). When residents can see where
        the money went, renewal conversations become routine instead of
        confrontational.
      </p>
      <p>
        If you are comparing multiple apartments right now, pair this guide with
        our{" "}
        <Link href="/guides/cost-of-renting-in-lagos">
          Lagos move-in budget guide
        </Link>{" "}
        and our{" "}
        <Link href="/guides/tools/move-in-cost-calculator">
          Move-in Cost Calculator
        </Link>{" "}
        so every upfront and recurring charge is accounted for before money
        leaves your bank account.
      </p>
    </>
  );
}
