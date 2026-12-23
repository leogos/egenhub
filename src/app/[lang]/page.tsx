import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeTransition } from "@/components/sections/HomeTransition/HomeTransition";
import { Work } from "@/components/sections/Work/Work";
import { Customers } from "@/components/sections/Customers/Customers";
import { Testimonials } from "@/components/sections/Testimonials/Testimonials";
import { getFeaturedTestimonials } from "@/components/sections/Testimonials/testimonials.data";
import { FAQ } from "@/components/sections/FAQ/FAQ";
import { getLocalizedPath, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata, buildStructuredData } from "@/seo/seo";
import { JsonLd } from "@/seo/JsonLd";

type HomeProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: HomeProps): Promise<Metadata> {
  const { lang } = await params;

  if (!hasLocale(lang)) return {};

  return buildMetadata("home", lang);
}

export default async function Home({ params }: HomeProps) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang);
  const contactHref = getLocalizedPath(lang, "/contact");
  const referencesHref = getLocalizedPath(lang, "/references");

  return (
    <main>
      <HomeTransition
        heroContent={dictionary.hero}
        featuredContent={dictionary.featured}
        contactHref={contactHref}
        referencesHref={referencesHref}
      />
      <Work lang={lang} content={dictionary.work} />
      <Customers content={dictionary.customers} contactHref={contactHref} />
      <Testimonials
        content={dictionary.testimonials}
        testimonials={getFeaturedTestimonials(lang)}
      />
      <FAQ content={dictionary.faq} />
      <JsonLd
        data={buildStructuredData("home", lang, { faq: dictionary.faq })}
      />
    </main>
  );
}
