import { Fragment } from "react";
import Link from "next/link";
import {
  getLocalizedPath,
  getRouteFromSlug,
  type Locale,
} from "@/i18n/config";
import {
  parseBlogInline,
  type BlogBlock,
} from "./blog.markdown";
import styles from "./Blog.module.css";

type BlogContentProps = {
  blocks: BlogBlock[];
  lang: Locale;
};

function resolveInternalHref(href: string, lang: Locale) {
  const [path, hash] = href.split("#");
  const segments = path.split("/").filter(Boolean);
  const slug = `/${segments.slice(1).join("/")}`;
  const route = getRouteFromSlug(slug);
  const resolved = route ? getLocalizedPath(lang, route) : path;

  return hash ? `${resolved}#${hash}` : resolved;
}

function Inline({ source, lang }: { source: string; lang: Locale }) {
  return (
    <>
      {parseBlogInline(source).map((node, index) => {
        if (node.type === "strong") {
          return <strong key={index}>{node.text}</strong>;
        }

        if (node.type === "em") {
          return (
            <em key={index}>
              <Inline source={node.text} lang={lang} />
            </em>
          );
        }

        if (node.type === "link") {
          if (node.href.startsWith("#")) {
            return (
              <a key={index} className={styles["link"]} href={node.href}>
                {node.text}
              </a>
            );
          }

          if (node.href.startsWith("/")) {
            return (
              <Link
                key={index}
                className={styles["link"]}
                href={resolveInternalHref(node.href, lang)}
              >
                {node.text}
              </Link>
            );
          }

          return (
            <a
              key={index}
              className={styles["link"]}
              href={node.href}
              rel="noopener noreferrer"
            >
              {node.text}
            </a>
          );
        }

        return <Fragment key={index}>{node.text}</Fragment>;
      })}
    </>
  );
}

export function BlogContent({ blocks, lang }: BlogContentProps) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2 key={index} className={styles["h2"]} id={block.id}>
              {block.text}
            </h2>
          );
        }

        if (block.type === "h3") {
          return (
            <h3 key={index} className={styles["h3"]}>
              {block.text}
            </h3>
          );
        }

        if (block.type === "p") {
          return (
            <p key={index} className={styles["paragraph"]}>
              <Inline source={block.text} lang={lang} />
            </p>
          );
        }

        const List = block.type;

        return (
          <List key={index} className={styles["list"]}>
            {block.items.map((item) => {
              const match = item.match(/^(.*?)\s*\{#([\w-]+)\}$/);

              return (
                <li key={item} id={match?.[2]}>
                  <Inline source={match ? match[1] : item} lang={lang} />
                </li>
              );
            })}
          </List>
        );
      })}
    </>
  );
}
