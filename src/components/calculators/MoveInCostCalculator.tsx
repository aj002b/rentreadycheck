"use client";

import { CalculatorLayout, FormSection } from "@/components/CalculatorLayout";
import { InputField } from "@/components/InputField";
import { AnimatedStatCard } from "@/components/Motion";
import { useMemo, useState } from "react";

export type MoveInInputs = {
  monthlyRent: string;
  securityDeposit: string;
  firstMonthDue: "yes" | "no";
  lastMonthRequired: "yes" | "no";
  applicationFee: string;
  adminFee: string;
  petFee: string;
  movingCost: string;
  utilitySetup: string;
  internetSetup: string;
  rentersInsurance: string;
  furnitureBasics: string;
  emergencyBuffer: string;
  currentSavings: string;
};

const standaloneDefaults: MoveInInputs = {
  monthlyRent: "1800",
  securityDeposit: "1800",
  firstMonthDue: "yes",
  lastMonthRequired: "no",
  applicationFee: "50",
  adminFee: "",
  petFee: "",
  movingCost: "300",
  utilitySetup: "150",
  internetSetup: "",
  rentersInsurance: "",
  furnitureBasics: "",
  emergencyBuffer: "500",
  currentSavings: "4500",
};

const emptyInputs: MoveInInputs = {
  monthlyRent: "",
  securityDeposit: "",
  firstMonthDue: "yes",
  lastMonthRequired: "no",
  applicationFee: "",
  adminFee: "",
  petFee: "",
  movingCost: "",
  utilitySetup: "",
  internetSetup: "",
  rentersInsurance: "",
  furnitureBasics: "",
  emergencyBuffer: "",
  currentSavings: "",
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function toNumber(value: string) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}

function YesNoToggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: "yes" | "no";
  onChange: (value: "yes" | "no") => void;
}) {
  return (
    <div>
      <p className="block text-sm font-semibold text-ink">{label}</p>
      <div className="mt-2 grid grid-cols-2 gap-2" role="group" aria-label={label}>
        {(["yes", "no"] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={value === option}
            className={`min-h-[46px] rounded-lg border px-3 text-sm font-semibold transition ${
              value === option
                ? "border-accent bg-accent-soft text-accent-dark"
                : "border-rule-strong bg-white text-ink-2 hover:border-muted"
            }`}
          >
            {option === "yes" ? "Yes" : "No"}
          </button>
        ))}
      </div>
    </div>
  );
}

export function MoveInCostCalculator({ defaults }: { defaults?: Partial<MoveInInputs> }) {
  const resolvedDefaults = useMemo<MoveInInputs>(
    () => (defaults ? { ...emptyInputs, ...defaults } : standaloneDefaults),
    [defaults],
  );
  const [inputs, setInputs] = useState<MoveInInputs>(() => resolvedDefaults);
  const [showOptional, setShowOptional] = useState<boolean>(() =>
    Boolean(
      defaults?.applicationFee ||
        defaults?.adminFee ||
        defaults?.petFee ||
        defaults?.movingCost ||
        defaults?.utilitySetup ||
        defaults?.internetSetup ||
        defaults?.rentersInsurance ||
        defaults?.furnitureBasics,
    ),
  );

  const result = useMemo(() => {
    const monthlyRent = toNumber(inputs.monthlyRent);
    const securityDeposit = toNumber(inputs.securityDeposit);
    const applicationFee = toNumber(inputs.applicationFee);
    const adminFee = toNumber(inputs.adminFee);
    const petFee = toNumber(inputs.petFee);
    const movingCost = toNumber(inputs.movingCost);
    const utilitySetup = toNumber(inputs.utilitySetup);
    const internetSetup = toNumber(inputs.internetSetup);
    const rentersInsurance = toNumber(inputs.rentersInsurance);
    const furnitureBasics = toNumber(inputs.furnitureBasics);
    const emergencyBuffer = toNumber(inputs.emergencyBuffer);
    const currentSavings = toNumber(inputs.currentSavings);
    const rentDue = inputs.firstMonthDue === "yes" ? monthlyRent : 0;
    const lastMonthCost = inputs.lastMonthRequired === "yes" ? monthlyRent : 0;
    const apartmentCosts = securityDeposit + rentDue + lastMonthCost;
    const fees = applicationFee + adminFee + petFee;
    const setupCosts =
      movingCost +
      utilitySetup +
      internetSetup +
      rentersInsurance +
      furnitureBasics;
    const totalMoveInCost =
      apartmentCosts + fees + setupCosts + emergencyBuffer;
    const savingsGap = Math.max(totalMoveInCost - currentSavings, 0);
    const savingsSurplus = Math.max(currentSavings - totalMoveInCost, 0);

    return {
      monthlyRent,
      securityDeposit,
      rentDue,
      lastMonthCost,
      applicationFee,
      adminFee,
      petFee,
      movingCost,
      utilitySetup,
      internetSetup,
      rentersInsurance,
      furnitureBasics,
      emergencyBuffer,
      currentSavings,
      apartmentCosts,
      fees,
      setupCosts,
      totalMoveInCost,
      savingsGap,
      savingsSurplus,
    };
  }, [inputs]);

  function updateInput<K extends keyof MoveInInputs>(
    key: K,
    value: MoveInInputs[K],
  ) {
    setInputs((current) => ({ ...current, [key]: value }));
  }

  function handleReset() {
    setInputs(resolvedDefaults);
  }

  function handleClear() {
    setInputs(emptyInputs);
  }

  const rentError =
    inputs.monthlyRent !== "" && !(Number(inputs.monthlyRent) > 0)
      ? "Enter a monthly rent above $0."
      : "";
  const isReady = result.totalMoveInCost > 0 && !rentError;
  const savingsLabel = result.savingsGap > 0 ? "Savings gap" : "Savings surplus";
  const savingsValue =
    result.savingsGap > 0 ? result.savingsGap : result.savingsSurplus;

  const breakdownRows = [
    { label: "Security deposit", value: result.securityDeposit },
    { label: "First month's rent", value: result.rentDue },
    { label: "Last month's rent", value: result.lastMonthCost },
    { label: "Application fee", value: result.applicationFee },
    { label: "Admin or holding fee", value: result.adminFee },
    { label: "Pet deposit or fee", value: result.petFee },
    { label: "Moving truck or movers", value: result.movingCost },
    { label: "Utility setup", value: result.utilitySetup },
    { label: "Internet setup", value: result.internetSetup },
    { label: "Renters insurance", value: result.rentersInsurance },
    { label: "Furniture & basics", value: result.furnitureBasics },
    { label: "Emergency buffer", value: result.emergencyBuffer },
  ].filter((row) => row.value > 0);

  return (
    <CalculatorLayout
      calculatorName="Move-In Cost Calculator"
      resultReady={isReady}
      resultSummary={`Move-in total: ${currency.format(result.totalMoveInCost)}`}
      form={
        <form
          id="move-in-cost-form"
          className="form-card space-y-5 p-4 sm:p-5"
          onSubmit={(event) => event.preventDefault()}
        >
          <FormSection
            step="Step 1"
            title="Lease & deposit essentials"
            description="Results update instantly as you type."
          >
            <InputField
              id="monthly-rent"
              label="Monthly rent"
              value={inputs.monthlyRent}
              onChange={(value) => updateInput("monthlyRent", value)}
              prefix="$"
              required
              error={rentError}
            />
            <InputField
              id="security-deposit"
              label="Security deposit"
              value={inputs.securityDeposit}
              onChange={(value) => updateInput("securityDeposit", value)}
              prefix="$"
            />
            <YesNoToggle
              label="First month's rent due upfront?"
              value={inputs.firstMonthDue}
              onChange={(value) => updateInput("firstMonthDue", value)}
            />
            <YesNoToggle
              label="Last month's rent required?"
              value={inputs.lastMonthRequired}
              onChange={(value) => updateInput("lastMonthRequired", value)}
            />
          </FormSection>

          <FormSection
            step="Step 2"
            title="Savings & safety cushion"
            description="Compare the move-in total with the cash you have set aside."
          >
            <InputField
              id="current-savings"
              label="Current move-in savings"
              value={inputs.currentSavings}
              onChange={(value) => updateInput("currentSavings", value)}
              prefix="$"
            />
            <InputField
              id="emergency-buffer"
              label="Emergency buffer"
              value={inputs.emergencyBuffer}
              onChange={(value) => updateInput("emergencyBuffer", value)}
              prefix="$"
              helpText="Extra cash kept after paying move-in costs."
            />
          </FormSection>

          <div className="border-t border-rule pt-5">
            <button
              type="button"
              onClick={() => setShowOptional((open) => !open)}
              aria-expanded={showOptional}
              className="flex w-full items-center justify-between gap-4 rounded-xl border border-rule bg-paper px-4 py-3 text-left transition hover:border-rule-strong"
            >
              <div>
                <p className="text-sm font-bold text-ink">
                  Fees, moving &amp; setup costs
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  Currently totaling {currency.format(result.fees + result.setupCosts)} (application, pet, movers, utilities, furniture)
                </p>
              </div>
              <span className="shrink-0 text-sm font-bold text-accent">
                {showOptional ? "Hide −" : "Edit +"}
              </span>
            </button>

            {showOptional ? (
              <div className="mt-5 space-y-5">
                <FormSection
                  step="Step 3"
                  title="Application & building fees"
                  description="Optional upfront fees listed on the apartment application."
                >
                  <InputField
                    id="application-fee"
                    label="Application fee"
                    value={inputs.applicationFee}
                    onChange={(value) => updateInput("applicationFee", value)}
                    prefix="$"
                  />
                  <InputField
                    id="admin-fee"
                    label="Admin or holding fee"
                    value={inputs.adminFee}
                    onChange={(value) => updateInput("adminFee", value)}
                    prefix="$"
                  />
                  <InputField
                    id="pet-fee"
                    label="Pet deposit or pet fee"
                    value={inputs.petFee}
                    onChange={(value) => updateInput("petFee", value)}
                    prefix="$"
                  />
                </FormSection>

                <FormSection
                  step="Step 4"
                  title="Moving & apartment setup"
                  description="Practical costs for moving day and setting up your new place."
                >
                  <InputField
                    id="moving-cost"
                    label="Moving truck or movers"
                    value={inputs.movingCost}
                    onChange={(value) => updateInput("movingCost", value)}
                    prefix="$"
                  />
                  <InputField
                    id="utility-setup"
                    label="Utility setup"
                    value={inputs.utilitySetup}
                    onChange={(value) => updateInput("utilitySetup", value)}
                    prefix="$"
                  />
                  <InputField
                    id="internet-setup"
                    label="Internet setup"
                    value={inputs.internetSetup}
                    onChange={(value) => updateInput("internetSetup", value)}
                    prefix="$"
                  />
                  <InputField
                    id="renters-insurance"
                    label="Renters insurance"
                    value={inputs.rentersInsurance}
                    onChange={(value) => updateInput("rentersInsurance", value)}
                    prefix="$"
                  />
                  <InputField
                    id="furniture-basics"
                    label="Furniture & basics"
                    value={inputs.furnitureBasics}
                    onChange={(value) => updateInput("furnitureBasics", value)}
                    prefix="$"
                  />
                </FormSection>
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button type="button" className="btn-secondary min-h-[42px] px-4 py-2 text-sm" onClick={handleReset}>
              Reset example
            </button>
            <button type="button" className="btn-secondary min-h-[42px] px-4 py-2 text-sm" onClick={handleClear}>
              Clear all
            </button>
          </div>
        </form>
      }
      result={
        <section className="space-y-4">
          <div className="form-card p-5">
            <p className="text-xs font-bold text-accent">Live move-in total</p>
            <h2 className="mt-2 text-xl font-bold text-ink">
              Estimated cash needed
            </h2>
            <p className="mt-1 text-4xl font-extrabold tracking-tight text-accent-dark [font-variant-numeric:tabular-nums]">
              {currency.format(result.totalMoveInCost)}
            </p>
            <div className="mt-4 rounded-xl border border-rule bg-paper p-4">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm font-bold text-muted">{savingsLabel}</p>
                <p
                  className={`text-2xl font-bold [font-variant-numeric:tabular-nums] ${
                    result.savingsGap > 0 ? "text-bad" : "text-good"
                  }`}
                >
                  {currency.format(savingsValue)}
                </p>
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">
                {isReady
                  ? getSavingsMessage(result.savingsGap)
                  : "Enter your monthly rent and upfront costs to calculate your move-in total."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <AnimatedStatCard
              label="Rent & deposit"
              value={currency.format(result.apartmentCosts)}
            />
            <AnimatedStatCard label="Fees" value={currency.format(result.fees)} />
            <AnimatedStatCard
              label="Moving & setup"
              value={currency.format(result.setupCosts)}
            />
            <AnimatedStatCard
              label="Emergency buffer"
              value={currency.format(result.emergencyBuffer)}
            />
          </div>

          {breakdownRows.length > 0 ? (
            <div className="rounded-xl border border-rule bg-white p-5">
              <h3 className="text-base font-bold text-ink">Itemized breakdown</h3>
              <dl className="mt-3 space-y-2.5 text-sm">
                {breakdownRows.map((row) => (
                  <BreakdownRow key={row.label} label={row.label} value={row.value} />
                ))}
                {result.currentSavings > 0 ? (
                  <div className="flex items-center justify-between gap-4 border-t border-rule pt-3">
                    <dt className="font-semibold text-muted">Current savings</dt>
                    <dd className="shrink-0 font-bold text-ink [font-variant-numeric:tabular-nums]">
                      {currency.format(result.currentSavings)}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>
          ) : null}

          <div className="rounded-xl border border-rule bg-white p-5">
            <h3 className="text-base font-bold text-ink">Quick tips</h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-6 text-muted">
              {getTips(result).map((tip) => (
                <li key={tip} className="rounded-lg bg-paper p-3">
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </section>
      }
    />
  );
}

function BreakdownRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-paper pb-2.5 last:border-b-0 last:pb-0">
      <dt className="font-semibold text-muted">{label}</dt>
      <dd className="shrink-0 font-bold text-ink [font-variant-numeric:tabular-nums]">
        {currency.format(value)}
      </dd>
    </div>
  );
}

function getSavingsMessage(savingsGap: number) {
  if (savingsGap > 0) {
    return "This estimate is above your current savings. Consider trimming setup costs or building a larger cushion before signing.";
  }

  return "Your savings cover this estimate. Keep the surplus untouched until lease and utility deposits have cleared.";
}

function getTips(result: {
  savingsGap: number;
  emergencyBuffer: number;
  furnitureBasics: number;
  fees: number;
  currentSavings: number;
}) {
  const tips = [
    "Ask the property manager for a written breakdown of all amounts due before move-in day.",
  ];

  if (result.savingsGap > 0) {
    tips.push(
      "Prioritize the security deposit, first month's rent, and application fees before optional furniture purchases.",
    );
  } else if (result.currentSavings > 0) {
    tips.push(
      "Keep your surplus in a separate savings bucket until every lease payment and utility deposit has cleared.",
    );
  }

  if (result.emergencyBuffer === 0) {
    tips.push(
      "Consider adding a $500+ buffer for cleaning supplies, parking, utility deposits, and move-in week surprises.",
    );
  }

  if (result.fees > 0) {
    tips.push(
      "Confirm which application, admin, holding, or pet fees are refundable before paying.",
    );
  }

  return tips;
}
