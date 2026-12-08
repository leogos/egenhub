
"use client";

import { useLayoutEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useFAQAnimation(
  sectionRef: RefObject<HTMLElement | null>,
  stageRef: RefObject<HTMLDivElement | null>,
) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;

    const customersStage = document.querySelector<HTMLElement>(
      "[data-customers-stage]",
    );

    if (!section || !stage || !customersStage) return;

    const previousMarginTop = section.style.marginTop;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (reducedMotion.matches) {
      section.style.marginTop = "0px";

      return () => {
        section.style.marginTop = previousMarginTop;
      };
    }

    const syncCustomersOverlap = () => {
      section.style.marginTop = `-${customersStage.offsetHeight}px`;
    };

    syncCustomersOverlap();

    const header = stage.querySelector<HTMLElement>(
      "[data-faq-header]",
    );

    const items = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-faq-item]"),
    );

    const context = gsap.context(() => {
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
          y: () => window.innerHeight,
          clipPath: "inset(12% 0 0 0 round 28px)",
        },
        {
          y: 0,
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

    const resizeObserver = new ResizeObserver(() => {
      syncCustomersOverlap();
      ScrollTrigger.refresh();
    });

    resizeObserver.observe(customersStage);

    const handleResize = () => {
      syncCustomersOverlap();
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize, {
      passive: true,
    });

    const refreshFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      window.removeEventListener("resize", handleResize);
      resizeObserver.disconnect();

      context.revert();
      section.style.marginTop = previousMarginTop;
    };
  }, [sectionRef, stageRef]);
}
