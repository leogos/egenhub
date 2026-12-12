"use client";

import { useRef, type ReactNode } from "react";
import { useServicesAnimation } from "./page.animation";

type ServicesMotionProps = {
  className: string;
  children: ReactNode;
};

export function ServicesMotion({ className, children }: ServicesMotionProps) {
  const pageRef = useRef<HTMLElement>(null);

  useServicesAnimation(pageRef);

  return (
    <main className={className} ref={pageRef}>
      {children}
    </main>
  );
}
