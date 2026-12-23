import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata, buildStructuredData } from "@/seo/seo";
import { JsonLd } from "@/seo/JsonLd";
import { getFaqCategories, getFaqEntries } from "./faq.data";
import { FaqPage } from "./FaqPage";
import { Breadcrumb } from "@/components/layout/Breadcrumb/Breadcrumb";

type PageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;

  if (!hasLocale(lang)) return {};

  return buildMetadata("faq", lang);
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang);
  const categories = getFaqCategories(dictionary);

  return (
    <>
      <Breadcrumb lang={lang} route="/faq" />
      <FaqPage content={dictionary.faqPage} categories={categories} />
      <JsonLd
        data={buildStructuredData("faq", lang, {
          faq: { items: getFaqEntries(categories) },
        })}
      />
    </>
  );
}
