import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocalizedPath, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata, buildStructuredData } from "@/seo/seo";
import { JsonLd } from "@/seo/JsonLd";
import { Breadcrumb } from "@/components/layout/Breadcrumb/Breadcrumb";
import { PackagesPage } from "./PackagesPage";

type PageProps = {
  params: Promise<{ lang: string }>;
};

const packageRoutes = [
  { route: "/websites", slug: "web-design" },
  { route: "/social-media", slug: "social-media" },
  { route: "/seo-geo", slug: "seo-geo" },
] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;

  if (!hasLocale(lang)) return {};

  return buildMetadata("packages", lang);
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang);
  const group = dictionary.header.menuItems.find(
    (item) => item.children && !item.route,
  );
  const children = group?.children ?? [];

  const items = packageRoutes.flatMap(({ route, slug }) => {
    const label = children.find((child) => child.route === route)?.label;

    return label
      ? [{ slug, title: label, href: getLocalizedPath(lang, route) }]
      : [];
  });

  return (
    <>
      <Breadcrumb lang={lang} route="/packages" />
      <PackagesPage
        title={group?.label ?? ""}
        items={items}
        action={dictionary.services.list.packagesAction}
        actionLabel={dictionary.services.list.packagesActionLabel}
        faq={dictionary.packagesPage.faq}
      />
      <JsonLd
        data={buildStructuredData("packages", lang, {
          faq: dictionary.packagesPage.faq,
        })}
      />
    </>
  );
}
