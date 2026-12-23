import type { AppRoute, RouteLocale } from "@/i18n/config";

export type PageMeta = {
  title: string;
  description: string;
};

export type StructuredDataType = "Service" | "FAQPage" | "ContactPage";

export type SeoPage<R extends AppRoute = AppRoute> = {
  route: R;
  meta: Record<RouteLocale<R>, PageMeta>;
  breadcrumb: boolean;
  noindex?: boolean;
  structuredData: readonly StructuredDataType[];
  sitemap: {
    include: boolean;
    priority: number;
    changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  };
};

function definePage<R extends AppRoute>(page: SeoPage<R>) {
  return page;
}

export const seoPages = {
  home: definePage({
    route: "/",
    breadcrumb: false,
    structuredData: ["FAQPage"],
    sitemap: { include: true, priority: 1, changeFrequency: "monthly" },
    meta: {
      tr: {
        title: "eGenHub | Web Tasarım, SEO ve Sosyal Medya Ajansı, İzmir",
        description:
          "İzmir merkezli dijital ajans eGenHub: web sitesi, SEO-GEO ve sosyal medya yönetimi tek ekipte. Online görüşme herkese açık, yüz yüze görüşme İzmir'de.",
      },
      en: {
        title: "eGenHub | Web Design, SEO and Social Media Agency, İzmir",
        description:
          "İzmir-based digital agency eGenHub: web design, SEO-GEO and social media management in one team, for businesses in Turkey and abroad.",
      },
    },
  }),
  websites: definePage({
    route: "/websites",
    breadcrumb: true,
    structuredData: ["Service", "FAQPage"],
    sitemap: { include: true, priority: 0.8, changeFrequency: "monthly" },
    meta: {
      tr: {
        title: "Web Tasarım Paketleri: Tek Sayfadan E-Ticarete",
        description:
          "Tek sayfa, esnaf, tanıtım, gelişmiş ve e-ticaret web sitesi paketleri. Hosting, SSL ve mobil uyumlu tasarım dahil. Projenizi birlikte planlayalım.",
      },
      en: {
        title: "Web Design Packages in Turkey: One Page to E-Commerce",
        description:
          "One-page, local business, business, advanced and e-commerce website packages. Hosting, SSL and mobile-friendly design included. Get in touch.",
      },
    },
  }),
  socialMedia: definePage({
    route: "/social-media",
    breadcrumb: true,
    structuredData: ["Service", "FAQPage"],
    sitemap: { include: true, priority: 0.8, changeFrequency: "monthly" },
    meta: {
      tr: {
        title: "Sosyal Medya Yönetimi: Strateji, İçerik, Yayın Planı",
        description:
          "Markanız için sosyal medya stratejisi, içerik planı ve düzenli yayın yönetimi. Paketleri inceleyin, ihtiyacınıza uygun planla başlayın.",
      },
      en: {
        title: "Social Media Management for Brands in Turkey",
        description:
          "Social media strategy, content planning and regular publishing for your brand. Build a consistent presence with İzmir-based eGenHub.",
      },
    },
  }),
  seoGeo: definePage({
    route: "/seo-geo",
    breadcrumb: true,
    structuredData: ["Service", "FAQPage"],
    sitemap: { include: true, priority: 0.8, changeFrequency: "monthly" },
    meta: {
      tr: {
        title: "SEO Hizmeti ve GEO: Teknik SEO, İçerik, Raporlama",
        description:
          "Teknik SEO denetiminden aylık blog yazılarına ve yapay zeka aramalarına yönelik GEO çalışmasına dört paket. Yapılan işler raporlarla paylaşılır.",
      },
      en: {
        title: "SEO and GEO Services in Turkey: Technical SEO, Content",
        description:
          "Four SEO and GEO packages, from a technical SEO audit to monthly blog posts and AI-search (GEO) work. Progress is shared through reports.",
      },
    },
  }),
  packages: definePage({
    route: "/packages",
    breadcrumb: true,
    structuredData: [],
    sitemap: { include: true, priority: 0.8, changeFrequency: "monthly" },
    meta: {
      tr: {
        title: "Web Sitesi, Sosyal Medya ve SEO Paketleri",
        description:
          "Web sitesi, sosyal medya ve SEO-GEO paketlerini karşılaştırın; ihtiyacınıza uygun paketi seçin, projenizi birlikte planlayalım.",
      },
      en: {
        title: "Website, Social Media and SEO-GEO Packages",
        description:
          "Compare website, social media and SEO-GEO packages and choose the one that fits your needs. Get in touch to plan your project.",
      },
    },
  }),
  services: definePage({
    route: "/services",
    breadcrumb: true,
    structuredData: ["Service", "FAQPage"],
    sitemap: { include: true, priority: 0.9, changeFrequency: "monthly" },
    meta: {
      tr: {
        title: "Dijital Pazarlama Hizmetleri: Web, SEO, Reklam, Marka",
        description:
          "Web tasarım, e-ticaret, SEO ve GEO, sosyal medya, içerik, reklam, fotoğraf ve video, marka kimliği ve marka stratejisi tek ekipte.",
      },
      en: {
        title: "Digital Marketing and Branding Services in Turkey",
        description:
          "Web design, e-commerce, SEO and GEO, social media, content, advertising, photo and video, brand identity and brand strategy in one team.",
      },
    },
  }),
  contact: definePage({
    route: "/contact",
    breadcrumb: true,
    structuredData: ["ContactPage", "FAQPage"],
    sitemap: { include: true, priority: 0.7, changeFrequency: "yearly" },
    meta: {
      tr: {
        title: "İletişim: Projenizi Birlikte Planlayalım",
        description:
          "Online görüşmeyi herkes talep edebilir, yüz yüze görüşme yalnızca İzmir'de. Telefon, e-posta ve WhatsApp ile de ulaşabilirsiniz.",
      },
      en: {
        title: "Contact eGenHub: Let's Plan Your Project Together",
        description:
          "Anyone can request an online meeting; visits are for İzmir only. You can also reach us by phone, email and WhatsApp.",
      },
    },
  }),
  about: definePage({
    route: "/about",
    breadcrumb: true,
    structuredData: ["FAQPage"],
    sitemap: { include: true, priority: 0.6, changeFrequency: "yearly" },
    meta: {
      tr: {
        title: "Hakkımızda: eGenHub İzmir Dijital Ajans",
        description:
          "eGenHub, çok uluslu şirketlerde edindiği deneyimi markalara taşıyan İzmir merkezli dijital ajans. Web, sosyal medya ve marka çözümleri tek çatı altında.",
      },
      en: {
        title: "About eGenHub: İzmir Digital Agency with Global Experience",
        description:
          "eGenHub is an İzmir-based digital agency bringing multinational experience to brands. Web, social media and brand solutions under one roof.",
      },
    },
  }),
  faq: definePage({
    route: "/faq",
    breadcrumb: true,
    structuredData: ["FAQPage"],
    sitemap: { include: true, priority: 0.6, changeFrequency: "monthly" },
    meta: {
      tr: {
        title: "Sıkça Sorulan Sorular: Web Sitesi ve Sosyal Medya",
        description:
          "eGenHub, web sitesi paketleri ve sosyal medya yönetimi hakkında en çok sorulan soruların cevaplarını bulun.",
      },
      en: {
        title: "FAQ: Website Packages and Social Media Management",
        description:
          "Find answers to the most common questions about eGenHub, website packages and social media management.",
      },
    },
  }),
  references: definePage({
    route: "/references",
    breadcrumb: true,
    structuredData: [],
    sitemap: { include: true, priority: 0.7, changeFrequency: "monthly" },
    meta: {
      tr: {
        title: "Referanslar: Psikoloji, Erkek Kuaförü ve STK Web Siteleri",
        description:
          "Psikoloji, erkek kuaförü ve sivil toplum alanlarında hazırladığımız web sitelerini masaüstü ve telefon görünümleriyle inceleyin.",
      },
      en: {
        title: "References: Website Projects We Have Built",
        description:
          "See eGenHub website projects in psychology, barbering and non-profit work, shown in desktop and phone views.",
      },
    },
  }),
  blog: definePage({
    route: "/blog",
    breadcrumb: true,
    structuredData: [],
    sitemap: { include: true, priority: 0.6, changeFrequency: "weekly" },
    meta: {
      tr: {
        title: "Blog: Web Sitesi, İçerik ve Reklam Mevzuatı Rehberleri",
        description:
          "Web sitesi, içerik ve reklam mevzuatı üzerine rehberler. Mesleğinizin kuralları içinde online görünür olmanın yollarını okuyun.",
      },
      en: {
        title: "Blog: Websites, Content and Advertising Rules in Turkey",
        description:
          "Guides on websites, content and advertising regulation in Turkey. Learn how to stay visible within your profession's rules.",
      },
    },
  }),
  privacy: definePage({
    route: "/privacy",
    breadcrumb: true,
    structuredData: [],
    sitemap: { include: false, priority: 0.3, changeFrequency: "yearly" },
    meta: {
      tr: {
        title: "Gizlilik Politikası ve KVKK Aydınlatma Metni",
        description:
          "eGenHub gizlilik politikası ve KVKK aydınlatma metni: işlenen kişisel veriler, amaçlar, saklama süresi, aktarım ve KVKK madde 11 kapsamındaki haklarınız.",
      },
      en: {
        title: "Privacy Policy and Data Protection Notice",
        description:
          "eGenHub privacy policy and KVKK notice: personal data we process, purposes, retention, transfers and your rights under Article 11 of KVKK.",
      },
    },
  }),
  cookies: definePage({
    route: "/cookies",
    breadcrumb: true,
    noindex: true,
    structuredData: [],
    sitemap: { include: false, priority: 0.3, changeFrequency: "yearly" },
    meta: {
      tr: {
        title: "Çerez Politikası ve Çerez Tercihleri",
        description:
          "eGenHub çerez politikası: kullanılan çerez türleri, Google Analytics, Google Consent Mode ve çerez tercihlerinizi nasıl yöneteceğiniz.",
      },
      en: {
        title: "Cookie Policy and Cookie Preferences",
        description:
          "eGenHub cookie policy: the types of cookies used, Google Analytics, Google Consent Mode and how to manage your cookie preferences.",
      },
    },
  }),
  terms: definePage({
    route: "/terms",
    breadcrumb: true,
    noindex: true,
    structuredData: [],
    sitemap: { include: false, priority: 0.3, changeFrequency: "yearly" },
    meta: {
      tr: {
        title: "Web Sitesi Kullanım Koşulları",
        description:
          "eGenHub web sitesinin kullanım koşulları: kapsam, kullanım kuralları, fikri mülkiyet, sorumluluğun sınırlandırılması ve uygulanacak hukuk.",
      },
      en: {
        title: "Website Terms of Use",
        description:
          "Terms of use for the eGenHub website: scope, rules of use, intellectual property, limitation of liability and governing law.",
      },
    },
  }),
} as const;

export type SeoPageKey = keyof typeof seoPages;
