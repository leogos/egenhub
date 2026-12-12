export const locales = ["tr", "en"] as const;

export type Locale = (typeof locales)[number];

export const publishedLocales: readonly Locale[] = ["tr", "en"];

export const defaultLocale: Locale = "en";

export const localeCookieName = "NEXT_LOCALE";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://egenhub.com";

export const openGraphLocales: Record<Locale, string> = {
  tr: "tr_TR",
  en: "en_US",
};

export const localeNames: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English",
};

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function isPublishedLocale(value: string): value is Locale {
  return (publishedLocales as readonly string[]).includes(value);
}

export const routeLocaleMap = {
  "/": locales,
  "/websites": locales,
  "/social-media": locales,
  "/services": locales,
  "/contact": locales,
  "/about": locales,
} as const satisfies Record<string, readonly Locale[]>;

export type AppRoute = keyof typeof routeLocaleMap;

export type RouteLocale<R extends AppRoute> = (typeof routeLocaleMap)[R][number];

export const routeLocales: Record<string, readonly Locale[]> = routeLocaleMap;

export const routeSlugs: Record<string, Partial<Record<Locale, string>>> = {
  "/websites": {
    tr: "/websitesi",
    en: "/websites",
  },
  "/social-media": {
    tr: "/sosyal-medya",
    en: "/social-media",
  },
  "/services": {
    tr: "/hizmetler",
    en: "/services",
  },
  "/contact": {
    tr: "/iletisim",
    en: "/contact",
  },
  "/about": {
    tr: "/hakkimizda",
    en: "/about",
  },
};

export const legacyRouteSlugs: Record<string, Partial<Record<Locale, readonly string[]>>> = {
  "/websites": {
    tr: ["/web-siteleri"],
  },
};

export function getLocalizedPath(lang: Locale, route: string) {
  const slug = routeSlugs[route]?.[lang] ?? route;

  return slug === "/" ? `/${lang}` : `/${lang}${slug}`;
}

export function getRouteFromSlug(slug: string, lang?: Locale) {
  const match = Object.entries(routeSlugs).find(([, slugs]) =>
    lang ? slugs[lang] === slug : Object.values(slugs).includes(slug),
  );

  if (match) return match[0];

  if (routeSlugs[slug]) return lang ? undefined : slug;

  return routeLocales[slug] ? slug : undefined;
}

export function getLocalizedRewrites() {
  return Object.entries(routeSlugs).flatMap(([route, slugs]) =>
    locales
      .filter((locale) => slugs[locale] && slugs[locale] !== route)
      .map((locale) => ({
        source: `/${locale}${slugs[locale]}`,
        destination: `/${locale}${route}`,
      })),
  );
}

export function getLocalizedRedirects() {
  return Object.entries(routeSlugs).flatMap(([route, slugs]) =>
    locales
      .filter((locale) => slugs[locale] && slugs[locale] !== route)
      .map((locale) => ({
        source: `/${locale}${route}`,
        destination: `/${locale}${slugs[locale]}`,
        statusCode: 301 as const,
      })),
  ).concat(
    Object.entries(legacyRouteSlugs).flatMap(([route, slugs]) =>
      locales.flatMap((locale) =>
        (slugs[locale] ?? []).map((legacySlug) => ({
          source: `/${locale}${legacySlug}`,
          destination: `/${locale}${routeSlugs[route]?.[locale] ?? route}`,
          statusCode: 301 as const,
        })),
      ),
    ),
  );
}
