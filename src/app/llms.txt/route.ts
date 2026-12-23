import { NextResponse } from "next/server";
import { getLocalizedPath, type Locale } from "@/i18n/config";
import { getPageMeta, isPageIndexable } from "@/seo/seo";
import { seoConfig } from "@/seo/seo.config";
import { seoPages, type SeoPageKey } from "@/seo/seo.pages";
import { blogPosts } from "@/components/sections/Blog/blog.data";
import { getBlogPostPath } from "@/components/sections/Blog/blog.utils";

const pageOrder: SeoPageKey[] = [
  "home",
  "services",
  "websites",
  "socialMedia",
  "seoGeo",
  "packages",
  "about",
  "faq",
  "contact",
  "references",
];

function absoluteUrl(path: string) {
  return new URL(path, seoConfig.siteUrl).toString();
}

function isIncludedPage(key: SeoPageKey) {
  const page = seoPages[key];

  return page.sitemap.include && !page.noindex;
}

function pageLink(key: SeoPageKey, lang: Locale) {
  if (!isIncludedPage(key) || !isPageIndexable(key, lang)) return undefined;

  const meta = getPageMeta(key, lang);

  if (!meta) return undefined;

  const url = absoluteUrl(getLocalizedPath(lang, seoPages[key].route));

  return `- [${meta.title}](${url}): ${meta.description}`;
}

function languageSection(lang: Locale, heading: string) {
  const pageLinks = pageOrder
    .map((key) => pageLink(key, lang))
    .filter((link): link is string => Boolean(link));

  const blogLinks = blogPosts
    .filter((post) => post.lang === lang)
    .map(
      (post) =>
        `- [${post.title}](${absoluteUrl(getBlogPostPath(post))}): ${post.description}`,
    );

  return [`## ${heading}`, "", ...pageLinks, ...blogLinks];
}

export async function GET() {
  const lines = [
    "# eGenHub",
    "",
    "> İzmir merkezli dijital ajans eGenHub: web tasarımı, SEO-GEO ve sosyal medya yönetimini tek ekipte sunar. Online görüşme herkese açık, yüz yüze görüşme İzmir'de yapılır.",
    "",
    ...languageSection("tr", "Türkçe"),
    "",
    ...languageSection("en", "English"),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
