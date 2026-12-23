import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fillContactPlaceholders } from "@/i18n/dictionaries/contact.details";
import type { ContactService } from "@/lib/contact/contact.data";
import { buildStructuredData } from "@/seo/seo";
import { JsonLd } from "@/seo/JsonLd";
import { ContactPage } from "./ContactPage";
import { Breadcrumb } from "@/components/layout/Breadcrumb/Breadcrumb";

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

  const serviceLabels = {
    ...Object.fromEntries(
      dictionary.services.list.items.map((item) => [item.slug, item.title]),
    ),
    other: content.form.quote.services.other,
  } as Record<ContactService, string>;

  return (
    <>
      <Breadcrumb lang={lang} route="/contact" />
      <ContactPage
        lang={lang}
        content={{ ...content, faq }}
        serviceLabels={serviceLabels}
      />
      <JsonLd data={buildStructuredData("contact", lang, { faq })} />
    </>
  );
}
