"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useTestimonialsAnimation(
  sectionRef: RefObject<HTMLElement | null>,
  pinRef: RefObject<HTMLDivElement | null>,
  stageRef: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const stage = stageRef.current;

    if (!section || !pin || !stage) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const header = stage.querySelector<HTMLElement>(
      "[data-testimonials-header]",
    );
    const list = stage.querySelector<HTMLElement>("[data-testimonials-list]");
    const spotlight = stage.querySelector<HTMLElement>(
      "[data-testimonials-spotlight]",
    );

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          id: "testimonials-transition",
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
            autoAlpha: 0,
          },
          {
            autoAlpha: 1,
            duration: 0.75,
            ease: "power3.out",
          },
          0.12,
        );
      }

      if (list) {
        timeline.fromTo(
          list,
          {
            autoAlpha: 0,
          },
          {
            autoAlpha: 1,
            duration: 0.75,
            ease: "power3.out",
          },
          0.2,
        );
      }

      if (spotlight) {
        timeline.fromTo(
          spotlight,
          {
            autoAlpha: 0,
          },
          {
            autoAlpha: 1,
            duration: 0.75,
            ease: "power3.out",
          },
          0.16,
        );
      }

      ScrollTrigger.create({
        id: "testimonials-hold",
        trigger: section,
        start: "bottom bottom",
        end: () => `+=${window.innerHeight}`,
        pin,
        pinSpacing: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });
    }, section);

    const refreshFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      context.revert();
    };
  }, [sectionRef, pinRef, stageRef]);
}
