"use client";

import { useMemo, useState } from "react";

type TenancyType = "weekly" | "monthly" | "quarterly" | "half-yearly" | "yearly" | "fixed";

const TENANCY_RULES: Record<
  TenancyType,
  {
    label: string;
    statutoryPeriod: string;
    monthsBack?: number;
    daysBack?: number;
    summary: string;
  }
> = {
  weekly: {
    label: "Weekly tenancy",
    statutoryPeriod: "7 days' notice",
    daysBack: 7,
    summary:
      "In the absence of a written agreement stating otherwise, a weekly periodic tenancy typically requires at least 7 days' notice to quit.",
  },
  monthly: {
    label: "Monthly tenancy",
    statutoryPeriod: "1 month's notice",
    monthsBack: 1,
    summary:
      "A monthly periodic tenancy generally requires at least 1 full calendar month's notice to quit unless the signed agreement specifies a different period.",
  },
  quarterly: {
    label: "Quarterly tenancy",
    statutoryPeriod: "3 months' notice",
    monthsBack: 3,
    summary:
      "A quarterly periodic tenancy generally requires 3 months' notice to quit under standard Nigerian recovery-of-premises statutes.",
  },
  "half-yearly": {
    label: "Half-yearly tenancy",
    statutoryPeriod: "3 months' notice",
    monthsBack: 3,
    summary:
      "A half-yearly periodic tenancy typically requires 3 months' notice to quit where the agreement does not specify another period.",
  },
  yearly: {
    label: "Yearly tenancy",
    statutoryPeriod: "6 months' notice",
    monthsBack: 6,
    summary:
      "Under the Lagos State Tenancy Law 2011 and most Nigerian state Recovery of Premises Laws, a yearly periodic tenant is entitled to 6 months' notice to quit unless expressly agreed otherwise.",
  },
  fixed: {
    label: "Fixed-term tenancy (definite end date)",
    statutoryPeriod: "Expires by effluxion of time (no quit notice required)",
    daysBack: 0,
    summary:
      "A strictly fixed-term tenancy expires automatically on the agreed end date without a Notice to Quit, though a 7-day Notice of Owner's Intention to Recover Possession is still required before going to court.",
  },
};

function formatDate(d: Date): string {
  return d.toLocaleDateString("en-NG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function QuitNoticeCalculator() {
  const [tenancyType, setTenancyType] = useState<TenancyType>("yearly");
  const [expiryDate, setExpiryDate] = useState("2027-06-30");

  const result = useMemo(() => {
    const rule = TENANCY_RULES[tenancyType];
    const parsed = new Date(`${expiryDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) {
      return { rule, valid: false as const };
    }

    const latestServe = new Date(parsed);
    if (rule.monthsBack) {
      const expiryDay = latestServe.getDate();
      latestServe.setDate(1);
      latestServe.setMonth(latestServe.getMonth() - rule.monthsBack);
      const lastDayOfMonth = new Date(
        latestServe.getFullYear(),
        latestServe.getMonth() + 1,
        0,
      ).getDate();
      latestServe.setDate(Math.min(expiryDay, lastDayOfMonth));
    } else if (rule.daysBack) {
      latestServe.setDate(latestServe.getDate() - rule.daysBack);
    }

    const sevenDayStart = new Date(parsed);
    sevenDayStart.setDate(sevenDayStart.getDate() + 1);

    const earliestCourt = new Date(sevenDayStart);
    earliestCourt.setDate(earliestCourt.getDate() + 7);

    return {
      rule,
      valid: true as const,
      expiryLabel: formatDate(parsed),
      latestServeLabel: formatDate(latestServe),
      sevenDayStartLabel: formatDate(sevenDayStart),
      earliestCourtLabel: formatDate(earliestCourt),
    };
  }, [tenancyType, expiryDate]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-2xl border border-foundation-700/10 bg-white p-6 md:p-8">
        <h2 className="font-display text-[22px] font-bold text-foundation-700">
          Tenancy details
        </h2>
        <p className="mt-1 text-[13.5px] text-ink-muted">
          Select the tenancy period and the current rent expiry date to see
          typical statutory notice milestones.
        </p>

        <div className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="tenancy-type"
              className="block text-[13px] font-semibold text-foundation-700"
            >
              Type of tenancy
            </label>
            <select
              id="tenancy-type"
              value={tenancyType}
              onChange={(e) => setTenancyType(e.target.value as TenancyType)}
              className="mt-1.5 w-full rounded-xl border border-foundation-700/15 bg-paper px-3.5 py-2.5 text-[14.5px] text-foundation-700 outline-none focus:border-foundation-700/40"
            >
              {Object.entries(TENANCY_RULES).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="expiry-date"
              className="block text-[13px] font-semibold text-foundation-700"
            >
              Current rent period end date
            </label>
            <input
              id="expiry-date"
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-foundation-700/15 bg-paper px-3.5 py-2.5 text-[14.5px] text-foundation-700 outline-none focus:border-foundation-700/40"
            />
            <p className="mt-1 text-[12px] text-ink-muted">
              The final day of the current paid rent cycle (e.g. 30 June).
            </p>
          </div>

          <div className="rounded-xl bg-paper-deep/60 p-4 text-[13px] leading-relaxed text-foundation-700">
            <p className="font-semibold">Check your written agreement first</p>
            <p className="mt-1 text-ink-muted">
              Where a signed tenancy agreement expressly states a shorter or
              longer notice period, Nigerian courts generally enforce the agreed
              clause first. Statutory defaults apply when the agreement is silent.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl bg-foundation-700 p-6 text-paper md:p-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cryola-300">
            Statutory baseline
          </p>
          <p className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white">
            {result.rule.statutoryPeriod}
          </p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-paper/80">
            {result.rule.summary}
          </p>

          {result.valid && (
            <ol className="mt-6 space-y-3 border-t border-paper/15 pt-5 text-[14px]">
              {tenancyType !== "fixed" && (
                <li className="flex items-start justify-between gap-4">
                  <span className="text-paper/75">
                    1. Latest date to serve Notice to Quit
                  </span>
                  <span className="font-semibold text-cryola-300 text-right">
                    {result.latestServeLabel}
                  </span>
                </li>
              )}
              <li className="flex items-start justify-between gap-4">
                <span className="text-paper/75">
                  {tenancyType === "fixed" ? "1." : "2."} Tenancy expiry date
                </span>
                <span className="font-semibold text-white text-right">
                  {result.expiryLabel}
                </span>
              </li>
              <li className="flex items-start justify-between gap-4">
                <span className="text-paper/75">
                  {tenancyType === "fixed" ? "2." : "3."} Earliest 7-day Notice
                  of Intention to Recover Possession
                </span>
                <span className="font-semibold text-white text-right">
                  {result.sevenDayStartLabel}
                </span>
              </li>
              <li className="flex items-start justify-between gap-4">
                <span className="text-paper/75">
                  {tenancyType === "fixed" ? "3." : "4."} Earliest court filing
                  window (after 7 clear days)
                </span>
                <span className="font-semibold text-white text-right">
                  {result.earliestCourtLabel}
                </span>
              </li>
            </ol>
          )}
        </div>

        <p className="mt-6 border-t border-paper/15 pt-4 text-[12px] leading-relaxed text-paper/65">
          General educational reference only — not legal advice. Specific
          exceptions (such as Lagos State&apos;s designated high-brow areas or
          arrears-based notices) require advice from a qualified Nigerian
          lawyer.
        </p>
      </div>
    </div>
  );
}
