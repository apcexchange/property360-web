import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Globe2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Video,
} from "lucide-react";
import { Nav } from "@/components/landing/Nav";
import { Footer } from "@/components/landing/Footer";

const SITE_URL = "https://property360.africa";
const PAGE_URL = `${SITE_URL}/peter`;
const PHONE_DISPLAY = "0813 041 6934";
const PHONE_E164 = "+2348130416934";
const WHATSAPP_BASE = "https://wa.me/2348130416934";
const WHATSAPP_DEFAULT = `${WHATSAPP_BASE}?text=${encodeURIComponent(
  "Hello Peter, I visited property360.africa/peter and would like to inquire about verified properties in Abuja."
)}`;

const GWARINPA_ADDRESS =
  "Flat 3, Plot No. 64, 2nd Avenue, By Gilmore Junction, Behind H-Medix, Near God's Love Tabernacle International Church, Gwarinpa, Abuja, FCT";

export const metadata: Metadata = {
  title: {
    absolute: "Realtor Peter — Trusted Real Estate Consultant in Abuja | Property360",
  },
  description:
    "Buy verified land and residential estates in Abuja with Realtor Peter (Property360). FCDA C of O plots in Guzape 2, Apo (Burum West) and Ketti-Kabusa. 24/7 local and diaspora advisory.",
  alternates: { canonical: "/peter" },
  keywords: [
    "realtor in Abuja",
    "trusted realtor in Abuja",
    "real estate consultant Abuja",
    "verified land in Abuja",
    "FCDA C of O land Abuja",
    "Guzape 2 land for sale",
    "Solar City Apo Abuja",
    "Dominion Villa Ketti Kabusa",
    "CityView Residence Phase 2 Guzape 2",
    "diaspora real estate Nigeria",
    "Property360 Abuja",
  ],
  openGraph: {
    title: "Realtor Peter — Trusted Real Estate Consultant in Abuja | Property360",
    description:
      "Verified Abuja land and residential estates: CityView Residence Phase 2 (Guzape 2 — FCDA C of O), Solar City (Apo, Burum West), and Dominion Villa (Ketti-Kabusa). Book a physical or live video tour 24/7.",
    url: PAGE_URL,
    siteName: "Property360",
    type: "profile",
    images: [
      {
        url: `${SITE_URL}/images/peter/realtor-peter-abuja-portrait.jpg`,
        width: 1024,
        height: 1280,
        alt: "Realtor Peter — Trusted Real Estate Consultant in Abuja, Property360",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Realtor Peter — Trusted Real Estate Consultant in Abuja | Property360",
    description:
      "FCDA C of O plots in Guzape 2 & Apo, plus verified estates across Abuja for local and diaspora buyers. 24/7 WhatsApp & phone advisory.",
    images: [`${SITE_URL}/images/peter/realtor-peter-abuja-portrait.jpg`],
  },
};

const ESTATES = [
  {
    name: "CityView Residence — Phase 2",
    district: "Gilmor Yard, Behind FHA Guzape, Guzape 2, Abuja",
    badge: "FCDA Approved C of O",
    summary:
      "Premier estate land in Abuja's high-growth Guzape 2 corridor behind FHA Guzape, close to Asokoro and central AMAC.",
    plots: [
      { size: "150 SQM", prototype: "3-Bedroom Terrace Duplex" },
      { size: "250 SQM", prototype: "4-Bedroom Semi-Detached Duplex" },
      { size: "500 SQM", prototype: "4/5-Bedroom Fully Detached Duplex" },
    ],
    highlights: [
      "FCDA Approved Certificate of Occupancy (C of O)",
      "Guided physical & live virtual site inspections",
    ],
    whatsappText:
      "Hello Peter, I am interested in CityView Residence Phase 2 (Guzape 2, FCDA C of O). Please share current pricing and inspection availability.",
  },
  {
    name: "Solar City",
    district: "Apo, Burum West District, Abuja",
    badge: "FCDA Approved / C of O",
    summary:
      "Planned residential community in Apo's Burum West District with strong AMAC connectivity and long-term appreciation.",
    plots: [
      { size: "170 SQM", prototype: "3-Bedroom Terrace Duplex" },
      { size: "250 SQM", prototype: "4-Bedroom Semi-Detached Duplex" },
      { size: "350 SQM", prototype: "4-Bedroom Fully Detached Duplex" },
      { size: "450 SQM", prototype: "5-Bedroom Fully Detached + BQ" },
      { size: "600 SQM", prototype: "6-Bedroom Luxury Duplex" },
      { size: "1,000 SQM", prototype: "6 Units of 2/3-Bedroom Apartments" },
    ],
    highlights: [
      "Planned asphalt roads, 24hr security & streetlights",
      "Power supply, underground drainage & drinking water",
    ],
    whatsappText:
      "Hello Peter, please send current pricing and inspection details for Solar City in Apo, Burum West District.",
  },
  {
    name: "Dominion Villa",
    district: "Ketti-Kabusa, Abuja",
    badge: "6–12 Month Payment Plan",
    summary:
      "Accessible residential estate land in Ketti-Kabusa designed for first-time homeowners and smart Abuja land banking.",
    plots: [
      { size: "170 SQM", prototype: "3-Bedroom Semi-Detached Duplex" },
      { size: "250 SQM", prototype: "3-Bedroom Semi-Detached + BQ" },
      { size: "400 SQM", prototype: "4-Bedroom Fully Detached Duplex" },
      { size: "600 SQM", prototype: "5-Bedroom Fully Detached + 2-Bed Duplex" },
    ],
    highlights: [
      "Flexible 6–12 month installment payment plan",
      "Clear documentation & physical allocation support",
    ],
    whatsappText:
      "Hello Peter, I saw Dominion Villa (Ketti-Kabusa) on property360.africa/peter and would like current pricing and the payment plan.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "24/7 Budget & Goal Consultation",
    body: "Share whether you are buying to build, land-bank, or invest from abroad. I match your budget to vetted Abuja corridors with transparent facts.",
  },
  {
    step: "02",
    title: "Physical or Live Video Inspection",
    body: "Walk the estate with me in Abuja—or inspect boundaries, access roads, and landmarks live on WhatsApp or Zoom from the UK, US, Canada, or anywhere in Nigeria.",
  },
  {
    step: "03",
    title: "Title & AGIS / FCDA Verification",
    body: "Review title status, estate documentation, and payment terms upfront before committing a naira. Zero rush, zero hidden conditions.",
  },
  {
    step: "04",
    title: "Documentation & Physical Allocation",
    body: "From official receipts and contract of sale through survey documentation and physical plot allocation, I stay accountable after payment.",
  },
];

const ABUJA_DISTRICTS = [
  "Guzape 2",
  "Apo (Burum West)",
  "Ketti-Kabusa",
  "Gwarinpa",
  "Jabi",
  "Gudu",
  "Maitama",
  "Wuse II",
  "Asokoro",
  "Katampe Extension",
  "Jahi",
  "Life Camp",
  "Lokogoma",
  "Lugbe",
  "Idu",
  "Kuje",
];

const FAQS = [
  {
    q: "How do I verify that land in Abuja is genuine before paying?",
    a: "Every estate I recommend through Property360 Global Limited and Echellons Global Shelters Limited goes through pre-purchase due diligence—including title verification (FCDA/AGIS checks where applicable), physical or live video site inspection, and transparent documentation review before payment.",
  },
  {
    q: "Can Nigerians in the diaspora safely buy Abuja property through Realtor Peter?",
    a: "Yes. I work 24/7 across UK, US, Canadian, and European time zones, providing live video site walkthroughs, trusted family representative tours in Abuja, clear document verification, and milestone updates through physical allocation.",
  },
  {
    q: "What title do CityView Residence Phase 2 and Solar City carry?",
    a: "CityView Residence Phase 2 (Gilmor Yard, Behind FHA Guzape, Guzape 2) carries an FCDA Approved C of O, and Solar City (Apo, Burum West District) carries an FCDA Approved / C of O title. Contact me on WhatsApp for full documentation walkthroughs.",
  },
  {
    q: "Are flexible payment plans available?",
    a: "Yes. Select estates—including Dominion Villa in Ketti-Kabusa—offer flexible 6–12 month installment plans. Reach out on 0813 041 6934 for current schedules and plot availability.",
  },
  {
    q: "Where is your Abuja office located?",
    a: `You can schedule an in-person consultation at our Gwarinpa office: ${GWARINPA_ADDRESS}. We also operate across Abuja with partner offices in Jabi and Gudu.`,
  },
];

const agentJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": `${PAGE_URL}#agent`,
      name: "Realtor Peter — Property360",
      alternateName: "Property360 Global Limited",
      url: PAGE_URL,
      image: `${SITE_URL}/images/peter/realtor-peter-abuja-portrait.jpg`,
      telephone: PHONE_E164,
      priceRange: "₦₦₦",
      description:
        "Trusted realtor and real estate consultant in Abuja, Nigeria (Property360 Global Limited, partnering with Echellons Global Shelters Limited), specializing in verified FCDA C of O land and residential estates across Guzape 2, Apo, Ketti-Kabusa, Gwarinpa, Jabi, and Gudu for local and diaspora buyers.",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Flat 3, Plot No. 64, 2nd Avenue, By Gilmore Junction, Behind H-Medix, Near God's Love Tabernacle International Church, Gwarinpa",
        addressLocality: "Abuja",
        addressRegion: "FCT",
        addressCountry: "NG",
      },
      areaServed: [
        { "@type": "City", name: "Abuja" },
        { "@type": "AdministrativeArea", name: "Guzape 2, Abuja" },
        { "@type": "AdministrativeArea", name: "Apo, Burum West District, Abuja" },
        { "@type": "AdministrativeArea", name: "Ketti-Kabusa, Abuja" },
        { "@type": "AdministrativeArea", name: "Gwarinpa, Abuja" },
        { "@type": "AdministrativeArea", name: "Jabi, Abuja" },
        { "@type": "AdministrativeArea", name: "Gudu, Abuja" },
        { "@type": "Country", name: "Nigeria" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: PHONE_E164,
        contactType: "sales",
        availableLanguage: ["English"],
        areaServed: ["NG", "GB", "US", "CA"],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export default function RealtorPeterPage() {
  return (
    <div className="min-h-screen bg-paper text-foundation-700">
      <Nav />

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pb-16 pt-28 md:pt-36">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <h1 className="font-display text-[clamp(2.35rem,5.2vw,4.1rem)] font-bold leading-[1.03] tracking-[-0.03em] text-foundation-800">
                Own verified land and estates in Abuja — without guesswork.
              </h1>
              <p className="mt-6 max-w-2xl text-[16.5px] leading-[1.65] text-ink-body">
                I&apos;m <strong>Realtor Peter</strong> (Founder,{" "}
                <strong>Property360 Global Limited</strong> &amp; consultant partnering with{" "}
                <strong>Echellons Global Shelters Limited</strong>). Based in{" "}
                <strong>Gwarinpa, Abuja</strong>, I guide families, investors, and Nigerians in
                the diaspora from site inspection and AGIS/FCDA title verification through
                physical allocation.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={WHATSAPP_DEFAULT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-foundation-700 px-6 py-3.5 text-[14px] font-semibold text-paper transition hover:bg-foundation-800"
                >
                  <MessageCircle className="h-4 w-4 text-cryola-300" strokeWidth={2} />
                  Chat on WhatsApp (24/7)
                </a>
                <a
                  href={`tel:${PHONE_E164}`}
                  className="inline-flex items-center gap-2 rounded-full border border-foundation-700/20 bg-surface px-6 py-3.5 text-[14px] font-semibold text-foundation-700 transition hover:border-foundation-700/40 hover:bg-paper-deep"
                >
                  <Phone className="h-4 w-4" strokeWidth={2} />
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <aside className="overflow-hidden rounded-2xl border border-rule bg-surface shadow-[var(--shadow-card)]">
              <div className="relative aspect-[4/4.2] w-full bg-paper-deep">
                <Image
                  src="/images/peter/realtor-peter-abuja-portrait.jpg"
                  alt="Realtor Peter — Real Estate Consultant in Abuja, Property360 Global Limited"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-2 border-b border-rule pb-4">
                  <div>
                    <p className="font-display text-[20px] font-bold text-foundation-800">
                      Realtor Peter — Property360
                    </p>
                    <p className="mt-0.5 text-[13px] text-ink-muted">
                      Abuja Real Estate Consultant &amp; Agency
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-paper-deep px-3 py-1 text-[12px] font-semibold text-foundation-700">
                    <span className="live-dot h-2 w-2 rounded-full bg-success" />
                    Open 24/7
                  </span>
                </div>

                <dl className="mt-4 space-y-3 text-[13.5px]">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-foundation-700" />
                    <div>
                      <dt className="font-semibold text-foundation-800">Verified Titles First</dt>
                      <dd className="text-ink-muted">
                        FCDA Approved C of O &amp; vetted Abuja estate allocations
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Video className="mt-0.5 h-4 w-4 shrink-0 text-foundation-700" />
                    <div>
                      <dt className="font-semibold text-foundation-800">
                        Physical &amp; Live Virtual Tours
                      </dt>
                      <dd className="text-ink-muted">
                        On-site Abuja inspections &amp; live WhatsApp/Zoom diaspora tours
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-foundation-700" />
                    <div>
                      <dt className="font-semibold text-foundation-800">Gwarinpa, Abuja Office</dt>
                      <dd className="text-ink-muted">
                        2nd Avenue, By Gilmore Junction, Behind H-Medix, Gwarinpa
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </section>

        {/* Flagship Estates */}
        <section
          id="estates"
          className="border-t border-rule bg-surface/65 py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h2 className="font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-foundation-800">
                  Featured verified estates in Abuja
                </h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-[1.6] text-ink-muted">
                  Direct advisory on high-growth Abuja estates with transparent plot options,
                  guided inspections, and clear allocation paths. Message on WhatsApp for
                  today&apos;s verified price list and current availability.
                </p>
              </div>
              <a
                href={WHATSAPP_DEFAULT}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-foundation-700 underline decoration-cryola-500 underline-offset-4 hover:text-foundation-900"
              >
                Request full Abuja price sheet
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {ESTATES.map((estate) => {
                const estateWa = `${WHATSAPP_BASE}?text=${encodeURIComponent(
                  estate.whatsappText
                )}`;
                return (
                  <article
                    key={estate.name}
                    className="flex flex-col justify-between rounded-2xl border border-rule bg-surface p-7 shadow-[var(--shadow-card)]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-paper-deep px-3 py-1 text-[12px] font-semibold text-foundation-700">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          {estate.badge}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-[24px] font-bold leading-[1.15] text-foundation-800">
                        {estate.name}
                      </h3>
                      <p className="mt-1.5 flex items-start gap-1.5 text-[13px] font-medium text-ink-muted">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-foundation-700" />
                        {estate.district}
                      </p>
                      <p className="mt-4 text-[14px] leading-[1.6] text-ink-body">
                        {estate.summary}
                      </p>

                      <div className="mt-5 border-t border-rule pt-4">
                        <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                          Available Plot Sizes &amp; Prototypes
                        </p>
                        <ul className="mt-2.5 space-y-2 text-[13px]">
                          {estate.plots.map((plot) => (
                            <li
                              key={plot.size}
                              className="flex items-baseline justify-between gap-3 border-b border-rule/60 pb-1.5 last:border-b-0 last:pb-0"
                            >
                              <span className="tabular shrink-0 whitespace-nowrap font-semibold text-foundation-800">
                                {plot.size}
                              </span>
                              <span className="text-right text-ink-muted">{plot.prototype}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <ul className="mt-5 space-y-2 border-t border-rule pt-4 text-[13px] text-ink-body">
                        {estate.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-foundation-700" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-2">
                      <a
                        href={estateWa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-foundation-700 px-5 py-3 text-[13.5px] font-semibold text-paper transition hover:bg-foundation-800"
                      >
                        Request Current Price &amp; Tour
                        <ArrowUpRight className="h-4 w-4 text-cryola-300" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4-Step Process */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-foundation-800">
              A transparent 4-step path from inquiry to allocation
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-ink-muted">
              Whether you live in Abuja, Lagos, Port Harcourt, or abroad, every purchase follows
              the same verifiable sequence.
            </p>
          </div>

          <div className="mt-12 grid border-y border-foundation-700/15 md:grid-cols-2">
            {STEPS.map((item) => (
              <article
                key={item.step}
                className="border-b border-foundation-700/15 py-8 md:px-9 md:[&:nth-child(odd)]:border-r md:[&:nth-last-child(-n+2)]:border-b-0 md:[&:nth-child(odd)]:pl-0"
              >
                <span className="tabular font-mono text-[12px] font-semibold tracking-[0.14em] text-foundation-700">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-[21px] font-bold text-foundation-800">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-ink-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Abuja Districts & Diaspora Band */}
        <section className="bg-foundation-700 py-20 text-paper">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <h2 className="font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-paper">
                  Serving Abuja, nationwide Nigeria, and the diaspora
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.65] text-foundation-100">
                  From primary offices in Gwarinpa (with partner presence in Jabi and Gudu), I
                  help local professionals, corporate groups, and Nigerians in the UK, US,
                  Canada, and Europe acquire verified property across Abuja&apos;s strongest
                  districts.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={WHATSAPP_DEFAULT}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-cryola-300 px-6 py-3 text-[13.5px] font-semibold text-foundation-900 transition hover:bg-cryola-400"
                  >
                    <Globe2 className="h-4 w-4" />
                    Book a Diaspora Video Tour
                  </a>
                </div>
              </div>

              <div className="space-y-6">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-paper/15 bg-foundation-800">
                  <Image
                    src="/images/peter/realtor-peter-executive-advisory.jpg"
                    alt="Realtor Peter — Executive Real Estate Advisory for Abuja and Diaspora Investors"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {ABUJA_DISTRICTS.map((district) => (
                    <span
                      key={district}
                      className="rounded-full border border-paper/20 bg-foundation-600/80 px-4 py-2 text-[13px] font-medium text-paper"
                    >
                      {district}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-4xl px-6 py-20">
          <h2 className="font-display text-[clamp(1.85rem,3.6vw,2.6rem)] font-bold leading-[1.1] tracking-[-0.025em] text-foundation-800">
            Frequently asked questions
          </h2>
          <div className="mt-8 divide-y divide-rule border-y border-rule">
            {FAQS.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="-mx-2 flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-2 py-1 text-[16px] font-semibold text-foundation-800">
                  <span>{item.q}</span>
                  <span className="shrink-0 font-mono text-[18px] text-foundation-700 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl text-[14.5px] leading-[1.65] text-ink-muted">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Gwarinpa Office & Exact NAP */}
        <section className="border-t border-rule bg-surface/75 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.025em] text-foundation-800">
                  Visit our Gwarinpa, Abuja office or reach me 24/7
                </h2>
                <p className="mt-3 max-w-xl text-[15px] leading-[1.6] text-ink-muted">
                  Prefer an in-person consultation before heading to site? Schedule a visit at
                  our Gwarinpa office or connect directly on WhatsApp anytime.
                </p>

                <dl className="mt-7 space-y-4 text-[14.5px]">
                  <div className="flex items-start gap-3">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-foundation-700" />
                    <div>
                      <dt className="font-semibold text-foundation-800">Business Name</dt>
                      <dd className="text-ink-body">
                        Realtor Peter — Property360 (Property360 Global Limited)
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-foundation-700" />
                    <div>
                      <dt className="font-semibold text-foundation-800">Abuja Office Address</dt>
                      <dd className="text-ink-body">{GWARINPA_ADDRESS}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-foundation-700" />
                    <div>
                      <dt className="font-semibold text-foundation-800">Phone &amp; WhatsApp</dt>
                      <dd className="text-ink-body">
                        <a
                          href={`tel:${PHONE_E164}`}
                          className="font-semibold text-foundation-800 underline decoration-cryola-500 underline-offset-4"
                        >
                          {PHONE_DISPLAY}
                        </a>{" "}
                        ({PHONE_E164})
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-foundation-700" />
                    <div>
                      <dt className="font-semibold text-foundation-800">Hours</dt>
                      <dd className="text-ink-body">Open 24 hours, Monday – Sunday</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-rule bg-paper p-8">
                <h3 className="font-display text-[22px] font-bold text-foundation-800">
                  Ready to inspect verified Abuja land?
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-ink-muted">
                  Send a quick message on WhatsApp with your preferred estate (Guzape 2, Apo,
                  or Ketti-Kabusa) and whether you want a physical tour or live video
                  walkthrough.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={WHATSAPP_DEFAULT}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-foundation-700 px-6 py-3.5 text-[14px] font-semibold text-paper transition hover:bg-foundation-800"
                  >
                    <MessageCircle className="h-4 w-4 text-cryola-300" />
                    Message Realtor Peter on WhatsApp
                  </a>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=2nd+Avenue+Gilmore+Junction+H-Medix+Gwarinpa+Abuja"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-foundation-700/20 bg-surface px-6 py-3 text-[13.5px] font-semibold text-foundation-700 transition hover:bg-paper-deep"
                  >
                    <MapPin className="h-4 w-4" />
                    Get Directions to Gwarinpa Office
                  </a>
                  <Link
                    href="/listings/in/abuja"
                    className="mt-1 text-center text-[13px] font-medium text-ink-muted underline decoration-rule-strong underline-offset-4 hover:text-foundation-800"
                  >
                    Browse Property360 Abuja Marketplace →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(agentJsonLd) }}
      />
    </div>
  );
}
