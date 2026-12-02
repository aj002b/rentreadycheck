import type { Metadata } from "next";
import Link from "next/link";
import { AdPlaceholder } from "@/components/AdPlaceholder";
import { DisclaimerBox } from "@/components/DisclaimerBox";
import { FAQJsonLd } from "@/components/FAQJsonLd";
import { FAQSection } from "@/components/FAQSection";
import { PublicPageHero, PublicPageShell } from "@/components/PublicPage";
import { RelatedTools } from "@/components/RelatedTools";
import { RentSplitCalculator } from "@/components/calculators/RentSplitCalculator";
import { WebApplicationJsonLd } from "@/components/WebApplicationJsonLd";
import type { FAQItem } from "@/lib/site";
import { reviewedDateLabel } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Rent Split Calculator for Roommates",
  description:
    "Free rent splitter for roommates. Split monthly apartment rent equally, by income, or by room size for 2, 3, or 4 people.",
};

const faqs: FAQItem[] = [
  { question: "What is the fairest way to split rent?", answer: "There is no single fair method. Equal splits are simple, income-based splits consider ability to pay, and room-size splits reflect bedroom differences." },
  { question: "How does an income-based rent split work?", answer: "Each roommate pays a share based on their share of total household income, so higher earners pay more." },
  { question: "How does a room-size split work?", answer: "Each room gets a score, such as 1 for small, 1.25 for medium, and 1.5 for large. Rent is split by those scores." },
  { question: "Should bills be split the same way as rent?", answer: "Some households split bills equally even when rent is split differently. Agree this clearly before moving in." },
  { question: "Can this calculator settle a disagreement?", answer: "It can show options, but roommates still need to agree what feels fair for their situation." },
];

export default function RentSplitPage() {
  return (
    <>
      <FAQJsonLd items={faqs} />
      <WebApplicationJsonLd
        name="Rent Split Calculator"
        description="Split monthly rent equally, by roommate income, or by room size for two to four roommates."
        path="/rent-split-calculator/"
      />
      <PublicPageShell>
        <PublicPageHero path="/rent-split-calculator" title="Rent Split Calculator for Roommates">
          <p>
            Compare equal, income-based, and room-size rent splits for two, three,
            or four roommates.
          </p>
        </PublicPageHero>
        <RentSplitCalculator />
        <section className="prose prose-slate max-w-none space-y-8">
          <div>
            <h2>Compare three splits for $1,800 rent</h2>
            <p>For two roommates earning $36,000 and $54,000 a year, an equal split is $900 each. An income-based split is $720 and $1,080 because their shares of combined income are 40% and 60%. Room scores of 1 and 1.5 also give a $720 / $1,080 split, for a different reason: each room&apos;s share of the total score.</p>
            <p>Try the methods above and agree which costs are shared before moving. <Link href="/how-we-calculate/">See the rent split formulas</Link>.</p>
          </div>
          <div>
            <h2>Best ways to split rent fairly</h2>
            <p>
              A fair rent split depends on the household. Equal splits are quick and
              easy, while income-based and room-size splits can feel fairer when
              people have very different incomes or bedrooms.
            </p>
          </div>
          <div>
            <h2>Equal split vs income split</h2>
            <p>
              Equal splits are easiest to explain. Income splits can reduce pressure
              on a lower earner, but everyone needs to be comfortable sharing income
              information. If income also affects whether you can apply for a home,
              use the{" "}
              <Link href="/roommate-affordability-calculator">roommate affordability calculator</Link>.
            </p>
          </div>
          <AdPlaceholder />
          <div>
            <h2>Room-size split explanation</h2>
            <p>
              Room-size scores are a simple way to account for different bedrooms.
              A small room might be 1, a medium room 1.25, and a large room 1.5.
              The scores do not have to be perfect; they just make the conversation
              more structured.
            </p>
          </div>
          <div>
            <h2>Remember the full moving budget</h2>
            <p>
              Rent is only one part of sharing a home. The{" "}
              <Link href="/move-in-cost-calculator">move-in cost calculator</Link>{" "}
              can help estimate security deposit, first month rent, and shared setup costs.
            </p>
          </div>
        </section>
        <p className="text-sm text-muted">Worked examples created by RentReadyCheck. Reviewed {reviewedDateLabel("/rent-split-calculator")}.</p>
        <FAQSection items={faqs} />
        <DisclaimerBox />
        <RelatedTools currentPath="/rent-split-calculator" />
      </PublicPageShell>
    </>
  );
}
