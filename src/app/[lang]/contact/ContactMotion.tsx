"use client";

import { useRef, type ReactNode } from "react";
import { useContactAnimation } from "./page.animation";

type ContactMotionProps = {
  className: string;
  children: ReactNode;
};

export function ContactMotion({ className, children }: ContactMotionProps) {
  const pageRef = useRef<HTMLElement>(null);

  useContactAnimation(pageRef);

  return (
    <main className={className} ref={pageRef}>
      {children}
    </main>
  );
}
