"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { useTestimonialsAnimation } from "./Testimonials.animation";
import styles from "./Testimonials.module.css";
import type { Testimonial } from "./testimonials.data";
import type { TestimonialsContent } from "@/i18n/dictionaries/types";

function getInitials(name: string) {
  const parts = name.split(" ");
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toLocaleUpperCase("tr");
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={direction === "right" ? "M5 12h14m-7-7 7 7-7 7" : "M19 12H5m7 7-7-7 7-7"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type TestimonialsProps = {
  content: TestimonialsContent;
  testimonials: Testimonial[];
};

export function Testimonials({ content, testimonials }: TestimonialsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [autoplay, setAutoplay] = useState(true);

  useTestimonialsAnimation(sectionRef, pinRef, stageRef);

  useEffect(() => {
    const stage = stageRef.current;

    if (!stage) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setAutoplay(!reducedMotion.matches);

    syncMotion();
    reducedMotion.addEventListener("change", syncMotion);

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.intersectionRatio >= 0.6),
      { threshold: [0, 0.6, 1] },
    );

    observer.observe(stage);

    return () => {
      reducedMotion.removeEventListener("change", syncMotion);
      observer.disconnect();
    };
  }, []);

  const total = testimonials.length;
  const isPlaying = autoplay && isInView && !isHovered;

  const goTo = (index: number) => {
    setActiveIndex((index + total) % total);
  };

  const handleTouchEnd = (clientX: number) => {
    if (touchStartX.current === null) return;

    const distance = clientX - touchStartX.current;

    touchStartX.current = null;

    if (Math.abs(distance) < 48) return;

    goTo(distance < 0 ? activeIndex + 1 : activeIndex - 1);
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className={styles["testimonials-section"]}
      aria-labelledby="testimonials-heading"
    >
      <div
        ref={pinRef}
        className={styles["testimonials-pin"]}
        data-testimonials-pin
      >
        <div
          ref={stageRef}
          className={styles["testimonials-stage"]}
          data-testimonials-stage
          data-tone={activeIndex}
          data-playing={isPlaying}
        >
          <div className={styles["testimonials-glow"]} aria-hidden="true">
            <span className={styles["testimonials-glow-primary"]} />
            <span className={styles["testimonials-glow-secondary"]} />
          </div>

          <div className={styles["testimonials-container"]}>
            <div className={styles["testimonials-aside"]}>
              <header
                className={styles["testimonials-header"]}
                data-testimonials-header
              >
                <span className={styles["testimonials-eyebrow"]}>
                  {content.eyebrow}
                </span>

                <h2
                  id="testimonials-heading"
                  className={styles["testimonials-title"]}
                >
                  {content.title}
                </h2>
              </header>

              <div
                className={styles["testimonials-list"]}
                role="tablist"
                aria-label={content.listLabel}
                data-testimonials-list
              >
                {testimonials.map((item, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <button
                      key={item.name}
                      id={`testimonial-tab-${index + 1}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`testimonial-panel-${index + 1}`}
                      tabIndex={isActive ? 0 : -1}
                      className={styles["testimonials-tab"]}
                      data-active={isActive}
                      onClick={() => goTo(index)}
                      onKeyDown={(event) => {
                        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                          event.preventDefault();
                          goTo(index + 1);
                        }

                        if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                          event.preventDefault();
                          goTo(index - 1);
                        }
                      }}
                    >
                      <span className={styles["testimonials-tab-number"]}>
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className={styles["testimonials-tab-text"]}>
                        <span className={styles["testimonials-tab-name"]}>
                          {item.name}
                        </span>
                        <span className={styles["testimonials-tab-role"]}>
                          {item.role}
                        </span>
                      </span>

                      <span
                        className={styles["testimonials-progress"]}
                        aria-hidden="true"
                      >
                        {isActive && (
                          <span
                            key={`tab-progress-${activeIndex}`}
                            className={styles["testimonials-progress-fill"]}
                            onAnimationEnd={() => goTo(activeIndex + 1)}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className={styles["testimonials-spotlight"]}
              data-testimonials-spotlight
            >
              <div className={styles["testimonials-stories"]} aria-hidden="true">
                {testimonials.map((item, index) => (
                  <span
                    key={`story-${item.name}`}
                    className={styles["testimonials-story"]}
                    data-state={
                      index < activeIndex
                        ? "done"
                        : index === activeIndex
                          ? "active"
                          : "idle"
                    }
                  >
                    {index === activeIndex && (
                      <span
                        key={`story-progress-${activeIndex}`}
                        className={styles["testimonials-story-fill"]}
                        onAnimationEnd={() => goTo(activeIndex + 1)}
                      />
                    )}
                  </span>
                ))}
              </div>

              <div
                className={styles["testimonials-slides"]}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onTouchStart={(event) => {
                  touchStartX.current = event.touches[0].clientX;
                }}
                onTouchEnd={(event) => {
                  handleTouchEnd(event.changedTouches[0].clientX);
                }}
              >
                {testimonials.map((item, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <figure
                      key={item.name}
                      id={`testimonial-panel-${index + 1}`}
                      role="tabpanel"
                      aria-labelledby={`testimonial-tab-${index + 1}`}
                      aria-hidden={!isActive}
                      className={styles["testimonials-card"]}
                      data-active={isActive}
                    >
                      <div className={styles["testimonials-chips"]}>
                        {item.services.map((service) => (
                          <span key={service} className={styles["testimonials-chip"]}>
                            {service}
                          </span>
                        ))}
                      </div>

                      <blockquote className={styles["testimonials-quote"]}>
                        <p className={styles["testimonials-headline"]}>
                          {item.headline.split(" ").map((word, wordIndex, words) => (
                            <Fragment key={`${word}-${wordIndex}`}>
                              <span
                                className={styles["testimonials-word"]}
                                style={{ "--word-index": wordIndex } as CSSProperties}
                              >
                                {word}
                              </span>
                              {wordIndex < words.length - 1 && " "}
                            </Fragment>
                          ))}
                        </p>

                        <p className={styles["testimonials-text"]}>{item.quote}</p>
                      </blockquote>

                      <figcaption className={styles["testimonials-author"]}>
                        <span className={styles["testimonials-avatar"]} aria-hidden="true">
                          {getInitials(item.name)}
                        </span>

                        <span className={styles["testimonials-author-text"]}>
                          <span className={styles["testimonials-author-name"]}>
                            {item.name}
                          </span>
                          <span className={styles["testimonials-author-role"]}>
                            {item.role}
                          </span>
                        </span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>

              <div className={styles["testimonials-controls"]}>
                <span className={styles["testimonials-count"]} aria-live="polite">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>

                <div className={styles["testimonials-arrows"]}>
                  <button
                    type="button"
                    className={styles["testimonials-arrow"]}
                    aria-label={content.previous}
                    onClick={() => goTo(activeIndex - 1)}
                  >
                    <ArrowIcon direction="left" />
                  </button>

                  <button
                    type="button"
                    className={styles["testimonials-arrow"]}
                    aria-label={content.next}
                    onClick={() => goTo(activeIndex + 1)}
                  >
                    <ArrowIcon direction="right" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
