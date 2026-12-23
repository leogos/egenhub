"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./References.module.css";

const VISIBLE_RATIO = 0.6;

export function AutoScrollView({ children }: { children: ReactNode }) {
  const viewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const view = viewRef.current;

    if (!view) return;

    const touch = window.matchMedia("(hover: none), (pointer: coarse)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        view.dataset.inview = String(entry.intersectionRatio >= VISIBLE_RATIO);
      },
      { threshold: [0, VISIBLE_RATIO] },
    );
    const sync = () => {
      observer.disconnect();
      delete view.dataset.inview;

      if (touch.matches) observer.observe(view);
    };

    sync();
    touch.addEventListener("change", sync);

    return () => {
      touch.removeEventListener("change", sync);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={viewRef} className={styles["browser-view"]}>
      {children}
    </div>
  );
}
