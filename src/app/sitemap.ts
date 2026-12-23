import type { MetadataRoute } from "next";
import { getBlogSitemapEntries, getStaticSitemapEntries } from "@/seo/seo";

type SitemapSource = () => Promise<MetadataRoute.Sitemap>;

const dynamicSitemapSources: SitemapSource[] = [
  async () => getBlogSitemapEntries(),
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const dynamicEntries = await Promise.all(
    dynamicSitemapSources.map((source) => source()),
  );

  return [...getStaticSitemapEntries(), ...dynamicEntries.flat()];
}
