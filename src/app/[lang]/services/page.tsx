import { existsSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { getLocalizedPath, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { ServiceSlug } from "@/i18n/dictionaries/types";
import { buildStructuredData } from "@/seo/seo";
import { JsonLd } from "@/seo/JsonLd";
import { ServicesPage } from "./ServicesPage";
import { Breadcrumb } from "@/components/layout/Breadcrumb/Breadcrumb";

type PageProps = {
  params: Promise<{ lang: string }>;
};

function getServiceImage(slug: ServiceSlug) {
  const fileName = `services-${slug}.avif`;

  return existsSync(join(process.cwd(), "public", "images", fileName))
    ? `/images/${fileName}`
    : null;
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang);
  const content = dictionary.services;

  const images = Object.fromEntries(
    content.list.items.map((item) => [item.slug, getServiceImage(item.slug)]),
  ) as Record<ServiceSlug, string | null>;

  return (
    <>
      <Breadcrumb lang={lang} route="/services" />
      <ServicesPage
        content={content}
        images={images}
        packagesHref={getLocalizedPath(lang, "/websites")}
        socialMediaHref={getLocalizedPath(lang, "/social-media")}
        contactHref={getLocalizedPath(lang, "/contact")}
      />
      <JsonLd
        data={buildStructuredData("services", lang, {
          faq: content.faq,
          services: content.list.items.map((item) => ({
            name: item.title,
            description: item.description,
          })),
        })}
      />
    </>
  );
}
