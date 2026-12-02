export const siteConfig = {
  name: "RentReadyCheck",
  domain:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://rentreadycheck.com",
  contactEmail: "hello@rentreadycheck.com",
  githubUrl: "https://github.com/aj002b/rentreadycheck",
  lastUpdated: "December 2026",
  defaultLastModified: "2026-12-02",
  ogImage: {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "RentReadyCheck – free rent affordability calculators for US renters",
  },
  description:
    "Check if you're ready to rent before you apply, with US-focused apartment affordability, co-signer, move-in cost, and roommate calculators.",
};

// Every indexable route. Drives the sitemap, so add new pages here.
// lastModified is the date the page's content last changed. Update it when
// you change what a page says, not for styling-only changes.
export const publicRoutes = [
  { path: "/", priority: 1, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-by-state", priority: 0.9, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-california", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-texas", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-florida", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-new-york", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-pennsylvania", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-illinois", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-ohio", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-georgia", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-north-carolina", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-washington", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-massachusetts", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-new-jersey", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-virginia", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-colorado", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/income-needed-to-rent-in-arizona", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/rent-readiness-score", priority: 0.9, lastModified: "2026-12-02" },
  { path: "/rent-affordability-calculator", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/2-5x-vs-3x-rent", priority: 0.8, lastModified: "2026-11-13" },
  { path: "/cosigner-income-calculator", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/roommate-affordability-calculator", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/move-in-cost-calculator", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/rent-split-calculator", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/guides", priority: 0.75, lastModified: "2026-12-02" },
  { path: "/how-much-income-to-rent-800", priority: 0.65, lastModified: "2026-12-02" },
  { path: "/how-much-income-to-rent-900", priority: 0.65, lastModified: "2026-12-02" },
  { path: "/how-much-income-to-rent-1000", priority: 0.65, lastModified: "2026-12-02" },
  { path: "/how-much-income-to-rent-1100", priority: 0.65, lastModified: "2026-12-02" },
  { path: "/how-much-income-to-rent-1200", priority: 0.65, lastModified: "2026-12-02" },
  { path: "/how-much-income-to-rent-1300", priority: 0.65, lastModified: "2026-12-02" },
  { path: "/how-much-income-to-rent-1400", priority: 0.65, lastModified: "2026-12-02" },
  { path: "/how-much-income-to-rent-1500", priority: 0.65, lastModified: "2026-12-02" },
  { path: "/how-much-income-to-rent-1600", priority: 0.65, lastModified: "2026-12-02" },
  { path: "/how-much-income-to-rent-1800", priority: 0.65, lastModified: "2026-12-02" },
  { path: "/how-much-income-to-rent-2000", priority: 0.65, lastModified: "2026-12-02" },
  { path: "/how-much-income-to-rent-2200", priority: 0.65, lastModified: "2026-12-02" },
  { path: "/how-much-income-to-rent-2500", priority: 0.65, lastModified: "2026-12-02" },
  { path: "/how-much-income-to-rent-3000", priority: 0.65, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-on-30000-a-year", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-on-35000-a-year", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-on-40000-a-year", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-on-45000-a-year", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-on-50000-a-year", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-on-60000-a-year", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-on-70000-a-year", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-on-75000-a-year", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-on-80000-a-year", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-on-100000-a-year", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-making-15-an-hour", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-making-17-an-hour", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-making-18-an-hour", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-making-20-an-hour", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-making-22-an-hour", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-making-25-an-hour", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/how-much-rent-can-i-afford-making-30-an-hour", priority: 0.7, lastModified: "2026-12-02" },
  { path: "/rent-to-income-ratio-explained", priority: 0.65, lastModified: "2026-09-25" },
  { path: "/what-is-30-times-rent", priority: 0.65, lastModified: "2026-09-25" },
  { path: "/what-is-36-times-rent", priority: 0.65, lastModified: "2026-09-25" },
  { path: "/do-i-need-a-cosigner-for-an-apartment", priority: 0.65, lastModified: "2026-09-25" },
  { path: "/how-much-does-a-cosigner-need-to-earn", priority: 0.65, lastModified: "2026-09-25" },
  { path: "/can-roommates-combine-income-for-rent", priority: 0.65, lastModified: "2026-09-25" },
  { path: "/can-i-rent-with-bad-credit", priority: 0.65, lastModified: "2026-09-25" },
  { path: "/rental-application-fees-explained", priority: 0.65, lastModified: "2026-09-25" },
  { path: "/security-deposit-basics", priority: 0.65, lastModified: "2026-09-25" },
  { path: "/how-much-should-i-save-before-moving-out", priority: 0.65, lastModified: "2026-10-07" },
  { path: "/how-we-calculate", priority: 0.6, lastModified: "2026-12-02" },
  { path: "/about", priority: 0.5, lastModified: "2026-10-07" },
  { path: "/disclaimer", priority: 0.5, lastModified: "2026-05-20" },
  { path: "/privacy-policy", priority: 0.5, lastModified: "2026-10-21" },
  { path: "/contact", priority: 0.5, lastModified: "2026-11-13" },
] as const;

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const fullDate = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function findRoute(path?: string) {
  if (!path) return undefined;
  const normalized = path === "/" ? "/" : path.replace(/\/+$/, "");
  return publicRoutes.find((item) => item.path === normalized);
}

// ISO date (YYYY-MM-DD) synced to publicRoutes for JSON-LD and sitemap parity.
export function routeLastModifiedIso(path?: string): string {
  return findRoute(path)?.lastModified ?? siteConfig.defaultLastModified;
}

// "Reviewed December 2, 2026" synced with sitemap lastModified.
export function reviewedDateLabel(path?: string): string {
  const iso = routeLastModifiedIso(path);
  return fullDate.format(new Date(`${iso}T00:00:00Z`));
}

// "Last updated: December 2026" for a route, using its sitemap lastModified so
// the visible date and the sitemap never disagree.
export function lastUpdatedLabel(path: string) {
  const route = findRoute(path);
  const label = route
    ? monthYear.format(new Date(`${route.lastModified}T00:00:00Z`))
    : siteConfig.lastUpdated;
  return `Last updated: ${label}`;
}
