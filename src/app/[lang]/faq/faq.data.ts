import type { Dictionary } from "@/i18n/dictionaries/types";

export type FaqCategoryKey =
  | "egenhub"
  | "services"
  | "websites"
  | "socialMedia"
  | "seoGeo"
  | "about"
  | "contact";

export type FaqItem = { question: string; answer: string };

export type FaqCategory = {
  key: FaqCategoryKey;
  anchor: string;
  label: string;
  description: string;
  items: FaqItem[];
};

export function getFaqCategories(dictionary: Dictionary): FaqCategory[] {
  const { categories } = dictionary.faqPage;

  const categoryList: FaqCategory[] = [
    {
      key: "egenhub",
      anchor: "faq-egenhub",
      label: categories.egenhub,
      description: dictionary.faq.description,
      items: dictionary.faq.items,
    },
    {
      key: "services",
      anchor: "faq-services",
      label: categories.services,
      description: dictionary.services.faq.description,
      items: dictionary.services.faq.items,
    },
    {
      key: "websites",
      anchor: "faq-websites",
      label: categories.websites,
      description: dictionary.websites.faq.description,
      items: dictionary.websites.faq.items,
    },
    {
      key: "socialMedia",
      anchor: "faq-social-media",
      label: categories.socialMedia,
      description: dictionary.socialMedia.faq.description,
      items: dictionary.socialMedia.faq.items,
    },
    {
      key: "seoGeo",
      anchor: "faq-seo-geo",
      label: categories.seoGeo,
      description: dictionary.seoGeo.faq.description,
      items: dictionary.seoGeo.faq.items,
    },
    {
      key: "about",
      anchor: "faq-about",
      label: categories.about,
      description: dictionary.about.faq.description,
      items: dictionary.about.faq.items,
    },
    {
      key: "contact",
      anchor: "faq-contact",
      label: categories.contact,
      description: dictionary.contact.faq.description,
      items: dictionary.contact.faq.items,
    },
  ];

  return categoryList.filter((category) => category.items.length > 0);
}

export function getFaqEntries(categories: readonly FaqCategory[]): FaqItem[] {
  return categories.flatMap((category) => category.items);
}
