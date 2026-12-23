import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header/Header";
import { FloatingBar } from "@/components/layout/FloatingBar/FloatingBar";
import { PageLoader } from "@/components/layout/PageLoader/PageLoader";
import { Footer } from "@/components/layout/Footer/Footer";
import { ConsentDefaults } from "@/components/layout/CookieConsent/ConsentDefaults";
import { CookieConsent } from "@/components/layout/CookieConsent/CookieConsent";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getConsentContent } from "@/i18n/dictionaries/consent";
import { rootMetadata, rootViewport } from "@/seo/seo";
import "../../styles/globals.css";


const outfit = localFont({
  src: "../../../public/fonts/Outfit-VariableFont_wght.ttf",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = rootViewport;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang);
  const consent = getConsentContent(lang);

  return (
    <html lang={lang} className={outfit.variable}>
      <body>
        <ConsentDefaults />
        <PageLoader />
        <div className="site-shell" data-site-shell>
          <Header
            lang={lang}
            content={dictionary.header}
            actions={dictionary.floatingBar}
          />
          {children}
          <Footer lang={lang} content={consent.footer} />
        </div>
        <FloatingBar lang={lang} content={dictionary.floatingBar} />
        <CookieConsent lang={lang} content={consent.banner} />
      </body>
    </html>
  );
}
