import Link from "next/link";
import { GuideTable } from "@/components/marketing/GuideTable";
import { guidePhotos } from "./photos";
import { guideSources } from "./sources";
import type { GuideMeta } from "./types";

export const meta: GuideMeta = {
  slug: "how-to-verify-land-title-documents-nigeria",
  coverImage: guidePhotos.paperwork,
  title: "C of O, Governor's Consent & Deed of Assignment: Verify Property Titles in Nigeria",
  heading: "C of O, Governor's Consent, and Deed of Assignment: how to verify property documents in Nigeria",
  description:
    "A plain-English guide to Nigerian land and property title documents. Learn what Certificate of Occupancy, Governor's Consent, Gazette, Excision, and Survey Plans mean — and how to run a Land Registry search.",
  keywords: [
    "verify land title Nigeria",
    "Certificate of Occupancy vs Governor's Consent",
    "Deed of Assignment Nigeria",
    "Lagos Land Registry search",
    "how to check land documents Nigeria",
  ],
  datePublished: "2026-12-14",
  readingMinutes: 8,
  category: "Buying & Titles",
  author: "Property360 Editorial Team",
  standfirst:
    "Paying for land or a house in Nigeria without verifying the title at the State Land Registry is the single costliest mistake buyers make. Here is what each document actually proves and how to verify it.",
  scopeNote:
    "Educational overview of Nigerian property title documents based on the Land Use Act and common state registry practices. Always engage a qualified Nigerian property lawyer and registered surveyor before buying real estate.",
  tags: ["C of O", "Governor's Consent", "Deed of Assignment", "land verification"],
  takeaways: [
    {
      title: "A receipt is not a land title",
      body: "A payment receipt or family allocation paper only proves money changed hands — it does not prove the seller had lawful title to sell or that the land is free from government acquisition.",
    },
    {
      title: "Always run two independent checks",
      body: "Use a registered surveyor to chart the survey coordinates at the Office of the Surveyor-General, and a property lawyer to conduct a formal search at the State Land Registry.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between a C of O and a Governor's Consent?",
      answer:
        "A Certificate of Occupancy (C of O) is the initial statutory title granted by a State Governor to the first holder of a parcel of land. Whenever that property is later sold or transferred to a new buyer, the subsequent transfer requires a Governor's Consent under the Land Use Act to be legally perfected.",
    },
    {
      question: "Can a Deed of Assignment alone prove ownership?",
      answer:
        "A Deed of Assignment records the transfer of interest from seller to buyer, but until it is stamped, registered, and perfected with Governor's Consent at the Land Registry, the buyer holds an equitable rather than fully perfected legal title.",
    },
    {
      question: "What does 'charting a survey plan' mean?",
      answer:
        "Charting means a licensed surveyor takes the coordinates on the property's Survey Plan to the Office of the Surveyor-General to check whether the land falls under government acquisition, committed zones, right-of-way, or overlaps another registered parcel.",
    },
  ],
  sources: [guideSources.personalData],
  checklist: [
    "Request clear copies of the seller's title documents and the registered Survey Plan before paying any deposit.",
    "Hire an independent licensed surveyor to pick physical coordinates on site and chart them at the Surveyor-General's office.",
    "Engage an independent property lawyer to run a search at the State Land Registry (and CAC if the seller is a company).",
    "Confirm there are no pending court injunctions, mortgages, or family disputes affecting the parcel.",
    "Verify the seller's identity and authority to sign before executing the Contract of Sale and Deed of Assignment.",
  ],
};

export function Body() {
  return (
    <>
      <p>
        In Nigeria, buying land or a house is never finished when the bank
        transfer clears—it is only safe when the title behind the property has
        been independently verified. Because land administration is governed by
        the Land Use Act and managed at the state level (for example, Alausa in
        Lagos or AGIS in Abuja), buyers regularly encounter confusing terms like
        Excision, Gazette, C of O, Deed of Assignment, and Governor&apos;s
        Consent. Understanding what each document actually proves helps you ask
        the right questions before committing millions of naira.
      </p>

      <h2>The core Nigerian property documents compared</h2>
      <p>
        Not all documents carry the same legal weight. Use the table below to
        distinguish primary titles from supporting instruments:
      </p>

      <GuideTable
        caption="Key land and property title documents in Nigeria"
        columns={["Document", "What it actually is", "What to verify"]}
        rows={[
          [
            "Certificate of Occupancy (C of O)",
            "Primary statutory title issued by a State Governor granting a 99-year right of occupancy",
            "Confirm the C of O number, registered owner name, and any mortgages/encumbrances at the Land Registry",
          ],
          [
            "Governor's Consent",
            "Statutory approval required whenever land with an existing C of O is sold or assigned to a new buyer",
            "Verify the registration volume/page and confirm the chain of transfers from the original C of O holder",
          ],
          [
            "Deed of Assignment",
            "Contract transferring ownership rights from the seller (Assignor) to the buyer (Assignee)",
            "Check that it is properly executed by the true owner and find out whether it has been stamped and registered",
          ],
          [
            "Registered Survey Plan",
            "Technical map showing exact boundaries, size, and beacon coordinates of the parcel",
            "Have an independent surveyor chart the coordinates to confirm the land is free from government acquisition",
          ],
          [
            "Gazette / Excision",
            "Official state record showing ancestral land formally released back to an indigenous community",
            "Confirm the exact parcel coordinates fall strictly inside the excised area — not just 'near' it",
          ],
        ]}
      />

      <h2>Step-by-step: how proper due diligence works</h2>
      <p>
        Never rely on a developer&apos;s or agent&apos;s verbal claim that a
        property has &ldquo;C of O in view&rdquo; or &ldquo;clean papers.&rdquo;
        Follow four independent verification steps before paying:
      </p>
      <ol>
        <li>
          <strong>Physical site inspection and coordinate pickup:</strong> Visit
          the exact parcel with an independent registered surveyor. Do not rely
          solely on a survey plan handed to you by the seller—have your surveyor
          take live coordinates on the ground to confirm the plot matches the
          paperwork.
        </li>
        <li>
          <strong>Charting at the Office of the Surveyor-General:</strong> Your
          surveyor submits those coordinates for charting to verify whether the
          land is free, committed to public infrastructure (roads, rail,
          drainage corridors), or under agricultural/government acquisition.
        </li>
        <li>
          <strong>Land Registry search:</strong> Your property lawyer inspects
          the official file at the State Land Registry (such as the Lagos State
          Land Registry or Abuja Geographic Information Systems — AGIS) to
          confirm the registered owner, check for existing bank mortgages or
          cautions, and verify past transfers.
        </li>
        <li>
          <strong>Corporate and probate checks (where relevant):</strong> If
          the seller is a limited liability company, run a Corporate Affairs
          Commission (CAC) search to confirm the company is active and check for
          registered charges over its assets. If the property belongs to a
          deceased owner&apos;s estate, confirm valid Letters of Administration
          or Probate before dealing with any family member.
        </li>
      </ol>

      <h2>Common phrases that should make you slow down</h2>
      <ul>
        <li>
          <strong>&ldquo;C of O in view / processing&rdquo;:</strong> Until a
          title is granted and verifiable, treat it as unperfected. Ask to see
          the exact file number and have your lawyer verify the real status at
          the ministry.
        </li>
        <li>
          <strong>&ldquo;Buy today before the price doubles tomorrow&rdquo;:</strong>{" "}
          Artificial urgency is used to stop buyers from spending 5–10 working
          days on proper charting and registry searches. Legitimate sellers
          expect due diligence.
        </li>
        <li>
          <strong>Unregistered family receipt only:</strong> If you are buying
          from indigenous landowners (<em>omo onile</em>), verify that the
          accredited head and principal members of the family are all executing
          the deed and that the land has a valid Gazette or verifiable root of
          title.
        </li>
      </ul>

      <h2>Why tenants should care about ownership verification too</h2>
      <p>
        Even if you are renting rather than buying, basic ownership verification
        matters—especially for high-value commercial leases or multi-year
        residential rentals. Confirm that the person signing your{" "}
        <Link href="/guides/how-to-write-tenancy-agreement-nigeria">
          tenancy agreement
        </Link>{" "}
        is the actual owner or holds written authority from the owner, and pair
        every transaction with our{" "}
        <Link href="/guides/how-to-avoid-rental-scams-nigeria">
          rental scam prevention checklist
        </Link>
        .
      </p>
    </>
  );
}
