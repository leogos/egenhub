import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/Breadcrumb/Breadcrumb";
import { getPostBreadcrumbs } from "@/components/layout/Breadcrumb/Breadcrumb.utils";
import { BlogPost } from "@/components/sections/Blog/BlogPost";
import { blogPosts } from "@/components/sections/Blog/blog.data";
import { getBlogPost } from "@/components/sections/Blog/blog.utils";
import { hasLocale } from "@/i18n/config";
import { articleStructuredData, buildArticleMetadata } from "@/seo/seo";
import { JsonLd } from "@/seo/JsonLd";

type PageParams = Promise<{ lang: string; slug: string }>;

type PageProps = {
  params: PageParams;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ lang: post.lang, slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;

  if (!hasLocale(lang)) return {};

  const post = getBlogPost(lang, slug);

  return post ? buildArticleMetadata(post) : {};
}

async function PostContent({ params }: PageProps) {
  const { lang, slug } = await params;

  if (!hasLocale(lang)) notFound();

  const post = getBlogPost(lang, slug);

  if (!post) notFound();

  return (
    <>
      <Breadcrumb lang={lang} items={getPostBreadcrumbs(post)} />
      <BlogPost post={post} lang={lang} />
      <JsonLd data={articleStructuredData(post)} />
    </>
  );
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense>
      <PostContent params={params} />
    </Suspense>
  );
}
