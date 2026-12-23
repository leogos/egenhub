import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { BlogPost as BlogPostData } from "./blog.data";
import { parseBlogMarkdown } from "./blog.markdown";
import {
  blogAuthor,
  blogLabels,
  formatBlogDate,
  getReadingMinutes,
} from "./blog.utils";
import { BlogContent } from "./BlogContent";
import { BlogToc } from "./BlogToc";
import styles from "./Blog.module.css";

type BlogPostProps = {
  post: BlogPostData;
  lang: Locale;
};

export function BlogPost({ post, lang }: BlogPostProps) {
  const labels = blogLabels[lang];
  const blocks = parseBlogMarkdown(post.body);
  const firstSection = blocks.findIndex((block) => block.type === "h2");
  const intro = firstSection === -1 ? blocks : blocks.slice(0, firstSection);
  const sections = firstSection === -1 ? [] : blocks.slice(firstSection);
  const toc = blocks.flatMap((block) =>
    block.type === "h2" && block.id ? [{ id: block.id, text: block.text }] : [],
  );
  const isUpdated = post.showUpdated || post.updatedAt !== post.publishedAt;

  return (
    <main className={styles["blog"]}>
      <div className="container">
        <article className={styles["article"]} aria-labelledby="post-title">
          <header className={styles["header"]}>
            <p className={styles["category"]}>{post.category}</p>
            <h1 className={styles["title"]} id="post-title">
              {post.title}
            </h1>
            <p className={styles["meta"]}>
              <span>
                {labels.author}: {blogAuthor}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {labels.published}:{" "}
                <time dateTime={post.publishedAt}>
                  {formatBlogDate(post.publishedAt, lang)}
                </time>
              </span>
              {isUpdated ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {labels.updated}:{" "}
                    <time dateTime={post.updatedAt}>
                      {formatBlogDate(post.updatedAt, lang)}
                    </time>
                  </span>
                </>
              ) : null}
              <span aria-hidden="true">·</span>
              <span>{labels.readingTime(getReadingMinutes(post))}</span>
            </p>
          </header>

          {post.cover ? (
            <div className={styles["cover"]}>
              <Image
                src={post.cover.src}
                alt={post.cover.alt}
                fill
                priority
                sizes="(min-width: 48rem) 48rem, 100vw"
                className={styles["cover-image"]}
              />
            </div>
          ) : null}

          <div className={styles["body"]}>
            <div className={styles["intro"]}>
              <BlogContent blocks={intro} lang={lang} />
            </div>

            <div className={styles["toc-column"]}>
              <BlogToc title={labels.tableOfContents} items={toc} />
            </div>

            <div className={styles["sections"]}>
              <BlogContent blocks={sections} lang={lang} />
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
