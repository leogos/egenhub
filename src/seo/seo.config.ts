import { siteUrl } from "@/i18n/config";
import { contactDetails, socialProfiles } from "@/i18n/dictionaries/contact.details";

export const seoLimits = {
  title: { min: 30, max: 60 },
  description: { min: 70, max: 160 },
} as const;

export const seoConfig = {
  siteUrl,
  siteName: "eGenHub",
  themeColor: "#080D0B",
  icon: "/icon.svg",
  manifest: undefined as string | undefined,
  defaultOgImage: undefined as
    | { url: string; width: number; height: number; alt: string }
    | undefined,
  twitter: {
    site: undefined as string | undefined,
    creator: undefined as string | undefined,
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    yandex: process.env.YANDEX_SITE_VERIFICATION,
  },
  organization: {
    name: "eGenHub",
    logo: "/icons/egenhub-icon.svg",
    email: contactDetails.email,
    sameAs: socialProfiles.map((profile) => profile.url) as string[],
  },
} as const;

export const organizationId = `${siteUrl}/#organization`;
export const websiteId = `${siteUrl}/#website`;
