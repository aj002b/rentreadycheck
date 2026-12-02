import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IncomeRentPageView } from "@/components/IncomeRentPage";
import { SEOLandingPageView } from "@/components/SEOLandingPage";
import {
  buildStateLandingMetadata,
  StateRentLandingPageView,
} from "@/components/StateRentLandingPage";
import {
  getStateRentPageByRouteSlug,
  stateRentLandingPages,
} from "@/lib/hudStateMetros";
import { getIncomeRentPage, incomeRentPages } from "@/lib/incomeRentPages";
import { rentAmountPages } from "@/lib/seoLandingPages";

// Generates one static page per entry in incomeRentPages ("rent on this
// income"), rentAmountPages ("income for this rent"), and stateRentLandingPages
// ("income needed to rent in <state>"). Named routes elsewhere in src/app take
// precedence over this catch-all segment.
export const dynamicParams = false;

type Props = { params: Promise<{ incomePage: string }> };

function findPage(slug: string) {
  return (
    getIncomeRentPage(slug) ??
    rentAmountPages.find((page) => page.slug === slug) ??
    getStateRentPageByRouteSlug(slug)
  );
}

export function generateStaticParams() {
  return [
    ...incomeRentPages.map((page) => ({ incomePage: page.slug })),
    ...rentAmountPages.map((page) => ({ incomePage: page.slug })),
    ...stateRentLandingPages.map((page) => ({ incomePage: page.routeSlug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).incomePage;
  const page = findPage(slug);

  if (!page) {
    return {};
  }

  if ("metros" in page) {
    const { title, description } = buildStateLandingMetadata(page);
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: `/${page.routeSlug}/` },
    };
  }

  return {
    title: { absolute: page.title },
    description: page.description,
  };
}

export default async function IncomeRentRoute({ params }: Props) {
  const page = findPage((await params).incomePage);

  if (!page) {
    notFound();
  }

  if ("metros" in page) {
    return <StateRentLandingPageView page={page} />;
  }

  return "payType" in page ? (
    <IncomeRentPageView page={page} />
  ) : (
    <SEOLandingPageView page={page} />
  );
}
