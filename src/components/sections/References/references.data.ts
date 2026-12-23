import type { Locale } from "@/i18n/config";

export type ReferenceText = {
  name: string;
  sector: string;
  work: string;
  summary: string;
  story: string[];
};

export type LiveReference = {
  status: "live";
  slug: string;
  domain: string;
  url: string;
  fullHeight: number;
  text: Record<Locale, ReferenceText>;
};

type PlannedReference = {
  status: "planned";
  slug: string;
  domain: string;
  text: Record<Locale, { name: string }>;
};

export type Reference = LiveReference | PlannedReference;

export type OtherProject = {
  slug: string;
  name: string;
  url: string;
  tags: string[];
  summary: Record<Locale, string>;
};

export type ReferencesLabels = {
  eyebrow: string;
  title: string;
  description: string;
  sector: string;
  work: string;
  view: string;
  visit: string;
  close: string;
  newTab: string;
  planned: string;
  desktopAlt: string;
  mobileAlt: string;
  stripAction: string;
  stripAll: string;
  otherTitle: string;
  otherAlt: string;
};

export const referencesLabels: Record<Locale, ReferencesLabels> = {
  tr: {
    eyebrow: "Çalışmalarımız",
    title: "Referanslar",
    description:
      "Farklı sektörlerden web sitesi projelerimizi masaüstü ve telefon görünümleriyle inceleyin.",
    sector: "Sektör",
    work: "Yapılan iş",
    view: "Proje Detayları",
    visit: "Projeye Git",
    close: "Kapat",
    newTab: "(yeni sekmede açılır)",
    planned: "Yapım aşamasında",
    desktopAlt: "{domain} ana sayfasının masaüstü görünümü",
    mobileAlt: "{domain} ana sayfasının telefon görünümü",
    stripAction: "Projenizi Konuşalım",
    stripAll: "Tüm referansları gör",
    otherTitle: "Diğer Projeler",
    otherAlt: "{name} projesinin masaüstü görünümü",
  },
  en: {
    eyebrow: "Our work",
    title: "References",
    description:
      "Explore our website projects from different sectors in desktop and phone views.",
    sector: "Sector",
    work: "Scope",
    view: "Project Details",
    visit: "Visit Project",
    close: "Close",
    newTab: "(opens in a new tab)",
    planned: "In progress",
    desktopAlt: "Desktop view of the {domain} home page",
    mobileAlt: "Phone view of the {domain} home page",
    stripAction: "Let's Talk About Your Project",
    stripAll: "View all references",
    otherTitle: "Other Projects",
    otherAlt: "Desktop view of the {name} project",
  },
};

export const references: Reference[] = [
  {
    status: "live",
    slug: "gulsah-sak",
    domain: "gulsahsak.com",
    url: "https://www.gulsahsak.com/",
    fullHeight: 2190,
    text: {
      tr: {
        name: "Gülşah Sak",
        sector: "Klinik psikoloji",
        work: "Web sitesi tasarımı ve geliştirme",
        summary:
          "İzmir Bayraklı'da yüz yüze ve online psikoterapi sunan klinik psikolog için tanıtım sitesi.",
        story: [
          "Gülşah Sak, İzmir Bayraklı'da ve online olarak psikodinamik yönelimli psikoterapi sunan bir klinik psikolog.",
          "Sitede hakkımda, çalışma alanları, blog, sık sorulan sorular ve iletişim bölümleri yer alıyor. Randevu, telefon ve WhatsApp bağlantıları ziyaretçinin iletişime kolayca geçmesini sağlıyor.",
        ],
      },
      en: {
        name: "Gülşah Sak",
        sector: "Clinical psychology",
        work: "Website design and development",
        summary:
          "A website for a clinical psychologist offering in-person and online psychotherapy in Bayraklı, İzmir.",
        story: [
          "Gülşah Sak is a clinical psychologist offering psychodynamic psychotherapy in Bayraklı, İzmir and online.",
          "The site has sections for the practitioner, areas of work, a blog, frequently asked questions and contact. Appointment, phone and WhatsApp links make it easy to get in touch.",
        ],
      },
    },
  },
  {
    status: "live",
    slug: "pinar-olsen",
    domain: "pinarolsen.com",
    url: "https://www.pinarolsen.com/",
    fullHeight: 2168,
    text: {
      tr: {
        name: "Pınar Olsen",
        sector: "Klinik psikoloji",
        work: "Web sitesi tasarımı ve geliştirme",
        summary:
          "Ergen ve yetişkinlerle Bilişsel Davranışçı Terapi çalışan klinik psikolog için tanıtım sitesi.",
        story: [
          "Pınar Olsen, İzmir Bayraklı'da ve online olarak ergen ve yetişkinlerle Bilişsel Davranışçı Terapi çalışan bir klinik psikolog.",
          "Sitede uzmanlıklar, terapi, sık sorulan sorular, basın, blog ve iletişim bölümleri yer alıyor. Randevu ve WhatsApp bağlantıları sayfanın farklı noktalarından erişilebiliyor.",
        ],
      },
      en: {
        name: "Pınar Olsen",
        sector: "Clinical psychology",
        work: "Website design and development",
        summary:
          "A website for a clinical psychologist working with adolescents and adults using Cognitive Behavioural Therapy.",
        story: [
          "Pınar Olsen is a clinical psychologist who works with adolescents and adults using Cognitive Behavioural Therapy, in Bayraklı, İzmir and online.",
          "The site has sections for areas of expertise, therapy, frequently asked questions, press, a blog and contact. Appointment and WhatsApp links are available throughout the page.",
        ],
      },
    },
  },
  {
    status: "live",
    slug: "mehmet-gonultas",
    domain: "mehmetgonultas.com",
    url: "https://www.mehmetgonultas.com/",
    fullHeight: 3150,
    text: {
      tr: {
        name: "Mehmet Gönültaş",
        sector: "Erkek kuaförü",
        work: "Web sitesi tasarımı ve geliştirme",
        summary:
          "Buca'da hizmet veren berber için hizmetleri, fiyatları ve randevu bağlantısını bir araya getiren site.",
        story: [
          "Mehmet Gönültaş, İzmir Buca'da saç kesimi, sakal tıraşı ve bakım hizmeti veren bir erkek kuaförü.",
          "Sitede hakkımızda, müşteri yorumları, hizmetler, fiyatlar, sık sorulan sorular ve iletişim bölümleri yer alıyor. Randevu bağlantısı sayfanın ilk ekranında bulunuyor.",
        ],
      },
      en: {
        name: "Mehmet Gönültaş",
        sector: "Barber shop",
        work: "Website design and development",
        summary:
          "A website that brings together services, prices and booking for a barber in Buca, İzmir.",
        story: [
          "Mehmet Gönültaş is a barber in Buca, İzmir offering haircuts, beard trims and grooming.",
          "The site has sections about the shop, customer reviews, services, prices, frequently asked questions and contact. The booking link is on the first screen.",
        ],
      },
    },
  },
  {
    status: "live",
    slug: "tarekoder",
    domain: "tarekoder.org",
    url: "https://tarekoder.org/",
    fullHeight: 3150,
    text: {
      tr: {
        name: "Tarım Ekonomisi Derneği",
        sector: "Sivil toplum, tarım ekonomisi",
        work: "Web sitesi çalışması",
        summary:
          "Derneğin duyurularını, etkinliklerini ve üyelik çağrısını bir araya getiren web sitesi.",
        story: [
          "Tarım Ekonomisi Derneği (TAREKODER), tarım ekonomisi alanında çalışanlar arasındaki dayanışmayı amaçlayan bir dernek.",
          "Sitede duyurular ve haberler, kongre, çalıştay, panel ve konferans bölümleri, dergi sayfaları ve üyelik bağlantısı yer alıyor.",
        ],
      },
      en: {
        name: "Turkish Agricultural Economics Association",
        sector: "Non-profit, agricultural economics",
        work: "Website project",
        summary:
          "A website that brings together the association's announcements, events and membership call.",
        story: [
          "The Turkish Agricultural Economics Association (TAREKODER) aims to build solidarity among people working in agricultural economics.",
          "The site has announcements and news, sections for congresses, workshops, panels and conferences, journal pages and a membership link.",
        ],
      },
    },
  },
  {
    status: "planned",
    slug: "rumimeri",
    domain: "rumimeri.com",
    text: {
      tr: { name: "Rumimeri" },
      en: { name: "Rumimeri" },
    },
  },
];

export const liveReferences = references.filter(
  (reference): reference is LiveReference => reference.status === "live",
);

export const otherProjects: OtherProject[] = [
  {
    slug: "money-guard",
    name: "Money Guard",
    url: "https://money-guard-rust.vercel.app",
    tags: ["React", "Redux Toolkit", "Chart.js"],
    summary: {
      tr: "Gelir ve giderleri kaydetmeye, bakiyeyi ve istatistikleri takip etmeye yarayan kişisel finans uygulaması.",
      en: "A personal finance app for recording income and expenses and following the balance and statistics.",
    },
  },
  {
    slug: "slimmom",
    name: "SlimMom",
    url: "https://slimmoms.vercel.app",
    tags: ["React", "Node.js", "MongoDB"],
    summary: {
      tr: "Günlük kalori ihtiyacını hesaplayan ve tüketilen besinleri takip eden beslenme uygulaması.",
      en: "A nutrition app that calculates daily calorie needs and keeps track of the food eaten.",
    },
  },
  {
    slug: "cinemania",
    name: "Cinemania",
    url: "https://goit-js-project-june-2026.github.io/goit-js-project/",
    tags: ["JavaScript", "Vite", "TMDB API"],
    summary: {
      tr: "Film arama, fragman izleme ve kişisel film kitaplığı sunan film keşif uygulaması.",
      en: "A movie discovery app with search, trailers and a personal movie library.",
    },
  },
  {
    slug: "photography",
    name: "Focus.Frame",
    url: "https://ulaskarakas.github.io/goit-html-css-project/",
    tags: ["HTML", "CSS", "Vite"],
    summary: {
      tr: "Kursları, eğitmenleri ve yorumları bir araya getiren fotoğrafçılık okulu tanıtım sayfası.",
      en: "A landing page for a photography school that brings together courses, mentors and reviews.",
    },
  },
  {
    slug: "webstudio",
    name: "WebStudio",
    url: "https://leogos.github.io/webstudio-landing-page/",
    tags: ["HTML", "CSS"],
    summary: {
      tr: "Bir dijital stüdyonun hizmetlerini, ekibini ve çalışmalarını tanıtan duyarlı açılış sayfası.",
      en: "A responsive landing page presenting a digital studio's services, team and work.",
    },
  },
  {
    slug: "leo-portfolio",
    name: "Leo Olsen Portfolio",
    url: "https://leogos.github.io/leo-portfolio/",
    tags: ["HTML", "CSS", "JavaScript"],
    summary: {
      tr: "Projeleri ve iletişim bilgilerini bir araya getiren çok sayfalı kişisel portfolyo sitesi.",
      en: "A multi-page personal portfolio site that brings together projects and contact details.",
    },
  },
];
