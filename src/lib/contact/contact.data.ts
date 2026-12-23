export const contactChannels = ["visit", "online", "quote"] as const;

export type ContactChannel = (typeof contactChannels)[number];

export const contactServices = [
  "web-design",
  "social-media",
  "e-commerce",
  "seo-geo",
  "content-production",
  "advertising",
  "photo-video",
  "brand-identity",
  "brand-strategy",
  "other",
] as const;

export type ContactService = (typeof contactServices)[number];

export const contactPlatforms = ["meet", "phone", "whatsapp"] as const;

export type ContactPlatform = (typeof contactPlatforms)[number];

export const contactPeriods = ["morning", "noon", "evening"] as const;

export type ContactPeriod = (typeof contactPeriods)[number];

export const channelQueryValues: Record<string, ContactChannel> = {
  ziyaret: "visit",
  online: "online",
  teklif: "quote",
};

export const izmirDistricts = [
  "Aliağa",
  "Balçova",
  "Bayındır",
  "Bayraklı",
  "Bergama",
  "Beydağ",
  "Bornova",
  "Buca",
  "Çeşme",
  "Çiğli",
  "Dikili",
  "Foça",
  "Gaziemir",
  "Güzelbahçe",
  "Karabağlar",
  "Karaburun",
  "Karşıyaka",
  "Kemalpaşa",
  "Kınık",
  "Kiraz",
  "Konak",
  "Menderes",
  "Menemen",
  "Narlıdere",
  "Ödemiş",
  "Seferihisar",
  "Selçuk",
  "Tire",
  "Torbalı",
  "Urla",
] as const;

export type IzmirDistrict = (typeof izmirDistricts)[number];

export const maxScheduleDays = 120;
