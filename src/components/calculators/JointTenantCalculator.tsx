"use client";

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
  calculateDifference,
  calculateRentToIncomePercentage,
  formatCurrencyByCountry,
  formatPercentage,
  getRoommateThresholdResult,
  hasNegativeValue,
  normalizeRentToMonthly,
  safeNumber,
} from "@/lib/calculations";
import { defaultCountryCode, getCountryConfig } from "@/lib/countries";
import { useState } from "react";

const thresholdOptions = [
  { label: "2.5x monthly rent", value: "2.5" },
  { label: "3x monthly rent", value: "3" },
  { label: "3.5x monthly rent", value: "3.5" },
];

export function JointTenantCalculator() {
  const [rentAmount, setRentAmount] = useState("2400");
  const [incomes, setIncomes] = useState<string[]>(["45000", "48000"]);
  const [threshold, setThreshold] = useState("3");

  const country = getCountryConfig(defaultCountryCode);
  const rent = safeNumber(rentAmount);
  const monthlyRent = normalizeRentToMonthly(rent, "monthly");
  const parsedIncomes = incomes.map(safeNumber);
  const combinedIncome = parsedIncomes.reduce((sum, income) => sum + income, 0);
  const activeTenants = parsedIncomes.filter((income) => income > 0).length || 2;
  const currency = (value: number) => formatCurrencyByCountry(value, country.code);
  const rentPercentage = calculateRentToIncomePercentage(monthlyRent, combinedIncome);
  const negativeInput = hasNegativeValue([rentAmount, ...incomes]);

  const selectedThreshold = safeNumber(threshold);
  const required = monthlyRent * selectedThreshold * 12;
  const difference = calculateDifference(combinedIncome, required);

  let result = getRoommateThresholdResult(monthlyRent, combinedIncome, selectedThreshold);

  if (negativeInput) {
    result = {
      title: "Please check the numbers",
      description: "Rent and income fields cannot be negative.",
      tone: "warning",
    };
  } else if (rent <= 0) {
    result = {
      title: "Enter the rent amount",
      description: "The monthly rent is needed to estimate the roommate threshold.",
      tone: "neutral",
    };
  } else if (parsedIncomes[0] <= 0 || parsedIncomes[1] <= 0) {
    result = {
      title: "Enter at least two roommate incomes",
      description: "Roommate 1 and Roommate 2 are required for this estimate.",
      tone: "neutral",
    };
  }

  const hasResult =
    monthlyRent > 0 &&
    parsedIncomes[0] > 0 &&
    parsedIncomes[1] > 0 &&
    !negativeInput;

  useCalculatorResultTracking({
    calculatorName: "Roommate Affordability Calculator",
    selectedCountry: country.code,
    resultSignal: result.title,
    enabled: hasResult,
  });

  function updateIncome(index: number, value: string) {
    setIncomes((current) => current.map((item, i) => (i === index ? value : item)));
  }

  function addRoommate() {
    setIncomes((current) => (current.length < 4 ? [...current, ""] : current));
  }

  function removeRoommate(index: number) {
    setIncomes((current) => (current.length > 2 ? current.filter((_, i) => i !== index) : current));
  }

  return (
    <CalculatorLayout
      calculatorName="Roommate Affordability Calculator"
      resultReady={hasResult}
      resultSummary={result.title}
      form={
        <section className="form-card space-y-4 p-4 sm:p-5">
          <FormSection
            step="Step 1"
            title="Rent details"
            description="Add the total monthly rent and choose the income rule to compare."
          >
            <InputField
              id="rent-amount"
              label="Total monthly rent"
              value={rentAmount}
              onChange={setRentAmount}
              prefix={country.currencySymbol}
              required
            />
            <SelectField
              id="threshold"
              label="Example threshold"
              value={threshold}
              onChange={setThreshold}
              options={thresholdOptions}
            />
          </FormSection>

          <FormSection
            step="Step 2"
            title="Roommate incomes"
            description="Add gross annual income (before tax) for each roommate on the lease."
          >
            {incomes.map((val, index) => (
              <div key={index} className="space-y-1.5">
                <InputField
                  id={`tenant-${index + 1}`}
                  label={`Roommate ${index + 1} annual income`}
                  value={val}
                  onChange={(next) => updateIncome(index, next)}
                  prefix={country.currencySymbol}
                  required={index < 2}
                />
                {index >= 2 ? (
                  <button
                    type="button"
                    onClick={() => removeRoommate(index)}
                    className="text-xs font-semibold text-muted hover:text-bad"
                  >
                    Remove roommate {index + 1}
                  </button>
                ) : null}
              </div>
            ))}
            {incomes.length < 4 ? (
              <div className="md:col-span-2">
                <button
                  type="button"
                  onClick={addRoommate}
                  className="btn-secondary min-h-[42px] px-4 py-2 text-sm"
                >
                  + Add another roommate
                </button>
              </div>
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
            {hasResult ? (
              <div className="grid gap-3 sm:grid-cols-2">
                <Metric label="Combined income" value={`${currency(combinedIncome)}/yr`} />
                <Metric label="Required income" value={`${currency(required)}/yr`} />
                <Metric
                  label="Difference"
                  value={`${difference >= 0 ? "Above" : "Below"} by ${currency(Math.abs(difference))}`}
                />
                <Metric label="Equal monthly share" value={`${currency(monthlyRent / activeTenants)}/mo`} />
                <Metric label="Rent share of gross" value={formatPercentage(rentPercentage)} />
              </div>
            ) : null}
          </ResultCard>
          <HowEstimateWorks>
            Combines roommate gross incomes and compares the household total
            against common US 2.5x, 3x, or 3.5x monthly rent checks.
          </HowEstimateWorks>
        </>
      }
    >
      <AdPlaceholder />
    </CalculatorLayout>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return <AnimatedStatCard label={label} value={value} />;
}
