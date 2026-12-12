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
        title: "eGenHub | İzmir Dijital Pazarlama Ajansı",
        description:
          "eGenHub, İzmir merkezli bir dijital pazarlama ajansı: web tasarımı, marka kimliği, sosyal medya yönetimi ve etkileşimli deneyimler için entegre çözümler.",
      },
      en: {
        title: "eGenHub | Digital Marketing Agency in İzmir",
        description:
          "eGenHub is an İzmir-based digital marketing agency with integrated web design, brand identity, social media management and interactive experiences.",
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
        title: "Web Sitesi Paketleri: One Page'den E-Ticarete | eGenHub",
        description:
          "One page, esnaf, tanıtım, uzman, özel tasarım ve e-ticaret web sitesi paketleri. Alan adı, hosting, SSL ve mobil uyumlu tasarım dahil.",
      },
      en: {
        title: "Website Packages: From One Page to E-Commerce | eGenHub",
        description:
          "One page, local business, business, professional, custom design and e-commerce website packages. Domain, hosting, SSL and mobile-friendly design included.",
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
        title: "Sosyal Medya Yönetimi | eGenHub",
        description:
          "Markanız için sosyal medya stratejisi, içerik planı ve düzenli yayın yönetimi. İzmir merkezli eGenHub ile tutarlı bir sosyal medya görünümü oluşturun.",
      },
      en: {
        title: "Social Media Management | eGenHub",
        description:
          "Social media strategy, content planning and regular publishing for your brand. Build a consistent social media presence with İzmir-based eGenHub.",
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
        title: "Dijital Pazarlama ve Marka Hizmetleri | eGenHub",
        description:
          "Web tasarım, e-ticaret ve pazaryeri kurulumu, SEO ve GEO, sosyal medya, içerik, reklam, foto ve video çekimi, marka kimliği ve marka danışmanlığı.",
      },
      en: {
        title: "Digital Marketing and Branding Services | eGenHub",
        description:
          "Web design, e-commerce and marketplace setup, SEO and GEO, social media, content, ads, photo and video production, brand identity and brand strategy.",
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
        title: "İletişim: Projenizi Birlikte Planlayalım | eGenHub",
        description:
          "eGenHub ile iletişime geçin: İzmir Bayraklı ofisimiz, telefon, e-posta ve WhatsApp. Formu doldurun, ihtiyacınız olan hizmetleri birlikte planlayalım.",
      },
      en: {
        title: "Contact: Let's Plan Your Project Together | eGenHub",
        description:
          "Get in touch with eGenHub: our office in Bayraklı, İzmir, phone, email and WhatsApp. Fill in the form and let's plan the services you need together.",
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
        title: "Hakkımızda: Deneyimle Büyüyen Markalar | eGenHub",
        description:
          "eGenHub, çok uluslu şirketlerde edindiği deneyimi markalara taşıyan İzmir merkezli bir dijital ajans. Web, sosyal medya ve marka çözümleri tek çatı altında.",
      },
      en: {
        title: "About Us: Experience That Grows Brands | eGenHub",
        description:
          "eGenHub is an İzmir-based digital agency bringing multinational experience to brands. Web, social media and brand solutions under one roof.",
      },
    },
  }),
} as const;

export type SeoPageKey = keyof typeof seoPages;
