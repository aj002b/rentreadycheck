import { absoluteUrl } from "@/components/BreadcrumbJsonLd";
import { routeLastModifiedIso, siteConfig } from "@/lib/siteConfig";

// Structured Article schema with explicit dateModified synced to publicRoutes,
// giving search engines and AI answer engines verifiable freshness & provenance.
export function ArticleJsonLd({
  headline,
  description,
  path,
}: {
  headline: string;
  description: string;
  path: string;
}) {
  const domain = siteConfig.domain.replace(/\/+$/, "");
  const organizationId = `${domain}/#organization`;
  const url = absoluteUrl(path);
  const dateModified = routeLastModifiedIso(path);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url,
    inLanguage: "en-US",
    dateModified,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@id": organizationId,
    },
    publisher: {
      "@id": organizationId,
    },
    image: `${domain}${siteConfig.ogImage.url}`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
