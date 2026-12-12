
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";
import { useHeaderMenuAnimation } from "./Header.animation";
import { useHeaderScroll } from "./Header.scroll";
import {
  getLocalizedPath,
  getRouteFromSlug,
  defaultLocale,
  hasLocale,
  localeCookieName,
  publishedLocales,
  routeLocales,
  type Locale,
} from "@/i18n/config";
import type { HeaderContent } from "@/i18n/dictionaries/types";

const PANEL_COUNT = 6;

type HeaderProps = {
  lang: Locale;
  content: HeaderContent;
};

function getLanguageHref(pathname: string, locale: Locale) {
  const [currentLang, ...rest] = pathname.split("/").filter(Boolean);
  const slug = `/${rest.join("/")}`;
  const route = hasLocale(currentLang ?? "")
    ? (getRouteFromSlug(slug, currentLang as Locale) ??
      (routeLocales[slug] ? slug : undefined))
    : undefined;

  if (!route || !routeLocales[route]?.includes(locale)) return `/${locale}`;

  return getLocalizedPath(locale, route);
}

function rememberLocale(locale: Locale) {
  document.cookie = `${localeCookieName}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function Header({ lang, content }: HeaderProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const targetLocale =
    publishedLocales.find((locale) => locale !== lang) ?? defaultLocale;
  const targetHref = getLanguageHref(pathname, targetLocale);

  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useHeaderMenuAnimation(menuRef, isOpen);
  useHeaderScroll(headerRef, isOpen, pathname);

  useEffect(() => {
    if (!isOpen) return;

    const html = document.documentElement;
    const body = document.body;
    const toggleButton = toggleRef.current;
    const scrollY = window.scrollY;

    const previousHtmlOverflow = html.style.overflow;
    const previousBodyPosition = body.style.position;
    const previousBodyTop = body.style.top;
    const previousBodyLeft = body.style.left;
    const previousBodyRight = body.style.right;
    const previousBodyWidth = body.style.width;
    const previousBodyOverflow = body.style.overflow;
    const previousBodyPaddingRight = body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - html.clientWidth;
    const currentPaddingRight =
      Number.parseFloat(getComputedStyle(body).paddingRight) || 0;

    html.dataset.menuOpen = "true";
    html.style.setProperty("--menu-scrollbar-width", `${scrollbarWidth}px`);
    html.style.overflow = "hidden";

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${currentPaddingRight + scrollbarWidth}px`;
    }

    const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>(
      "nav a",
    );

    firstLink?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }

      if (event.key === "Tab") {
        const links = menuRef.current?.querySelectorAll<HTMLAnchorElement>(
          "nav a",
        );

        if (!links?.length) return;

        const first = links[0];
        const last = links[links.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const handleTouchMove = (event: TouchEvent) => {
      const target = event.target;

      if (
        !(target instanceof Node) ||
        !menuRef.current?.contains(target)
      ) {
        event.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("touchmove", handleTouchMove, {
      passive: false,
    });

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("touchmove", handleTouchMove);

      html.style.overflow = previousHtmlOverflow;
      html.style.removeProperty("--menu-scrollbar-width");
      delete html.dataset.menuOpen;

      body.style.position = previousBodyPosition;
      body.style.top = previousBodyTop;
      body.style.left = previousBodyLeft;
      body.style.right = previousBodyRight;
      body.style.width = previousBodyWidth;
      body.style.overflow = previousBodyOverflow;
      body.style.paddingRight = previousBodyPaddingRight;

      window.scrollTo(0, scrollY);

      toggleButton?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <header ref={headerRef} className={styles["site-header"]}>
        <div className={`container ${styles["site-header-inner"]}`}>
          <Link
            className={styles["site-brand"]}
            href={`/${lang}`}
            aria-label={content.homeLabel}
          >
            <span
              className={styles["site-brand-mark"]}
              data-brand-mark
              aria-hidden="true"
            />
            <span className={styles["site-brand-wordmark"]}>
              eGenHub
            </span>
          </Link>

          <div className={styles["site-header-actions"]}>
            <Link
              href={targetHref}
              hrefLang={targetLocale}
              lang={targetLocale}
              className={styles["site-language-link"]}
              aria-label={content.languageSwitchLabel}
              onClick={() => rememberLocale(targetLocale)}
            >
              {targetLocale.toUpperCase()}
            </Link>

            <button
              ref={toggleRef}
              type="button"
              className={styles["site-menu-toggle"]}
              aria-label={isOpen ? content.closeMenu : content.openMenu}
              aria-expanded={isOpen}
              aria-controls="site-menu"
              onClick={() => setIsOpen((current) => !current)}
            >
              <span className={styles["site-menu-icon"]} aria-hidden="true">
                <span className={styles["site-menu-icon-line"]} />
                <span className={styles["site-menu-icon-line"]} />
              </span>
              <span className={styles["site-menu-toggle-label"]}>
                <span
                  className={styles["site-menu-toggle-text"]}
                  aria-hidden={isOpen}
                >
                  {content.menuLabel}
                </span>
                <span
                  className={styles["site-menu-toggle-text"]}
                  aria-hidden={!isOpen}
                >
                  {content.closeLabel}
                </span>
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={styles["site-menu"]}
        id="site-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label={content.navigationLabel}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className={styles["site-menu-panels"]} aria-hidden="true">
          {Array.from({ length: PANEL_COUNT }, (_, index) => (
            <div
              key={index}
              className={styles["site-menu-panel"]}
              data-menu-panel
            />
          ))}
        </div>

        <div
          className={styles["site-menu-content"]}
          data-menu-content
        >
          <nav
            className={styles["site-menu-navigation"]}
            aria-label={content.navigationLabel}
          >
            {content.menuItems.map((item) => (
              <Link
                key={item.number}
                href={
                  item.route
                    ? getLocalizedPath(lang, item.route)
                    : `/${lang}`
                }
                className={styles["site-menu-link"]}
                onClick={() => setIsOpen(false)}
              >
                <span className={styles["site-menu-number"]}>
                  {item.number}
                </span>
                <span className={styles["site-menu-link-label"]}>
                  {item.label}
                </span>
                <span
                  className={styles["site-menu-arrow"]}
                  aria-hidden="true"
                >
                  ↗
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
