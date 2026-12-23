import { notFound } from "next/navigation";
import { getLocalizedPath, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildStructuredData } from "@/seo/seo";
import { JsonLd } from "@/seo/JsonLd";
import { ReferencesStrip } from "@/components/sections/References/ReferencesStrip";
import { WebsitesPage } from "./WebsitesPage";
import { Breadcrumb } from "@/components/layout/Breadcrumb/Breadcrumb";

type PageProps = {
  params: Promise<{ lang: string }>;
};

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang);

  return (
    <>
      <Breadcrumb lang={lang} route="/websites" />
      <WebsitesPage
        content={dictionary.websites}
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
        data={buildStructuredData("websites", lang, {
          faq: dictionary.websites.faq,
        })}
      />
    </>
  );
}
