"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useContactAnimation(pageRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const loops = gsap.utils.toArray<HTMLElement>("[data-loop]", page);

    const loopObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.setAttribute("data-play", String(entry.isIntersecting));
        });
      },
      { threshold: 0 },
    );

    loops.forEach((loop) => loopObserver.observe(loop));

    const media = gsap.matchMedia();

    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
      },
      () => {
        const scope = gsap.context(() => {
          gsap.from("[data-hero-item]", {
            autoAlpha: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power2.out",
            delay: 0.1,
          });

          gsap.fromTo(
            "[data-hero-visual]",
            { clipPath: "inset(0% 0% 100% 0% round 28px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 28px)",
              duration: 1.1,
              ease: "power3.inOut",
              delay: 0.2,
              clearProps: "clipPath",
            },
          );

          gsap.from("[data-orbit-item]", {
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            delay: 0.8,
          });

          gsap.fromTo(
            "[data-info-card]",
            { clipPath: "inset(100% 0% 0% 0% round 24px)", autoAlpha: 0 },
            {
              clipPath: "inset(0% 0% 0% 0% round 24px)",
              autoAlpha: 1,
              duration: 0.9,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: "[data-info-grid]",
                start: "top 85%",
                once: true,
              },
            },
          );

          gsap.fromTo(
            "[data-whatsapp]",
            { clipPath: "inset(0% 50% 0% 50% round 28px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 28px)",
              duration: 1,
              ease: "power3.inOut",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: "[data-whatsapp]",
                start: "top 88%",
                once: true,
              },
            },
          );

          gsap.fromTo(
            "[data-form-shell]",
            { clipPath: "inset(48px 4% 0px 4% round 40px)" },
            {
              clipPath: "inset(0px 0% 0px 0% round 32px)",
              ease: "none",
              scrollTrigger: {
                trigger: "[data-form-shell]",
                start: "top bottom",
                end: "top 35%",
                scrub: true,
              },
            },
          );

          gsap.fromTo(
            "[data-map-frame]",
            { clipPath: "circle(12% at 50% 50%)" },
            {
              clipPath: "circle(75% at 50% 50%)",
              ease: "none",
              scrollTrigger: {
                trigger: "[data-map-frame]",
                start: "top bottom",
                end: "center 60%",
                scrub: true,
              },
            },
          );
        }, page);

        return () => scope.revert();
      },
    );

    return () => {
      media.revert();
      loopObserver.disconnect();
      loops.forEach((loop) => loop.removeAttribute("data-play"));
    };
  }, [pageRef]);
}
