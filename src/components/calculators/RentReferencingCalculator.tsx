"use client";

import Link from "next/link";
import { AdPlaceholder } from "@/components/AdPlaceholder";
import {
  CalculatorLayout,
  FormSection,
  HowEstimateWorks,
} from "@/components/CalculatorLayout";
import { InputField } from "@/components/InputField";
import { AnimatedStatCard } from "@/components/Motion";
import { ResultCard } from "@/components/ResultCard";
import { SelectField } from "@/components/SelectField";
import { useCalculatorResultTracking } from "@/lib/analytics";
import {
  calculateIncomeMultiple,
  calculateMonthlyIncomeFromAnnualIncome,
  calculateRentToIncomePercentage,
  formatCurrencyByCountry,
  formatPercentage,
  getCountryAffordabilityResult,
  hasNegativeValue,
  normalizeRentToMonthly,
  safeNumber,
} from "@/lib/calculations";
import { defaultCountryCode, getCountryConfig } from "@/lib/countries";
import { getStateRentPageByCode } from "@/lib/hudStateMetros";
import { HUD_FMR_FISCAL_YEAR, hudStateRents } from "@/lib/hudStateRents";
import { estimateStateTakeHomeBreakdown } from "@/lib/usStateTaxes";
import { useEffect, useState } from "react";

const stateOptions = [
  { value: "", label: "All US (federal tax + FICA only)" },
  ...hudStateRents.map((s) => ({
    value: s.code,
    label: `${s.name} (${s.code})`,
  })),
];

function Stat({ label, value }: { label: string; value: string }) {
  return <AnimatedStatCard label={label} value={value} />;
}

export function RentReferencingCalculator({
  initialRent = "",
  initialState = "",
}: {
  initialRent?: string;
  initialState?: string;
}) {
  const defaultRent = initialRent || "1800";
  const defaultIncome = initialRent
    ? String(Math.round(safeNumber(initialRent) * 36))
    : "68000";

  const [rentAmount, setRentAmount] = useState(defaultRent);
  const [selectedState, setSelectedState] = useState(initialState.toUpperCase());
  const [incomes, setIncomes] = useState<string[]>([defaultIncome]);
  const [debtPayments, setDebtPayments] = useState("");
  const [hasSupportPerson, setHasSupportPerson] = useState<"no" | "yes">("no");
  const [supportPersonIncome, setSupportPersonIncome] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryRent = params.get("rent");
    const queryIncome = params.get("income");
    const queryState = params.get("state")?.toUpperCase();
    let cancelled = false;

    window.setTimeout(() => {
      if (cancelled) return;
      if (queryRent && safeNumber(queryRent) >= 0) {
        setRentAmount(queryRent);
      }
      if (queryIncome && safeNumber(queryIncome) >= 0) {
        setIncomes([queryIncome]);
      }
      if (queryState && hudStateRents.some((s) => s.code === queryState)) {
        setSelectedState(queryState);
      }
    }, 0);

    return () => {
      cancelled = true;
    };
  }, []);

  const country = getCountryConfig(defaultCountryCode);
  const rent = safeNumber(rentAmount);
  const monthlyRent = normalizeRentToMonthly(rent, "monthly");
  const applicantIncomes = incomes.map(safeNumber);
  const combinedIncome = applicantIncomes.reduce((sum, income) => sum + income, 0);
  const hasCoSigner = hasSupportPerson === "yes";
  const supportIncome = hasCoSigner ? safeNumber(supportPersonIncome) : 0;
  const monthlyDebt = safeNumber(debtPayments);
  const grossMonthlyIncome = calculateMonthlyIncomeFromAnnualIncome(combinedIncome);

  const taxBreakdown = estimateStateTakeHomeBreakdown(
    combinedIncome,
    selectedState || undefined,
  );
  const estTakeHomeMonthly = taxBreakdown.takeHomeMonthly;
  const remainingAfterTax = estTakeHomeMonthly - monthlyRent - monthlyDebt;
  const rentPercentage = calculateRentToIncomePercentage(monthlyRent, combinedIncome);
  const incomeMultiple = calculateIncomeMultiple(monthlyRent, combinedIncome);
  const negativeInput = hasNegativeValue([
    rentAmount,
    ...incomes,
    debtPayments,
    hasCoSigner ? supportPersonIncome : "",
  ]);

  const stateHud = selectedState
    ? hudStateRents.find((s) => s.code === selectedState)
    : undefined;
  const isOnOwnStatePage =
    Boolean(initialState) && selectedState === initialState.toUpperCase();
  const stateGuide =
    selectedState && !isOnOwnStatePage
      ? getStateRentPageByCode(selectedState)
      : undefined;

  let result = getCountryAffordabilityResult(
    country,
    rent,
    "monthly",
    combinedIncome,
    supportIncome,
  );

  if (negativeInput) {
    result = {
      title: "Please check the numbers",
      description: "Rent, income, and cost fields cannot be negative.",
      tone: "warning",
    };
  } else if (rent <= 0) {
    result = {
      title: "Enter the rent amount",
      description: "Add the advertised rent to calculate example affordability signals.",
      tone: "neutral",
    };
  } else if (combinedIncome <= 0) {
    result = {
      title: "Enter applicant income",
      description:
        "Add at least one applicant's annual income so the calculator can compare it with common US apartment examples.",
      tone: "neutral",
    };
  }

  const showStats = rent > 0 && combinedIncome > 0 && !negativeInput;
  const required3x = monthlyRent * 3 * 12;
  const currency = (value: number) => formatCurrencyByCountry(value, country.code);

  useCalculatorResultTracking({
    calculatorName: "Rent Affordability Calculator",
    selectedCountry: country.code,
    resultSignal: result.title,
    enabled: showStats,
  });

  function updateIncome(index: number, value: string) {
    setIncomes((current) => current.map((item, i) => (i === index ? value : item)));
  }

  function addApplicant() {
    setIncomes((current) => (current.length < 4 ? [...current, ""] : current));
  }

  function removeApplicant(index: number) {
    setIncomes((current) => (current.length > 1 ? current.filter((_, i) => i !== index) : current));
  }

  const stateFmrDiff = stateHud ? Math.round(monthlyRent - stateHud.fmr1) : 0;

  return (
    <CalculatorLayout
      calculatorName="Rent Affordability Calculator"
      resultReady={showStats}
      resultSummary={result.title}
      form={
        <section className="form-card space-y-5 p-4 sm:p-5">
          <FormSection
            step="Step 1"
            title="Rent &amp; location"
            description="Add the monthly rent and optionally pick your state for 2026 state income tax and HUD Fair Market Rent context."
          >
            <InputField
              id="rent-amount"
              label="Monthly rent"
              value={rentAmount}
              onChange={setRentAmount}
              prefix={country.currencySymbol}
              required
            />
            <SelectField
              id="rent-state"
              label="US state (optional)"
              value={selectedState}
              onChange={setSelectedState}
              options={stateOptions}
              helpText="Adds 2026 state tax + FY 2027 HUD rent benchmark."
            />
            <InputField
              id="debt-payments"
              label="Monthly debt payments"
              value={debtPayments}
              onChange={setDebtPayments}
              prefix={country.currencySymbol}
              placeholder="0"
              helpText="Optional (car, student loans, cards)."
            />
          </FormSection>

          <FormSection
            step="Step 2"
            title="Applicant income"
            description="Annual gross income (before tax) for each renter on the lease."
          >
            {incomes.map((val, index) => (
              <div key={index} className="space-y-1.5">
                <InputField
                  id={`income-${index + 1}`}
                  label={
                    incomes.length === 1
                      ? "Annual income (before tax)"
                      : `Applicant ${index + 1} annual income`
                  }
                  value={val}
                  onChange={(next) => updateIncome(index, next)}
                  prefix={country.currencySymbol}
                  required={index === 0}
                />
                {index > 0 ? (
                  <button
                    type="button"
                    onClick={() => removeApplicant(index)}
                    className="text-xs font-semibold text-muted hover:text-bad"
                  >
                    Remove applicant {index + 1}
                  </button>
                ) : null}
              </div>
            ))}
            {incomes.length < 4 ? (
              <div className="flex items-end md:col-span-2">
                <button
                  type="button"
                  onClick={addApplicant}
                  className="btn-secondary min-h-[42px] px-4 py-2 text-sm"
                >
                  + Add co-applicant or roommate
                </button>
              </div>
            ) : null}
          </FormSection>

          <FormSection
            step="Step 3"
            title="Co-signer support"
            description="Optional. Add a co-signer if someone else is backing the lease."
          >
            <div>
              <p className="block text-sm font-semibold text-ink">Have a co-signer?</p>
              <div
                className="mt-2 grid grid-cols-2 gap-2"
                role="group"
                aria-label="Have a co-signer?"
              >
                {(["no", "yes"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setHasSupportPerson(opt)}
                    aria-pressed={hasSupportPerson === opt}
                    className={`min-h-[46px] rounded-lg border px-3 text-sm font-semibold transition ${
                      hasSupportPerson === opt
                        ? "border-accent bg-accent-soft text-accent-dark"
                        : "border-rule-strong bg-white text-ink-2 hover:border-muted"
                    }`}
                  >
                    {opt === "no" ? "No" : "Yes"}
                  </button>
                ))}
              </div>
            </div>
            {hasCoSigner ? (
              <InputField
                id="support-person-income"
                label="Co-signer annual income"
                value={supportPersonIncome}
                onChange={setSupportPersonIncome}
                prefix={country.currencySymbol}
                placeholder="90000"
              />
            ) : null}
          </FormSection>
        </section>
      }
      result={
        <>
          <ResultCard
            title={result.title}
            description={result.description}
            tone={result.tone}
            badgeLabel={result.title}
          >
            {showStats ? (
              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Stat label="Income multiple" value={`${incomeMultiple.toFixed(2)}x rent`} />
                  <Stat label="Rent share of gross" value={formatPercentage(rentPercentage)} />
                  <Stat label="Gross monthly income" value={currency(grossMonthlyIncome)} />
                  <Stat label="Required at 3x rent" value={`${currency(required3x)}/yr`} />
                  <Stat
                    label="Est. left after rent & debt"
                    value={
                      remainingAfterTax >= 0
                        ? `${currency(remainingAfterTax)}/mo`
                        : `-${currency(Math.abs(remainingAfterTax))}/mo`
                    }
                  />
                  <Stat
                    label={
                      stateHud
                        ? `Est. take-home (${stateHud.code} + fed.)`
                        : "Est. take-home (fed. + FICA)"
                    }
                    value={`${currency(estTakeHomeMonthly)}/mo`}
                  />
                  {stateHud && taxBreakdown.taxProfile ? (
                    <Stat
                      label={`${stateHud.code} state income tax`}
                      value={
                        taxBreakdown.taxProfile.type === "none"
                          ? "$0/mo (no wage tax)"
                          : `${currency(taxBreakdown.stateTaxMonthly)}/mo (${taxBreakdown.effectiveStateTaxPct.toFixed(1)}%)`
                      }
                    />
                  ) : null}
                  {supportIncome > 0 ? (
                    <Stat label="Co-signer income" value={`${currency(supportIncome)}/yr`} />
                  ) : null}
                </div>

                {stateHud ? (
                  <div className="rounded-xl border border-rule bg-paper p-3.5 text-xs leading-5 text-ink-2">
                    <p className="font-bold text-ink">
                      {stateHud.name} benchmark ({HUD_FMR_FISCAL_YEAR} HUD Fair Market Rent)
                    </p>
                    <p className="mt-1 [font-variant-numeric:tabular-nums]">
                      Statewide average is <strong>{currency(stateHud.fmr1)}/mo</strong> for a 1-BR
                      and <strong>{currency(stateHud.fmr2)}/mo</strong> for a 2-BR. Your{" "}
                      {currency(monthlyRent)} target is{" "}
                      {stateFmrDiff === 0 ? (
                        <strong>right at</strong>
                      ) : stateFmrDiff < 0 ? (
                        <strong className="text-emerald-700">
                          {currency(Math.abs(stateFmrDiff))}/mo below
                        </strong>
                      ) : (
                        <strong className="text-amber-800">
                          {currency(stateFmrDiff)}/mo above
                        </strong>
                      )}{" "}
                      the {stateHud.name} 1-BR average (top metro: {stateHud.highestAreaName} at{" "}
                      {currency(stateHud.highestArea1Br)}/mo).
                    </p>
                    {taxBreakdown.taxProfile?.localTaxNote ? (
                      <p className="mt-1 text-muted">{taxBreakdown.taxProfile.localTaxNote}</p>
                    ) : null}
                    <p className="mt-1.5">
                      <Link
                        href={
                          stateGuide
                            ? `/${stateGuide.routeSlug}/`
                            : "/income-needed-to-rent-by-state/"
                        }
                        className="font-bold text-accent hover:underline"
                      >
                        {stateGuide
                          ? `See ${stateHud.name} metro rents & income breakdown →`
                          : "Compare all 50 US states + D.C. →"}
                      </Link>
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}
          </ResultCard>
          <HowEstimateWorks>
            Compares gross income against common US 2.5x and 3x landlord checks.
            Estimated leftover cash subtracts 2026 single-filer federal tax, 7.65% FICA
            {stateHud
              ? `, and estimated ${stateHud.name} state income tax (${taxBreakdown.taxProfile?.headlineRateLabel ?? ""})`
              : " (pick a state above to also estimate state income tax)"}
            . Excludes local city taxes, benefits, and utilities.
          </HowEstimateWorks>
        </>
      }
    >
      <AdPlaceholder />
    </CalculatorLayout>
  );
}
