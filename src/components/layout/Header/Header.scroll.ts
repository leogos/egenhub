"use client";

import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";

const TOP_OFFSET = 8;
const SCROLL_DELTA = 8;
const LOCK_DURATION = 1000;
const MENU_LOCK_DURATION = 600;

export function setHeaderHidden(hidden: boolean) {
  const root = document.documentElement;
  const next = String(hidden);

  if (root.dataset.headerHidden !== next) root.dataset.headerHidden = next;
}

export function useHeaderScroll(
  headerRef: RefObject<HTMLElement | null>,
  isOpen: boolean,
  pathname: string
) {
  const isOpenRef = useRef(isOpen);
  const lockRef = useRef(0);
  const pathnameRef = useRef(pathname);

  useLayoutEffect(() => {
    setHeaderHidden(window.scrollY >= TOP_OFFSET);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const header = headerRef.current;
    let lastY = Math.max(0, window.scrollY);
    let frame = 0;

    const lock = (duration: number) => {
      lockRef.current = performance.now() + duration;
    };

    const update = () => {
      frame = 0;

      const y = Math.max(0, window.scrollY);

      if (isOpenRef.current) {
        lastY = y;
        return;
      }

      if (y < TOP_OFFSET) {
        setHeaderHidden(false);
        lastY = y;
        return;
      }

      const loader = root.dataset.pageLoader;

      if (
        performance.now() < lockRef.current ||
        loader === "active" ||
        loader === "leaving"
      ) {
        lastY = y;
        return;
      }

      const delta = y - lastY;

      if (Math.abs(delta) < SCROLL_DELTA) return;

      lastY = y;

      if (delta < 0) {
        setHeaderHidden(false);
        return;
      }

      const active = document.activeElement;

      if (
        active instanceof Element &&
        header?.contains(active) &&
        active.matches(":focus-visible")
      ) {
        return;
      }

      setHeaderHidden(true);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const handleScrollEnd = () => {
      lockRef.current = 0;
    };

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

      const anchor = target.closest<HTMLAnchorElement>("a[href]");

      if (!anchor || (anchor.target && anchor.target !== "_self")) return;

      const url = new URL(anchor.href, window.location.href);

      if (
        !url.hash ||
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname
      ) {
        return;
      }

      const destination = document.getElementById(
        decodeURIComponent(url.hash.slice(1))
      );

      if (!destination) return;

      const destinationY =
        destination.getBoundingClientRect().top + window.scrollY;

      lock(LOCK_DURATION);
      setHeaderHidden(
        destinationY >= TOP_OFFSET && destinationY > window.scrollY
      );
    };

    const handleFocusIn = () => {
      setHeaderHidden(false);
    };

    const handleHashChange = () => {
      lock(LOCK_DURATION);
    };

    update();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("scrollend", handleScrollEnd);
    window.addEventListener("hashchange", handleHashChange);
    document.addEventListener("click", handleClick, true);
    header?.addEventListener("focusin", handleFocusIn);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("scrollend", handleScrollEnd);
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("click", handleClick, true);
      header?.removeEventListener("focusin", handleFocusIn);
    };
  }, [headerRef]);

  useEffect(() => {
    const wasOpen = isOpenRef.current;

    isOpenRef.current = isOpen;

    if (isOpen) {
      setHeaderHidden(false);
    } else if (wasOpen) {
      lockRef.current = performance.now() + MENU_LOCK_DURATION;
    }
  }, [isOpen]);

  useEffect(() => {
    if (pathnameRef.current === pathname) return;

    pathnameRef.current = pathname;
    lockRef.current = performance.now() + LOCK_DURATION;
    setHeaderHidden(Boolean(window.location.hash));
  }, [pathname]);
}
