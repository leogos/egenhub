
"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Particle = {
  x: number;
  y: number;
  z: number;
  size: number;
  speed: number;
  phase: number;
};

export function useCustomersParticles(
  stageRef: RefObject<HTMLDivElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
) {
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!stage || !canvas || !context) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let isVisible = false;
    let pointerX = -1000;
    let pointerY = -1000;
    let pointerActive = false;
    let rotation = 0;

    let particles: Particle[] = [];

    const lime = "#91bd3f";
    const dark = "#18221c";

    const createParticles = () => {
      const count = Math.min(
        240,
        Math.max(90, Math.floor((width * height) / 6500)),
      );

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * 2 - 1,
        y: Math.random() * 2 - 1,
        z: Math.random(),
        size: Math.random() * 1.5 + 0.45,
        speed: Math.random() * 0.0008 + 0.0002,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      particles.forEach((particle, index) => {
        const angle =
          rotation * (0.25 + particle.speed * 150) + particle.phase;

        const orbitX =
          particle.x * Math.cos(angle) -
          particle.y * Math.sin(angle) * 0.72;

        const orbitY =
          particle.x * Math.sin(angle) * 0.72 +
          particle.y * Math.cos(angle);

        let x = centerX + orbitX * width * 0.48;
        let y = centerY + orbitY * height * 0.48;

        const dx = pointerX - x;
        const dy = pointerY - y;
        const distance = Math.hypot(dx, dy);

        const influence = pointerActive
          ? Math.max(0, 1 - distance / 190)
          : 0;

        x += dx * influence * 0.12;
        y += dy * influence * 0.12;

        const perspective = 0.35 + particle.z * 0.9;
        const radius = particle.size * perspective;
        const alpha = 0.2 + particle.z * 0.5;
        const color = index % 5 === 0 ? dark : lime;

        context.beginPath();
        context.fillStyle = color;
        context.globalAlpha = alpha;
        context.shadowColor = color;
        context.shadowBlur = particle.z * 10 + influence * 8;
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      });

      context.globalAlpha = 1;
      context.shadowBlur = 0;
    };

    const animate = () => {
      if (!isVisible || document.hidden || reducedMotion) return;

      rotation += 0.0014;
      draw();

      animationFrame = window.requestAnimationFrame(animate);
    };

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      if (!width || !height) return;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      createParticles();
      draw();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const rect = stage.getBoundingClientRect();

      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;
      pointerActive = true;

      if (reducedMotion) draw();
    };

    const handlePointerLeave = () => {
      pointerX = -1000;
      pointerY = -1000;
      pointerActive = false;

      if (reducedMotion) draw();
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;

        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;

        if (isVisible && !reducedMotion) {
          animate();
        }
      },
      {
        threshold: 0,
        rootMargin: "100px 0px",
      },
    );

    const resizeObserver = new ResizeObserver(resize);

    const visibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      } else if (isVisible && !reducedMotion) {
        animate();
      }
    };

    resizeObserver.observe(stage);
    visibilityObserver.observe(stage);

    stage.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    stage.addEventListener("pointerleave", handlePointerLeave);

    document.addEventListener("visibilitychange", visibilityChange);

    resize();

    return () => {
      window.cancelAnimationFrame(animationFrame);

      resizeObserver.disconnect();
      visibilityObserver.disconnect();

      stage.removeEventListener("pointermove", handlePointerMove);
      stage.removeEventListener("pointerleave", handlePointerLeave);

      document.removeEventListener("visibilitychange", visibilityChange);
    };
  }, [stageRef, canvasRef]);
}

export function useCustomersAnimation(
  sectionRef: RefObject<HTMLElement | null>,
  stageRef: RefObject<HTMLDivElement | null>,
) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const workStage = document.querySelector<HTMLElement>(
      "[data-work-stage]",
    );

    if (!section || !stage || !workStage) return;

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

    const syncWorkOverlap = () => {
      section.style.marginTop = `-${workStage.offsetHeight}px`;
    };

    const header = stage.querySelector<HTMLElement>(
      "[data-customers-header]",
    );

    const rows = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-customers-row]"),
    );

    const cta = stage.querySelector<HTMLElement>("[data-customers-cta]");

    if (!rows.length) return;

    syncWorkOverlap();

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          id: "customers-transition",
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
          yPercent: 100,
          clipPath: "inset(12% 0 0 0 round 28px)",
        },
        {
          yPercent: 0,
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
            y: 32,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            ease: "power3.out",
          },
          0.12,
        );
      }

      rows.forEach((row, index) => {
        const cards = Array.from(
          row.querySelectorAll<HTMLElement>("[data-customers-card]"),
        );

        const logos = Array.from(
          row.querySelectorAll<HTMLElement>("[data-customers-logo]"),
        );

        const contents = Array.from(
          row.querySelectorAll<HTMLElement>("[data-customers-content]"),
        );

        const direction = index === 0 ? -1 : 1;

        timeline.fromTo(
          cards,
          {
            y: 18,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.025,
            ease: "power3.out",
          },
          0.08,
        );

        timeline.fromTo(
          logos,
          {
            x: () => direction * window.innerWidth * 0.16,
          },
          {
            x: 0,
            duration: 0.85,
            stagger: 0.025,
            ease: "power3.out",
          },
          0.08,
        );

        timeline.fromTo(
          contents,
          {
            x: () => -direction * window.innerWidth * 0.16,
          },
          {
            x: 0,
            duration: 0.85,
            stagger: 0.025,
            ease: "power3.out",
          },
          0.08,
        );
      });

      if (cta) {
        timeline.fromTo(
          cta,
          {
            y: 24,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            ease: "power3.out",
          },
          0.28,
        );
      }
    }, section);

    let refreshFrame = 0;

    const refreshOverlap = () => {
      syncWorkOverlap();

      window.cancelAnimationFrame(refreshFrame);

      refreshFrame = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    const resizeObserver = new ResizeObserver(refreshOverlap);
    resizeObserver.observe(workStage);

    window.addEventListener("resize", refreshOverlap, {
      passive: true,
    });

    refreshFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      window.removeEventListener("resize", refreshOverlap);
      resizeObserver.disconnect();

      context.revert();
      section.style.marginTop = previousMarginTop;
    };
  }, [sectionRef, stageRef]);
}
