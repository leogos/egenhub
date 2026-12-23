
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button/Button";
import { getLocalizedPath, type Locale } from "@/i18n/config";
import type { WorkContent } from "@/i18n/dictionaries/types";
import { useFeaturedParticles } from "../Featured/Featured.animation";
import { useWorkAnimation } from "./Work.animation";
import styles from "./Work.module.css";

const projectMedia = [
  {
    image: "/images/webdesign.avif",
  },
  {
    image: "/images/seogeohome.avif",
  },
  {
    image: "/images/sosyalmedya.avif",
  },
  {
    image: "",
  },
];

const projectRoutes = [
  "/websites",
  "/seo-geo",
  "/social-media",
  "/services",
];

const workItemCount = projectMedia.length + 1;

type WorkProps = {
  lang: Locale;
  content: WorkContent;
};

export function Work({ lang, content }: WorkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useFeaturedParticles(stageRef, canvasRef);

  useWorkAnimation(sectionRef, viewportRef, trackRef, workItemCount);

  const projects = projectMedia.map((media, index) => ({
    ...media,
    ...content.projects[index],
    href: getLocalizedPath(lang, projectRoutes[index]),
  }));

  return (
    <section
      ref={sectionRef}
      id="work"
      className={styles["work-section"]}
      aria-labelledby="work-heading"
    >
      <div ref={stageRef} className={styles["work-stage"]} data-work-stage>
        <canvas
          ref={canvasRef}
          className={styles["work-particles"]}
          aria-hidden="true"
        />

        <div className={styles["work-container"]}>
          <div ref={viewportRef} className={styles["work-viewport"]}>
            <div ref={trackRef} className={styles["work-track"]}>
              <article
                className={`${styles["work-project"]} ${styles["work-intro"]}`}
                data-work-project
                aria-labelledby="work-heading"
              >
                <div
                  className={`${styles["work-project-image"]} ${styles["work-intro-visual"]}`}
                  data-work-image
                  aria-hidden="true"
                />

                <div
                  className={`${styles["work-project-content"]} ${styles["work-intro-content"]}`}
                  data-work-content
                >
                  <h2 id="work-heading" className={styles["work-intro-title"]}>
                    {content.heading}
                  </h2>

                  <p className={styles["work-intro-description"]}>
                    {content.description}
                  </p>
                </div>
              </article>

              {projects.map((project, index) => {
                const headingId = `work-project-title-${index + 1}`;

                return (
                  <article
                    key={project.title}
                    className={styles["work-project"]}
                    data-work-project
                    aria-labelledby={headingId}
                  >
                    <div
                      className={styles["work-project-image"]}
                      data-work-image
                    >
                      {index !== projects.length - 1 && (
                        <Image
                          src={project.image}
                          alt={project.imageAlt}
                          fill
                          sizes="(min-width: 1158px) calc(20vw - 24px), (min-width: 640px) calc(50vw - 24px), calc(100vw - 20px)"
                          quality={80}
                          loading="lazy"
                        />
                      )}

                      {index !== projects.length - 1 && (
                        <Link
                          href={project.href}
                          className={styles["work-project-link"]}
                          aria-label={content.exploreProject.replace(
                            "{title}",
                            project.title,
                          )}
                        />
                      )}
                    </div>

                    <div
                      className={styles["work-project-content"]}
                      data-work-content
                    >
                      <div className={styles["work-project-heading"]}>
                        <h3
                          id={headingId}
                          className={styles["work-project-title"]}
                        >
                          {project.title}
                        </h3>
                      </div>

                      <p className={styles["work-project-description"]}>
                        {project.description}
                      </p>

                      {index === projects.length - 1 && (
                        <ButtonLink
                          href={getLocalizedPath(lang, "/services")}
                          variant="primary"
                          theme="lime"
                          size="md"
                          className={styles["work-project-cta"]}
                        >
                          {content.allServices}
                        </ButtonLink>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
