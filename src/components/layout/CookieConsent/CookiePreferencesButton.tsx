"use client";

import type { ReactNode } from "react";
import { openCookiePreferences } from "@/lib/consent/consent";

type CookiePreferencesButtonProps = {
  className?: string;
  children: ReactNode;
};

export function CookiePreferencesButton({
  className,
  children,
}: CookiePreferencesButtonProps) {
  return (
    <button type="button" className={className} onClick={openCookiePreferences}>
      {children}
    </button>
  );
}
