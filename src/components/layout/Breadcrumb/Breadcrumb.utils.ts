import { getLocalizedPath, type AppRoute, type Locale } from "@/i18n/config";
import { getConsentContent } from "@/i18n/dictionaries/consent";
import { en } from "@/i18n/dictionaries/en";
import { tr } from "@/i18n/dictionaries/tr";
import type { BlogPost } from "@/components/sections/Blog/blog.data";
import { getBlogPostPath } from "@/components/sections/Blog/blog.utils";

export type BreadcrumbItem = { label: string; path: string };

const dictionaries = { tr, en };

type MenuEntry = { label: string; route?: string; children?: MenuEntry[] };

function flattenMenu(entries: readonly MenuEntry[]): MenuEntry[] {
  return entries.flatMap((entry) => [entry, ...flattenMenu(entry.children ?? [])]);
}

function getRouteLabel(lang: Locale, route: AppRoute) {
  const footer = getConsentContent(lang).footer;

  if (route === "/privacy") return footer.privacy;
  if (route === "/cookies") return footer.cookies;
  if (route === "/terms") return footer.terms;

  const menu = flattenMenu(dictionaries[lang].header.menuItems);

  if (route === "/packages") {
    return menu.find((entry) => entry.children && !entry.route)?.label ?? "";
  }

  return menu.find((entry) => entry.route === route)?.label ?? "";
}

function getHomeItem(lang: Locale): BreadcrumbItem {
  return { label: getRouteLabel(lang, "/"), path: getLocalizedPath(lang, "/") };
}

const packageRoutes: readonly AppRoute[] = [
  "/websites",
  "/social-media",
  "/seo-geo",
];

export function getPageBreadcrumbs(lang: Locale, route: AppRoute) {
  if (route === "/") return [];

  return [
    getHomeItem(lang),
    ...(packageRoutes.includes(route)
      ? [
          {
            label: getRouteLabel(lang, "/packages"),
            path: getLocalizedPath(lang, "/packages"),
          },
        ]
      : []),
    { label: getRouteLabel(lang, route), path: getLocalizedPath(lang, route) },
  ];
}

export function getPostBreadcrumbs(post: BlogPost): BreadcrumbItem[] {
  return [
    ...getPageBreadcrumbs(post.lang, "/blog"),
    { label: post.title, path: getBlogPostPath(post) },
  ];
}
