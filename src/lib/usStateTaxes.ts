import { estimateUsFederalAndFicaAnnual } from "@/lib/incomeRent";

export type StateTaxType = "none" | "flat" | "progressive";

export type TaxBracket = {
  upTo: number;
  rate: number;
};

export type StateTaxProfile = {
  code: string;
  type: StateTaxType;
  headlineRateLabel: string;
  standardDeduction: number;
  brackets: readonly TaxBracket[];
  localTaxNote?: string;
};

// Illustrative 2026 single-filer state individual income tax schedules for all 50 US states + D.C.
// Sources: Tax Foundation "State Individual Income Tax Rates and Brackets, 2026" and state revenue agencies.
// Excludes local/municipal income taxes, tax credits, and itemized deductions.
export const usStateTaxProfiles: Record<string, StateTaxProfile> = {
  AK: { code: "AK", type: "none", headlineRateLabel: "0% (no wage tax)", standardDeduction: 0, brackets: [] },
  AL: {
    code: "AL",
    type: "progressive",
    headlineRateLabel: "2%–5% progressive",
    standardDeduction: 3000,
    brackets: [
      { upTo: 500, rate: 0.02 },
      { upTo: 3000, rate: 0.04 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.05 },
    ],
  },
  AR: {
    code: "AR",
    type: "progressive",
    headlineRateLabel: "2%–3.7% progressive",
    standardDeduction: 2410,
    brackets: [
      { upTo: 5500, rate: 0.02 },
      { upTo: 10900, rate: 0.03 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.037 },
    ],
  },
  AZ: {
    code: "AZ",
    type: "flat",
    headlineRateLabel: "2.50% flat",
    standardDeduction: 16100,
    brackets: [{ upTo: Number.POSITIVE_INFINITY, rate: 0.025 }],
  },
  CA: {
    code: "CA",
    type: "progressive",
    headlineRateLabel: "1%–13.3% progressive",
    standardDeduction: 5900,
    brackets: [
      { upTo: 11456, rate: 0.01 },
      { upTo: 27157, rate: 0.02 },
      { upTo: 42861, rate: 0.04 },
      { upTo: 59498, rate: 0.06 },
      { upTo: 75197, rate: 0.08 },
      { upTo: 384109, rate: 0.093 },
      { upTo: 460927, rate: 0.103 },
      { upTo: 768213, rate: 0.113 },
      { upTo: 1000000, rate: 0.123 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.133 },
    ],
  },
  CO: {
    code: "CO",
    type: "flat",
    headlineRateLabel: "4.40% flat",
    standardDeduction: 16100,
    brackets: [{ upTo: Number.POSITIVE_INFINITY, rate: 0.044 }],
  },
  CT: {
    code: "CT",
    type: "progressive",
    headlineRateLabel: "2%–6.99% progressive",
    standardDeduction: 15000,
    brackets: [
      { upTo: 10000, rate: 0.02 },
      { upTo: 50000, rate: 0.045 },
      { upTo: 100000, rate: 0.055 },
      { upTo: 200000, rate: 0.06 },
      { upTo: 250000, rate: 0.065 },
      { upTo: 500000, rate: 0.069 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.0699 },
    ],
  },
  DC: {
    code: "DC",
    type: "progressive",
    headlineRateLabel: "4%–10.75% progressive",
    standardDeduction: 16100,
    brackets: [
      { upTo: 10000, rate: 0.04 },
      { upTo: 40000, rate: 0.06 },
      { upTo: 60000, rate: 0.065 },
      { upTo: 250000, rate: 0.085 },
      { upTo: 500000, rate: 0.0925 },
      { upTo: 1000000, rate: 0.0975 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.1075 },
    ],
  },
  DE: {
    code: "DE",
    type: "progressive",
    headlineRateLabel: "2.2%–6.6% progressive",
    standardDeduction: 3250,
    brackets: [
      { upTo: 2000, rate: 0 },
      { upTo: 5000, rate: 0.022 },
      { upTo: 10000, rate: 0.039 },
      { upTo: 20000, rate: 0.048 },
      { upTo: 25000, rate: 0.052 },
      { upTo: 60000, rate: 0.0555 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.066 },
    ],
  },
  FL: { code: "FL", type: "none", headlineRateLabel: "0% (no wage tax)", standardDeduction: 0, brackets: [] },
  GA: {
    code: "GA",
    type: "flat",
    headlineRateLabel: "5.09% flat",
    standardDeduction: 12000,
    brackets: [{ upTo: Number.POSITIVE_INFINITY, rate: 0.0509 }],
  },
  HI: {
    code: "HI",
    type: "progressive",
    headlineRateLabel: "1.4%–11% progressive",
    standardDeduction: 4400,
    brackets: [
      { upTo: 9600, rate: 0.014 },
      { upTo: 14400, rate: 0.032 },
      { upTo: 19200, rate: 0.055 },
      { upTo: 24000, rate: 0.064 },
      { upTo: 36000, rate: 0.068 },
      { upTo: 48000, rate: 0.072 },
      { upTo: 125000, rate: 0.076 },
      { upTo: 175000, rate: 0.0825 },
      { upTo: 225000, rate: 0.09 },
      { upTo: 325000, rate: 0.1 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.11 },
    ],
  },
  IA: {
    code: "IA",
    type: "flat",
    headlineRateLabel: "3.80% flat",
    standardDeduction: 16100,
    brackets: [{ upTo: Number.POSITIVE_INFINITY, rate: 0.038 }],
  },
  ID: {
    code: "ID",
    type: "flat",
    headlineRateLabel: "5.30% flat",
    standardDeduction: 16100,
    brackets: [{ upTo: Number.POSITIVE_INFINITY, rate: 0.053 }],
  },
  IL: {
    code: "IL",
    type: "flat",
    headlineRateLabel: "4.95% flat",
    standardDeduction: 2850,
    brackets: [{ upTo: Number.POSITIVE_INFINITY, rate: 0.0495 }],
  },
  IN: {
    code: "IN",
    type: "flat",
    headlineRateLabel: "2.95% flat",
    standardDeduction: 1000,
    brackets: [{ upTo: Number.POSITIVE_INFINITY, rate: 0.0295 }],
    localTaxNote: "Indiana counties also levy local income taxes (~1%–3%).",
  },
  KS: {
    code: "KS",
    type: "progressive",
    headlineRateLabel: "5.2%–5.58% progressive",
    standardDeduction: 3605,
    brackets: [
      { upTo: 23000, rate: 0.052 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.0558 },
    ],
  },
  KY: {
    code: "KY",
    type: "flat",
    headlineRateLabel: "3.50% flat",
    standardDeduction: 3270,
    brackets: [{ upTo: Number.POSITIVE_INFINITY, rate: 0.035 }],
  },
  LA: {
    code: "LA",
    type: "flat",
    headlineRateLabel: "3.00% flat",
    standardDeduction: 12500,
    brackets: [{ upTo: Number.POSITIVE_INFINITY, rate: 0.03 }],
  },
  MA: {
    code: "MA",
    type: "flat",
    headlineRateLabel: "5.00% flat (+4% over $1.08M)",
    standardDeduction: 4400,
    brackets: [
      { upTo: 1083150, rate: 0.05 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.09 },
    ],
  },
  MD: {
    code: "MD",
    type: "progressive",
    headlineRateLabel: "2%–5.75% progressive",
    standardDeduction: 2800,
    brackets: [
      { upTo: 1000, rate: 0.02 },
      { upTo: 2000, rate: 0.03 },
      { upTo: 3000, rate: 0.04 },
      { upTo: 100000, rate: 0.0475 },
      { upTo: 125000, rate: 0.05 },
      { upTo: 150000, rate: 0.0525 },
      { upTo: 250000, rate: 0.055 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.0575 },
    ],
    localTaxNote: "Maryland counties & Baltimore add 2.25%–3.2% local income tax.",
  },
  ME: {
    code: "ME",
    type: "progressive",
    headlineRateLabel: "5.8%–7.15% progressive",
    standardDeduction: 16100,
    brackets: [
      { upTo: 26800, rate: 0.058 },
      { upTo: 63450, rate: 0.0675 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.0715 },
    ],
  },
  MI: {
    code: "MI",
    type: "flat",
    headlineRateLabel: "4.25% flat",
    standardDeduction: 5800,
    brackets: [{ upTo: Number.POSITIVE_INFINITY, rate: 0.0425 }],
  },
  MN: {
    code: "MN",
    type: "progressive",
    headlineRateLabel: "5.35%–9.85% progressive",
    standardDeduction: 14950,
    brackets: [
      { upTo: 32570, rate: 0.0535 },
      { upTo: 106990, rate: 0.068 },
      { upTo: 198630, rate: 0.0785 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.0985 },
    ],
  },
  MO: {
    code: "MO",
    type: "progressive",
    headlineRateLabel: "2%–4.7% progressive",
    standardDeduction: 16100,
    brackets: [
      { upTo: 1313, rate: 0 },
      { upTo: 2626, rate: 0.02 },
      { upTo: 3939, rate: 0.025 },
      { upTo: 5252, rate: 0.03 },
      { upTo: 6565, rate: 0.035 },
      { upTo: 7878, rate: 0.04 },
      { upTo: 9191, rate: 0.045 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.047 },
    ],
  },
  MS: {
    code: "MS",
    type: "flat",
    headlineRateLabel: "4.00% flat (over $10k)",
    standardDeduction: 12300,
    brackets: [{ upTo: Number.POSITIVE_INFINITY, rate: 0.04 }],
  },
  MT: {
    code: "MT",
    type: "progressive",
    headlineRateLabel: "4.7%–5.65% progressive",
    standardDeduction: 16100,
    brackets: [
      { upTo: 21100, rate: 0.047 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.0565 },
    ],
  },
  NC: {
    code: "NC",
    type: "flat",
    headlineRateLabel: "3.99% flat",
    standardDeduction: 12750,
    brackets: [{ upTo: Number.POSITIVE_INFINITY, rate: 0.0399 }],
  },
  ND: {
    code: "ND",
    type: "progressive",
    headlineRateLabel: "0%–2.5% progressive",
    standardDeduction: 16100,
    brackets: [
      { upTo: 48475, rate: 0 },
      { upTo: 244825, rate: 0.0195 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.025 },
    ],
  },
  NE: {
    code: "NE",
    type: "progressive",
    headlineRateLabel: "2.46%–4.55% progressive",
    standardDeduction: 8600,
    brackets: [
      { upTo: 4030, rate: 0.0246 },
      { upTo: 24120, rate: 0.0351 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.0455 },
    ],
  },
  NH: { code: "NH", type: "none", headlineRateLabel: "0% (no wage tax)", standardDeduction: 0, brackets: [] },
  NJ: {
    code: "NJ",
    type: "progressive",
    headlineRateLabel: "1.4%–10.75% progressive",
    standardDeduction: 1000,
    brackets: [
      { upTo: 20000, rate: 0.014 },
      { upTo: 35000, rate: 0.0175 },
      { upTo: 40000, rate: 0.035 },
      { upTo: 75000, rate: 0.05525 },
      { upTo: 500000, rate: 0.0637 },
      { upTo: 1000000, rate: 0.0897 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.1075 },
    ],
  },
  NM: {
    code: "NM",
    type: "progressive",
    headlineRateLabel: "1.5%–5.9% progressive",
    standardDeduction: 16100,
    brackets: [
      { upTo: 5500, rate: 0.015 },
      { upTo: 16500, rate: 0.032 },
      { upTo: 33500, rate: 0.043 },
      { upTo: 66500, rate: 0.047 },
      { upTo: 210000, rate: 0.049 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.059 },
    ],
  },
  NV: { code: "NV", type: "none", headlineRateLabel: "0% (no wage tax)", standardDeduction: 0, brackets: [] },
  NY: {
    code: "NY",
    type: "progressive",
    headlineRateLabel: "3.9%–10.9% progressive",
    standardDeduction: 8000,
    brackets: [
      { upTo: 8500, rate: 0.039 },
      { upTo: 11700, rate: 0.044 },
      { upTo: 13900, rate: 0.0515 },
      { upTo: 80650, rate: 0.054 },
      { upTo: 215400, rate: 0.059 },
      { upTo: 1077550, rate: 0.0685 },
      { upTo: 5000000, rate: 0.0965 },
      { upTo: 25000000, rate: 0.103 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.109 },
    ],
    localTaxNote: "New York City residents pay an additional ~3.08%–3.88% city income tax.",
  },
  OH: {
    code: "OH",
    type: "progressive",
    headlineRateLabel: "0% up to $26k, 2.75% above",
    standardDeduction: 2400,
    brackets: [
      { upTo: 26050, rate: 0 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.0275 },
    ],
    localTaxNote: "Most Ohio cities levy an additional 1%–2.5% municipal income tax.",
  },
  OK: {
    code: "OK",
    type: "progressive",
    headlineRateLabel: "0.25%–4.5% progressive",
    standardDeduction: 6350,
    brackets: [
      { upTo: 1000, rate: 0.0025 },
      { upTo: 2500, rate: 0.0075 },
      { upTo: 3750, rate: 0.0175 },
      { upTo: 4900, rate: 0.0275 },
      { upTo: 7200, rate: 0.0375 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.045 },
    ],
  },
  OR: {
    code: "OR",
    type: "progressive",
    headlineRateLabel: "4.75%–9.9% progressive",
    standardDeduction: 2800,
    brackets: [
      { upTo: 4400, rate: 0.0475 },
      { upTo: 11050, rate: 0.0675 },
      { upTo: 125000, rate: 0.0875 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.099 },
    ],
  },
  PA: {
    code: "PA",
    type: "flat",
    headlineRateLabel: "3.07% flat",
    standardDeduction: 0,
    brackets: [{ upTo: Number.POSITIVE_INFINITY, rate: 0.0307 }],
    localTaxNote: "Most PA municipalities levy an additional ~1%–3.75% local wage tax.",
  },
  RI: {
    code: "RI",
    type: "progressive",
    headlineRateLabel: "3.75%–5.99% progressive",
    standardDeduction: 10900,
    brackets: [
      { upTo: 79900, rate: 0.0375 },
      { upTo: 181650, rate: 0.0475 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.0599 },
    ],
  },
  SC: {
    code: "SC",
    type: "progressive",
    headlineRateLabel: "0%–6.0% progressive",
    standardDeduction: 16100,
    brackets: [
      { upTo: 3560, rate: 0 },
      { upTo: 17830, rate: 0.03 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.06 },
    ],
  },
  SD: { code: "SD", type: "none", headlineRateLabel: "0% (no wage tax)", standardDeduction: 0, brackets: [] },
  TN: { code: "TN", type: "none", headlineRateLabel: "0% (no wage tax)", standardDeduction: 0, brackets: [] },
  TX: { code: "TX", type: "none", headlineRateLabel: "0% (no wage tax)", standardDeduction: 0, brackets: [] },
  UT: {
    code: "UT",
    type: "flat",
    headlineRateLabel: "4.50% flat",
    standardDeduction: 0,
    brackets: [{ upTo: Number.POSITIVE_INFINITY, rate: 0.045 }],
  },
  VA: {
    code: "VA",
    type: "progressive",
    headlineRateLabel: "2%–5.75% progressive",
    standardDeduction: 9680, // $8,750 standard deduction + $930 personal exemption
    brackets: [
      { upTo: 3000, rate: 0.02 },
      { upTo: 5000, rate: 0.03 },
      { upTo: 17000, rate: 0.05 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.0575 },
    ],
  },
  VT: {
    code: "VT",
    type: "progressive",
    headlineRateLabel: "3.35%–8.75% progressive",
    standardDeduction: 7400,
    brackets: [
      { upTo: 47900, rate: 0.0335 },
      { upTo: 116000, rate: 0.066 },
      { upTo: 242000, rate: 0.076 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.0875 },
    ],
  },
  WA: {
    code: "WA",
    type: "none",
    headlineRateLabel: "0% (no wage tax)",
    standardDeduction: 0,
    brackets: [],
  },
  WI: {
    code: "WI",
    type: "progressive",
    headlineRateLabel: "3.5%–7.65% progressive",
    standardDeduction: 13560,
    brackets: [
      { upTo: 14680, rate: 0.035 },
      { upTo: 29370, rate: 0.044 },
      { upTo: 323290, rate: 0.053 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.0765 },
    ],
  },
  WV: {
    code: "WV",
    type: "progressive",
    headlineRateLabel: "2.22%–4.82% progressive",
    standardDeduction: 2000,
    brackets: [
      { upTo: 10000, rate: 0.0222 },
      { upTo: 25000, rate: 0.0296 },
      { upTo: 40000, rate: 0.0333 },
      { upTo: 60000, rate: 0.0444 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.0482 },
    ],
  },
  WY: { code: "WY", type: "none", headlineRateLabel: "0% (no wage tax)", standardDeduction: 0, brackets: [] },
};

export function getStateTaxProfile(stateCode: string): StateTaxProfile | undefined {
  return usStateTaxProfiles[stateCode.toUpperCase()];
}

export function estimateStateIncomeTaxAnnual(annualGross: number, stateCode?: string): number {
  if (!stateCode || annualGross <= 0) return 0;
  const profile = getStateTaxProfile(stateCode);
  if (!profile || profile.type === "none" || profile.brackets.length === 0) return 0;

  const taxable = Math.max(0, annualGross - profile.standardDeduction);
  if (taxable <= 0) return 0;

  let tax = 0;
  let prev = 0;
  for (const bracket of profile.brackets) {
    if (taxable <= prev) break;
    const span = Math.min(taxable, bracket.upTo) - prev;
    tax += span * bracket.rate;
    prev = bracket.upTo;
  }
  return tax;
}

export function estimateStateTakeHomeBreakdown(annualGross: number, stateCode?: string) {
  if (annualGross <= 0) {
    return {
      grossMonthly: 0,
      federalAndFicaMonthly: 0,
      stateTaxMonthly: 0,
      takeHomeMonthly: 0,
      effectiveTotalTaxPct: 0,
      effectiveStateTaxPct: 0,
      taxProfile: stateCode ? getStateTaxProfile(stateCode) : undefined,
    };
  }

  const federalAndFicaAnnual = estimateUsFederalAndFicaAnnual(annualGross);
  const stateTaxAnnual = estimateStateIncomeTaxAnnual(annualGross, stateCode);
  const takeHomeAnnual = Math.max(0, annualGross - federalAndFicaAnnual - stateTaxAnnual);

  return {
    grossMonthly: annualGross / 12,
    federalAndFicaMonthly: federalAndFicaAnnual / 12,
    stateTaxMonthly: stateTaxAnnual / 12,
    takeHomeMonthly: takeHomeAnnual / 12,
    effectiveTotalTaxPct: ((federalAndFicaAnnual + stateTaxAnnual) / annualGross) * 100,
    effectiveStateTaxPct: (stateTaxAnnual / annualGross) * 100,
    taxProfile: stateCode ? getStateTaxProfile(stateCode) : undefined,
  };
}
