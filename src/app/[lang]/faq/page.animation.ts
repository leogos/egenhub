"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useFaqAnimation(pageRef: RefObject<HTMLElement | null>) {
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

        gsap.from("[data-hero-visual]", {
          autoAlpha: 0,
          clipPath: "circle(0% at 50% 50%)",
          duration: 1.1,
          ease: "power3.inOut",
          delay: 0.3,
          clearProps: "clipPath",
        });

        gsap.from("[data-nav-item]", {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.5,
          clearProps: "clipPath",
        });

        gsap.utils.toArray<HTMLElement>("[data-cat]", page).forEach((cat) => {
          gsap.from(cat, {
            autoAlpha: 0,
            clipPath: "inset(0 0 100% 0)",
            duration: 0.9,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: cat,
              start: "top 85%",
              once: true,
            },
          });
        });
      }, page);

      return () => scope.revert();
    });

    return () => {
      media.revert();
      loopObserver.disconnect();
      loops.forEach((loop) => loop.removeAttribute("data-play"));
    };
  }, [pageRef]);
}
