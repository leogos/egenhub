import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { headers } from "next/headers";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header/Header";
import { PageLoader } from "@/components/layout/PageLoader/PageLoader";
import { NotFound } from "@/components/sections/NotFound/NotFound";
import {
  defaultLocale,
  getLocalizedPath,
  hasLocale,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { rootMetadata, rootViewport } from "@/seo/seo";
import "../styles/globals.css";

const outfit = localFont({
  src: "../../public/fonts/Outfit-VariableFont_wght.ttf",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
});

export const viewport: Viewport = rootViewport;

async function getRequestLocale(): Promise<Locale> {
  const locale = (await headers()).get("x-locale") ?? "";

  return hasLocale(locale) ? locale : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLocale();
  const { notFound } = await getDictionary(lang);

  return {
    ...rootMetadata,
    title: notFound.metaTitle,
    description: notFound.description,
  };
}

async function NotFoundDocument() {
  const lang = await getRequestLocale();
  const dictionary = await getDictionary(lang);

  return (
    <html lang={lang} className={outfit.variable}>
      <body>
        <PageLoader />
        <div className="site-shell" data-site-shell>
          <Header
            lang={lang}
            content={dictionary.header}
            actions={dictionary.floatingBar}
          />
          <NotFound
            lang={lang}
            content={dictionary.notFound}
            contactHref={getLocalizedPath(lang, "/contact")}
          />
        </div>
      </body>
    </html>
  );
}

export default function GlobalNotFound() {
  return (
    <Suspense>
      <NotFoundDocument />
    </Suspense>
  );
}
