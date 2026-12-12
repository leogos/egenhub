import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale, routeLocales } from "@/i18n/config";
import { buildMetadata } from "@/seo/seo";

const path = "/websites";

type WebsitesLayoutProps = {
  children: ReactNode;
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: Omit<WebsitesLayoutProps, "children">): Promise<Metadata> {
  const { lang } = await params;

  if (!hasLocale(lang)) return {};

  return buildMetadata("websites", lang);
}

export default async function WebsitesLayout({ children, params }: WebsitesLayoutProps) {
  const { lang } = await params;

  if (!hasLocale(lang) || !routeLocales[path]?.includes(lang)) notFound();

  return children;
}
