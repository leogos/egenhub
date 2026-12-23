"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./page.module.css";

gsap.registerPlugin(ScrollTrigger);

export function useSeoGeoAnimation(pageRef: RefObject<HTMLElement | null>) {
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

        const glow = gsap.to(`.${styles["hero-glow"]}`, {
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
            if (self.isActive) glow.play();
            else glow.pause();
          },
        });

        gsap.from("[data-intro-item]", {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: `.${styles["intro-section"]}`,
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

    return () => media.revert();
  }, [pageRef]);
}
