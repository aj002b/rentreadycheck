// Shared math for the "how much rent can I afford on X" pages and calculator.
// All figures use gross (pre-tax) income.

export type PayType = "yearly" | "hourly";

export const DEFAULT_HOURS_PER_WEEK = 40;
export const DEFAULT_PAID_WEEKS = 52;

export function annualGrossIncome({
  payType,
  amount,
  hoursPerWeek = DEFAULT_HOURS_PER_WEEK,
  paidWeeks = DEFAULT_PAID_WEEKS,
}: {
  payType: PayType;
  amount: number;
  hoursPerWeek?: number;
  paidWeeks?: number;
}): number {
  if (!(amount > 0)) {
    return 0;
  }

  if (payType === "yearly") {
    return amount;
  }

  return amount * Math.max(hoursPerWeek, 0) * Math.max(paidWeeks, 0);
}

export type RentRule = {
  id: "3x" | "2.5x" | "30%";
  name: string;
  formula: string;
  maxRent: (monthlyGross: number) => number;
  incomeNeeded: (monthlyRent: number) => number;
};

// Ordered strictest (lowest rent) to most lenient.
export const rentRules: RentRule[] = [
  {
    id: "30%",
    name: "30% for housing costs",
    formula: "Monthly gross income × 0.30",
    maxRent: (monthlyGross) => monthlyGross * 0.3,
    incomeNeeded: (monthlyRent) => (monthlyRent / 0.3) * 12,
  },
  {
    id: "3x",
    name: "3x monthly rent",
    formula: "Monthly gross income ÷ 3",
    maxRent: (monthlyGross) => monthlyGross / 3,
    incomeNeeded: (monthlyRent) => monthlyRent * 36,
  },
  {
    id: "2.5x",
    name: "2.5x monthly rent",
    formula: "Monthly gross income ÷ 2.5",
    maxRent: (monthlyGross) => monthlyGross / 2.5,
    incomeNeeded: (monthlyRent) => monthlyRent * 30,
  },
];

export function getRule(id: RentRule["id"]): RentRule {
  return rentRules.find((rule) => rule.id === id) as RentRule;
}

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatUSD(value: number): string {
  return usd.format(Math.round(value));
}

export function formatHourly(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

// 2026 IRS single-filer standard deduction & federal marginal tax brackets
// (IRS inflation adjustments for tax year 2026). Used for illustrative
// after-tax budget estimates before state/local tax and payroll deductions.
export const US_2026_SINGLE_STANDARD_DEDUCTION = 16_100;
const US_2026_SINGLE_BRACKETS: Array<[number, number]> = [
  [12_400, 0.1],
  [50_400, 0.12],
  [105_700, 0.22],
  [201_775, 0.24],
  [256_225, 0.32],
  [640_600, 0.35],
  [Number.POSITIVE_INFINITY, 0.37],
];
const US_2026_SOCIAL_SECURITY_WAGE_BASE = 184_500;
const SOCIAL_SECURITY_RATE = 0.062;
const MEDICARE_RATE = 0.0145;

// Illustrative annual federal income tax + employee FICA for a single filer.
export function estimateUsFederalAndFicaAnnual(annualGross: number): number {
  if (!(annualGross > 0)) {
    return 0;
  }

  const taxable = Math.max(0, annualGross - US_2026_SINGLE_STANDARD_DEDUCTION);
  let federalTax = 0;
  let previousLimit = 0;

  for (const [limit, rate] of US_2026_SINGLE_BRACKETS) {
    if (taxable <= previousLimit) break;
    const slice = Math.min(taxable, limit) - previousLimit;
    federalTax += slice * rate;
    previousLimit = limit;
  }

  const socialSecurity =
    Math.min(annualGross, US_2026_SOCIAL_SECURITY_WAGE_BASE) * SOCIAL_SECURITY_RATE;
  const medicare = annualGross * MEDICARE_RATE;

  return federalTax + socialSecurity + medicare;
}

// Illustrative monthly take-home pay after federal income tax & FICA
// (single filer, before state/local tax, health insurance, or 401(k)).
export function estimateUsTakeHomeMonthly(annualGross: number): number {
  if (!(annualGross > 0)) {
    return 0;
  }
  const annualNet = Math.max(0, annualGross - estimateUsFederalAndFicaAnnual(annualGross));
  return annualNet / 12;
}

// Full-time hourly wage equivalent for a target annual gross income.
export function hourlyWageForAnnual(
  annualGross: number,
  hoursPerWeek = DEFAULT_HOURS_PER_WEEK,
  paidWeeks = DEFAULT_PAID_WEEKS,
): number {
  const annualHours = hoursPerWeek * paidWeeks;
  if (!(annualGross > 0) || !(annualHours > 0)) {
    return 0;
  }
  return annualGross / annualHours;
}
