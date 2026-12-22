"use client";

import { useMemo, useState } from "react";

function formatNgn(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return "₦0";
  return `₦${Math.round(value).toLocaleString("en-NG")}`;
}

export function RentAffordabilityCalculator() {
  const [monthlyIncome, setMonthlyIncome] = useState("450000");
  const [annualRent, setAnnualRent] = useState("1200000");
  const [annualServiceCharge, setAnnualServiceCharge] = useState("180000");
  const [monthlyUtilities, setMonthlyUtilities] = useState("45000");
  const [monthsToSave, setMonthsToSave] = useState("12");

  const stats = useMemo(() => {
    const income = Math.max(0, Number(monthlyIncome) || 0);
    const rent = Math.max(0, Number(annualRent) || 0);
    const service = Math.max(0, Number(annualServiceCharge) || 0);
    const utilities = Math.max(0, Number(monthlyUtilities) || 0);
    const months = Math.max(1, Math.min(24, Number(monthsToSave) || 12));

    const annualFixed = rent + service;
    const monthlyRentReserve = annualFixed / months;
    const totalMonthlyHousing = annualFixed / 12 + utilities;
    const totalAnnualHousing = annualFixed + utilities * 12;
    const ratio = income > 0 ? (totalMonthlyHousing / income) * 100 : 0;
    const remainingMonthly = Math.max(0, income - (monthlyRentReserve + utilities));

    let status: { label: string; tone: string; note: string };
    if (income <= 0) {
      status = {
        label: "Enter your monthly income",
        tone: "bg-paper-deep text-foundation-700",
        note: "Add your take-home income to see what share goes to housing.",
      };
    } else if (ratio <= 30) {
      status = {
        label: "Comfortable range (≤ 30%)",
        tone: "bg-cryola-100 text-foundation-800",
        note: "Total monthly housing sits within the widely used 30% affordability guideline, leaving room for transport, food, and emergency savings.",
      };
    } else if (ratio <= 40) {
      status = {
        label: "Stretched budget (30% – 40%)",
        tone: "bg-amber-100 text-amber-950",
        note: "Manageable if your transport and utility costs are predictable, but a sudden power tariff or service-charge increase could tighten cashflow.",
      };
    } else {
      status = {
        label: "High housing burden (> 40%)",
        tone: "bg-red-100 text-red-950",
        note: "More than 40% of monthly income goes to housing. Consider negotiating rent, sharing a flat, or comparing nearby neighbourhoods.",
      };
    }

    return {
      annualFixed,
      monthlyRentReserve,
      totalMonthlyHousing,
      totalAnnualHousing,
      ratio,
      remainingMonthly,
      months,
      status,
    };
  }, [monthlyIncome, annualRent, annualServiceCharge, monthlyUtilities, monthsToSave]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-2xl border border-foundation-700/10 bg-white p-6 md:p-8">
        <h2 className="font-display text-[22px] font-bold text-foundation-700">
          Enter your figures
        </h2>
        <p className="mt-1 text-[13.5px] text-ink-muted">
          Use your actual take-home pay and real quotes from landlords or estates.
        </p>

        <div className="mt-6 space-y-5">
          <Field
            id="income"
            label="Monthly take-home income (₦)"
            value={monthlyIncome}
            onChange={setMonthlyIncome}
            hint="Net monthly salary or average monthly business draw."
          />
          <Field
            id="rent"
            label="Annual rent (₦)"
            value={annualRent}
            onChange={setAnnualRent}
            hint="Base rent for 12 months before service charge."
          />
          <Field
            id="service-charge"
            label="Annual service charge / estate dues (₦)"
            value={annualServiceCharge}
            onChange={setAnnualServiceCharge}
            hint="Security, waste, water, and common-area maintenance (enter 0 if none)."
          />
          <Field
            id="utilities"
            label="Estimated monthly power, diesel & internet (₦)"
            value={monthlyUtilities}
            onChange={setMonthlyUtilities}
            hint="Prepaid meter units, generator fuel/inverter upkeep, and home internet."
          />
          <div>
            <label
              htmlFor="months-to-save"
              className="block text-[13px] font-semibold text-foundation-700"
            >
              Months left before next rent payment ({stats.months} months)
            </label>
            <input
              id="months-to-save"
              type="range"
              min={1}
              max={12}
              value={monthsToSave}
              onChange={(e) => setMonthsToSave(e.target.value)}
              className="mt-2 w-full accent-foundation-700"
            />
            <div className="mt-1 flex justify-between text-[12px] text-ink-muted">
              <span>1 month</span>
              <span>6 months</span>
              <span>12 months</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl bg-foundation-700 p-6 text-paper md:p-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cryola-300">
            Your annual rent plan
          </p>
          <p className="mt-3 font-amount text-[38px] font-extrabold leading-none text-white">
            {formatNgn(stats.monthlyRentReserve)}
            <span className="ml-1.5 text-[15px] font-medium text-paper/70">
              / month to save
            </span>
          </p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-paper/75">
            Set this aside every month for {stats.months}{" "}
            {stats.months === 1 ? "month" : "months"} to cover your{" "}
            {formatNgn(stats.annualFixed)} annual rent and service charge without
            borrowing.
          </p>

          <div className={`mt-6 rounded-xl px-4 py-3 text-[13px] ${stats.status.tone}`}>
            <p className="font-bold">
              {stats.status.label}
              {stats.ratio > 0 ? ` · ${stats.ratio.toFixed(1)}% of income` : ""}
            </p>
            <p className="mt-1 leading-relaxed">{stats.status.note}</p>
          </div>

          <dl className="mt-6 space-y-3 border-t border-paper/15 pt-5 text-[14px]">
            <Row
              label="True monthly housing cost (12-mo avg + utilities)"
              value={formatNgn(stats.totalMonthlyHousing)}
            />
            <Row
              label="Total annual housing spend"
              value={formatNgn(stats.totalAnnualHousing)}
            />
            <Row
              label="Estimated income left each month"
              value={formatNgn(stats.remainingMonthly)}
            />
          </dl>
        </div>

        <p className="mt-6 border-t border-paper/15 pt-4 text-[12px] leading-relaxed text-paper/65">
          Figures are arithmetic estimates based solely on your inputs. Always
          keep a separate buffer for unexpected repairs or tariff changes.
        </p>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] font-semibold text-foundation-700">
        {label}
      </label>
      <input
        id={id}
        type="number"
        min={0}
        step={5000}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-foundation-700/15 bg-paper px-3.5 py-2.5 font-amount text-[15px] text-foundation-700 outline-none focus:border-foundation-700/40"
      />
      <p className="mt-1 text-[12px] text-ink-muted">{hint}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-paper/75">{label}</dt>
      <dd className="font-amount font-semibold text-white">{value}</dd>
    </div>
  );
}
