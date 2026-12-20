/**
 * The bare domain must not serve pages: canonicals, hreflang and the sitemap all use www. Vercel redirected the apex at the
 * domain level; Hostinger (since 13 Dec 2026) serves both hosts with 200, so every page existed twice. One 308 to www,
 * same path and query. Proxies pass the public host in x-forwarded-host; the Host header is the fallback.
 */
export function apexRedirect(host: string | null, pathname: string, search: string): string | null {
  const h = (host ?? "").split(",")[0].trim().toLowerCase().replace(/:\d+$/, "");
  return h === "ridesaudi.com" ? `https://www.ridesaudi.com${pathname}${search}` : null;
}
