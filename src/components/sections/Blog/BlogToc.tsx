"use client";

import { useEffect, useState } from "react";
import styles from "./Blog.module.css";

type BlogTocProps = {
  title: string;
  items: { id: string; text: string }[];
};

export function BlogToc({ title, items }: BlogTocProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);

    if (headings.length === 0) return;

    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const line = rem * 8;

    const update = () => {
      let current: string | null = null;

      headings.forEach((heading) => {
        if (heading.getBoundingClientRect().top <= line) current = heading.id;
      });

      setActiveId(current);
    };

    const observer = new IntersectionObserver(update, {
      rootMargin: `-${Math.round(line)}px 0px -100% 0px`,
    });

    headings.forEach((heading) => observer.observe(heading));
    update();

    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className={styles["toc"]} aria-labelledby="toc-title">
      <h2 className={styles["toc-title"]} id="toc-title">
        {title}
      </h2>
      <ol className={styles["toc-list"]}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              className={styles["link"]}
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "true" : undefined}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
