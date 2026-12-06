// No site password (removed 2026-11-16). Requests pass straight through, with one exception below.
//
// Source-code protection: backend/ and server.js are in the repo and Vercel serves repo files as static
// assets, so https://www.verilume.ai/backend/server.js and /server.js were publicly downloadable.
// Middleware runs before static files are served, so returning 404 here closes that.
// (backend/** must stay in the repo: the api/[...path].js function in vercel.json bundles it.)
//
// Search indexing is controlled by two files, not by this middleware:
//   - vercel.json sends "X-Robots-Tag: noindex, nofollow, noarchive" on every route EXCEPT the public pages
//     (home, marketing pages, assessment start page, terms, privacy, enterprise contact) and the files crawlers need.
//   - robots.txt at the repo root lets crawlers into those public pages and blocks the app, account,
//     trial, ops-console, docs and API areas. sitemap.xml at the repo root lists the public pages.
// To make another page searchable, add it to the allowlist in vercel.json and to sitemap.xml.

export const config = {
  matcher: ['/backend/:path*', '/server.js', '/server.js.txt', '/frontend/server.js', '/frontend/server.js.txt'],
};

export default function middleware() {
  return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain' } });
}
