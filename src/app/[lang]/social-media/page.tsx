import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocalizedPath, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata, buildStructuredData } from "@/seo/seo";
import { JsonLd } from "@/seo/JsonLd";
import { SocialMediaPage } from "./SocialMediaPage";
import { Breadcrumb } from "@/components/layout/Breadcrumb/Breadcrumb";

type PageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;

  if (!hasLocale(lang)) return {};

  return buildMetadata("socialMedia", lang);
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang);

  return (
    <>
      <Breadcrumb lang={lang} route="/social-media" />
      <SocialMediaPage
        content={dictionary.socialMedia}
        contactHref={getLocalizedPath(lang, "/contact")}
      />
      <JsonLd
        data={buildStructuredData("socialMedia", lang, {
          faq: dictionary.socialMedia.faq,
        })}
      />
    </>
  );
}
