import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  getLocalizedPath,
  getRouteFromSlug,
  hasLocale,
  isPublishedLocale,
  localeCookieName,
  type Locale,
} from "@/i18n/config";

const retiredLocale = "it";
const retiredLocaleTarget: Locale = "en";
const retiredLocaleRoutes: Record<string, string> = {
  "/sitiweb": "/websites",
  "/siti-web": "/websites",
  "/servizi": "/services",
  "/contatti": "/contact",
};

function redirectRetiredLocale(request: NextRequest) {
  const url = request.nextUrl.clone();
  const slug = url.pathname.slice(retiredLocale.length + 1) || "/";
  const route = retiredLocaleRoutes[slug] ?? getRouteFromSlug(slug);

  url.pathname = route
    ? getLocalizedPath(retiredLocaleTarget, route)
    : `/${retiredLocaleTarget}`;

  return NextResponse.redirect(url, 301);
}

function getPreferredLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get(localeCookieName)?.value;

  if (cookieLocale && isPublishedLocale(cookieLocale)) return cookieLocale;

  const header = request.headers.get("accept-language") ?? "";

  const languages = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const quality = params
        .map((param) => param.trim())
        .find((param) => param.startsWith("q="));

      return {
        language: tag.trim().toLowerCase().split("-")[0],
        quality: quality ? Number.parseFloat(quality.slice(2)) : 1,
      };
    })
    .filter((item) => item.language && item.quality > 0)
    .sort((a, b) => b.quality - a.quality);

  const match = languages.find((item) => isPublishedLocale(item.language));

  return match && isPublishedLocale(match.language)
    ? match.language
    : defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [firstSegment] = pathname.split("/").filter(Boolean);

  if (firstSegment === retiredLocale) return redirectRetiredLocale(request);

  if (firstSegment && hasLocale(firstSegment)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-locale", firstSegment);

    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const url = request.nextUrl.clone();
  const locale = getPreferredLocale(request);

  const route = getRouteFromSlug(pathname);

  url.pathname = route
    ? getLocalizedPath(locale, route)
    : `/${locale}${pathname}`;

  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language, Cookie");

  return response;
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
