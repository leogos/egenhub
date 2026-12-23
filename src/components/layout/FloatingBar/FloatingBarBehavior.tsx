"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type FloatingBarBehaviorProps = {
  contactPath: string;
  formId: string;
};

const FIELD_SELECTOR = "input, textarea, select, [contenteditable='true']";

function setSuppressed(key: "barField" | "barForm", value: boolean) {
  const root = document.documentElement;

  if (value) {
    root.dataset[key] = "true";
  } else {
    delete root.dataset[key];
  }
}

export function FloatingBarBehavior({
  contactPath,
  formId,
}: FloatingBarBehaviorProps) {
  const pathname = usePathname();

  useEffect(() => {
    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target;

      setSuppressed(
        "barField",
        target instanceof Element && target.matches(FIELD_SELECTOR)
      );
    };

    const handleFocusOut = () => {
      setSuppressed("barField", false);
    };

    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);

    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
      setSuppressed("barField", false);
    };
  }, []);

  useEffect(() => {
    const form = document.getElementById(formId);

    if (pathname !== contactPath || !form) {
      setSuppressed("barForm", false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setSuppressed("barForm", entry.isIntersecting),
      { threshold: 0.2 }
    );

    observer.observe(form);

    return () => {
      observer.disconnect();
      setSuppressed("barForm", false);
    };
  }, [pathname, contactPath, formId]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;

      if (!(target instanceof Element)) return;

      const link = target.closest("[data-quote-link], [data-meeting-link]");

      if (!link || window.location.pathname !== contactPath) return;

      window.dispatchEvent(
        new CustomEvent("contact:channel", {
          detail: link.hasAttribute("data-meeting-link") ? "online" : "quote",
        }),
      );

      const form = document.getElementById(formId);

      if (!form) return;

      event.preventDefault();

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      form.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });

      window.history.replaceState(null, "", `${contactPath}#${formId}`);

      const heading = form.querySelector<HTMLElement>("h3[tabindex]");

      heading?.focus({ preventScroll: true });
    };

    document.addEventListener("click", handleClick);

    return () => document.removeEventListener("click", handleClick);
  }, [contactPath, formId]);

  return null;
}
