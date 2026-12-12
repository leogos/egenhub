
"use client";

import { useRef, useState } from "react";
import { useFAQAnimation, type FAQVariant } from "./FAQ.animation";
import styles from "./FAQ.module.css";
import type { FAQContent } from "@/i18n/dictionaries/types";

function PlusIcon() {
  return <span className={styles["faq-icon"]} aria-hidden="true" />;
}

type FAQProps = {
  content: FAQContent;
  variant?: FAQVariant;
};

export function FAQ({ content, variant = "transition" }: FAQProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
   const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useFAQAnimation(sectionRef, stageRef, variant);

  const toggleQuestion = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className={styles["faq-section"]}
      aria-labelledby="faq-heading"
    >
      <div
        ref={stageRef}
        className={styles["faq-stage"]}
        data-faq-stage
      >
        <div className={styles["faq-container"]}>
          <header className={styles["faq-header"]} data-faq-header>
            <span className={styles["faq-eyebrow"]}>
              {content.eyebrow}
            </span>

            <h2 id="faq-heading" className={styles["faq-title"]}>
              {content.title}
            </h2>

            <p className={styles["faq-description"]}>
              {content.description}
            </p>
          </header>

          <div className={styles["faq-list"]}>
            {content.items.map((item, index) => {
              const isOpen = activeIndex === index;
              const questionId = `faq-question-${index + 1}`;
              const answerId = `faq-answer-${index + 1}`;

              return (
                <article
                  key={questionId}
                  className={styles["faq-item"]}
                  data-faq-item
                  data-open={isOpen}
                >
                  <h3 className={styles["faq-question-heading"]}>
                    <button
                      id={questionId}
                      type="button"
                      className={styles["faq-question"]}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => toggleQuestion(index)}
                    >
                      <span className={styles["faq-number"]}>
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className={styles["faq-question-text"]}>
                        {item.question}
                      </span>

                      <span className={styles["faq-icon-wrap"]}>
                        <PlusIcon />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={answerId}
                    className={styles["faq-answer"]}
                    role="region"
                    aria-labelledby={questionId}
                    aria-hidden={!isOpen}
                  >
                    <div className={styles["faq-answer-inner"]}>
                      <p className={styles["faq-answer-text"]}>
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
