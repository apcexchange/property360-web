import Link from "next/link";
import { GuideTable } from "@/components/marketing/GuideTable";
import { guidePhotos } from "./photos";
import { guideSources } from "./sources";
import type { GuideMeta } from "./types";

export const meta: GuideMeta = {
  slug: "prepaid-electricity-meters-nigeria-tenants-landlords",
  coverImage: guidePhotos.maintenance,
  title: "Prepaid Electricity Meters & Tariff Bands in Nigeria: Tenant & Landlord Guide",
  heading: "Prepaid electricity meters and tariff bands in Nigeria: what tenants and landlords must check",
  description:
    "How prepaid meters, NERC tariff bands (Band A–E), inherited arrears, and shared estate check meters work in Nigeria — and how to avoid power billing disputes before moving in.",
  keywords: [
    "prepaid meter Nigeria tenant landlord",
    "Band A electricity tariff Nigeria",
    "inherited electricity bill Nigeria",
    "shared meter apartment Lagos",
    "NERC prepaid meter rules",
  ],
  datePublished: "2026-12-11",
  readingMinutes: 7,
  category: "Renting",
  author: "Property360 Editorial Team",
  standfirst:
    "An unpaid electricity debt on a meter or an unexpected Band A tariff can wreck your monthly housing budget. Here are the exact meter and billing checks to complete before signing a Nigerian lease.",
  scopeNote:
    "General operational guidance for Nigerian residential rentals across DisCos (EKEDC, IKEDC, AEDC, IBEDC, PHED, and others). Tariff rates and DisCo procedures change periodically; verify current rules with your local DisCo or NERC.",
  tags: ["electricity", "prepaid meter", "Band A", "utilities"],
  takeaways: [
    {
      title: "Verify meter debt before paying rent",
      body: "Always test the meter number on a DisCo vending portal or check the last utility receipt before move-in. Inherited postpaid arrears or meter-tampering penalties can deduct up to 50%–100% of your future recharges.",
    },
    {
      title: "Know the feeder's tariff band",
      body: "Band A feeders offer higher daily supply hours at a much higher per-kWh tariff than Bands B–E. Knowing the band helps you estimate realistic monthly electricity costs.",
    },
  ],
  faqs: [
    {
      question: "Am I responsible for electricity bills left behind by the previous tenant?",
      answer:
        "Legally and practically, an incoming tenant should not have to absorb arrears incurred before their tenancy began. However, DisCos attach debt to the meter/property account, not the departed tenant's name—so you must insist the landlord clears all arrears and provides a zero-balance confirmation before you move in.",
    },
    {
      question: "What is the difference between a DisCo prepaid meter and an estate check meter?",
      answer:
        "A DisCo prepaid meter is registered directly with the distribution company (such as EKEDC, IKEDC, or AEDC) and you buy tokens directly from banks or vending apps. An estate check meter is managed by the building's facility manager to bill bulk grid power and backup generator power together.",
    },
    {
      question: "Who pays to install a new prepaid meter — the landlord or the tenant?",
      answer:
        "Because a prepaid meter stays permanently with the property, installation is normally the landlord's capital responsibility. Where a tenant agrees to fund a Meter Asset Provider (MAP) installation, the parties should put a written reimbursement or rent-credit agreement in place first.",
    },
  ],
  sources: [guideSources.tenancyLaw],
  checklist: [
    "Locate the physical meter for the exact unit and record the meter number during inspection.",
    "Check the meter's current tariff band (Band A, B, C, D, or E) and typical daily supply hours.",
    "Ask for the most recent token receipt or DisCo account statement showing zero outstanding debt.",
    "If the building uses a shared or estate check meter, confirm the exact per-kWh rate for grid and generator power in writing.",
    "Document the opening meter balance and meter condition in your move-in handover note.",
  ],
};

export function Body() {
  return (
    <>
      <p>
        Electricity is one of the largest recurring living expenses in any
        Nigerian home, yet many renters only discover a building&apos;s power
        billing setup after they have moved their furniture in. Whether it is
        an inherited ₦350,000 postpaid debt quietly attached to a prepaid meter,
        a surprise Band A tariff, or an opaque estate check-meter markup, power
        disputes are among the fastest ways a landlord-tenant relationship
        breaks down.
      </p>

      <h2>Understanding DisCo meters vs estate check meters</h2>
      <p>
        Before signing a tenancy agreement, establish which of three metering
        arrangements applies to your flat:
      </p>

      <GuideTable
        caption="Common electricity billing setups in Nigerian rentals"
        columns={["Setup type", "How you pay", "Main risk to check"]}
        rows={[
          [
            "Dedicated DisCo prepaid meter",
            "Buy tokens directly from your bank app or DisCo portal using the flat's meter number",
            "Hidden debt migration from old postpaid bills or bypassed-meter penalties",
          ],
          [
            "Estate / landlord check meter",
            "Buy power tokens from the estate facility manager (often combines grid + generator)",
            "Unclear per-kWh markups, minimum monthly vending rules, or power shutoffs over unrelated estate dues",
          ],
          [
            "Shared compound / postpaid bill",
            "One bulk DisCo bill split informally among all flats in the compound",
            "Estimated billing spikes, neighbours refusing to pay, and unfair splits between heavy and light users",
          ],
        ]}
      />

      <h2>How NERC tariff bands affect your monthly budget</h2>
      <p>
        Under Nigeria&apos;s service-based tariff framework regulated by the
        Nigerian Electricity Regulatory Commission (NERC), feeders are grouped
        into Bands A through E based on minimum daily hours of grid supply.
        Feeders classified under Band A receive significantly more hours of
        electricity per day, but they also carry a much higher per-kilowatt-hour
        rate than lower bands.
      </p>
      <p>
        That trade-off matters when comparing two apartments. A Band A flat
        often saves you money on generator fuel and inverter battery wear, even
        though your monthly DisCo token spend looks higher. Conversely, a flat
        on Band C or D with frequent outages may look cheaper on paper until
        you add monthly petrol or diesel bills. Always ask current neighbours
        two simple questions: <em>&ldquo;Which band is this street on?&rdquo;</em>{" "}
        and <em>&ldquo;How much do you spend on power and fuel in a normal
        month?&rdquo;</em>
      </p>

      <h2>How to check for inherited electricity debt before moving in</h2>
      <p>
        Never accept a verbal assurance that &ldquo;the meter is clean.&rdquo;
        Take these four concrete steps before paying your rent:
      </p>
      <ol>
        <li>
          <strong>Confirm the exact meter number:</strong> Flip the breaker
          next to the meter during inspection and verify that power actually
          cuts off inside the specific flat you are renting. Mislabeled meters
          in multi-unit blocks are surprisingly common.
        </li>
        <li>
          <strong>Inspect the last token receipt:</strong> Look for any
          &ldquo;debt recovery,&rdquo; &ldquo;arrears deduction,&rdquo; or
          &ldquo;loss of revenue&rdquo; line item. If a DisCo is deducting 50%
          of every recharge to clear an old debt, it will appear on the receipt.
        </li>
        <li>
          <strong>Check the DisCo customer portal:</strong> Enter the meter or
          account number on the relevant DisCo portal (EKEDC, IKEDC, AEDC,
          IBEDC, PHED, etc.) to verify the registered tariff class and check for
          visible arrears.
        </li>
        <li>
          <strong>Put a zero-arrears clause in the lease:</strong> State
          clearly in your tenancy agreement that the landlord is responsible for
          all utility arrears accrued prior to the lease commencement date.
        </li>
      </ol>

      <h2>Rules for estate check meters and generator tariffs</h2>
      <p>
        In serviced estates with centralised generators, facility managers
        usually issue dual-tariff or blended tokens through a private vending
        platform. To prevent friction later, ask for the current grid rate, the
        current generator/diesel rate, the daily generator operating schedule,
        and any vending convenience fee in writing before move-in. Also check
        whether the estate can restrict electricity vending if a tenant disputes
        a separate service-charge item—know the house rules up front.
      </p>

      <h2>Best practices for landlords at tenant handover</h2>
      <p>
        Landlords can protect their property from costly DisCo disconnections
        and tampering fines by making a quick meter check part of every move-in
        and move-out inspection. Photograph the meter face, record the remaining
        unit balance, verify that the official DisCo seal is intact, and confirm
        zero arrears before refunding the outgoing tenant&apos;s{" "}
        <Link href="/guides/caution-fee-vs-security-deposit-nigeria">
          caution deposit
        </Link>
        .
      </p>
      <p>
        When budgeting for a new home, combine your estimated monthly power and
        fuel spend with your annual rent and service charge using our{" "}
        <Link href="/guides/tools/rent-affordability-calculator">
          Annual Rent Savings Planner
        </Link>
        , and run through every physical utility check with our{" "}
        <Link href="/guides/apartment-inspection-checklist-nigeria">
          apartment inspection checklist
        </Link>
        .
      </p>
    </>
  );
}
