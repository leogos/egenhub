"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./page.module.css";

type ServicesNavProps = {
  className: string;
  label: string;
  previousLabel: string;
  nextLabel: string;
  children: ReactNode;
};

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={direction === "left" ? "m11 4-5 5 5 5" : "m7 4 5 5-5 5"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

function getListMetrics(list: HTMLElement) {
  const padding = Number.parseFloat(getComputedStyle(list).paddingLeft) || 0;
  const items = Array.from(list.children) as HTMLElement[];
  const maxScroll = list.scrollWidth - list.clientWidth;

  return { padding, items, maxScroll };
}

function getItemStart(item: HTMLElement, padding: number) {
  return item.offsetLeft - padding;
}

function scrollListTo(list: HTMLElement, left: number) {
  const { maxScroll } = getListMetrics(list);

  list.scrollTo({
    left: Math.min(Math.max(0, left), maxScroll),
    behavior: getScrollBehavior(),
  });
}

export function ServicesNav({
  className,
  label,
  previousLabel,
  nextLabel,
  children,
}: ServicesNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(false);

  useEffect(() => {
    const list = navRef.current?.querySelector<HTMLElement>("ol");

    if (!list) return;

    let frame = 0;

    const updateEndSpace = () => {
      const { padding, items } = getListMetrics(list);
      const last = items[items.length - 1];

      if (!last) return;

      const gap = Number.parseFloat(getComputedStyle(list).columnGap) || 0;
      const contentEnd = last.offsetLeft + last.offsetWidth + padding;
      const anchor = items.find(
        (item) => contentEnd - getItemStart(item, padding) <= list.clientWidth
      );
      const space =
        anchor && anchor !== items[0]
          ? list.clientWidth - (contentEnd - getItemStart(anchor, padding)) - gap
          : 0;

      list.style.setProperty("--nav-end-space", `${Math.max(0, space)}px`);
    };

    const update = () => {
      frame = 0;

      updateEndSpace();

      const maxScroll = list.scrollWidth - list.clientWidth;

      setCanPrevious(maxScroll > 4 && list.scrollLeft > 4);
      setCanNext(maxScroll > 4 && list.scrollLeft < maxScroll - 4);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();

    list.addEventListener("scroll", scheduleUpdate, { passive: true });

    const resizeObserver = new ResizeObserver(scheduleUpdate);

    resizeObserver.observe(list);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      list.removeEventListener("scroll", scheduleUpdate);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const nav = navRef.current;

    if (!nav) return;

    const list = nav.querySelector<HTMLElement>("ol");

    const links = Array.from(
      nav.querySelectorAll<HTMLAnchorElement>("a[data-spy-link]")
    );

    const targets = links
      .map((link) => document.getElementById(link.hash.slice(1)))
      .filter((target): target is HTMLElement => Boolean(target));

    if (!targets.length) return;

    let activeId: string | null = null;

    const revealLink = (link: HTMLAnchorElement) => {
      if (!list || list.scrollWidth <= list.clientWidth) return;

      const item = link.parentElement ?? link;
      const { padding } = getListMetrics(list);
      const start = getItemStart(item, padding);
      const end = item.offsetLeft + item.offsetWidth + padding;
      const viewStart = list.scrollLeft;
      const viewEnd = viewStart + list.clientWidth;

      if (start >= viewStart - 1 && end <= viewEnd + 1) return;

      scrollListTo(list, start);
    };

    const setActive = (id: string | null) => {
      if (id === activeId) return;

      activeId = id;

      links.forEach((link) => {
        if (id && link.hash === `#${id}`) {
          link.setAttribute("aria-current", "location");
          revealLink(link);
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });

        const active = targets.find((target) => visible.has(target.id));

        setActive(active ? active.id : null);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      links.forEach((link) => link.removeAttribute("aria-current"));
    };
  }, []);

  const scrollList = (direction: -1 | 1) => {
    const list = navRef.current?.querySelector<HTMLElement>("ol");

    if (!list) return;

    const { padding, items } = getListMetrics(list);
    const viewStart = list.scrollLeft;
    const viewEnd = viewStart + list.clientWidth;

    if (direction === 1) {
      const next = items.find(
        (item) => item.offsetLeft + item.offsetWidth > viewEnd - padding + 1
      );

      if (next) scrollListTo(list, getItemStart(next, padding));

      return;
    }

    const first = items.findIndex(
      (item) => getItemStart(item, padding) >= viewStart - 1
    );
    let index = Math.max(0, first - 1);

    while (
      index > 0 &&
      viewStart - getItemStart(items[index - 1], padding) <= list.clientWidth
    ) {
      index -= 1;
    }

    scrollListTo(list, getItemStart(items[index], padding));
  };

  return (
    <nav
      ref={navRef}
      className={className}
      aria-label={label}
      data-services-nav
      data-can-previous={canPrevious}
      data-can-next={canNext}
    >
      <button
        type="button"
        className={styles["nav-arrow"]}
        aria-label={previousLabel}
        disabled={!canPrevious}
        onClick={() => scrollList(-1)}
      >
        <ChevronIcon direction="left" />
      </button>

      {children}

      <button
        type="button"
        className={styles["nav-arrow"]}
        aria-label={nextLabel}
        disabled={!canNext}
        onClick={() => scrollList(1)}
      >
        <ChevronIcon direction="right" />
      </button>
    </nav>
  );
}
