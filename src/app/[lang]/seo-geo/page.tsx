import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocalizedPath, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata, buildStructuredData } from "@/seo/seo";
import { JsonLd } from "@/seo/JsonLd";
import { ReferencesStrip } from "@/components/sections/References/ReferencesStrip";
import { SeoGeoPage } from "./SeoGeoPage";
import { Breadcrumb } from "@/components/layout/Breadcrumb/Breadcrumb";

type PageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;

  if (!hasLocale(lang)) return {};

  return buildMetadata("seoGeo", lang);
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang);
  const content = dictionary.seoGeo;

  return (
    <>
      <Breadcrumb lang={lang} route="/seo-geo" />
      <SeoGeoPage
        content={content}
        contactHref={getLocalizedPath(lang, "/contact")}
        references={
          <ReferencesStrip
            lang={lang}
            content={dictionary.customers}
            contactHref={getLocalizedPath(lang, "/contact")}
            referencesHref={getLocalizedPath(lang, "/references")}
          />
        }
      />
      <JsonLd
        data={buildStructuredData("seoGeo", lang, {
          faq: content.faq,
          services: content.packages.items.map((item) => ({
            name: `SEO-GEO ${item.title}`,
            description: item.description,
          })),
        })}
      />
    </>
  );
}
