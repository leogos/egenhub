import { getLocalizedPath, type Locale } from "@/i18n/config";
import { blogPosts, type BlogPost } from "./blog.data";

export type BlogLabels = {
  eyebrow: string;
  title: string;
  description: string;
  listLabel: string;
  readPost: string;
  tableOfContents: string;
  published: string;
  updated: string;
  readingTime: (minutes: number) => string;
  author: string;
  breadcrumbLabel: string;
  blog: string;
};

export const blogLabels: Record<Locale, BlogLabels> = {
  tr: {
    eyebrow: "eGenHub Blog",
    title: "Blog",
    description:
      "Web sitesi, içerik ve mevzuat üzerine eGenHub yazıları.",
    listLabel: "Blog yazıları",
    readPost: "Yazıyı oku",
    tableOfContents: "İçindekiler",
    published: "Yayın tarihi",
    updated: "Son güncelleme",
    readingTime: (minutes) => `${minutes} dk okuma`,
    author: "Yazar",
    breadcrumbLabel: "Sayfa yolu",
    blog: "Blog",
  },
  en: {
    eyebrow: "eGenHub Blog",
    title: "Blog",
    description:
      "eGenHub articles on websites, content and regulation.",
    listLabel: "Blog posts",
    readPost: "Read the article",
    tableOfContents: "Table of contents",
    published: "Published",
    updated: "Last updated",
    readingTime: (minutes) => `${minutes} min read`,
    author: "Author",
    breadcrumbLabel: "Breadcrumb",
    blog: "Blog",
  },
};

export const blogAuthor = "eGenHub";

export function getBlogPosts(lang: Locale): BlogPost[] {
  return blogPosts
    .filter((post) => post.lang === lang)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getBlogPost(lang: Locale, slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.lang === lang && post.slug === slug);
}

export function getBlogTranslations(post: BlogPost): BlogPost[] {
  return blogPosts.filter((item) => item.id === post.id);
}

export function getLatestBlogPosts(lang: Locale, limit = 5) {
  return blogPosts
    .filter((post) => post.lang === lang)
    .reverse()
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit)
    .map((post) => ({ title: post.title, href: getBlogPostPath(post) }));
}

export function getBlogPostPath(post: BlogPost) {
  return `${getLocalizedPath(post.lang, "/blog")}/${post.slug}`;
}

export function getReadingMinutes(post: BlogPost) {
  const words = post.body.split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 200));
}

export function formatBlogDate(date: string, lang: Locale) {
  return new Intl.DateTimeFormat(lang, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
