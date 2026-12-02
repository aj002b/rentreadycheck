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
  formatCurrencyByCountry,
  hasNegativeValue,
  normalizeRentToMonthly,
  safeNumber,
} from "@/lib/calculations";
import { defaultCountryCode, getCountryConfig } from "@/lib/countries";
import { useState } from "react";

const thresholdOptions = [
  { label: "3x monthly rent (36x annual)", value: "3" },
  { label: "4x monthly rent (48x annual — common)", value: "4" },
  { label: "5x monthly rent (60x annual)", value: "5" },
  { label: "6x monthly rent (72x annual)", value: "6" },
  { label: "80x monthly rent (NYC guarantor rule)", value: "6.6666667" },
];

export function GuarantorIncomeCalculator() {
  const [rentAmount, setRentAmount] = useState("1800");
  const [supportPersonIncome, setSupportPersonIncome] = useState("90000");
  const [applicantIncome, setApplicantIncome] = useState("");
  const [threshold, setThreshold] = useState("4");

  const country = getCountryConfig(defaultCountryCode);
  const monthlyRent = normalizeRentToMonthly(safeNumber(rentAmount), "monthly");
  const supportIncome = safeNumber(supportPersonIncome);
  const applicant = safeNumber(applicantIncome);
  const selectedThreshold = safeNumber(threshold);
  const currency = (value: number) => formatCurrencyByCountry(value, country.code);
  const negativeInput = hasNegativeValue([rentAmount, supportPersonIncome, applicantIncome]);

  const required = Math.round(monthlyRent * selectedThreshold * 12);
  const difference = calculateDifference(supportIncome, required);

  let title = "Add rent and co-signer income";
  let description = "Enter rent and co-signer income to compare against an example threshold.";
  let tone: "positive" | "warning" | "neutral" = "neutral";
  let badgeLabel = "Add details";

  if (negativeInput) {
    title = "Please check the numbers";
    description = "Rent and income fields cannot be negative.";
    tone = "warning";
    badgeLabel = "Check numbers";
  } else if (monthlyRent <= 0) {
    title = "Enter the rent amount";
    description = "The monthly rent is needed before the co-signer threshold can be estimated.";
  } else if (supportIncome <= 0) {
    title = "Enter co-signer income";
    description = "Add the co-signer's annual gross income to see how it compares.";
  } else if (difference >= 0) {
    title = "Co-signer may meet this example threshold";
    description = "The co-signer's annual income is at or above the selected requirement.";
    tone = "positive";
    badgeLabel = "Strong signal";
  } else if (Math.abs(difference) <= required * 0.1) {
    title = "Co-signer may be borderline";
    description = "The co-signer's income is within 10% of the selected threshold.";
    tone = "neutral";
    badgeLabel = "Borderline signal";
  } else {
    title = "Co-signer may not meet this example threshold";
    description = "The co-signer's income is below the selected threshold.";
    tone = "warning";
    badgeLabel = "May need support";
  }

  const hasResult = monthlyRent > 0 && supportIncome > 0 && !negativeInput;

  useCalculatorResultTracking({
    calculatorName: "Co-signer Income Calculator",
    selectedCountry: country.code,
    resultSignal: badgeLabel,
    enabled: hasResult,
  });

  return (
    <CalculatorLayout
      calculatorName="Co-signer Income Calculator"
      resultReady={hasResult}
      resultSummary={title}
      form={
        <section className="form-card space-y-4 p-4 sm:p-5">
          <FormSection
            step="Step 1"
            title="Rent & landlord rule"
            description="Many US landlords ask co-signers for 4x–6x monthly rent (or 80x in NYC) so they can cover both their own housing and yours."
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
              id="threshold"
              label="Co-signer income rule"
              value={threshold}
              onChange={setThreshold}
              options={thresholdOptions}
            />
          </FormSection>

          <FormSection
            step="Step 2"
            title="Co-signer income"
            description="Enter the co-signer's gross annual income before tax."
          >
            <InputField
              id="support-person-income"
              label="Co-signer annual income"
              value={supportPersonIncome}
              onChange={setSupportPersonIncome}
              prefix={country.currencySymbol}
              required
            />
            <InputField
              id="applicant-income"
              label="Your annual income (optional)"
              value={applicantIncome}
              onChange={setApplicantIncome}
              prefix={country.currencySymbol}
              placeholder="Optional"
              helpText="Shown for side-by-side comparison only."
            />
          </FormSection>
        </section>
      }
      result={
        <>
          <ResultCard title={title} description={description} tone={tone} badgeLabel={badgeLabel}>
            {hasResult ? (
              <div className="grid gap-3 sm:grid-cols-2">
                <Metric label="Monthly rent" value={currency(monthlyRent)} />
                <Metric label="Required co-signer income" value={`${currency(required)}/yr`} />
                <Metric label="Co-signer income" value={`${currency(supportIncome)}/yr`} />
                <Metric
                  label="Difference"
                  value={`${difference >= 0 ? "Above" : "Below"} by ${currency(Math.abs(difference))}`}
                />
                {applicantIncome ? (
                  <Metric
                    label="Your income vs rule"
                    value={`${currency(applicant)} vs ${currency(required)}`}
                  />
                ) : null}
              </div>
            ) : null}
          </ResultCard>
          <HowEstimateWorks>
            Compares co-signer gross annual income against common US guarantor
            thresholds (3x to 6x monthly rent, plus NYC&apos;s 80x rule). Always
            confirm credit score and residency rules with the landlord.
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
