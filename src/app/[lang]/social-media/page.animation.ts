"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./page.module.css";

gsap.registerPlugin(ScrollTrigger);

export function useSocialMediaAnimation(
  pageRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const scope = gsap.context(() => {
        gsap.from("[data-hero-item]", {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 1,
          stagger: 0.14,
          ease: "power3.out",
          delay: 0.15,
        });

        const loops: gsap.core.Tween[] = [];

        loops.push(
          gsap.to(`.${styles["hero-glow"]}`, {
            scale: 1.18,
            opacity: 0.7,
            duration: 4,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            paused: true,
          })
        );

        gsap.utils
          .toArray<HTMLElement>("[data-benefit-icon]", page)
          .forEach((icon, index) => {
            loops.push(
              gsap.fromTo(
                icon,
                { y: 0, rotate: 0 },
                {
                  y: -9,
                  rotate: index === 1 ? -7 : 7,
                  duration: 1.8 + index * 0.3,
                  ease: "sine.inOut",
                  yoyo: true,
                  repeat: -1,
                  delay: index * 0.25,
                  paused: true,
                }
              )
            );
          });

        ScrollTrigger.create({
          trigger: `.${styles["hero-section"]}`,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            loops.forEach((tween) => {
              if (self.isActive) tween.play();
              else tween.pause();
            });
          },
        });

        gsap.from("[data-benefit]", {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: `.${styles["benefits"]}`,
            start: "top 85%",
          },
        });

        gsap.from("[data-package-card]", {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "clipPath",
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

        gsap.from("[data-process-step]", {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: `.${styles["process-timeline"]}`,
            start: "top 82%",
          },
        });

        gsap.from(`.${styles["contact-section"]} > *`, {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: `.${styles["contact-section"]}`,
            start: "top 85%",
          },
        });
      }, page);

      return () => scope.revert();
    });

    const buildLine = (axis: "scaleX" | "scaleY") => () => {
      const scope = gsap.context(() => {
        gsap.fromTo(
          "[data-process-line]",
          { [axis]: 0 },
          {
            [axis]: 1,
            ease: "none",
            scrollTrigger: {
              trigger: `.${styles["process-list"]}`,
              start: "top 70%",
              end: "bottom 60%",
              scrub: true,
            },
          }
        );
      }, page);

      return () => scope.revert();
    };

    media.add(
      "(prefers-reduced-motion: no-preference) and (min-width: 801px)",
      buildLine("scaleX")
    );

    media.add(
      "(prefers-reduced-motion: no-preference) and (max-width: 800px)",
      buildLine("scaleY")
    );

    return () => media.revert();
  }, [pageRef]);
}
