
"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./page.module.css";

gsap.registerPlugin(ScrollTrigger);

export function useServicesAnimation(
  pageRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const media = gsap.matchMedia();

    media.add(
      {
        desktop: "(min-width: 801px)",
        mobile: "(max-width: 800px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduceMotion } = context.conditions as {
          desktop: boolean;
          mobile: boolean;
          reduceMotion: boolean;
        };

        if (reduceMotion) return;

        const scope = gsap.context(() => {
          gsap.from("[data-hero-item]", {
            y: 35,
            opacity: 0,
            duration: 1,
            stagger: 0.14,
            ease: "power3.out",
            delay: 0.15,
          });

          const glowTween = gsap.to(`.${styles["hero-glow"]}`, {
            scale: 1.18,
            opacity: 0.7,
            duration: 4,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            paused: true,
          });

          ScrollTrigger.create({
            trigger: `.${styles["hero-section"]}`,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => {
              if (self.isActive) glowTween.play();
              else glowTween.pause();
            },
          });

          gsap.from("[data-benefit]", {
            y: 25,
            opacity: 0,
            duration: 0.8,
            stagger: 0.16,
            ease: "power3.out",
            scrollTrigger: {
              trigger: `.${styles["benefits"]}`,
              start: "top 85%",
            },
          });

          gsap.utils
            .toArray<HTMLElement>("[data-benefit-icon]", page)
            .forEach((icon, index) => {
              gsap.fromTo(
                icon,
                {
                  y: 0,
                  rotate: 0,
                },
                {
                  y: -9,
                  rotate: index === 1 ? -7 : 7,
                  duration: 1.8 + index * 0.3,
                  ease: "sine.inOut",
                  yoyo: true,
                  repeat: -1,
                  delay: index * 0.25,
                }
              );
            });

          gsap.from("[data-package-card]", {
            y: 55,
            opacity: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: `.${styles["packages-grid"]}`,
              start: "top 82%",
            },
          });

          gsap.utils
            .toArray<HTMLElement>("[data-package-card]", page)
            .forEach((card) => {
              ScrollTrigger.create({
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                onToggle: (self) => {
                  card.dataset.iconPlay = self.isActive ? "true" : "false";
                },
              });
            });

          gsap.from("[data-references-item]", {
            autoAlpha: 0,
            clipPath: "inset(0 0 100% 0)",
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: "[data-references-strip]",
              start: "top 85%",
            },
          });

          gsap.from("[data-included-panel]", {
            autoAlpha: 0,
            clipPath: "inset(0 0 100% 0)",
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: `.${styles["included-section"]}`,
              start: "top 85%",
            },
          });

          gsap.from("[data-included-item]", {
            autoAlpha: 0,
            clipPath: "inset(0 0 100% 0)",
            duration: 0.7,
            stagger: 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: `.${styles["included-grid"]}`,
              start: "top 88%",
            },
          });

          gsap.from(`.${styles["contact-section"]} > *`, {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: `.${styles["contact-section"]}`,
              start: "top 85%",
            },
          });
        }, page);

        return () => scope.revert();
      }
    );

    return () => media.revert();
  }, [pageRef]);
}
