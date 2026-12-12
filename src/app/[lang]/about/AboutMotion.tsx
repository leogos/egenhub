"use client";

import { useRef, type ReactNode } from "react";
import { useAboutAnimation } from "./page.animation";

type AboutMotionProps = {
  className: string;
  children: ReactNode;
};

export function AboutMotion({ className, children }: AboutMotionProps) {
  const pageRef = useRef<HTMLElement>(null);

  useAboutAnimation(pageRef);

  return (
    <main className={className} ref={pageRef}>
      {children}
    </main>
  );
}
