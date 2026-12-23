import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Legal } from "@/components/sections/Legal/Legal";
import { hasLocale } from "@/i18n/config";
import { buildMetadata, buildStructuredData } from "@/seo/seo";
import { JsonLd } from "@/seo/JsonLd";
import { Breadcrumb } from "@/components/layout/Breadcrumb/Breadcrumb";

type PageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;

  if (!hasLocale(lang)) return {};

  return buildMetadata("cookies", lang);
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  return (
    <>
      <Breadcrumb lang={lang} route="/cookies" />
      <Legal lang={lang} documentKey="cookies" />
      <JsonLd data={buildStructuredData("cookies", lang)} />
    </>
  );
}
