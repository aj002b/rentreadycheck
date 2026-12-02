import type { Metadata } from "next";
import Link from "next/link";
import { ArticleJsonLd } from "@/components/ArticleJsonLd";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { CalculationSources } from "@/components/CalculationSources";
import { DatasetJsonLd } from "@/components/DatasetJsonLd";
import { DisclaimerBox } from "@/components/DisclaimerBox";
import { FAQJsonLd } from "@/components/FAQJsonLd";
import { FAQSection } from "@/components/FAQSection";
import { HudStateRentExplorer } from "@/components/HudStateRentExplorer";
import { RelatedTools } from "@/components/RelatedTools";
import { stateRentLandingPages } from "@/lib/hudStateMetros";
import {
  affordableStatesForRentCap,
  HUD_FMR_CSV_PATH,
  HUD_FMR_FISCAL_YEAR,
  HUD_FMR_SOURCE_URL,
  incomeNeededForFmr,
  statesSortedByFmr,
  usNationalHudFmr,
} from "@/lib/hudStateRents";
import { formatHourly, formatUSD } from "@/lib/incomeRent";
import type { FAQItem } from "@/lib/site";
import { estimateDisclaimer } from "@/lib/site";

const PAGE_PATH = "/income-needed-to-rent-by-state/";

const nat1Br3x = incomeNeededForFmr(usNationalHudFmr.fmr1, "3x");
const nat1Br30 = incomeNeededForFmr(usNationalHudFmr.fmr1, "30%");
const nat2Br3x = incomeNeededForFmr(usNationalHudFmr.fmr2, "3x");
const sorted1Br = statesSortedByFmr(1);
const lowest5 = sorted1Br.slice(0, 5);
const highest5 = [...sorted1Br].reverse().slice(0, 5);
const cheapest = lowest5[0];
const priciest = highest5[0];
const cheapest3x = incomeNeededForFmr(cheapest.fmr1, "3x");
const priciest3x = incomeNeededForFmr(priciest.fmr1, "3x");
const twentyHrFittingCount = affordableStatesForRentCap((20 * 2080) / 12 / 3, 1).affordable.length;

const pageDescription = `Compare the income and hourly wage needed to rent in all 50 US states + D.C. using official ${HUD_FMR_FISCAL_YEAR} HUD Fair Market Rents. National 1-BR average: ${formatUSD(usNationalHudFmr.fmr1)}/mo (${formatUSD(nat1Br3x.annual)}/yr or ${formatHourly(nat1Br3x.hourly)}/hr at 3x rent).`;

export const metadata: Metadata = {
  title: {
    absolute: `Income Needed to Rent in Every US State (${HUD_FMR_FISCAL_YEAR} HUD Data) | RentReadyCheck`,
  },
  description: pageDescription,
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    title: `Income Needed to Rent in Every US State (${HUD_FMR_FISCAL_YEAR} HUD Data)`,
    description: pageDescription,
    url: PAGE_PATH,
    type: "article",
  },
};

const faqs: FAQItem[] = [
  {
    question: `How much income do you need to rent an average 1-bedroom apartment in the US in ${HUD_FMR_FISCAL_YEAR}?`,
    answer: `Across all 50 states and Washington, D.C., the population-weighted ${HUD_FMR_FISCAL_YEAR} HUD 1-Bedroom Fair Market Rent is ${formatUSD(usNationalHudFmr.fmr1)} a month. Under a common 3x monthly rent check, that requires about ${formatUSD(nat1Br3x.annual)} a year (roughly ${formatHourly(nat1Br3x.hourly)}/hour working 40 hours a week for 52 weeks). Under HUD's 30% housing-cost guideline, it requires about ${formatUSD(nat1Br30.annual)} a year.`,
  },
  {
    question: "Which US states are the most affordable and most expensive to rent in?",
    answer: `Based on population-weighted ${HUD_FMR_FISCAL_YEAR} HUD 1-Bedroom Fair Market Rents, the most affordable states are ${lowest5.map((s) => `${s.name} (${formatUSD(s.fmr1)}/mo)`).join(", ")}. The most expensive jurisdictions are ${highest5.map((s) => `${s.name} (${formatUSD(s.fmr1)}/mo)`).join(", ")}.`,
  },
  {
    question: "What is HUD Fair Market Rent (FMR), and does it include utilities?",
    answer:
      "HUD Fair Market Rent represents the 40th-percentile gross rent — base rent plus essential utilities such as electricity, gas, water, and trash (excluding telephone, cable, and internet) — for standard-quality rental units in each county or HUD Metro FMR Area. Because it sits at the 40th percentile rather than luxury listings, asking rents in high-demand neighborhoods can be higher.",
  },
  {
    question: "Why is my city's rent higher than my state's average in the table?",
    answer:
      "Statewide averages blend expensive metro areas with lower-cost rural counties weighted by 2024 population. For example, California's statewide 1-bedroom FMR is $2,151/month, while the Santa Cruz-Watsonville HUD metro area reaches $3,390/month. Each state row lists its highest-cost HUD area so you can see how much metro prices diverge from the state average.",
  },
  {
    question: "Can I download the 50-state HUD rent affordability dataset?",
    answer:
      "Yes. Use the Download CSV button above the table to download the complete 50-state plus Washington, D.C. FY 2027 HUD Fair Market Rent and required-income table (Studio through 4-Bedroom, 3x and 30% benchmarks, and highest/lowest HUD areas) for free.",
  },
];

export default function IncomeNeededByStatePage() {
  return (
    <>
      <DatasetJsonLd
        name={`US Income Needed to Rent by State (${HUD_FMR_FISCAL_YEAR} HUD Fair Market Rents)`}
        description={pageDescription}
        path={PAGE_PATH}
      />
      <ArticleJsonLd
        headline={`Income Needed to Rent in Every US State (${HUD_FMR_FISCAL_YEAR} HUD Data)`}
        description={pageDescription}
        path={PAGE_PATH}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Guides", href: "/guides/" },
          { name: "Income needed to rent by state", href: PAGE_PATH },
        ]}
      />
      <FAQJsonLd items={faqs} />

      <div className="site-container space-y-10 pb-14 sm:space-y-12">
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
                <Link href="/guides/" className="inline-block py-1 hover:underline">
                  Guides
                </Link>{" "}
                /
              </li>
              <li aria-current="page" className="py-1 font-semibold text-ink-2">
                Income needed to rent by state
              </li>
            </ol>
          </nav>

          <p className="mt-5 text-sm font-medium text-muted">
            Official {HUD_FMR_FISCAL_YEAR} HUD Fair Market Rent Dataset · 50 States + D.C.
          </p>
          <h1 className="mt-3 max-w-4xl text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-4xl md:text-[3rem]">
            Income needed to rent in every US state ({HUD_FMR_FISCAL_YEAR})
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-ink-2">
            Across the United States, the population-weighted {HUD_FMR_FISCAL_YEAR} HUD Fair Market
            Rent for a 1-bedroom apartment is <strong>{formatUSD(usNationalHudFmr.fmr1)}/month</strong>{" "}
            ({formatUSD(usNationalHudFmr.fmr2)}/month for a 2-bedroom). Meeting a standard 3x
            monthly rent check requires <strong>{formatUSD(nat1Br3x.annual)}/year</strong>{" "}
            (~{formatHourly(nat1Br3x.hourly)}/hour full time) for a 1-bedroom, ranging from{" "}
            <strong>{formatUSD(cheapest3x.annual)}/year</strong> in {cheapest.name} to{" "}
            <strong>{formatUSD(priciest3x.annual)}/year</strong> in {priciest.name}.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#state-table" className="btn-primary">
              Explore all 50 states + D.C.
            </a>
            <a
              href={HUD_FMR_CSV_PATH}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-rule bg-white px-5 py-3 text-sm font-bold text-ink transition hover:border-accent hover:text-accent"
            >
              Download {HUD_FMR_FISCAL_YEAR} CSV
            </a>
          </div>
        </section>

        <section id="state-table" aria-labelledby="state-table-heading" className="scroll-mt-24 space-y-4">
          <div>
            <h2 id="state-table-heading" className="text-2xl font-bold text-ink">
              Interactive {HUD_FMR_FISCAL_YEAR} state-by-state rent &amp; income table
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm leading-6 text-muted">
              Switch bedroom sizes or income rules, sort any column, or enter your own salary or
              hourly wage to see which states fit your budget.
            </p>
          </div>
          <HudStateRentExplorer />
        </section>

        <section aria-labelledby="state-deep-dives-heading" className="space-y-3">
          <h2 id="state-deep-dives-heading" className="text-2xl font-bold text-ink">
            Major state &amp; metro rent guides
          </h2>
          <p className="max-w-3xl text-sm leading-6 text-muted">
            Drill into city-by-city HUD metro rents, 2026 state income tax take-home pay, and
            roommate breakdowns for the 15 largest US rental markets:
          </p>
          <div className="flex flex-wrap gap-2">
            {stateRentLandingPages.map((statePage) => (
              <Link
                key={statePage.code}
                href={`/${statePage.routeSlug}/`}
                className="chip-link"
              >
                {statePage.name} ({statePage.metros.length} metros)
              </Link>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <article className="min-w-0 space-y-10 leading-7 text-ink-2">
            <section aria-labelledby="takeaways-heading" className="space-y-4">
              <h2 id="takeaways-heading" className="text-2xl font-bold text-ink">
                Key takeaways from {HUD_FMR_FISCAL_YEAR} HUD Fair Market Rents
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-rule bg-white p-5">
                  <h3 className="text-base font-bold text-ink">5 most affordable states (1-BR)</h3>
                  <ol className="mt-3 space-y-2 text-sm [font-variant-numeric:tabular-nums]">
                    {lowest5.map((s, idx) => {
                      const inc = incomeNeededForFmr(s.fmr1, "3x");
                      return (
                        <li key={s.code} className="flex items-baseline justify-between gap-2 border-t border-rule pt-2 first:border-t-0 first:pt-0">
                          <span className="font-semibold text-ink">
                            {idx + 1}. {s.name}
                          </span>
                          <span className="text-right text-ink-2">
                            {formatUSD(s.fmr1)}/mo · {formatHourly(inc.hourly)}/hr
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="rounded-xl border border-rule bg-white p-5">
                  <h3 className="text-base font-bold text-ink">5 most expensive states / D.C. (1-BR)</h3>
                  <ol className="mt-3 space-y-2 text-sm [font-variant-numeric:tabular-nums]">
                    {highest5.map((s, idx) => {
                      const inc = incomeNeededForFmr(s.fmr1, "3x");
                      return (
                        <li key={s.code} className="flex items-baseline justify-between gap-2 border-t border-rule pt-2 first:border-t-0 first:pt-0">
                          <span className="font-semibold text-ink">
                            {idx + 1}. {s.name}
                          </span>
                          <span className="text-right text-ink-2">
                            {formatUSD(s.fmr1)}/mo · {formatHourly(inc.hourly)}/hr
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>
              <p>
                Upgrading from a 1-bedroom ({formatUSD(usNationalHudFmr.fmr1)}/mo national average)
                to a 2-bedroom ({formatUSD(usNationalHudFmr.fmr2)}/mo) raises the 3x income
                threshold by{" "}
                <strong>{formatUSD(nat2Br3x.annual - nat1Br3x.annual)}/year</strong> — from{" "}
                {formatUSD(nat1Br3x.annual)} to {formatUSD(nat2Br3x.annual)} a year — unless you
                split the unit with a roommate.
              </p>
            </section>

            <section aria-labelledby="what-is-fmr-heading" className="space-y-3">
              <h2 id="what-is-fmr-heading" className="text-2xl font-bold text-ink">
                What HUD Fair Market Rent measures (and why metro rents differ)
              </h2>
              <p>
                Published annually by the{" "}
                <a href={HUD_FMR_SOURCE_URL} className="text-link">
                  U.S. Department of Housing and Urban Development (HUD)
                </a>
                , Fair Market Rent (FMR) estimates the <strong>40th-percentile gross rent</strong>{" "}
                — contract rent plus essential utilities (electricity, gas, water, trash) — for
                standard-quality apartments in every US county and HUD Metro FMR Area.
              </p>
              <p>
                Keep two practical caveats in mind when comparing these benchmarks with apartment
                listings:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>40th percentile vs. median listings:</strong> FMR captures moderately
                  priced existing rentals, not newly built luxury apartments. Median asking rents on
                  listing portals in fast-growing neighborhoods can run higher.
                </li>
                <li>
                  <strong>Metro variation within states:</strong> Statewide averages weight each
                  county and metro by its 2024 population. Major coastal metros like New York City,
                  San Francisco/Santa Cruz, Boston, Miami, and Seattle sit well above their state
                  averages, while rural counties sit well below.
                </li>
                <li>
                  <strong>Gross rent vs. base rent:</strong> Because HUD FMR includes basic
                  utilities, it maps closely to HUD&apos;s 30% housing-cost guideline. Landlords
                  running a 3x screening check typically multiply base lease rent alone by 3.
                </li>
              </ul>
            </section>

            <section aria-labelledby="method-heading" className="space-y-3">
              <h2 id="method-heading" className="text-2xl font-bold text-ink">
                How we calculate state averages and required incomes
              </h2>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Population-weighted state averages:</strong> Using the official{" "}
                  {HUD_FMR_FISCAL_YEAR} HUD FMR county and town dataset across all 50 states and
                  Washington, D.C. (334.9 million 2024 population), each state&apos;s FMR is
                  weighted by <code>pop2024</code> so larger rental markets carry proportional
                  weight rather than letting low-population rural counties skew the average.
                </li>
                <li>
                  <strong>3x landlord rule:</strong> Annual gross income ={" "}
                  <code>monthly FMR × 36</code>. Full-time hourly wage ={" "}
                  <code>annual income ÷ 2,080</code> (40 hours/week × 52 weeks).
                </li>
                <li>
                  <strong>30% HUD guideline:</strong> Annual gross income ={" "}
                  <code>monthly FMR × 12 ÷ 0.30</code> (equivalent to 3.33× monthly rent).
                </li>
                <li>
                  <strong>After-tax remainder:</strong> Subtracts 2026 single-filer federal income
                  tax ($16,100 standard deduction + 2026 brackets) and 7.65% employee FICA, then
                  subtracts the state&apos;s monthly FMR. Excludes state/local income taxes and
                  payroll deductions. Read full details on{" "}
                  <Link href="/how-we-calculate/" className="text-link">
                    how we calculate our estimates
                  </Link>
                  .
                </li>
              </ul>
            </section>

            <section aria-labelledby="next-steps-heading" className="space-y-3">
              <h2 id="next-steps-heading" className="text-2xl font-bold text-ink">
                If your state&apos;s rent is above 3x your income
              </h2>
              <p>
                A single full-time worker earning $20/hour ($41,600/year, or $1,156/month under 3x)
                meets the 3x 1-bedroom benchmark in <strong>{twentyHrFittingCount} of 51</strong> US
                states + D.C. — mostly in the Midwest and South — while coastal states typically
                require a higher salary, a roommate, or a co-signer. Use these tools to plan your
                exact numbers:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Link href="/rent-affordability-calculator/" className="chip-link">
                  Rent affordability calculator
                </Link>
                <Link href="/roommate-affordability-calculator/" className="chip-link">
                  Roommate affordability calculator
                </Link>
                <Link href="/cosigner-income-calculator/" className="chip-link">
                  Co-signer income calculator
                </Link>
                <Link href="/move-in-cost-calculator/" className="chip-link">
                  Move-in cost calculator
                </Link>
                <Link href="/rent-readiness-score/" className="chip-link">
                  Rent Readiness Score
                </Link>
              </div>
            </section>
          </article>

          <aside className="space-y-5">
            <DisclaimerBox>{estimateDisclaimer}</DisclaimerBox>
            <nav aria-labelledby="popular-income-heading" className="rounded-xl border border-rule bg-white p-5">
              <h2 id="popular-income-heading" className="text-lg font-bold text-ink">
                Popular income guides
              </h2>
              <ul className="mt-2 space-y-0.5 text-sm">
                {[
                  { href: "/how-much-rent-can-i-afford-making-15-an-hour/", label: "Rent on $15 an hour" },
                  { href: "/how-much-rent-can-i-afford-making-20-an-hour/", label: "Rent on $20 an hour" },
                  { href: "/how-much-rent-can-i-afford-making-25-an-hour/", label: "Rent on $25 an hour" },
                  { href: "/how-much-rent-can-i-afford-on-50000-a-year/", label: "Rent on $50,000 a year" },
                  { href: "/how-much-rent-can-i-afford-on-75000-a-year/", label: "Rent on $75,000 a year" },
                  { href: "/how-much-income-to-rent-1500/", label: "Income for $1,500 rent" },
                  { href: "/how-much-income-to-rent-2000/", label: "Income for $2,000 rent" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-1.5 font-bold text-accent hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>

        <CalculationSources housingCosts afterTax hudFmr path={PAGE_PATH} />
        <FAQSection items={faqs} />
        <RelatedTools />
      </div>
    </>
  );
}
