import { NextResponse } from "next/server";
import { getLocalizedPath } from "@/i18n/config";
import { seoConfig } from "@/seo/seo.config";
import { seoPages, type SeoPageKey } from "@/seo/seo.pages";
import { blogPosts } from "@/components/sections/Blog/blog.data";
import { getBlogPostPath } from "@/components/sections/Blog/blog.utils";

function absoluteUrl(path: string) {
  return new URL(path, seoConfig.siteUrl).toString();
}

function pageLink(key: SeoPageKey) {
  const page = seoPages[key];
  const meta = page.meta.tr;
  const url = absoluteUrl(getLocalizedPath("tr", page.route));

  return `- [${meta.title}](${url}): ${meta.description}`;
}

export async function GET() {
  const trBlogPosts = blogPosts.filter((post) => post.lang === "tr");

  const lines = [
    "# eGenHub",
    "",
    "> İzmir merkezli dijital ajans eGenHub: web tasarımı, SEO-GEO ve sosyal medya yönetimini tek ekipte sunar. Online görüşme herkese açık, yüz yüze görüşme İzmir'de yapılır.",
    "",
    "## Hizmetler",
    "",
    pageLink("services"),
    pageLink("websites"),
    pageLink("socialMedia"),
    pageLink("seoGeo"),
    pageLink("packages"),
    "",
    "## Kurumsal",
    "",
    pageLink("about"),
    pageLink("references"),
    pageLink("faq"),
    pageLink("contact"),
    "",
    "## Blog",
    "",
    ...trBlogPosts.map(
      (post) =>
        `- [${post.title}](${absoluteUrl(getBlogPostPath(post))}): ${post.description}`,
    ),
    "",
    "## Optional",
    "",
    `- [English](${absoluteUrl(getLocalizedPath("en", "/"))}): Site in English.`,
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
