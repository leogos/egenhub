import type { Locale } from "@/i18n/config";

export const blogSlugs: Record<string, Record<Locale, string>> = {
  "advertising-rules-professionals": {
    tr: "reklam-yasagi-olan-meslekler",
    en: "advertising-rules-professionals-turkey",
  },
  "psychologist-advertising-rules": {
    tr: "psikolog-reklam-yasagi-rehberi",
    en: "psychologist-advertising-rules-turkey",
  },
  "choose-seo-agency": {
    tr: "seo-ajansi-nasil-secilir",
    en: "how-to-choose-an-seo-agency",
  },
};

export function findBlogAlternateSlug(
  currentLang: Locale,
  slug: string,
  targetLang: Locale,
) {
  const entry = Object.values(blogSlugs).find(
    (slugs) => slugs[currentLang] === slug,
  );

  return entry?.[targetLang];
}
