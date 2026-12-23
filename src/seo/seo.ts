import type { Metadata, MetadataRoute, Viewport } from "next";
import {
  getBlogPostPath,
  getBlogTranslations,
} from "@/components/sections/Blog/blog.utils";
import { blogPosts, type BlogPost } from "@/components/sections/Blog/blog.data";
import {
  getPageBreadcrumbs,
  getPostBreadcrumbs,
} from "@/components/layout/Breadcrumb/Breadcrumb.utils";
import { contactDetails } from "@/i18n/dictionaries/contact.details";
import {
  defaultLocale,
  getLocalizedPath,
  isPublishedLocale,
  openGraphLocales,
  publishedLocales,
  routeLocaleMap,
  type Locale,
} from "@/i18n/config";
import {
  organizationId,
  seoConfig,
  seoLimits,
  websiteId,
} from "./seo.config";
import {
  seoPages,
  type PageMeta,
  type SeoPage,
  type SeoPageKey,
} from "./seo.pages";

type JsonLdObject = Record<string, unknown>;

export type FaqEntry = { question: string; answer: string };

export type SeoIssue = {
  page: SeoPageKey;
  lang: Locale;
  field: "title" | "description";
  length: number;
  message: string;
};

function getPage(key: SeoPageKey): SeoPage {
  return seoPages[key] as SeoPage;
}

function getPageLocales(page: SeoPage): readonly Locale[] {
  return routeLocaleMap[page.route];
}

export function getPageMeta(key: SeoPageKey, lang: Locale): PageMeta | undefined {
  const meta = getPage(key).meta as Partial<Record<Locale, PageMeta>>;

  return meta[lang];
}

export function isPageIndexable(key: SeoPageKey, lang: Locale) {
  return isPublishedLocale(lang) && getPageLocales(getPage(key)).includes(lang);
}

function getAlternateLocales(page: SeoPage) {
  const pageLocales = getPageLocales(page);

  return publishedLocales.filter((locale) => pageLocales.includes(locale));
}

function getXDefaultLocale(alternates: readonly Locale[]) {
  return alternates.includes(defaultLocale) ? defaultLocale : alternates[0];
}

function absoluteUrl(path: string) {
  return new URL(path, seoConfig.siteUrl).toString();
}

function getPlainTitle(title: string) {
  return title
    .split("|")
    .map((part) => part.trim())
    .filter((part) => part && part !== seoConfig.siteName)
    .join(" | ") || seoConfig.siteName;
}

export function auditSeoPages(): SeoIssue[] {
  const issues: SeoIssue[] = [];

  (Object.keys(seoPages) as SeoPageKey[]).forEach((key) => {
    getPageLocales(getPage(key)).forEach((lang) => {
      const meta = getPageMeta(key, lang);

      if (!meta) return;

      (["title", "description"] as const).forEach((field) => {
        const length = meta[field].length;
        const { min, max } = seoLimits[field];

        if (length < min || length > max) {
          issues.push({
            page: key,
            lang,
            field,
            length,
            message: `${key}/${lang} ${field}: ${length} (${min}-${max})`,
          });
        }
      });
    });
  });

  return issues;
}

let audited = false;

function reportSeoIssues() {
  if (audited || process.env.NODE_ENV === "production") return;

  audited = true;

  auditSeoPages().forEach((issue) => console.warn(`[seo] ${issue.message}`));
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(seoConfig.siteUrl),
  applicationName: seoConfig.siteName,
  title: seoConfig.siteName,
  icons: { icon: seoConfig.icon },
  manifest: seoConfig.manifest,
  verification: {
    google: seoConfig.verification.google,
    yandex: seoConfig.verification.yandex,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: seoConfig.themeColor,
  colorScheme: "dark",
};

export function buildMetadata(key: SeoPageKey, lang: Locale): Metadata {
  reportSeoIssues();

  const page = getPage(key);
  const meta = getPageMeta(key, lang);

  if (!meta) return {};

  const { title, description } = meta;
  const indexable = isPageIndexable(key, lang);
  const alternates = getAlternateLocales(page);
  const canonical = getLocalizedPath(lang, page.route);
  const languages: Record<string, string> = {};

  if (indexable) {
    alternates.forEach((locale) => {
      languages[locale] = getLocalizedPath(locale, page.route);
    });

    if (alternates.length > 1) {
      languages["x-default"] = getLocalizedPath(
        getXDefaultLocale(alternates),
        page.route,
      );
    }
  }

  const image = seoConfig.defaultOgImage;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    robots: page.noindex
      ? { index: false, follow: true }
      : indexable
        ? {
            index: true,
            follow: true,
            googleBot: {
              index: true,
              follow: true,
              "max-image-preview": "large",
              "max-snippet": -1,
              "max-video-preview": -1,
            },
          }
        : { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: seoConfig.siteName,
      title,
      description,
      url: canonical,
      locale: openGraphLocales[lang],
      alternateLocale: indexable
        ? alternates
            .filter((locale) => locale !== lang)
            .map((locale) => openGraphLocales[locale])
        : [],
      images: image ? [image] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      site: seoConfig.twitter.site,
      creator: seoConfig.twitter.creator,
      images: image ? [image.url] : undefined,
    },
  };
}

export function buildArticleMetadata(post: BlogPost): Metadata {
  reportSeoIssues();

  const lang = post.lang;
  const title = `${post.seoTitle ?? post.title} | ${seoConfig.siteName}`;
  const canonical = getBlogPostPath(post);
  const translations = getBlogTranslations(post);
  const languages: Record<string, string> = {};

  translations.forEach((item) => {
    languages[item.lang] = getBlogPostPath(item);
  });

  if (translations.length > 1) {
    const fallback =
      translations.find((item) => item.lang === defaultLocale) ??
      translations[0];

    languages["x-default"] = getBlogPostPath(fallback);
  }

  const shareImage = post.cover?.og ?? post.cover;
  const image = post.cover && shareImage
    ? {
        url: shareImage.src,
        width: shareImage.width,
        height: shareImage.height,
        alt: post.cover.alt,
      }
    : seoConfig.defaultOgImage;

  return {
    title,
    description: post.description,
    alternates: { canonical, languages },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "article",
      siteName: seoConfig.siteName,
      title,
      description: post.description,
      url: canonical,
      locale: openGraphLocales[lang],
      alternateLocale: translations
        .filter((item) => item.lang !== lang)
        .map((item) => openGraphLocales[item.lang]),
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [seoConfig.organization.name],
      images: image ? [image] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description: post.description,
      site: seoConfig.twitter.site,
      creator: seoConfig.twitter.creator,
      images: image ? [image.url] : undefined,
    },
  };
}

export function articleStructuredData(post: BlogPost) {
  const lang = post.lang;
  const url = absoluteUrl(getBlogPostPath(post));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: url,
        inLanguage: lang,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        image: post.cover ? absoluteUrl((post.cover.og ?? post.cover).src) : undefined,
        author: { "@id": organizationId },
        publisher: { "@id": organizationId },
        isPartOf: { "@id": websiteId },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: getPostBreadcrumbs(post).map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          item: absoluteUrl(item.path),
        })),
      },
    ],
  };
}

export function getBlogSitemapEntries(): MetadataRoute.Sitemap {
  return blogPosts.map((post) => {
    const translations = getBlogTranslations(post);
    const languages: Record<string, string> = {};

    if (translations.length > 1) {
      translations.forEach((item) => {
        languages[item.lang] = absoluteUrl(getBlogPostPath(item));
      });

      const fallback =
        translations.find((item) => item.lang === defaultLocale) ??
        translations[0];

      languages["x-default"] = absoluteUrl(getBlogPostPath(fallback));
    }

    return {
      url: absoluteUrl(getBlogPostPath(post)),
      lastModified: post.updatedAt,
      changeFrequency: "monthly",
      priority: 0.6,
      alternates:
        translations.length > 1 ? { languages } : undefined,
    };
  });
}

export function organizationSchema(): JsonLdObject {
  const { organization } = seoConfig;

  return {
    "@type": "Organization",
    "@id": organizationId,
    name: organization.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl(organization.logo),
    email: organization.email,
    sameAs: organization.sameAs.length ? organization.sameAs : undefined,
  };
}

export function websiteSchema(lang: Locale): JsonLdObject {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: seoConfig.siteName,
    url: absoluteUrl("/"),
    inLanguage: lang,
    publisher: { "@id": organizationId },
  };
}

export function breadcrumbSchema(key: SeoPageKey, lang: Locale): JsonLdObject {
  const page = getPage(key);
  const items = getPageBreadcrumbs(lang, page.route);

  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.path),
    })),
  };
}

export type ServiceEntry = { name: string; description: string };

export function serviceSchema(
  key: SeoPageKey,
  lang: Locale,
  services: readonly ServiceEntry[] = [],
): JsonLdObject {
  const page = getPage(key);
  const meta = getPageMeta(key, lang);
  const name = meta ? getPlainTitle(meta.title) : seoConfig.siteName;

  return {
    "@type": "Service",
    name,
    description: meta?.description,
    url: absoluteUrl(getLocalizedPath(lang, page.route)),
    inLanguage: lang,
    provider: { "@id": organizationId },
    hasOfferCatalog: services.length
      ? {
          "@type": "OfferCatalog",
          name,
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.description,
              provider: { "@id": organizationId },
            },
          })),
        }
      : undefined,
  };
}

export function faqSchema(
  items: readonly FaqEntry[],
  name?: string,
): JsonLdObject {
  return {
    "@type": "FAQPage",
    name,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function contactPageSchema(
  key: SeoPageKey,
  lang: Locale,
): JsonLdObject[] {
  const page = getPage(key);
  const meta = getPageMeta(key, lang);
  const url = absoluteUrl(getLocalizedPath(lang, page.route));
  const { organization } = seoConfig;

  return [
    {
      "@type": "ContactPage",
      "@id": `${url}#contactpage`,
      name: meta ? getPlainTitle(meta.title) : seoConfig.siteName,
      description: meta?.description,
      url,
      inLanguage: lang,
      isPartOf: { "@id": websiteId },
      about: { "@id": organizationId },
    },
    {
      "@type": "Organization",
      "@id": organizationId,
      name: organization.name,
      url: absoluteUrl("/"),
      logo: absoluteUrl(organization.logo),
      email: contactDetails.email,
      telephone: contactDetails.phone,
      address: {
        "@type": "PostalAddress",
        ...contactDetails.address,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: contactDetails.phone,
        email: contactDetails.email,
        availableLanguage: [...publishedLocales],
      },
    },
  ];
}

export function buildStructuredData(
  key: SeoPageKey,
  lang: Locale,
  data: {
    faq?: { title?: string; items: readonly FaqEntry[] };
    services?: readonly ServiceEntry[];
  } = {},
) {
  const page = getPage(key);
  const graph: JsonLdObject[] = [];

  if (page.route === "/") {
    graph.push(organizationSchema(), websiteSchema(lang));
  }

  if (page.breadcrumb) graph.push(breadcrumbSchema(key, lang));

  page.structuredData.forEach((type) => {
    if (type === "Service") {
      graph.push(serviceSchema(key, lang, data.services));
    }

    if (type === "ContactPage") {
      graph.push(...contactPageSchema(key, lang));
    }

    if (type === "FAQPage" && data.faq?.items.length) {
      graph.push(faqSchema(data.faq.items, data.faq.title));
    }
  });

  return { "@context": "https://schema.org", "@graph": graph };
}

export function getStaticSitemapEntries(): MetadataRoute.Sitemap {
  return (Object.keys(seoPages) as SeoPageKey[]).flatMap((key) => {
    const page = getPage(key);

    if (!page.sitemap.include) return [];

    const alternates = getAlternateLocales(page);
    const languages: Record<string, string> = {};

    if (alternates.length > 1) {
      alternates.forEach((locale) => {
        languages[locale] = absoluteUrl(getLocalizedPath(locale, page.route));
      });

      languages["x-default"] = absoluteUrl(
        getLocalizedPath(getXDefaultLocale(alternates), page.route),
      );
    }

    return alternates.map((locale) => ({
      url: absoluteUrl(getLocalizedPath(locale, page.route)),
      changeFrequency: page.sitemap.changeFrequency,
      priority: page.sitemap.priority,
      alternates: alternates.length > 1 ? { languages } : undefined,
    }));
  });
}
