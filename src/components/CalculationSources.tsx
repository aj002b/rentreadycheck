import Link from "next/link";
import { HUD_FMR_FISCAL_YEAR, HUD_FMR_SOURCE_URL } from "@/lib/hudStateRents";
import { reviewedDateLabel } from "@/lib/siteConfig";

export function CalculationSources({
  housingCosts = false,
  afterTax = false,
  hudFmr = false,
  path,
}: {
  housingCosts?: boolean;
  afterTax?: boolean;
  hudFmr?: boolean;
  path?: string;
}) {
  return (
    <aside className="rounded-xl border border-rule bg-paper p-5 text-sm leading-6 text-muted">
      <h2 className="font-bold text-ink">Sources and calculation method</h2>
      <p className="mt-2">
        Income multiples are examples of screening policies, not approval rules. See{" "}
        <a className="text-link" href="https://www.apartments.com/rental-manager/resources/screening/landlords-guide-tenant-screening">Apartments.com&apos;s tenant screening guide</a>.
        {housingCosts ? <> The 30% housing-cost comparison includes utilities, following <a className="text-link" href="https://www.huduser.gov/portal/datasets/cp/CHAS/bg_chas.html">HUD&apos;s cost-burden definition</a>.</> : null}
        {hudFmr ? <> State rent benchmarks are population-weighted averages from <a className="text-link" href={HUD_FMR_SOURCE_URL}>HUD&apos;s {HUD_FMR_FISCAL_YEAR} Fair Market Rents</a> (40th-percentile gross rent including basic utilities).</> : null}
        {afterTax ? <> Illustrative after-tax estimates use 2026 <a className="text-link" href="https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026">IRS single-filer federal tax brackets</a> and 7.65% employee FICA, excluding state/local taxes and payroll deductions.</> : null}
      </p>
      <p className="mt-2">
        <Link href="/how-we-calculate/" className="text-link">Read our formulas and score methodology</Link>. Content reviewed {reviewedDateLabel(path)}.
      </p>
    </aside>
  );
}
