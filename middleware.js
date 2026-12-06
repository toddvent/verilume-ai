// No site password (removed 2026-11-16). Every request passes straight through.
// Search indexing is controlled by two files, not by this middleware:
//   - vercel.json sends "X-Robots-Tag: noindex, nofollow, noarchive" on every route EXCEPT the public pages
//     (home, marketing pages, assessment start page, terms, privacy, enterprise contact) and the files crawlers need.
//   - robots.txt at the repo root lets crawlers into those public pages and blocks the app, account,
//     trial, ops-console, docs and API areas. sitemap.xml at the repo root lists the public pages.
// To make another page searchable, add it to the allowlist in vercel.json and to sitemap.xml.
// Returning nothing from an Edge Middleware function lets the request continue unchanged.
export default function middleware() {}
