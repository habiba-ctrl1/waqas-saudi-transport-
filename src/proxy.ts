import { createServerClient } from "@supabase/ssr";
import { safeNext } from "@/lib/wa-business";
import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { servicePath, type ServiceKey } from "./lib/site";

const intl = createMiddleware(routing);

/**
 * /admin is outside next-intl (no locale prefix, never indexed). Here we only refresh the Supabase
 * session cookie and bounce anonymous visitors; real authorization is enforced in the pages/APIs.
 */
async function admin(request: NextRequest) {
  const response = NextResponse.next({ request });
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return response;
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => list.forEach(({ name, value, options }) => {
        request.cookies.set(name, value);
        response.cookies.set(name, value, options);
      }),
    },
  });
  const { data } = await supabase.auth.getUser();
  const path = request.nextUrl.pathname;
  const isLogin = path.replace(/\/$/, "") === "/admin/login";
  if (!data.user && !isLogin) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    // Remember the page (for example the one a button in the alert email opens) so sign-in continues there.
    const next = safeNext(path + request.nextUrl.search);
    url.search = next ? `?next=${encodeURIComponent(next)}` : "";
    return NextResponse.redirect(url);
  }
  return response;
}

/** Bare-domain requests answer 200 today, so Google has indexed some ridesaudi.com URLs beside the www ones (GSC,
 * Dec 2026). One host only: 301 to https://www.ridesaudi.com with the same path and query. */
const BARE_HOST = "ridesaudi.com";
const CANONICAL_ORIGIN = "https://www.ridesaudi.com";

export default function proxy(request: NextRequest) {
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
  if (host === BARE_HOST) {
    const target = new URL(request.nextUrl.pathname + request.nextUrl.search, CANONICAL_ORIGIN);
    return NextResponse.redirect(target, 301);
  }
  const path = request.nextUrl.pathname;
  if (path === "/admin" || path.startsWith("/admin/")) return admin(request);

  // Mixed-case URLs (/EN/fleet/) -> one lowercase URL in a single hop, instead of a prefixed 404 (/en/EN/fleet/).
  if (/[A-Z]/.test(path)) {
    const url = request.nextUrl.clone();
    const lower = path.toLowerCase();
    url.pathname = lower.endsWith("/") ? lower : `${lower}/`;
    return NextResponse.redirect(url, 301);
  }

  // Legacy /{locale}/?service=x (already indexed) -> the real service page, query string dropped.
  const home = path.match(/^\/(en|ar)\/?$/);
  const svc = request.nextUrl.searchParams.get("service");
  if (home && svc && Object.prototype.hasOwnProperty.call(servicePath, svc)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${home[1]}${servicePath[svc as ServiceKey]}`;
    url.search = "";
    return NextResponse.redirect(url, 301);
  }

  // Locale-less content URLs (/services/...) -> default locale, permanently.
  if (!/^\/(en|ar)(\/|$)/.test(path) && path !== "/") {
    const url = request.nextUrl.clone();
    url.pathname = `/${routing.defaultLocale}${path.endsWith("/") ? path : `${path}/`}`;
    return NextResponse.redirect(url, 301);
  }
  return intl(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
