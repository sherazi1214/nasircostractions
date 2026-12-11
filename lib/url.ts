// The site's public address (sitemap, robots, social cards).
// Priority: NEXT_PUBLIC_SITE_URL -> Vercel production domain -> localhost.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
  'http://localhost:3000'
).replace(/\/+$/, '');
