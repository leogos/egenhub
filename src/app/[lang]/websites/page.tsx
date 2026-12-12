import { notFound } from "next/navigation";
import { getLocalizedPath, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildStructuredData } from "@/seo/seo";
import { JsonLd } from "@/seo/JsonLd";
import { WebsitesPage } from "./WebsitesPage";

type PageProps = {
  params: Promise<{ lang: string }>;
};

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang);

  return (
    <>
      <WebsitesPage
        content={dictionary.websites}
        contactHref={getLocalizedPath(lang, "/contact")}
      />
      <JsonLd
        data={buildStructuredData("websites", lang, {
          faq: dictionary.websites.faq,
        })}
      />
    </>
  );
}
