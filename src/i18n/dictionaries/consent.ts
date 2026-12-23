import type { Locale } from "../config";

export type ConsentContent = {
  banner: {
    label: string;
    title: string;
    description: string;
    policyLink: string;
    accept: string;
    reject: string;
  };
  footer: {
    navigationLabel: string;
    brand: string;
    rights: string;
    homeLabel: string;
    description: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaAction: string;
    groups: {
      title: string;
      includePosts?: boolean;
      links: { label: string; route: string }[];
    }[];
    contactTitle: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
    whatsapp: string;
    whatsappLabel: string;
    privacy: string;
    cookies: string;
    terms: string;
    preferences: string;
  };
};

const consentContent: Record<Locale, ConsentContent> = {
  tr: {
    banner: {
      label: "Çerez tercihleri",
      title: "Çerez tercihleriniz",
      description:
        "Siteyi nasıl kullandığınızı anlamak için analitik çerezler kullanmak istiyoruz. Reddederseniz analitik çerezler yüklenmez. Ayrıntılar için",
      policyLink: "Çerez Politikası",
      accept: "Kabul et",
      reject: "Reddet",
    },
    footer: {
      navigationLabel: "Yasal bağlantılar",
      brand: "eGenHub",
      rights: "Tüm hakları saklıdır.",
      homeLabel: "eGenHub ana sayfa",
      description:
        "Strateji, tasarım ve teknolojinin bir bütün olarak çalıştığı markalar, platformlar ve dijital deneyimler tasarlıyoruz.",
      ctaEyebrow: "Birlikte başlayalım",
      ctaTitle: "Projeniz için doğru çözümü bulalım.",
      ctaAction: "İletişime geç",
      groups: [
        {
          title: "Hizmetler",
          links: [
            { label: "Tüm Hizmetler", route: "/services" },
            { label: "Paketler", route: "/packages" },
            { label: "Web Tasarım", route: "/websites" },
            { label: "Sosyal Medya", route: "/social-media" },
            { label: "SEO-GEO", route: "/seo-geo" },
          ],
        },
        {
          title: "Kurumsal",
          links: [
            { label: "Hakkımızda", route: "/about" },
            { label: "Referanslar", route: "/references" },
            { label: "SSS", route: "/faq" },
            { label: "İletişim", route: "/contact" },
          ],
        },
        {
          title: "Blog",
          includePosts: true,
          links: [{ label: "Tüm Yazılar", route: "/blog" }],
        },
      ],
      contactTitle: "İletişim",
      phoneLabel: "Telefon",
      emailLabel: "E-posta",
      addressLabel: "Adres",
      whatsapp: "WhatsApp'tan yazın",
      whatsappLabel: "WhatsApp'tan yazın, yeni sekmede açılır",
      privacy: "Gizlilik ve KVKK",
      cookies: "Çerez Politikası",
      terms: "Kullanım Koşulları",
      preferences: "Çerez tercihlerini değiştir",
    },
  },
  en: {
    banner: {
      label: "Cookie preferences",
      title: "Your cookie preferences",
      description:
        "We would like to use analytics cookies to understand how you use the site. If you reject, analytics cookies are not loaded. For details, see our",
      policyLink: "Cookie Policy",
      accept: "Accept",
      reject: "Reject",
    },
    footer: {
      navigationLabel: "Legal links",
      brand: "eGenHub",
      rights: "All rights reserved.",
      homeLabel: "eGenHub home",
      description:
        "We design brands, platforms and digital experiences where strategy, design and technology work as one.",
      ctaEyebrow: "Let's get started",
      ctaTitle: "Let's find the right solution for your project.",
      ctaAction: "Get in touch",
      groups: [
        {
          title: "Services",
          links: [
            { label: "All Services", route: "/services" },
            { label: "Packages", route: "/packages" },
            { label: "Website", route: "/websites" },
            { label: "Social Media", route: "/social-media" },
            { label: "SEO-GEO", route: "/seo-geo" },
          ],
        },
        {
          title: "Company",
          links: [
            { label: "About Us", route: "/about" },
            { label: "References", route: "/references" },
            { label: "FAQ", route: "/faq" },
            { label: "Contact", route: "/contact" },
          ],
        },
        {
          title: "Blog",
          includePosts: true,
          links: [{ label: "All Posts", route: "/blog" }],
        },
      ],
      contactTitle: "Contact",
      phoneLabel: "Phone",
      emailLabel: "Email",
      addressLabel: "Address",
      whatsapp: "Message us on WhatsApp",
      whatsappLabel: "Message us on WhatsApp, opens in a new tab",
      privacy: "Privacy Policy",
      cookies: "Cookie Policy",
      terms: "Terms of Use",
      preferences: "Change cookie preferences",
    },
  },
};

export function getConsentContent(lang: Locale) {
  return consentContent[lang];
}
