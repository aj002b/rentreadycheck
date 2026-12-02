import { siteConfig } from "@/lib/siteConfig";

// Site-wide Organization and WebSite JSON-LD so search engines and AI systems
// can connect calculators, guides, and public source repositories to one entity.
export function SiteJsonLd() {
  const domain = siteConfig.domain.replace(/\/+$/, "");
  const organizationId = `${domain}/#organization`;
  const websiteId = `${domain}/#website`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteConfig.name,
        url: `${domain}/`,
        description: siteConfig.description,
        email: siteConfig.contactEmail,
        logo: {
          "@type": "ImageObject",
          url: `${domain}/icon.png`,
        },
        sameAs: [siteConfig.githubUrl],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${domain}/`,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en-US",
        publisher: {
          "@id": organizationId,
        },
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
