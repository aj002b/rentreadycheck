"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ScoreGauge } from "@/components/ScoreGauge";
import { useCalculatorEngagementTracking } from "@/lib/analytics";
import {
  DEFAULT_HOURS_PER_WEEK,
  DEFAULT_PAID_WEEKS,
  estimateUsTakeHomeMonthly,
  formatUSD,
} from "@/lib/incomeRent";
import { calculateQuickReadinessScore } from "@/lib/readinessScore";

export const QUICK_SCORE_DRAFT_KEY = "rrc_quick_score_draft";

function digitsOnly(value: string) {
  return value.replace(/[^0-9]/g, "");
}

function formatWholeInput(raw: string) {
  if (!raw) return "";
  const num = Number(raw);
  if (!Number.isFinite(num)) return "";
  return num.toLocaleString("en-US");
}

function hourlyDigits(value: string) {
  const cleaned = value.replace(/[^0-9.]/g, "");
  const parts = cleaned.split(".");
  return parts.length > 2 ? `${parts[0]}.${parts.slice(1).join("")}` : cleaned;
}

export default function QuickScoreForm() {
  const [rent, setRent] = useState("1800");
  const [payType, setPayType] = useState<"yearly" | "hourly">("yearly");
  const [income, setIncome] = useState("72000");
  const [savings, setSavings] = useState("5000");
  const [debt, setDebt] = useState("250");
  const [cosigner, setCosigner] = useState<"No" | "Yes">("No");

  const annualHours = DEFAULT_HOURS_PER_WEEK * DEFAULT_PAID_WEEKS;
  const annualIncomeNum = useMemo(() => {
    const num = Number(income) || 0;
    return payType === "hourly" ? Math.round(num * annualHours) : num;
  }, [income, payType, annualHours]);

  const values = useMemo(
    () => ({
      monthlyRent: Number(rent) || 0,
      annualIncome: annualIncomeNum,
      savings: Number(savings) || 0,
      monthlyDebt: Number(debt) || 0,
      hasCosigner: cosigner === "Yes",
    }),
    [rent, annualIncomeNum, savings, debt, cosigner],
  );

  const hasBasics = values.monthlyRent > 0 && values.annualIncome > 0;
  const result = useMemo(() => calculateQuickReadinessScore(values), [values]);
  const takeHomeMonthly = useMemo(
    () => estimateUsTakeHomeMonthly(values.annualIncome),
    [values.annualIncome],
  );
  const leftAfterRent = Math.round(takeHomeMonthly - values.monthlyRent);
  const markInteraction = useCalculatorEngagementTracking(
    "Quick Rent Readiness Score",
    hasBasics,
  );

  function switchPayType(next: "yearly" | "hourly") {
    if (next === payType) return;
    const current = Number(income) || 0;
    if (current > 0) {
      setIncome(
        next === "hourly"
          ? String(Math.round((current / annualHours) * 100) / 100)
          : String(Math.round(current * annualHours)),
      );
    }
    setPayType(next);
  }

  function saveDraftForFullAssessment() {
    try {
      window.sessionStorage.setItem(
        QUICK_SCORE_DRAFT_KEY,
        JSON.stringify({
          monthlyRent: rent,
          annualIncome: String(annualIncomeNum || ""),
          savings,
          monthlyDebt: debt,
          cosigner,
        }),
      );
    } catch {
      // Ignore storage errors in private browsing modes.
    }
  }

  return (
    <div id="readiness-score" className="quick-score" onChangeCapture={markInteraction}>
      <h2>Get your score in 30 seconds</h2>
      <p className="quick-score__intro">
        Change any number and your estimate updates instantly.
      </p>

      <div className="quick-score__grid">
        <div>
          <div className="quick-score__fields">
            <div>
              <div className="mb-1.5 flex min-h-[26px] items-center">
                <label htmlFor="quick-rent" className="!mb-0">Monthly rent</label>
              </div>
              <div className="quick-score__money">
                <span>$</span>
                <input
                  id="quick-rent"
                  type="text"
                  inputMode="numeric"
                  value={formatWholeInput(rent)}
                  onChange={(e) => setRent(digitsOnly(e.target.value))}
                  className="field-control"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex min-h-[26px] items-center justify-between gap-2">
                <label htmlFor="quick-income" className="!mb-0 whitespace-nowrap">
                  {payType === "yearly" ? "Income" : "Hourly"}
                </label>
                <div
                  className="inline-flex shrink-0 rounded-md border border-rule bg-paper p-0.5 text-[11px] font-bold"
                  role="group"
                  aria-label="Income pay type"
                >
                  {(["yearly", "hourly"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => switchPayType(mode)}
                      aria-pressed={payType === mode}
                      className={`rounded px-1.5 py-0.5 transition ${
                        payType === mode
                          ? "bg-white text-accent shadow-xs"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {mode === "yearly" ? "Yr" : "Hr"}
                    </button>
                  ))}
                </div>
              </div>
              <div className="quick-score__money">
                <span>$</span>
                <input
                  id="quick-income"
                  type="text"
                  inputMode={payType === "hourly" ? "decimal" : "numeric"}
                  value={payType === "hourly" ? income : formatWholeInput(income)}
                  onChange={(e) =>
                    setIncome(
                      payType === "hourly"
                        ? hourlyDigits(e.target.value)
                        : digitsOnly(e.target.value),
                    )
                  }
                  className="field-control"
                />
              </div>
            </div>

            <div>
              <label htmlFor="quick-savings">Move-in savings</label>
              <div className="quick-score__money">
                <span>$</span>
                <input
                  id="quick-savings"
                  type="text"
                  inputMode="numeric"
                  value={formatWholeInput(savings)}
                  onChange={(e) => setSavings(digitsOnly(e.target.value))}
                  className="field-control"
                />
              </div>
            </div>

            <div>
              <label htmlFor="quick-debt">Monthly debt</label>
              <div className="quick-score__money">
                <span>$</span>
                <input
                  id="quick-debt"
                  type="text"
                  inputMode="numeric"
                  value={formatWholeInput(debt)}
                  onChange={(e) => setDebt(digitsOnly(e.target.value))}
                  className="field-control"
                />
              </div>
            </div>

            <div className="col-span-2">
              <p className="mb-1.5 text-[13.5px] font-semibold text-ink-2">
                Have a co-signer?
              </p>
              <div
                className="grid grid-cols-2 gap-2"
                role="group"
                aria-label="Have a co-signer?"
              >
                {(["No", "Yes"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setCosigner(option)}
                    aria-pressed={cosigner === option}
                    className={`min-h-[42px] rounded-lg border px-3 text-sm font-semibold transition ${
                      cosigner === option
                        ? "border-accent bg-accent-soft text-accent-dark"
                        : "border-rule-strong bg-white text-ink-2 hover:border-muted"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="quick-score__actions">
            <Link
              href="/rent-readiness-score/#score-form"
              onClick={saveDraftForFullAssessment}
              className="btn-primary"
            >
              Get my full assessment
            </Link>
            <p className="quick-score__fine">
              No account. Your numbers carry over privately in your browser.
            </p>
            <p className="quick-score__fine">
              Estimate only. Rental decisions vary by landlord, credit history, and local rules.
            </p>
          </div>
        </div>

        <div className="quick-score__result">
          <div className="quick-score__result-head">
            <p>Rent Readiness Score</p>
          </div>

          <ScoreGauge
            score={hasBasics ? result.score : null}
            label={result.label}
            showPill
          />
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {hasBasics ? `Score ${result.score} out of 100, ${result.label}` : ""}
          </p>

          {hasBasics ? (
            <>
              <dl className="quick-score__rows">
                <div>
                  <dt>Income vs rent</dt>
                  <dd>{result.rentMultiple.toFixed(1)}x rent</dd>
                </div>
                <div>
                  <dt>Est. left after rent</dt>
                  <dd className={leftAfterRent < 0 ? "text-bad" : ""}>
                    {leftAfterRent >= 0
                      ? `${formatUSD(leftAfterRent)}/mo`
                      : `-${formatUSD(Math.abs(leftAfterRent))}/mo`}
                  </dd>
                </div>
                <div>
                  <dt>Move-in savings</dt>
                  <dd>
                    {result.savingsGap > 0
                      ? `${formatUSD(result.savingsGap)} short`
                      : "Covered"}
                  </dd>
                </div>
                <div>
                  <dt>Rent Twin</dt>
                  <dd>{result.rentTwin.title}</dd>
                </div>
              </dl>
              <div className="quick-score__next">
                <span>Top next step</span>
                <strong>{result.topNextStep}</strong>
              </div>
            </>
          ) : (
            <p className="quick-score__fine" style={{ marginTop: 16 }}>
              Enter your monthly rent and income to see your score.
            </p>
          )}
          <p className="quick-score__fine" style={{ marginTop: 14 }}>
            Est. left after rent uses 2026 federal tax &amp; FICA (before state tax). Quick score assumes no roommate, average credit, and a 1–3 month move.{" "}
            <Link
              href="/rent-readiness-score/#score-form"
              onClick={saveDraftForFullAssessment}
              className="text-link"
            >
              Customize in full assessment
            </Link>
            .
          </p>
          <p className="quick-score__fine mt-3">
            <Link href="/how-we-calculate/" className="text-link">
              How we calculate the score
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
