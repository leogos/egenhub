"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { FaqIcon } from "./FaqIcon";
import { useFaqAnimation } from "./page.animation";
import styles from "./page.module.css";
import type { FaqCategory } from "./faq.data";
import type { FaqPageContent } from "@/i18n/dictionaries/types";

type FaqPageProps = {
  content: FaqPageContent;
  categories: FaqCategory[];
};

export function FaqPage({ content, categories }: FaqPageProps) {
  const pageRef = useRef<HTMLElement>(null);
  const questionsRef = useRef<HTMLDivElement>(null);
  const [activeAnchor, setActiveAnchor] = useState(categories[0]?.anchor ?? "");
  const [railVisible, setRailVisible] = useState(false);
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(new Set());

  useFaqAnimation(pageRef);

  useEffect(() => {
    const sections = categories
      .map((category) => document.getElementById(category.anchor))
      .filter((element): element is HTMLElement => element !== null);

    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);

        if (visible.length) setActiveAnchor(visible[visible.length - 1].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((section) => spy.observe(section));

    return () => spy.disconnect();
  }, [categories]);

  useEffect(() => {
    const questions = questionsRef.current;

    if (!questions) return;

    const observer = new IntersectionObserver(
      ([entry]) => setRailVisible(entry.isIntersecting),
      { threshold: 0 },
    );

    observer.observe(questions);

    return () => observer.disconnect();
  }, []);

  const goToCategory = (
    event: MouseEvent<HTMLAnchorElement>,
    anchor: string,
  ) => {
    const target = document.getElementById(anchor);

    if (!target) return;

    event.preventDefault();

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", `#${anchor}`);
    setActiveAnchor(anchor);
    target.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
  };

  const toggleQuestion = (id: string) => {
    setOpenIds((current) => {
      const next = new Set(current);

      if (next.has(id)) next.delete(id);
      else next.add(id);

      return next;
    });
  };

  return (
    <main className={styles["faq-page"]} ref={pageRef}>
      <div className={styles["layout"]}>
        <div className={styles["aside"]}>
          <section
            className={styles["hero"]}
            aria-labelledby="faq-hero-title"
          >
            <div className={styles["hero-copy"]}>
              <span className={styles["eyebrow"]} data-hero-item>
                {content.hero.eyebrow}
              </span>

              <h1
                className={styles["hero-title"]}
                id="faq-hero-title"
                data-hero-item
              >
                {content.hero.title}
              </h1>

              <p className={styles["hero-description"]} data-hero-item>
                {content.hero.description}
              </p>
            </div>

            <div
              className={styles["hero-visual"]}
              aria-hidden="true"
              data-hero-visual
              data-loop
            >
              <span className={styles["v-ring"]} />
              <span className={styles["v-orbit"]}>
                <span />
                <span />
              </span>
              <span className={styles["v-pulse"]} />
              <span className={styles["v-core"]}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  focusable="false"
                >
                  <path d="M9 9a3 3 0 1 1 4.2 2.75c-.75.35-1.2.95-1.2 1.75" />
                  <path d="M12 17.5h.01" />
                </svg>
              </span>
            </div>
          </section>

          <nav
            className={styles["nav"]}
            aria-label={content.navLabel}
            data-visible={railVisible}
          >
            <ul className={styles["nav-list"]}>
              {categories.map((category) => (
                <li key={category.key} data-nav-item>
                  <a
                    href={`#${category.anchor}`}
                    className={styles["nav-link"]}
                    aria-current={
                      activeAnchor === category.anchor ? "location" : undefined
                    }
                    onClick={(event) => goToCategory(event, category.anchor)}
                  >
                    <span className={styles["nav-icon"]}>
                      <FaqIcon category={category.key} size={22} />
                    </span>
                    <span className={styles["nav-label"]}>{category.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={styles["questions"]} ref={questionsRef}>
          {categories.map((category) => (
            <section
              key={category.key}
              id={category.anchor}
              className={styles["cat"]}
              aria-labelledby={`${category.anchor}-title`}
              data-cat
            >
              <header className={styles["cat-head"]}>
                <h2
                  id={`${category.anchor}-title`}
                  className={styles["cat-title"]}
                  tabIndex={-1}
                >
                  {category.label}
                </h2>
                <p className={styles["cat-description"]}>
                  {category.description}
                </p>
              </header>

              <div className={styles["list"]}>
                {category.items.map((item, index) => {
                  const baseId = `${category.anchor}-${index + 1}`;
                  const questionId = `${baseId}-question`;
                  const answerId = `${baseId}-answer`;
                  const isOpen = openIds.has(baseId);

                  return (
                    <div
                      key={baseId}
                      className={styles["item"]}
                      data-open={isOpen}
                    >
                      <h3 className={styles["q-heading"]}>
                        <button
                          id={questionId}
                          type="button"
                          className={styles["q-button"]}
                          aria-expanded={isOpen}
                          aria-controls={answerId}
                          onClick={() => toggleQuestion(baseId)}
                        >
                          <span className={styles["q-text"]}>
                            {item.question}
                          </span>
                          <span className={styles["q-icon-wrap"]}>
                            <span
                              className={styles["q-icon"]}
                              aria-hidden="true"
                            />
                          </span>
                        </button>
                      </h3>

                      <div id={answerId} className={styles["answer"]}>
                        <div className={styles["answer-inner"]}>
                          <p className={styles["answer-text"]}>{item.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
