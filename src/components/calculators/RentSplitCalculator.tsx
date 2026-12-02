"use client";

import { AdPlaceholder } from "@/components/AdPlaceholder";
import {
  CalculatorLayout,
  FormSection,
  HowEstimateWorks,
} from "@/components/CalculatorLayout";
import { InputField } from "@/components/InputField";
import { ResultCard } from "@/components/ResultCard";
import { useCalculatorResultTracking } from "@/lib/analytics";
import {
  formatCurrencyByCountry,
  formatPercentage,
  hasNegativeValue,
  safeNumber,
  splitRentByWeights,
} from "@/lib/calculations";
import { defaultCountryCode, getCountryConfig } from "@/lib/countries";
import { useState } from "react";

type SplitMethod = "equal" | "income" | "room";

const splitMethodOptions: Array<{ label: string; value: SplitMethod }> = [
  { label: "Equal", value: "equal" },
  { label: "By income", value: "income" },
  { label: "By room size", value: "room" },
];

export function RentSplitCalculator() {
  const [monthlyRent, setMonthlyRent] = useState("2400");
  const [splitMethod, setSplitMethod] = useState<SplitMethod>("equal");
  const [tenantCount, setTenantCount] = useState(2);
  const [names, setNames] = useState(["", "", "", ""]);
  const [incomes, setIncomes] = useState(["48000", "72000", "55000", "55000"]);
  const [roomScores, setRoomScores] = useState(["1", "1.5", "1", "1"]);

  const country = getCountryConfig(defaultCountryCode);
  const rent = safeNumber(monthlyRent);
  const count = tenantCount;
  const activeNames = names.slice(0, count);
  const activeIncomes = incomes.slice(0, count).map(safeNumber);
  const activeScores = roomScores.slice(0, count).map(safeNumber);
  const currency = (value: number) => formatCurrencyByCountry(value, country.code);
  const negativeInput = hasNegativeValue([monthlyRent, ...activeIncomes, ...activeScores]);
  const totalWeight =
    splitMethod === "income"
      ? activeIncomes.reduce((sum, income) => sum + income, 0)
      : splitMethod === "room"
        ? activeScores.reduce((sum, score) => sum + score, 0)
        : count;

  const weights = Array.from({ length: count }, (_, index) =>
    splitMethod === "income"
      ? activeIncomes[index]
      : splitMethod === "room"
        ? activeScores[index]
        : 1,
  );
  // Whole-dollar shares that add up to the rent exactly.
  const shares = splitRentByWeights(rent, weights);

  const rows = weights.map((weight, index) => ({
    name: activeNames[index] || `Roommate ${index + 1}`,
    share: shares[index],
    percentage: totalWeight > 0 ? (weight / totalWeight) * 100 : 0,
  }));

  const missingRequiredWeights =
    (splitMethod === "income" && activeIncomes.some((income) => income <= 0)) ||
    (splitMethod === "room" && activeScores.some((score) => score <= 0));

  let title = "Enter rent to split";
  let description = "Add monthly rent and choose a split method to estimate each roommate's share.";
  let tone: "positive" | "warning" | "neutral" = "neutral";

  if (negativeInput) {
    title = "Please check the numbers";
    description = "Rent, income, and room score fields cannot be negative.";
    tone = "warning";
  } else if (rent <= 0) {
    title = "Enter the monthly rent";
  } else if (missingRequiredWeights) {
    title = splitMethod === "income" ? "Add each roommate's income" : "Add each room score";
    description =
      splitMethod === "income"
        ? "Income-based splits need an income for every roommate."
        : "Room-size splits need a positive room score for every roommate.";
    tone = "warning";
  } else {
    title = "Estimated rent split";
    description =
      splitMethod === "equal"
        ? "Each roommate pays the same monthly share."
        : splitMethod === "income"
          ? "Each roommate pays a share proportional to combined income."
          : "Each roommate pays a share based on room size scores.";
    tone = "positive";
  }

  const hasResult = rent > 0 && !negativeInput && !missingRequiredWeights;

  useCalculatorResultTracking({
    calculatorName: "Rent Split Calculator",
    selectedCountry: country.code,
    resultSignal: hasResult ? "Estimated split" : title,
    enabled: hasResult,
  });

  function updateList(
    setter: (value: string[]) => void,
    current: string[],
    index: number,
    value: string,
  ) {
    const next = [...current];
    next[index] = value;
    setter(next);
  }

  return (
    <CalculatorLayout
      calculatorName="Rent Split Calculator"
      resultReady={hasResult}
      resultSummary={
        hasResult
          ? rows.map((r) => `${r.name}: ${currency(r.share)}`).join(" · ")
          : title
      }
      form={
        <section className="form-card space-y-5 p-4 sm:p-5">
          <FormSection
            step="Step 1"
            title="Rent & roommates"
            description="Enter total monthly rent and select how many roommates are splitting."
          >
            <InputField
              id="monthly-rent"
              label="Total monthly rent"
              value={monthlyRent}
              onChange={setMonthlyRent}
              prefix={country.currencySymbol}
              required
            />
            <div>
              <p className="block text-sm font-semibold text-ink">Number of roommates</p>
              <div
                className="mt-2 grid grid-cols-3 gap-2"
                role="group"
                aria-label="Number of roommates"
              >
                {[2, 3, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setTenantCount(num)}
                    aria-pressed={tenantCount === num}
                    className={`min-h-[46px] rounded-lg border px-3 text-sm font-semibold transition ${
                      tenantCount === num
                        ? "border-accent bg-accent-soft text-accent-dark"
                        : "border-rule-strong bg-white text-ink-2 hover:border-muted"
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          </FormSection>

          <FormSection
            step="Step 2"
            title="Split method"
            description="Compare equal, income-based, or room-size splits instantly."
            columns="grid-cols-1"
          >
            <div
              className="grid grid-cols-3 gap-2"
              role="group"
              aria-label="Split method"
            >
              {splitMethodOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSplitMethod(option.value)}
                  aria-pressed={splitMethod === option.value}
                  className={`min-h-[46px] rounded-lg border px-2 py-2 text-center text-sm font-semibold transition ${
                    splitMethod === option.value
                      ? "border-accent bg-accent-soft text-accent-dark"
                      : "border-rule-strong bg-white text-ink-2 hover:border-muted"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </FormSection>

          <FormSection
            step="Step 3"
            title="Roommate details"
            description="Names are optional. Enter incomes or room scores when using those methods."
            columns="md:grid-cols-2"
          >
            {Array.from({ length: count }, (_, index) => (
              <div key={index} className="rounded-xl border border-rule bg-paper/40 p-4">
                <InputField
                  id={`tenant-name-${index}`}
                  label={`Roommate ${index + 1} name`}
                  value={names[index]}
                  onChange={(value) => updateList(setNames, names, index, value)}
                  placeholder={`Roommate ${index + 1}`}
                  type="text"
                />
                {splitMethod === "income" ? (
                  <div className="mt-4">
                    <InputField
                      id={`tenant-income-${index}`}
                      label="Annual income"
                      value={incomes[index]}
                      onChange={(value) => updateList(setIncomes, incomes, index, value)}
                      prefix={country.currencySymbol}
                      required
                    />
                  </div>
                ) : null}
                {splitMethod === "room" ? (
                  <div className="mt-4">
                    <InputField
                      id={`room-score-${index}`}
                      label="Room size score"
                      value={roomScores[index]}
                      onChange={(value) => updateList(setRoomScores, roomScores, index, value)}
                      helpText="Small = 1, medium = 1.25, large = 1.5"
                      required
                    />
                  </div>
                ) : null}
              </div>
            ))}
          </FormSection>
        </section>
      }
      result={
        <>
          <ResultCard
            title={title}
            description={description}
            tone={tone}
            badgeLabel={hasResult ? "Estimated split" : "Add details"}
          >
            {hasResult ? (
              <div className="overflow-hidden rounded-xl border border-rule bg-surface">
                <table className="w-full text-left text-sm [font-variant-numeric:tabular-nums]">
                  <thead className="border-b border-rule bg-paper text-xs font-semibold text-muted">
                    <tr>
                      <th className="px-3 py-2.5 sm:px-4">Roommate</th>
                      <th className="px-3 py-2.5 text-right sm:px-4">Monthly</th>
                      <th className="px-3 py-2.5 text-right sm:px-4">Share</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, index) => (
                      <tr key={index} className="border-b border-paper last:border-0">
                        <td className="px-3 py-3 font-bold text-ink sm:px-4">{row.name}</td>
                        <td className="px-3 py-3 text-right font-bold text-accent-dark sm:px-4">
                          {currency(row.share)}
                        </td>
                        <td className="px-3 py-3 text-right text-muted sm:px-4">
                          {formatPercentage(row.percentage)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </ResultCard>
          <HowEstimateWorks>
            Whole-dollar shares are rounded and adjusted so they always add up
            to your exact monthly rent.
          </HowEstimateWorks>
        </>
      }
    >
      <AdPlaceholder />
    </CalculatorLayout>
  );
}
