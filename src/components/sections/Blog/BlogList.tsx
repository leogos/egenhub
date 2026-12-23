import Image from "next/image";
import Link from "next/link";
import { getLocalizedPath, type Locale } from "@/i18n/config";
import {
  blogLabels,
  formatBlogDate,
  getBlogPostPath,
  getBlogPosts,
  getReadingMinutes,
} from "./blog.utils";
import styles from "./Blog.module.css";

type BlogListProps = {
  lang: Locale;
};

export function BlogList({ lang }: BlogListProps) {
  const labels = blogLabels[lang];
  const posts = getBlogPosts(lang);

  return (
    <main className={styles["blog"]}>
      <div className="container">
        <header className={styles["header"]}>
          <span className={styles["eyebrow"]}>{labels.eyebrow}</span>
          <h1 className={styles["title"]} id="blog-title">
            {labels.title}
          </h1>
          <p className={styles["description"]}>{labels.description}</p>
        </header>

        <section aria-labelledby="blog-title">
          <ul className={styles["grid"]} aria-label={labels.listLabel}>
            {posts.map((post) => {
              const headingId = `post-${post.slug}`;
              const href = getBlogPostPath(post);

              return (
                <li key={post.slug}>
                  <article
                    className={styles["card"]}
                    aria-labelledby={headingId}
                  >
                    {post.cover ? (
                      <div className={styles["card-cover"]}>
                        <Image
                          src={post.cover.src}
                          alt=""
                          fill
                          sizes="(min-width: 90rem) 28rem, (min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 100vw"
                          className={styles["cover-image"]}
                        />
                      </div>
                    ) : null}
                    <div className={styles["card-body"]}>
                      <p className={styles["card-category"]}>{post.category}</p>
                      <h2 className={styles["card-title"]} id={headingId}>
                        <Link className={styles["card-link"]} href={href}>
                          {post.title}
                        </Link>
                      </h2>
                      <p className={styles["card-excerpt"]}>{post.description}</p>
                      <div className={styles["card-foot"]}>
                        <p className={styles["card-meta"]}>
                          <time dateTime={post.publishedAt}>
                            {formatBlogDate(post.publishedAt, lang)}
                          </time>
                          <span aria-hidden="true">·</span>
                          <span>
                            {labels.readingTime(getReadingMinutes(post))}
                          </span>
                        </p>
                        <span className={styles["card-cta"]}>
                          {labels.readPost}
                          <svg
                            className={styles["card-arrow"]}
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M2 8h12M9 3l5 5-5 5" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}

export function getBlogListHref(lang: Locale) {
  return getLocalizedPath(lang, "/blog");
}
