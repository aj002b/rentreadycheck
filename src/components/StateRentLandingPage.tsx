import Link from "next/link";
import { ArticleJsonLd } from "@/components/ArticleJsonLd";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { CalculationSources } from "@/components/CalculationSources";
import { DisclaimerBox } from "@/components/DisclaimerBox";
import { FAQJsonLd } from "@/components/FAQJsonLd";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { RentReferencingCalculator } from "@/components/calculators/RentReferencingCalculator";
import {
  getStateSummaryForCode,
  stateRentLandingPages,
  type StateRentLandingData,
} from "@/lib/hudStateMetros";
import {
  type BedroomCount,
  bedroomLabel,
  getStateFmr,
  HUD_FMR_CSV_PATH,
  HUD_FMR_FISCAL_YEAR,
  incomeNeededForFmr,
  statesSortedByFmr,
  usNationalHudFmr,
} from "@/lib/hudStateRents";
import { formatHourly, formatUSD } from "@/lib/incomeRent";
import type { FAQItem } from "@/lib/site";
import { estimateDisclaimer } from "@/lib/site";
import { estimateStateTakeHomeBreakdown, getStateTaxProfile } from "@/lib/usStateTaxes";

const sortedDesc1Br = [...statesSortedByFmr(1)].reverse();

export function buildStateLandingMetadata(page: StateRentLandingData) {
  const summary = getStateSummaryForCode(page.code);
  const inc1Br = incomeNeededForFmr(summary.fmr1, "3x");
  const inc2Br = incomeNeededForFmr(summary.fmr2, "3x");
  const topMetro = page.metros[0];
  const title = `Income Needed to Rent in ${page.name} (${HUD_FMR_FISCAL_YEAR} HUD Metro Data) | RentReadyCheck`;
  const description = `To rent an average 1-bedroom in ${page.name} (${formatUSD(summary.fmr1)}/mo), a 3x check requires ${formatUSD(inc1Br.annual)}/yr (~${formatHourly(inc1Br.hourly)}/hr); a 2-BR (${formatUSD(summary.fmr2)}/mo) needs ${formatUSD(inc2Br.annual)}/yr. Compare ${topMetro.name} and ${page.metros.length} major metros + 2026 ${page.code} after-tax budget.`;
  return { title, description };
}

export function StateRentLandingPageView({ page }: { page: StateRentLandingData }) {
  const path = `/${page.routeSlug}/`;
  const summary = getStateSummaryForCode(page.code);
  const taxProfile = getStateTaxProfile(page.code);
  const { title: _title, description } = buildStateLandingMetadata(page);
  void _title;

  const inc1Br3x = incomeNeededForFmr(summary.fmr1, "3x");
  const inc1Br30 = incomeNeededForFmr(summary.fmr1, "30%");
  const inc2Br3x = incomeNeededForFmr(summary.fmr2, "3x");
  const roommate2BrShare = Math.round(summary.fmr2 / 2);
  const roommate2Br3x = incomeNeededForFmr(roommate2BrShare, "3x");
  const takeHome1Br = estimateStateTakeHomeBreakdown(inc1Br3x.annual, page.code);
  const leftAfter1Br = Math.max(0, takeHome1Br.takeHomeMonthly - summary.fmr1);

  const rankExpensive = sortedDesc1Br.findIndex((s) => s.code === page.code) + 1;
  const vsNational = summary.fmr1 - usNationalHudFmr.fmr1;
  const topMetro = page.metros[0];
  const mostAffordableMetro = page.metros[page.metros.length - 1];
  const topMetro3x = incomeNeededForFmr(topMetro.fmr1, "3x");

  const peerStates = stateRentLandingPages
    .filter((s) => s.code !== page.code)
    .slice(0, 6);

  const bedroomRows: BedroomCount[] = [0, 1, 2, 3];

  const faqs: FAQItem[] = [
    {
      question: `How much income do you need to rent a 1-bedroom apartment in ${page.name}?`,
      answer: `In ${HUD_FMR_FISCAL_YEAR} HUD Fair Market Rent data, the population-weighted statewide 1-bedroom FMR in ${page.name} is ${formatUSD(summary.fmr1)}/month. Under a common 3x monthly rent check, that points to ${formatUSD(inc1Br3x.annual)}/year (about ${formatHourly(inc1Br3x.hourly)}/hour working 40 hours/week for 52 weeks). Under HUD's 30% housing-cost guideline, it points to ${formatUSD(inc1Br30.annual)}/year. Major metros like ${topMetro.name} (${formatUSD(topMetro.fmr1)}/month) require more.`,
    },
    {
      question: `What is the most expensive and most affordable major metro in ${page.name}?`,
      answer: `Among ${page.name}'s major HUD metro areas, ${topMetro.name} has the highest ${HUD_FMR_FISCAL_YEAR} 1-bedroom Fair Market Rent at ${formatUSD(topMetro.fmr1)}/month (${formatUSD(topMetro3x.annual)}/year at 3x), while ${mostAffordableMetro.name} sits at ${formatUSD(mostAffordableMetro.fmr1)}/month. Non-metro rural counties in ${page.name} go as low as ${formatUSD(summary.lowestArea1Br)}/month (${summary.lowestAreaName}).`,
    },
    {
      question: `How much is left after taxes and rent in ${page.name} on ${formatUSD(inc1Br3x.annual)}/year?`,
      answer: `On ${formatUSD(inc1Br3x.annual)}/year gross income, a single filer in ${page.name} takes home roughly ${formatUSD(takeHome1Br.takeHomeMonthly)}/month after estimated 2026 federal income tax, 7.65% FICA, and ${taxProfile?.type === "none" ? "$0 state wage tax" : `${page.name} state income tax (${formatUSD(takeHome1Br.stateTaxMonthly)}/month)`}. Subtracting ${formatUSD(summary.fmr1)} rent leaves about ${formatUSD(leftAfter1Br)}/month for groceries, transit, utilities, insurance, and savings.${taxProfile?.localTaxNote ? ` ${taxProfile.localTaxNote}` : ""}`,
    },
    {
      question: `How much does splitting a 2-bedroom with a roommate save in ${page.name}?`,
      answer: `The statewide ${HUD_FMR_FISCAL_YEAR} HUD 2-bedroom Fair Market Rent in ${page.name} is ${formatUSD(summary.fmr2)}/month. Splitting it 50/50 brings each renter's share to ${formatUSD(roommate2BrShare)}/month — lowering each person's 3x income benchmark to ${formatUSD(roommate2Br3x.annual)}/year (~${formatHourly(roommate2Br3x.hourly)}/hour), which is ${formatUSD(inc1Br3x.annual - roommate2Br3x.annual)}/year less than renting a 1-bedroom alone.`,
    },
    {
      question: `Do landlords in ${page.name} require 3x rent or allow co-signers?`,
      answer: `Many apartment communities in ${page.name} use a 2.5x to 3x gross monthly income benchmark, though exact policies vary by landlord and city. If your income is short of 3x rent, some landlords accept a roommate's combined income, proof of liquid savings, or a co-signer (often screened at 4x–6x monthly rent${page.code === "NY" ? ", or up to 80x monthly rent in New York City" : ""}).`,
    },
  ];

  return (
    <>
      <ArticleJsonLd
        headline={`Income Needed to Rent in ${page.name} (${HUD_FMR_FISCAL_YEAR} HUD Data)`}
        description={description}
        path={path}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Rent by State", href: "/income-needed-to-rent-by-state/" },
          { name: page.name, href: path },
        ]}
      />
      <FAQJsonLd items={faqs} />

      <div className="site-container space-y-10 pb-14 sm:space-y-12">
        {/* Hero */}
        <section className="page-band py-8 md:py-12">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap gap-1.5">
              <li>
                <Link href="/" className="inline-block py-1 hover:underline">
                  Home
                </Link>{" "}
                /
              </li>
              <li>
                <Link
                  href="/income-needed-to-rent-by-state/"
                  className="inline-block py-1 hover:underline"
                >
                  Rent by State
                </Link>{" "}
                /
              </li>
              <li aria-current="page" className="py-1 font-semibold text-ink-2">
                {page.name}
              </li>
            </ol>
          </nav>

          <p className="mt-5 text-sm font-medium text-muted">
            {HUD_FMR_FISCAL_YEAR} HUD Fair Market Rents &amp; 2026 {page.code} Tax Estimate · Ranked #{rankExpensive} of 51 US states + D.C.
          </p>
          <h1 className="mt-3 max-w-4xl text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-4xl md:text-[3rem]">
            Income needed to rent in {page.name} ({HUD_FMR_FISCAL_YEAR})
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-ink-2">
            Across {page.name}, the population-weighted {HUD_FMR_FISCAL_YEAR} HUD Fair Market Rent
            is <strong>{formatUSD(summary.fmr1)}/month</strong> for a 1-bedroom (
            {vsNational >= 0
              ? `${formatUSD(vsNational)}/mo above`
              : `${formatUSD(Math.abs(vsNational))}/mo below`}{" "}
            the {formatUSD(usNationalHudFmr.fmr1)} US average) and{" "}
            <strong>{formatUSD(summary.fmr2)}/month</strong> for a 2-bedroom. Meeting a standard
            3x landlord income check takes <strong>{formatUSD(inc1Br3x.annual)}/year</strong>{" "}
            (~{formatHourly(inc1Br3x.hourly)}/hour full time) for a 1-bedroom — or{" "}
            <strong>{formatUSD(topMetro3x.annual)}/year</strong> in {topMetro.name}.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                {page.code} 1-BR HUD FMR
              </p>
              <p className="mt-1 text-2xl font-extrabold text-ink [font-variant-numeric:tabular-nums]">
                {formatUSD(summary.fmr1)}
                <span className="text-sm font-medium text-muted"> /mo</span>
              </p>
              <p className="mt-1 text-xs text-muted">40th-percentile gross rent</p>
            </div>
            <div className="rounded-xl bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                3x income (1-BR)
              </p>
              <p className="mt-1 text-2xl font-extrabold text-ink [font-variant-numeric:tabular-nums]">
                {formatUSD(inc1Br3x.annual)}
                <span className="text-sm font-medium text-muted"> /yr</span>
              </p>
              <p className="mt-1 text-xs text-muted [font-variant-numeric:tabular-nums]">
                ~{formatHourly(inc1Br3x.hourly)}/hr (40h/wk × 52 wks)
              </p>
            </div>
            <div className="rounded-xl bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                {page.code} 2-BR HUD FMR
              </p>
              <p className="mt-1 text-2xl font-extrabold text-ink [font-variant-numeric:tabular-nums]">
                {formatUSD(summary.fmr2)}
                <span className="text-sm font-medium text-muted"> /mo</span>
              </p>
              <p className="mt-1 text-xs text-muted [font-variant-numeric:tabular-nums]">
                {formatUSD(inc2Br3x.annual)}/yr solo · {formatUSD(roommate2Br3x.annual)}/yr split
              </p>
            </div>
            <div className="rounded-xl bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                2026 {page.code} income tax
              </p>
              <p className="mt-1 text-xl font-extrabold text-ink">
                {taxProfile?.type === "none" ? "0% Wage Tax" : taxProfile?.headlineRateLabel}
              </p>
              <p className="mt-1 text-xs text-muted [font-variant-numeric:tabular-nums]">
                Est. {formatUSD(leftAfter1Br)}/mo left after 1-BR &amp; tax
              </p>
            </div>
          </div>
        </section>

        {/* Embedded state-aware calculator */}
        <section id="calculator" aria-labelledby="calc-heading" className="scroll-mt-24 space-y-4">
          <div>
            <h2 id="calc-heading" className="text-2xl font-bold text-ink">
              {page.name} rent affordability &amp; take-home calculator
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm leading-6 text-muted">
              Pre-filled with {page.name}&apos;s {formatUSD(summary.fmr1)} 1-bedroom HUD average
              and 2026 {page.name} state tax schedule. Enter your target city rent and salary to
              check 2.5x/3x rules and real take-home pay.
            </p>
          </div>
          <RentReferencingCalculator
            initialRent={String(summary.fmr1)}
            initialState={page.code}
          />
        </section>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <article className="min-w-0 space-y-10 leading-7 text-ink-2">
            {/* Metro table */}
            <section aria-labelledby="metros-heading" className="space-y-4">
              <h2 id="metros-heading" className="text-2xl font-bold text-ink">
                Income needed across major {page.name} metro areas ({HUD_FMR_FISCAL_YEAR})
              </h2>
              <p>
                Rents vary widely inside {page.name} across its {page.totalMetros} HUD Metro FMR
                Areas and {page.totalCounties} counties. Below are the {page.metros.length} major
                metros from official {HUD_FMR_FISCAL_YEAR} HUD Fair Market Rents, ranked from
                highest to lowest 1-bedroom rent:
              </p>
              <div className="overflow-x-auto rounded-xl border border-rule bg-white">
                <table className="w-full text-left text-[13px] sm:text-sm">
                  <caption className="sr-only">
                    {HUD_FMR_FISCAL_YEAR} HUD Fair Market Rents and 3x income needed in major {page.name} metros
                  </caption>
                  <thead className="bg-paper text-muted">
                    <tr>
                      <th scope="col" className="px-3 py-3 font-semibold sm:px-4">
                        HUD Metro Area
                      </th>
                      <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-semibold sm:px-4">
                        1-BR FMR
                      </th>
                      <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-semibold sm:px-4">
                        3x Income (1-BR)
                      </th>
                      <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-semibold sm:px-4">
                        Hourly
                      </th>
                      <th scope="col" className="hidden whitespace-nowrap px-3 py-3 text-right font-semibold sm:table-cell sm:px-4">
                        2-BR FMR
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule [font-variant-numeric:tabular-nums]">
                    {page.metros.map((m) => {
                      const m3x = incomeNeededForFmr(m.fmr1, "3x");
                      return (
                        <tr key={m.name} className="hover:bg-paper/60">
                          <th scope="row" className="px-3 py-3 font-semibold text-ink sm:px-4">
                            {m.name}
                          </th>
                          <td className="whitespace-nowrap px-3 py-3 text-right font-bold text-ink sm:px-4">
                            {formatUSD(m.fmr1)}
                          </td>
                          <td className="whitespace-nowrap px-3 py-3 text-right text-ink-2 sm:px-4">
                            {formatUSD(m3x.annual)}/yr
                          </td>
                          <td className="whitespace-nowrap px-3 py-3 text-right text-ink-2 sm:px-4">
                            {formatHourly(m3x.hourly)}/hr
                          </td>
                          <td className="hidden whitespace-nowrap px-3 py-3 text-right text-muted sm:table-cell sm:px-4">
                            {formatUSD(m.fmr2)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-muted">
                Lowest-cost HUD area in {page.name}: <strong>{summary.lowestAreaName}</strong> at{" "}
                {formatUSD(summary.lowestArea1Br)}/month for a 1-bedroom (
                {formatUSD(summary.lowestArea1Br * 36)}/year at 3x).
              </p>
            </section>

            {/* Bedroom & State After-Tax table */}
            <section aria-labelledby="bedrooms-heading" className="space-y-4">
              <h2 id="bedrooms-heading" className="text-2xl font-bold text-ink">
                Studio to 3-bedroom income &amp; {page.name} after-tax budget
              </h2>
              <p>
                {taxProfile?.type === "none" ? (
                  <>
                    Because {page.name} levies <strong>no state income tax on wages</strong>,
                    renters keep more of every dollar compared with high-tax states. The table
                    below shows estimated 2026 single-filer take-home pay (after federal income tax
                    and 7.65% FICA) at the exact 3x gross income for each apartment size:
                  </>
                ) : (
                  <>
                    Landlords verify gross income, but {page.name} renters pay rent from take-home
                    pay after federal tax, 7.65% FICA, and {page.name} state income tax (
                    <strong>{taxProfile?.headlineRateLabel}</strong>). Here is what a single
                    filer&apos;s monthly budget looks like at the 3x income level for each bedroom
                    size:
                  </>
                )}
              </p>
              <div className="overflow-x-auto rounded-xl border border-rule bg-white">
                <table className="w-full text-left text-[13px] sm:text-sm">
                  <caption className="sr-only">
                    {page.name} statewide {HUD_FMR_FISCAL_YEAR} HUD Fair Market Rents and estimated after-tax budget by bedroom count
                  </caption>
                  <thead className="bg-paper text-muted">
                    <tr>
                      <th scope="col" className="px-3 py-3 font-semibold sm:px-4">Size</th>
                      <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-semibold sm:px-4">HUD FMR</th>
                      <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-semibold sm:px-4">3x / yr</th>
                      <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-semibold sm:px-4">Est. net/mo</th>
                      <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-semibold sm:px-4">Left/mo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule [font-variant-numeric:tabular-nums]">
                    {bedroomRows.map((br) => {
                      const fmr = getStateFmr(summary, br);
                      const needed = incomeNeededForFmr(fmr, "3x");
                      const bd = estimateStateTakeHomeBreakdown(needed.annual, page.code);
                      const left = Math.max(0, bd.takeHomeMonthly - fmr);
                      return (
                        <tr key={br}>
                          <th scope="row" className="whitespace-nowrap px-3 py-3 font-semibold text-ink sm:px-4">
                            {bedroomLabel(br)}
                          </th>
                          <td className="whitespace-nowrap px-3 py-3 text-right font-bold text-ink sm:px-4">
                            {formatUSD(fmr)}
                          </td>
                          <td className="whitespace-nowrap px-3 py-3 text-right text-ink-2 sm:px-4">
                            {formatUSD(needed.annual)}
                          </td>
                          <td className="whitespace-nowrap px-3 py-3 text-right text-ink-2 sm:px-4">
                            {formatUSD(bd.takeHomeMonthly)}
                          </td>
                          <td className="whitespace-nowrap px-3 py-3 text-right font-semibold text-ink sm:px-4">
                            {formatUSD(left)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {taxProfile?.localTaxNote ? (
                <p className="rounded-lg bg-warn-soft p-3 text-sm leading-6 text-warn">
                  <strong>Local tax note:</strong> {taxProfile.localTaxNote} That reduces actual
                  take-home pay further if you live inside a taxing municipality.
                </p>
              ) : null}
            </section>

            {/* Roommates & Co-signers */}
            <section aria-labelledby="roommates-heading" className="space-y-3">
              <h2 id="roommates-heading" className="text-2xl font-bold text-ink">
                Roommates &amp; co-signers in {page.name}
              </h2>
              <p>
                Splitting a statewide average 2-bedroom ({formatUSD(summary.fmr2)}/month) 50/50
                with one roommate cuts each renter&apos;s monthly housing cost to{" "}
                <strong>{formatUSD(roommate2BrShare)}/month</strong> — reducing the 3x income
                benchmark from {formatUSD(inc1Br3x.annual)}/year (solo 1-bedroom) down to{" "}
                <strong>{formatUSD(roommate2Br3x.annual)}/year</strong> (~
                {formatHourly(roommate2Br3x.hourly)}/hour) per person.
              </p>
              <p>
                Need help planning a shared lease or guarantor? Try the{" "}
                <Link href="/roommate-affordability-calculator/" className="text-link">
                  roommate affordability calculator
                </Link>
                ,{" "}
                <Link href="/rent-split-calculator/" className="text-link">
                  rent split calculator
                </Link>
                , or{" "}
                <Link href="/cosigner-income-calculator/" className="text-link">
                  co-signer income calculator
                </Link>
                .
              </p>
            </section>
          </article>

          <aside className="space-y-5">
            <DisclaimerBox>{estimateDisclaimer}</DisclaimerBox>

            <div className="rounded-xl border border-rule bg-white p-5">
              <h2 className="text-lg font-bold text-ink">Compare all 50 states</h2>
              <p className="mt-1.5 text-sm leading-6 text-muted">
                See how {page.name} ranks against every US state and Washington, D.C. or download
                the full {HUD_FMR_FISCAL_YEAR} HUD CSV.
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <Link
                  href="/income-needed-to-rent-by-state/"
                  className="text-sm font-bold text-accent hover:underline"
                >
                  50-state rent affordability table →
                </Link>
                <a
                  href={HUD_FMR_CSV_PATH}
                  download
                  className="text-sm font-bold text-ink hover:text-accent hover:underline"
                >
                  Download {HUD_FMR_FISCAL_YEAR} CSV dataset →
                </a>
              </div>
            </div>

            <nav
              aria-labelledby="other-states-heading"
              className="rounded-xl border border-rule bg-white p-5"
            >
              <h2 id="other-states-heading" className="text-lg font-bold text-ink">
                Other major US states
              </h2>
              <ul className="mt-2 space-y-0.5 text-sm">
                {peerStates.map((s) => (
                  <li key={s.code}>
                    <Link
                      href={`/${s.routeSlug}/`}
                      className="inline-block py-1.5 font-bold text-accent hover:underline"
                    >
                      Income to rent in {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>

        <CalculationSources housingCosts afterTax hudFmr path={path} />
        <FAQSection items={faqs} />
        <RelatedTools />
      </div>
    </>
  );
}
