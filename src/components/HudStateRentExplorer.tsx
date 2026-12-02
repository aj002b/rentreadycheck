"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { getStateRentPageByCode } from "@/lib/hudStateMetros";
import {
  type AffordabilityRule,
  type BedroomCount,
  bedroomLabel,
  getStateFmr,
  HUD_FMR_CSV_PATH,
  HUD_FMR_FISCAL_YEAR,
  hudStateRents,
  incomeNeededForFmr,
  usNationalHudFmr,
  type UsRegion,
} from "@/lib/hudStateRents";
import {
  annualGrossIncome,
  estimateUsTakeHomeMonthly,
  formatHourly,
  formatUSD,
} from "@/lib/incomeRent";

type SortKey = "name" | "fmr" | "annual" | "hourly" | "leftover";
type SortDir = "asc" | "desc";
type PayInputMode = "yearly" | "hourly";

const bedroomOptions: Array<{ value: BedroomCount; label: string }> = [
  { value: 0, label: "Studio" },
  { value: 1, label: "1-Bed" },
  { value: 2, label: "2-Bed" },
  { value: 3, label: "3-Bed" },
];

const regionOptions: Array<"All" | UsRegion> = [
  "All",
  "Midwest",
  "Northeast",
  "South",
  "West",
];

function formatNumberInput(raw: string): string {
  const cleaned = raw.replace(/[^0-9.]/g, "");
  if (!cleaned) return "";
  const [intPart, decPart] = cleaned.split(".");
  const formattedInt = intPart ? Number(intPart).toLocaleString("en-US") : "0";
  return decPart !== undefined ? `${formattedInt}.${decPart.slice(0, 2)}` : formattedInt;
}

function parseNumberInput(raw: string): number {
  const n = Number(raw.replace(/,/g, "").trim());
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function HudStateRentExplorer() {
  const [bedrooms, setBedrooms] = useState<BedroomCount>(1);
  const [rule, setRule] = useState<AffordabilityRule>("3x");
  const [region, setRegion] = useState<"All" | UsRegion>("All");
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("fmr");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const [payMode, setPayMode] = useState<PayInputMode>("yearly");
  const [incomeInput, setIncomeInput] = useState("");
  const [affordableOnly, setAffordableOnly] = useState(false);

  const userAnnual = useMemo(() => {
    const val = parseNumberInput(incomeInput);
    if (!val) return 0;
    return annualGrossIncome({ payType: payMode, amount: val });
  }, [incomeInput, payMode]);

  const userMaxRent = useMemo(() => {
    if (!userAnnual) return 0;
    const monthly = userAnnual / 12;
    return rule === "30%" ? monthly * 0.3 : monthly / 3;
  }, [userAnnual, rule]);

  const allEnriched = useMemo(() => {
    return hudStateRents.map((state) => {
      const fmr = getStateFmr(state, bedrooms);
      const needed = incomeNeededForFmr(fmr, rule);
      const takeHomeAtNeeded = estimateUsTakeHomeMonthly(needed.annual);
      const leftover = Math.max(0, takeHomeAtNeeded - fmr);
      const fits = userMaxRent > 0 ? fmr <= userMaxRent : null;
      return {
        state,
        fmr,
        annual: needed.annual,
        hourly: needed.hourly,
        leftover,
        fits,
      };
    });
  }, [bedrooms, rule, userMaxRent]);

  const summary = useMemo(() => {
    const sortedByFmr = [...allEnriched].sort((a, b) => a.fmr - b.fmr);
    const cheapest = sortedByFmr[0];
    const priciest = sortedByFmr[sortedByFmr.length - 1];
    const natFmr = getStateFmr(usNationalHudFmr, bedrooms);
    const natNeeded = incomeNeededForFmr(natFmr, rule);
    const affordableCount = userMaxRent > 0 ? allEnriched.filter((r) => r.fits).length : null;
    return { cheapest, priciest, natFmr, natNeeded, affordableCount };
  }, [allEnriched, bedrooms, rule, userMaxRent]);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = allEnriched.filter((row) => {
      if (region !== "All" && row.state.region !== region) return false;
      if (affordableOnly && userMaxRent > 0 && !row.fits) return false;
      if (q) {
        const hay = `${row.state.name} ${row.state.code} ${row.state.highestAreaName} ${row.state.lowestAreaName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const dir = sortDir === "asc" ? 1 : -1;
    return filtered.sort((a, b) => {
      if (sortKey === "name") return a.state.name.localeCompare(b.state.name) * dir;
      if (sortKey === "fmr") return (a.fmr - b.fmr) * dir;
      if (sortKey === "annual") return (a.annual - b.annual) * dir;
      if (sortKey === "hourly") return (a.hourly - b.hourly) * dir;
      return (a.leftover - b.leftover) * dir;
    });
  }, [allEnriched, region, affordableOnly, userMaxRent, search, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "name" ? "asc" : "asc");
    }
  }

  function handlePayModeSwitch(next: PayInputMode) {
    if (next === payMode) return;
    const current = parseNumberInput(incomeInput);
    if (current > 0) {
      if (next === "hourly") {
        setIncomeInput((current / 2080).toFixed(2));
      } else {
        setIncomeInput(Math.round(current * 2080).toLocaleString("en-US"));
      }
    }
    setPayMode(next);
  }

  const ruleShortLabel = rule === "30%" ? "30% guideline" : "3x rent rule";
  const currentBedroomLabel = bedroomLabel(bedrooms);

  return (
    <div className="space-y-6">
      {/* Live KPI cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-rule bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            US avg {currentBedroomLabel} FMR
          </p>
          <p className="mt-1.5 text-2xl font-extrabold text-ink [font-variant-numeric:tabular-nums]">
            {formatUSD(summary.natFmr)}
            <span className="text-sm font-medium text-muted"> /mo</span>
          </p>
          <p className="mt-1 text-xs text-muted [font-variant-numeric:tabular-nums]">
            {formatUSD(summary.natNeeded.annual)}/yr ({formatHourly(summary.natNeeded.hourly)}/hr) at {rule}
          </p>
        </div>

        <div className="rounded-xl border border-rule bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Most affordable state
          </p>
          <p className="mt-1.5 text-2xl font-extrabold text-ink [font-variant-numeric:tabular-nums]">
            {summary.cheapest.state.name}
          </p>
          <p className="mt-1 text-xs text-muted [font-variant-numeric:tabular-nums]">
            {formatUSD(summary.cheapest.fmr)}/mo · {formatUSD(summary.cheapest.annual)}/yr ({formatHourly(summary.cheapest.hourly)}/hr)
          </p>
        </div>

        <div className="rounded-xl border border-rule bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Most expensive state / D.C.
          </p>
          <p className="mt-1.5 text-2xl font-extrabold text-ink [font-variant-numeric:tabular-nums]">
            {summary.priciest.state.code === "DC" ? "Washington, D.C." : summary.priciest.state.name}
          </p>
          <p className="mt-1 text-xs text-muted [font-variant-numeric:tabular-nums]">
            {formatUSD(summary.priciest.fmr)}/mo · {formatUSD(summary.priciest.annual)}/yr ({formatHourly(summary.priciest.hourly)}/hr)
          </p>
        </div>

        <div className="rounded-xl border border-rule bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            High-to-low spread
          </p>
          <p className="mt-1.5 text-2xl font-extrabold text-ink [font-variant-numeric:tabular-nums]">
            {(summary.priciest.fmr / summary.cheapest.fmr).toFixed(1)}×
          </p>
          <p className="mt-1 text-xs text-muted [font-variant-numeric:tabular-nums]">
            {formatUSD(summary.priciest.fmr - summary.cheapest.fmr)}/mo difference across states
          </p>
        </div>
      </div>

      {/* Controls Card */}
      <div className="form-card space-y-5 p-5 sm:p-6">
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Bedroom selector */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wide text-muted">
              Apartment size
            </span>
            <div className="mt-2 grid grid-cols-4 gap-1.5 rounded-xl bg-paper p-1" role="group" aria-label="Select bedroom size">
              {bedroomOptions.map((opt) => {
                const active = bedrooms === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setBedrooms(opt.value)}
                    aria-pressed={active}
                    className={`rounded-lg px-2 py-2 text-sm font-semibold transition ${
                      active
                        ? "bg-white text-ink shadow-sm ring-1 ring-rule"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rule selector */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wide text-muted">
              Income benchmark
            </span>
            <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-xl bg-paper p-1" role="group" aria-label="Select affordability rule">
              {[
                { value: "3x" as const, label: "3x rent rule (33.3%)" },
                { value: "30%" as const, label: "30% HUD guideline" },
              ].map((opt) => {
                const active = rule === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setRule(opt.value)}
                    aria-pressed={active}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                      active
                        ? "bg-white text-ink shadow-sm ring-1 ring-rule"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Compare your income */}
        <div className="rounded-xl border border-rule bg-paper p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="compare-income-input" className="text-sm font-bold text-ink">
                  Compare your gross income against all 50 states + D.C.
                </label>
                <div className="inline-flex rounded-lg border border-rule bg-white p-0.5 text-xs font-semibold" role="group" aria-label="Income pay frequency">
                  <button
                    type="button"
                    onClick={() => handlePayModeSwitch("yearly")}
                    aria-pressed={payMode === "yearly"}
                    className={`rounded-md px-2.5 py-1 transition ${
                      payMode === "yearly" ? "bg-accent text-white" : "text-muted hover:text-ink"
                    }`}
                  >
                    Yearly
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePayModeSwitch("hourly")}
                    aria-pressed={payMode === "hourly"}
                    className={`rounded-md px-2.5 py-1 transition ${
                      payMode === "hourly" ? "bg-accent text-white" : "text-muted hover:text-ink"
                    }`}
                  >
                    Hourly
                  </button>
                </div>
              </div>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted">
                    $
                  </span>
                  <input
                    id="compare-income-input"
                    type="text"
                    inputMode="decimal"
                    value={incomeInput}
                    onChange={(e) => setIncomeInput(formatNumberInput(e.target.value))}
                    placeholder={payMode === "yearly" ? "e.g. 55,000" : "e.g. 25"}
                    className="w-full rounded-xl border border-rule bg-white py-2.5 pl-8 pr-16 text-base font-semibold text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15"
                  />
                  <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted">
                    {payMode === "yearly" ? "/ year" : "/ hour"}
                  </span>
                </div>
                {incomeInput ? (
                  <button
                    type="button"
                    onClick={() => {
                      setIncomeInput("");
                      setAffordableOnly(false);
                    }}
                    className="rounded-xl border border-rule bg-white px-3.5 py-2.5 text-sm font-semibold text-muted transition hover:border-ink/30 hover:text-ink"
                  >
                    Clear
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          {summary.affordableCount !== null ? (
            <div className="mt-3 flex flex-col gap-2 rounded-lg bg-white p-3.5 text-sm ring-1 ring-rule sm:flex-row sm:items-center sm:justify-between">
              <p className="text-ink-2">
                At <strong className="text-ink">{formatUSD(userAnnual)}/yr</strong> (up to{" "}
                <strong className="text-ink">{formatUSD(userMaxRent)}/mo</strong> under the {ruleShortLabel}), your income meets the statewide {HUD_FMR_FISCAL_YEAR} HUD {currentBedroomLabel} Fair Market Rent in{" "}
                <strong className="text-accent">
                  {summary.affordableCount} of 51
                </strong>{" "}
                US states + D.C.
              </p>
              <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 text-xs font-semibold text-ink">
                <input
                  type="checkbox"
                  checked={affordableOnly}
                  onChange={(e) => setAffordableOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-rule text-accent accent-accent"
                />
                Show fitting states only
              </label>
            </div>
          ) : (
            <p className="mt-2 text-xs text-muted">
              Optional — enter your salary or hourly wage to see which states fit your budget (everything stays in your browser).
            </p>
          )}
        </div>

        {/* Search, Region filters, CSV download */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by US region">
            {regionOptions.map((item) => {
              const active = region === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRegion(item)}
                  aria-pressed={active}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-ink text-white"
                      : "border border-rule bg-white text-muted hover:border-ink/30 hover:text-ink"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search state or metro…"
              aria-label="Search state or metro"
              className="w-full rounded-xl border border-rule bg-white px-3.5 py-2 text-sm text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15 sm:w-60"
            />
            <a
              href={HUD_FMR_CSV_PATH}
              download
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-rule bg-white px-3.5 py-2 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 2.5v7.5m0 0l-3-3m3 3l3-3M2.5 12.5h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Download CSV
            </a>
          </div>
        </div>
      </div>

      {/* Full semantic 51-state table */}
      <div className="overflow-x-auto rounded-xl border border-rule bg-white">
        <table className="w-full text-left text-[13px] sm:text-sm">
          <caption className="sr-only">
            {HUD_FMR_FISCAL_YEAR} HUD Fair Market Rents and required income for a {currentBedroomLabel} across all 50 US states and Washington, D.C.
          </caption>
          <thead className="bg-paper text-muted">
            <tr>
              <th
                scope="col"
                aria-sort={sortKey === "name" ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
                className="px-3 py-3 font-semibold sm:px-4"
              >
                <button
                  type="button"
                  onClick={() => toggleSort("name")}
                  className="inline-flex items-center gap-1 font-semibold hover:text-ink"
                >
                  State {sortKey === "name" ? (sortDir === "asc" ? "↑" : "↓") : ""}
                </button>
              </th>
              <th
                scope="col"
                aria-sort={sortKey === "fmr" ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
                className="whitespace-nowrap px-3 py-3 text-right font-semibold sm:px-4"
              >
                <button
                  type="button"
                  onClick={() => toggleSort("fmr")}
                  className="inline-flex items-center gap-1 font-semibold hover:text-ink"
                >
                  HUD FMR/mo {sortKey === "fmr" ? (sortDir === "asc" ? "↑" : "↓") : ""}
                </button>
              </th>
              <th
                scope="col"
                aria-sort={sortKey === "annual" ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
                className="whitespace-nowrap px-3 py-3 text-right font-semibold sm:px-4"
              >
                <button
                  type="button"
                  onClick={() => toggleSort("annual")}
                  className="inline-flex items-center gap-1 font-semibold hover:text-ink"
                >
                  Income ({rule}) {sortKey === "annual" ? (sortDir === "asc" ? "↑" : "↓") : ""}
                </button>
              </th>
              <th
                scope="col"
                aria-sort={sortKey === "hourly" ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
                className="whitespace-nowrap px-3 py-3 text-right font-semibold sm:px-4"
              >
                <button
                  type="button"
                  onClick={() => toggleSort("hourly")}
                  className="inline-flex items-center gap-1 font-semibold hover:text-ink"
                >
                  Hourly (40h) {sortKey === "hourly" ? (sortDir === "asc" ? "↑" : "↓") : ""}
                </button>
              </th>
              <th
                scope="col"
                aria-sort={sortKey === "leftover" ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
                className="hidden whitespace-nowrap px-3 py-3 text-right font-semibold md:table-cell sm:px-4"
              >
                <button
                  type="button"
                  onClick={() => toggleSort("leftover")}
                  className="inline-flex items-center gap-1 font-semibold hover:text-ink"
                >
                  Est. left/mo* {sortKey === "leftover" ? (sortDir === "asc" ? "↑" : "↓") : ""}
                </button>
              </th>
              {userMaxRent > 0 ? (
                <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-semibold sm:px-4">
                  Your budget
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-rule [font-variant-numeric:tabular-nums]">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={userMaxRent > 0 ? 6 : 5} className="px-4 py-8 text-center text-muted">
                  No states match your current filters. Clear the search or region filter to view all 51 jurisdictions.
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const stateGuide = getStateRentPageByCode(row.state.code);
                return (
                <tr key={row.state.code} className="hover:bg-paper/60">
                  <th scope="row" className="px-3 py-3 font-semibold text-ink sm:px-4">
                    <div className="flex items-baseline gap-1.5">
                      {stateGuide ? (
                        <Link
                          href={`/${stateGuide.routeSlug}/`}
                          className="text-accent hover:underline"
                        >
                          {row.state.name}
                        </Link>
                      ) : (
                        <span>{row.state.name}</span>
                      )}
                      <span className="text-xs font-medium text-muted">{row.state.code}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-normal text-muted">
                      Top 1-BR area: {row.state.highestAreaName} ({formatUSD(row.state.highestArea1Br)})
                    </p>
                  </th>
                  <td className="whitespace-nowrap px-3 py-3 text-right font-bold text-ink sm:px-4">
                    {formatUSD(row.fmr)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-right text-ink-2 sm:px-4">
                    {formatUSD(row.annual)}/yr
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-right text-ink-2 sm:px-4">
                    {formatHourly(row.hourly)}/hr
                  </td>
                  <td className="hidden whitespace-nowrap px-3 py-3 text-right text-muted md:table-cell sm:px-4">
                    {formatUSD(row.leftover)}
                  </td>
                  {userMaxRent > 0 ? (
                    <td className="whitespace-nowrap px-3 py-3 text-right sm:px-4">
                      {row.fits ? (
                        <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                          Fits budget
                        </span>
                      ) : (
                        <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
                          +{formatUSD(row.fmr - userMaxRent)}/mo
                        </span>
                      )}
                    </td>
                  ) : null}
                </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <p className="text-xs leading-5 text-muted">
        * <strong>Est. left/mo</strong> is an illustrative monthly remainder if you earn the exact {rule} gross income for that state, pay 2026 single-filer federal income tax + 7.65% FICA (before state tax or benefits), and pay the statewide {HUD_FMR_FISCAL_YEAR} HUD {currentBedroomLabel} FMR. Showing {rows.length} of 51 jurisdictions.
      </p>
    </div>
  );
}
