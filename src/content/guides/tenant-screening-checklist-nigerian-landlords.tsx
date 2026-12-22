import Link from "next/link";
import { GuideTable } from "@/components/marketing/GuideTable";
import { guidePhotos } from "./photos";
import { guideSources } from "./sources";
import type { GuideMeta } from "./types";

export const meta: GuideMeta = {
  slug: "tenant-screening-checklist-nigerian-landlords",
  coverImage: guidePhotos.keys,
  title: "How to Screen Tenants in Nigeria Without Losing Good Renters (Landlord Checklist)",
  heading: "How to screen tenants in Nigeria: a practical landlord checklist",
  description:
    "A structured, NDPA-compliant tenant screening process for Nigerian landlords and agents: identity verification, income checks, guarantor forms, previous landlord references, and red flags.",
  keywords: [
    "tenant screening Nigeria",
    "how to vet tenants Nigeria",
    "landlord tenant verification Lagos",
    "guarantor form tenancy Nigeria",
    "avoid bad tenants Nigeria",
  ],
  datePublished: "2026-12-21",
  readingMinutes: 7,
  category: "Landlords",
  author: "Property360 Editorial Team",
  standfirst:
    "Evicting a defaulting tenant in Nigeria can take months of legal fees and lost rent. A calm, consistent 5-step screening process prevents most tenancy problems before you hand over the keys.",
  scopeNote:
    "Practical screening guidance for Nigerian landlords and property managers. Collect only the personal data genuinely needed for tenancy verification and handle it in line with the Nigeria Data Protection Act (NDPA) 2023.",
  tags: ["landlords", "tenant screening", "KYC", "guarantor", "rent collection"],
  takeaways: [
    {
      title: "Screen every applicant with the same standard",
      body: "Relying on gut feeling or rushing because an applicant offers cash today is how most rental arrears begin. Use a consistent written application and checklist for every unit.",
    },
    {
      title: "Verify income and identity, not just the first year's rent",
      body: "First-year rent is often funded by savings or loans. Confirming steady employment or verifiable business cashflow tells you whether year two will be paid on time.",
    },
  ],
  faqs: [
    {
      question: "What documents should a Nigerian landlord ask a prospective tenant for?",
      answer:
        "Standard verification typically includes a valid government-issued ID (NIN slip, international passport, driver's licence, or voter's card), proof of employment or business income, a completed tenancy application form, a previous landlord reference where available, and guarantor details.",
    },
    {
      question: "How should landlords store tenant ID and income documents safely?",
      answer:
        "Under the Nigeria Data Protection Act (NDPA) 2023, landlords and agents should only collect documents strictly necessary for the lease, avoid sharing them casually in WhatsApp groups, store them securely with restricted access, and delete or anonymise them once no longer legally required.",
    },
    {
      question: "Does a guarantor guarantee I will recover unpaid rent automatically?",
      answer:
        "A signed guarantor form adds strong accountability and a legal basis for recovery if properly drafted, but it does not replace verifying the tenant's own ability to pay. Always verify the guarantor's identity and willingness to sign directly.",
    },
  ],
  sources: [guideSources.personalData, guideSources.tenancyLaw],
  checklist: [
    "Use a standard written tenancy application form for every prospective tenant.",
    "Verify a valid government-issued ID and match the name against the payment account.",
    "Confirm employment or verifiable business income — not just cash on hand for year one.",
    "Call the previous landlord directly to ask about payment timeliness and property care.",
    "Verify the guarantor independently and complete the signed lease before releasing keys.",
  ],
};

export function Body() {
  return (
    <>
      <p>
        Every experienced Nigerian landlord knows the same hard lesson: a vacant
        flat for three extra weeks costs far less than a difficult tenant for
        two years. Because lawful eviction in Nigeria requires strict statutory
        notices and court orders, preventing bad tenancies up front is the
        highest-return habit any landlord or estate agent can build.
      </p>

      <h2>The 5-step tenant screening framework</h2>
      <p>
        Good tenants respect a clear, professional process—it signals that the
        property is well managed. Keep your screening structured, polite, and
        consistent across every applicant:
      </p>

      <GuideTable
        caption="Structured tenant screening steps for Nigerian landlords"
        columns={["Step", "What to verify", "Why it matters"]}
        rows={[
          [
            "1. Identity (KYC)",
            "Valid government ID (NIN, Passport, Driver's Licence) matching the applicant's full name",
            "Prevents identity fraud, subletting under false names, and unreachable defaulters",
          ],
          [
            "2. Income & affordability",
            "Employment letter, work ID, or 3–6 months of verifiable business/salary inflow",
            "Confirms the tenant can realistically afford renewal rent and service charges in year two",
          ],
          [
            "3. Previous landlord check",
            "Direct call to the prior landlord or property manager (not just a friend's number)",
            "Reveals payment habits, respect for neighbours, and how they left the previous unit",
          ],
          [
            "4. Occupancy & usage",
            "Exact number of occupants and confirmation of residential vs commercial use",
            "Prevents unauthorised subletting, overcrowding, or running noisy businesses in a flat",
          ],
          [
            "5. Guarantor & signed lease",
            "Verified guarantor who confirms consent, plus a signed tenancy agreement before handover",
            "Establishes clear accountability, notice rules, and maintenance obligations from day one",
          ],
        ]}
      />

      <h2>Common red flags during tenant vetting</h2>
      <p>
        One small delay in producing a document is rarely a dealbreaker—people
        are busy. What matters is a pattern of evasion or pressure. Slow down
        if an applicant:
      </p>
      <ul>
        <li>
          <strong>Offers immediate cash to skip verification:</strong> Pressure
          to take keys &ldquo;tonight&rdquo; without a signed agreement or ID
          check is one of the strongest predictors of future disputes.
        </li>
        <li>
          <strong>Submits mismatched names:</strong> If the ID, application
          form, and bank transfer sender name belong to three different people
          with no clear explanation (such as a corporate employer paying on an
          employee&apos;s behalf), pause and clarify in writing.
        </li>
        <li>
          <strong>Refuses to agree to house rules in writing:</strong> Disagreements
          about generator hours, pets, parking, or subletting are much easier to
          spot before signing than six months into a lease.
        </li>
      </ul>

      <h2>Handling tenant data responsibly under the NDPA</h2>
      <p>
        Under Section 24 of the Nigeria Data Protection Act (NDPA) 2023, anyone
        collecting personal data—including landlords and estate agencies—must
        handle it lawfully, fairly, and securely. Only request documents you
        genuinely need to assess the tenancy, never forward a tenant&apos;s ID
        card or bank statement into casual WhatsApp groups, and keep records in
        a secure, access-controlled system.
      </p>

      <h2>Close the loop with a clear agreement and move-in record</h2>
      <p>
        Once your chosen tenant passes screening, lock in clarity before
        handing over keys: execute a plain-English{" "}
        <Link href="/guides/how-to-write-tenancy-agreement-nigeria">
          tenancy agreement
        </Link>
        , issue a formal receipt for every naira collected, photograph the
        empty flat and prepaid meter together, and set up automated{" "}
        <Link href="/guides/how-to-collect-rent-online-nigeria">
          online rent collection and reminders
        </Link>{" "}
        so future renewals run smoothly.
      </p>
    </>
  );
}
