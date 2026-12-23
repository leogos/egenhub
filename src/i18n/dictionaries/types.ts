export type HeaderContent = {
  homeLabel: string;
  openMenu: string;
  closeMenu: string;
  menuLabel: string;
  closeLabel: string;
  navigationLabel: string;
  languageSwitchLabel: string;
  liveLabel: string;
  callLabel: string;
  menuItems: {
    number: string;
    label: string;
    route?: string;
    overview?: { label: string; route: string };
    children?: { label: string; route: string }[];
  }[];
};

export type FloatingBarContent = {
  navigationLabel: string;
  phoneLabel: string;
  whatsappLabel: string;
  meeting: string;
  meetingLabel: string;
  quote: string;
  quoteLabel: string;
};

export type HeroContent = {
  eyebrow: string;
  titleLine: string;
  titleHighlight: string;
  description: string;
  contact: string;
  explore: string;
  scrollLabel: string;
  scrollAriaLabel: string;
};

export type FeaturedContent = {
  heading: string;
  stats: { label: string; valueLabel: string }[];
  action: string;
};

export type WorkContent = {
  heading: string;
  description: string;
  projects: { title: string; description: string; imageAlt: string }[];
  exploreProject: string;
  allServices: string;
};

export type CustomerCategory = "brandIdentity" | "socialMedia" | "website";

export type CustomersContent = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  logoAlt: string;
  categories: Record<CustomerCategory, string>;
};

export type TestimonialsContent = {
  eyebrow: string;
  title: string;
  listLabel: string;
  previous: string;
  next: string;
};

export type FAQContent = {
  eyebrow: string;
  title: string;
  description: string;
  items: { question: string; answer: string }[];
};

export type FaqPageContent = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  navLabel: string;
  categories: {
    egenhub: string;
    services: string;
    websites: string;
    socialMedia: string;
    seoGeo: string;
    about: string;
    contact: string;
  };
};

export type PackagesPageContent = {
  faq: FAQContent;
};

export type WebsitesContent = {
  hero: {
    eyebrow: string;
    titleLines: string[];
    titleHighlight: string;
    titleEmphasis: string;
    description: string;
    imageAlt: string;
  };
  benefits: { title: string; text: string }[];
  packages: {
    eyebrow: string;
    title: string;
    featuredLabel: string;
    featuresLabel: string;
    action: string;
    actionLabel: string;
    items: {
      label: string;
      title: string;
      description: string;
      price: string;
      priceNote?: string;
      features: string[];
    }[];
  };
  included: {
    eyebrow: string;
    title: string;
    items: string[];
    note: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    action: string;
  };
  faq: FAQContent;
};

export type SocialMediaContent = {
  hero: {
    eyebrow: string;
    titleLines: string[];
    titleHighlight: string;
    titleEmphasis: string;
    description: string;
    imageAlt: string;
  };
  benefits: { title: string; text: string }[];
  packages: {
    eyebrow: string;
    title: string;
    featuredLabel: string;
    featuresLabel: string;
    action: string;
    actionLabel: string;
    note: string;
    items: {
      label: string;
      title: string;
      description: string;
      price: string;
      priceNote?: string;
      features: string[];
    }[];
  };
  process: {
    eyebrow: string;
    title: string;
    items: { title: string; text: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    action: string;
  };
  faq: FAQContent;
};

export type SeoGeoContent = {
  hero: {
    eyebrow: string;
    titleLines: string[];
    titleHighlight: string;
    titleEmphasis: string;
    description: string;
    imageAlt: string;
  };
  intro: {
    eyebrow: string;
    title: string;
    text: string;
  };
  packages: {
    eyebrow: string;
    title: string;
    featuredLabel: string;
    featuresLabel: string;
    action: string;
    actionLabel: string;
    note: string;
    items: {
      label: string;
      title: string;
      description: string;
      price: string;
      priceNote?: string;
      features: string[];
    }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    action: string;
  };
  faq: FAQContent;
};

export type AboutContent = {
  faq: FAQContent;
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    action: string;
  };
  vision: {
    eyebrow: string;
    items: {
      label: string;
      lead: { text: string; tone?: "highlight" }[];
      text: string;
    }[];
  };
  why: {
    eyebrow: string;
    lead: string;
    items: { title: string; text: string }[];
  };
  who: {
    eyebrow: string;
    lead: string;
    paragraphs: string[];
    founder: {
      quote: string;
      initials: string;
      name: string;
      role: string;
    };
  };
  hero: {
    eyebrow: string;
    titleParts: { text: string; tone?: "highlight" | "emphasis" }[];
    description: string;
    primaryAction: string;
    secondaryAction: string;
    imageAlt: string;
    statsLabel: string;
    stats: { value: string; label: string }[];
  };
};

export type ServiceSlug =
  | "web-design"
  | "e-commerce"
  | "seo-geo"
  | "social-media"
  | "content-production"
  | "advertising"
  | "photo-video"
  | "brand-identity"
  | "brand-strategy";

export type ServicesContent = {
  hero: {
    eyebrow: string;
    titleLines: string[];
    titleHighlight: string;
    titleEmphasis: string;
    description: string;
    indexLabel: string;
    scrollPrevious: string;
    scrollNext: string;
  };
  benefits: { title: string; text: string }[];
  list: {
    eyebrow: string;
    title: string;
    description: string;
    featuresLabel: string;
    action: string;
    actionLabel: string;
    packagesAction: string;
    packagesActionLabel: string;
    imageAlt: string;
    items: {
      slug: ServiceSlug;
      label: string;
      title: string;
      shortTitle: string;
      description: string;
      features: string[];
    }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    action: string;
  };
  faq: FAQContent;
};

export type ContactSectorKey =
  | "ecommerce"
  | "health"
  | "tourism"
  | "construction"
  | "education"
  | "food"
  | "technology"
  | "manufacturing"
  | "other";

export type ContactContent = {
  hero: {
    eyebrow: string;
    titleLines: string[];
    titleHighlight: string;
    titleEmphasis: string;
    description: string;
  };
  info: {
    eyebrow: string;
    title: string;
    description: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    addressNote: string;
    copyLabel: string;
    copied: string;
    whatsapp: {
      eyebrow: string;
      title: string;
      text: string;
      action: string;
      actionLabel: string;
      message: string;
    };
  };
  form: {
    eyebrow: string;
    title: string;
    description: string;
    channel: {
      legend: string;
      intro: string;
      visit: { title: string; description: string; info: string };
      online: { title: string; description: string; info: string };
      quote: { title: string; description: string; info: string };
    };
    visit: {
      legend: string;
      districtLabel: string;
      districtPlaceholder: string;
      addressLabel: string;
      addressPlaceholder: string;
      addressHint: string;
    };
    online: {
      legend: string;
      platforms: Record<"meet" | "phone" | "whatsapp", string>;
    };
    schedule: {
      legend: string;
      dateLabel: string;
      dateHint: string;
      periodLegend: string;
      periods: Record<"morning" | "noon" | "evening", string>;
      note: string;
    };
    quote: {
      serviceLabel: string;
      servicePlaceholder: string;
      services: Record<"other", string>;
      noteLabel: string;
      notePlaceholder: string;
      noteHint: string;
      successText: string;
    };
    detailsLegend: string;
    fields: {
      name: { label: string; placeholder: string };
      phone: { label: string; placeholder: string; hint: string };
      email: { label: string; placeholder: string };
      business: { label: string; placeholder: string };
      sector: { label: string; placeholder: string };
      message: {
        label: string;
        placeholder: string;
        hint: string;
        counter: string;
      };
    };
    optional: string;
    consent: {
      label: string;
      summaryTitle: string;
      summary: string;
      linkLabel: string;
    };
    honeypot: string;
    submit: string;
    sending: string;
    errors: {
      required: string;
      channel: string;
      district: string;
      platform: string;
      service: string;
      date: string;
      datePast: string;
      dateFar: string;
      period: string;
      name: string;
      phone: string;
      email: string;
      messageShort: string;
      messageLong: string;
      tooLong: string;
      consent: string;
      server: string;
      rateLimited: string;
      invalid: string;
      unavailable: string;
    };
    success: {
      title: string;
      text: string;
      again: string;
    };
  };
  faq: FAQContent;
};

export type NotFoundContent = {
  eyebrow: string;
  title: string;
  description: string;
  home: string;
  contact: string;
  metaTitle: string;
};

export type Dictionary = {
  header: HeaderContent;
  floatingBar: FloatingBarContent;
  hero: HeroContent;
  featured: FeaturedContent;
  work: WorkContent;
  customers: CustomersContent;
  testimonials: TestimonialsContent;
  faq: FAQContent;
  websites: WebsitesContent;
  socialMedia: SocialMediaContent;
  seoGeo: SeoGeoContent;
  about: AboutContent;
  faqPage: FaqPageContent;
  packagesPage: PackagesPageContent;
  services: ServicesContent;
  contact: ContactContent;
  notFound: NotFoundContent;
};
