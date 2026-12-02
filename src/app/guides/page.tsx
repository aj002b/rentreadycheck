import type { Metadata } from "next";
import Link from "next/link";
import { DisclaimerBox } from "@/components/DisclaimerBox";
import { PublicPageHero, PublicPageShell } from "@/components/PublicPage";
import { stateRentLandingPages } from "@/lib/hudStateMetros";
import { incomeRentPages } from "@/lib/incomeRentPages";
import { rentAmounts } from "@/lib/seoLandingPages";
import { estimateDisclaimer } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Helpful Guides for US Renters | RentReadyCheck",
  },
  description:
    "Browse RentReadyCheck guides for US renters on apartment affordability, co-signers, move-in costs, application fees, security deposits, and roommate rent planning.",
};

const guideCards = [
  {
    title: "Income needed to rent by US state (FY 2027)",
    href: "/income-needed-to-rent-by-state",
    description: "Compare official FY 2027 HUD Fair Market Rents and required salary or hourly pay across all 50 states + D.C.",
  },
  {
    title: "What is the 3x rent rule?",
    href: "/rent-to-income-ratio-explained",
    description: "Understand how gross monthly income can be compared with monthly rent.",
  },
  {
    title: "What is 30 times rent?",
    href: "/what-is-30-times-rent",
    description: "See how the 30x annual (2.5x monthly) rent rule is calculated.",
  },
  {
    title: "What is 36 times rent?",
    href: "/what-is-36-times-rent",
    description: "See how the 36x annual (3x monthly) rent rule is calculated.",
  },
  {
    title: "Do I need a co-signer?",
    href: "/do-i-need-a-cosigner-for-an-apartment",
    description: "Learn when extra support may help an apartment application.",
  },
  {
    title: "How much does a co-signer need to earn?",
    href: "/how-much-does-a-cosigner-need-to-earn",
    description: "Estimate the income a co-signer may need for a given rent.",
  },
  {
    title: "Can roommates combine income for rent?",
    href: "/can-roommates-combine-income-for-rent",
    description: "Learn how shared leases can look at combined roommate income.",
  },
  {
    title: "How much should I save before moving?",
    href: "/how-much-should-i-save-before-moving-out",
    description: "Plan your security deposit, first month's rent, moving costs, and setup buffer.",
  },
  {
    title: "Can I rent with bad credit?",
    href: "/can-i-rent-with-bad-credit",
    description: "See why credit history is only one part of a rental application.",
  },
  {
    title: "Rental application fees",
    href: "/rental-application-fees-explained",
    description: "Estimate application fees alongside other move-in costs.",
  },
  {
    title: "Security deposit basics",
    href: "/security-deposit-basics",
    description: "Plan for the security deposit and first rent payment before move-in.",
  },
] as const;

const rentByIncomeLinks = incomeRentPages.map((page) => ({
  href: `/${page.slug}`,
  label: page.label,
}));

const incomeByRentLinks = rentAmounts.map((amount) => ({
  href: `/how-much-income-to-rent-${amount}`,
  label: `$${amount.toLocaleString("en-US")} rent`,
}));

const calculatorLinks = [
  { href: "/rent-affordability-calculator", label: "Rent Affordability Calculator" },
  { href: "/2-5x-vs-3x-rent", label: "2.5x vs 3x Rent Guide" },
  { href: "/cosigner-income-calculator", label: "Co-signer Income Calculator" },
  { href: "/roommate-affordability-calculator", label: "Roommate Affordability Calculator" },
  { href: "/move-in-cost-calculator", label: "Move-In Cost Calculator" },
  { href: "/rent-split-calculator", label: "Rent Split Calculator" },
] as const;

export default function GuidesPage() {
  return (
    <PublicPageShell>
      <PublicPageHero eyebrow="Guide library" title="Helpful guides for US renters">
        <p>
          Practical guides and calculators for apartment affordability, co-signer
          support, move-in costs, security deposits, and roommate rent planning.
        </p>
      </PublicPageHero>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {guideCards.map((guide) => (
          <Link key={guide.href + guide.title} href={guide.href} className="premium-card group flex h-full flex-col p-5 transition hover:border-accent">
            <h2 className="text-xl font-bold text-ink group-hover:text-accent">
              {guide.title}
            </h2>
            <p className="mt-3 flex-1 text-sm leading-6 text-muted">
              {guide.description}
            </p>
            <span className="mt-5 text-sm font-semibold text-accent">
              Read guide →
            </span>
          </Link>
        ))}
      </section>

      <section>
        <h2 className="text-2xl font-extrabold text-ink">
          Income needed to rent by US state &amp; metro
        </h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/income-needed-to-rent-by-state" className="chip-link">
            All 50 US states + D.C.
          </Link>
          {stateRentLandingPages.map((statePage) => (
            <Link
              key={statePage.routeSlug}
              href={`/${statePage.routeSlug}`}
              className="chip-link"
            >
              {statePage.name}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-extrabold text-ink">
          How much rent can you afford on…
        </h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {rentByIncomeLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="chip-link"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-extrabold text-ink">
          How much income do you need to rent…
        </h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {incomeByRentLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="chip-link"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-extrabold text-ink">
          Calculators
        </h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {calculatorLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="chip-link"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      <DisclaimerBox>{estimateDisclaimer}</DisclaimerBox>
    </PublicPageShell>
  );
}
