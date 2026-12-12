"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useAboutAnimation(pageRef: RefObject<HTMLElement | null>) {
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
          clearProps: "clipPath",
        });

        gsap.from("[data-stat]", {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          delay: 0.7,
          clearProps: "clipPath",
        });

        gsap.from("[data-who-item]", {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: "[data-who-item]",
            start: "top 85%",
          },
        });

        gsap.from("[data-why-head]", {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: "[data-why-head]",
            start: "top 85%",
          },
        });

        gsap.from("[data-why-lines]", {
          autoAlpha: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-why]",
            start: "top 80%",
          },
        });

        gsap.from("[data-why-card]", {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          stagger: 0.14,
          delay: 0.2,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: "[data-why]",
            start: "top 80%",
          },
        });

        gsap.from("[data-vision-item]", {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: "[data-vision-item]",
            start: "top 85%",
          },
        });

        gsap.from("[data-vision-divider]", {
          autoAlpha: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-vision-divider]",
            start: "top 85%",
          },
        });

        gsap.from("[data-cta] > *", {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: "[data-cta]",
            start: "top 85%",
          },
        });

        const why = page.querySelector<HTMLElement>("[data-why]");

        if (why) {
          const toggle = ScrollTrigger.create({
            trigger: why,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => {
              why.dataset.play = self.isActive ? "true" : "false";
            },
          });

          why.dataset.play = toggle.isActive ? "true" : "false";
        }
      }, page);

      return () => scope.revert();
    });

    return () => media.revert();
  }, [pageRef]);
}
