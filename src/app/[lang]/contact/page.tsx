import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fillContactPlaceholders } from "@/i18n/dictionaries/contact.details";
import { buildStructuredData } from "@/seo/seo";
import { JsonLd } from "@/seo/JsonLd";
import { ContactPage } from "./ContactPage";

type PageProps = {
  params: Promise<{ lang: string }>;
};

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang);
  const content = dictionary.contact;
  const faq = {
    ...content.faq,
    items: content.faq.items.map((item) => ({
      question: item.question,
      answer: fillContactPlaceholders(item.answer),
    })),
  };

  return (
    <>
      <ContactPage
        lang={lang}
        content={{ ...content, faq }}
        services={dictionary.services.list.items.map((item) => ({
          slug: item.slug,
          title: item.shortTitle,
        }))}
      />
      <JsonLd data={buildStructuredData("contact", lang, { faq })} />
    </>
  );
}
