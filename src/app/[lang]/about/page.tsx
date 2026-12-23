import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocalizedPath, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata, buildStructuredData } from "@/seo/seo";
import { JsonLd } from "@/seo/JsonLd";
import { AboutPage } from "./AboutPage";
import { Breadcrumb } from "@/components/layout/Breadcrumb/Breadcrumb";

type PageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;

  if (!hasLocale(lang)) return {};

  return buildMetadata("about", lang);
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang);

  return (
    <>
      <Breadcrumb lang={lang} route="/about" />
      <AboutPage
        content={dictionary.about}
        contactHref={getLocalizedPath(lang, "/contact")}
        servicesHref={getLocalizedPath(lang, "/services")}
      />
      <JsonLd data={buildStructuredData("about", lang, { faq: dictionary.about.faq })} />
    </>
  );
}
