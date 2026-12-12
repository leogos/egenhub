import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale, routeLocales } from "@/i18n/config";
import { buildMetadata } from "@/seo/seo";

const path = "/services";

type ServicesLayoutProps = {
  children: ReactNode;
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: Omit<ServicesLayoutProps, "children">): Promise<Metadata> {
  const { lang } = await params;

  if (!hasLocale(lang)) return {};

  return buildMetadata("services", lang);
}

export default async function ServicesLayout({ children, params }: ServicesLayoutProps) {
  const { lang } = await params;

  if (!hasLocale(lang) || !routeLocales[path]?.includes(lang)) notFound();

  return children;
}
