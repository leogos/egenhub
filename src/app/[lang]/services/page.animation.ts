"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
        motion: "(prefers-reduced-motion: no-preference)",
      },
      () => {
        const scope = gsap.context(() => {
          gsap.from("[data-hero-item]", {
            opacity: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power2.out",
            delay: 0.1,
          });

          gsap.from("[data-nav-cell]", {
            clipPath: "inset(0% 0% 100% 0% round 18px)",
            opacity: 0,
            duration: 0.8,
            stagger: 0.05,
            ease: "power3.out",
            delay: 0.2,
            clearProps: "clipPath",
          });

          gsap.from("[data-benefit]", {
            opacity: 0,
            duration: 0.8,
            stagger: 0.14,
            ease: "power2.out",
            scrollTrigger: {
              trigger: "[data-benefit]",
              start: "top 90%",
              once: true,
            },
          });

          gsap.utils
            .toArray<HTMLElement>("[data-service-card]", page)
            .forEach((card) => {
              gsap.from(card, {
                opacity: 0,
                duration: 0.9,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  once: true,
                },
              });
            });

          gsap.from("[data-contact] > *", {
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: "[data-contact]",
              start: "top 85%",
              once: true,
            },
          });
        }, page);

        const stages = gsap.utils.toArray<HTMLElement>("[data-icon-stage]", page);

        const iconObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              entry.target.setAttribute("data-icon-play", String(entry.isIntersecting));
            });
          },
          { threshold: 0 }
        );

        stages.forEach((stage) => iconObserver.observe(stage));

        return () => {
          iconObserver.disconnect();
          stages.forEach((stage) => stage.removeAttribute("data-icon-play"));
          scope.revert();
        };
      }
    );

    return () => media.revert();
  }, [pageRef]);
}
