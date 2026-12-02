import { absoluteUrl } from "@/components/BreadcrumbJsonLd";
import {
  HUD_FMR_CSV_PATH,
  HUD_FMR_FISCAL_YEAR,
  HUD_FMR_SOURCE_URL,
  HUD_FMR_TEMPORAL_COVERAGE,
} from "@/lib/hudStateRents";
import { routeLastModifiedIso, siteConfig } from "@/lib/siteConfig";

export function DatasetJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  const domain = siteConfig.domain.replace(/\/+$/, "");
  const organizationId = `${domain}/#organization`;
  const url = absoluteUrl(path);
  const csvUrl = `${domain}${HUD_FMR_CSV_PATH}`;
  const dateModified = routeLastModifiedIso(path);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name,
    description,
    url,
    inLanguage: "en-US",
    version: HUD_FMR_FISCAL_YEAR,
    dateModified,
    temporalCoverage: HUD_FMR_TEMPORAL_COVERAGE,
    spatialCoverage: {
      "@type": "Place",
      name: "United States (50 states and Washington, D.C.)",
    },
    creator: {
      "@id": organizationId,
    },
    publisher: {
      "@id": organizationId,
    },
    isBasedOn: {
      "@type": "Dataset",
      name: `U.S. Department of Housing and Urban Development (HUD) ${HUD_FMR_FISCAL_YEAR} Fair Market Rents`,
      url: HUD_FMR_SOURCE_URL,
      creator: {
        "@type": "GovernmentOrganization",
        name: "U.S. Department of Housing and Urban Development",
        url: "https://www.huduser.gov",
      },
    },
    variableMeasured: [
      "Population-weighted Fair Market Rent (Studio, 1-BR, 2-BR, 3-BR, 4-BR)",
      "Annual gross income needed at 3x monthly rent",
      "Full-time hourly wage needed at 3x monthly rent (2,080 hours/year)",
      "Annual gross income needed under the 30% housing-cost guideline",
    ],
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl: csvUrl,
        name: `US Rent Affordability by State (${HUD_FMR_FISCAL_YEAR} HUD FMR) CSV`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
