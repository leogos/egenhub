"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type FAQVariant = "transition" | "reveal";

export function useFAQAnimation(
  sectionRef: RefObject<HTMLElement | null>,
  stageRef: RefObject<HTMLDivElement | null>,
  variant: FAQVariant = "transition",
) {
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;

    if (!section || !stage) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const header = stage.querySelector<HTMLElement>("[data-faq-header]");

    const items = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-faq-item]"),
    );

    const context = gsap.context(() => {
      if (variant === "reveal") {
        const reveal = gsap.timeline({
          scrollTrigger: {
            id: "faq-reveal",
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });

        reveal.fromTo(
          stage,
          {
            clipPath: "inset(4% 0 0 0 round 28px)",
          },
          {
            clipPath: "inset(0% 0 0 0 round 0px)",
            duration: 0.9,
            ease: "power3.out",
          },
          0,
        );

        if (header) {
          reveal.fromTo(
            header,
            {
              autoAlpha: 0,
            },
            {
              autoAlpha: 1,
              duration: 0.7,
              ease: "power2.out",
            },
            0.1,
          );
        }

        if (items.length) {
          reveal.fromTo(
            items,
            {
              autoAlpha: 0,
            },
            {
              autoAlpha: 1,
              duration: 0.6,
              stagger: 0.06,
              ease: "power2.out",
            },
            0.18,
          );
        }

        return;
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          id: "faq-transition",
          trigger: section,
          start: "top bottom",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline.fromTo(
        stage,
        {
          clipPath: "inset(12% 0 0 0 round 28px)",
        },
        {
          clipPath: "inset(0% 0 0 0 round 0px)",
          duration: 1,
          ease: "none",
        },
        0,
      );

      if (header) {
        timeline.fromTo(
          header,
          {
            y: 28,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            ease: "power3.out",
          },
          0.12,
        );
      }

      if (items.length) {
        timeline.fromTo(
          items,
          {
            y: 24,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            stagger: 0.055,
            ease: "power3.out",
          },
          0.18,
        );
      }
    }, section);

    const refreshFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      context.revert();
    };
  }, [sectionRef, stageRef, variant]);
}