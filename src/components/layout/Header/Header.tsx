
"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button/Button";
import { findBlogAlternateSlug } from "@/components/sections/Blog/blog.slugs";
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
import {
  contactDetails,
  getWhatsAppUrl,
} from "@/i18n/dictionaries/contact.details";
import type {
  FloatingBarContent,
  HeaderContent,
} from "@/i18n/dictionaries/types";

const PANEL_COUNT = 6;

const NAV_ORDER = [
  "/",
  "/about",
  "/services",
  "packages",
  "/references",
  "/faq",
  "/blog",
  "/contact",
];

type HeaderProps = {
  lang: Locale;
  content: HeaderContent;
  actions: FloatingBarContent;
};

const languageNames: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English",
};

function CallIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M6.6 3.5h2.3l1.4 4-1.8 1.2a10 10 0 0 0 5 5l1.2-1.8 4 1.4v2.3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3 9h12M9 3l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M3 12h18M12 3c2.500 2.700 3.800 5.700 3.800 9s-1.300 6.300-3.800 9c-2.500-2.700-3.800-5.700-3.800-9S9.500 5.700 12 3z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SubIcon({ route }: { route: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {route === "/packages" ? (
        <>
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        </>
      ) : route === "/websites" ? (
        <>
          <rect
            x="3"
            y="4.5"
            width="18"
            height="15"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M3 9h18M7 6.75h.01M10 6.75h.01"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      ) : route === "/seo-geo" ? (
        <>
          <circle
            cx="10.5"
            cy="10.5"
            r="6.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="m15.5 15.5 5 5M7.5 12l2-2 1.5 1.5 2.5-3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          <path
            d="M20 11.5a7.5 7.5 0 0 1-10.9 6.7L4 19.5l1.300-4.600A7.500 7.500 0 1 1 20 11.500z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8.500 11.500h.01M12 11.500h.01M15.500 11.500h.01"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

function isCurrentPath(pathname: string, href: string) {
  return pathname.replace(/\/$/, "") === href;
}

function getLanguageHref(pathname: string, locale: Locale) {
  const [currentLang, ...rest] = pathname.split("/").filter(Boolean);
  const slug = `/${rest.join("/")}`;

  if (hasLocale(currentLang ?? "") && rest[0] === "blog" && rest[1]) {
    const alternate = findBlogAlternateSlug(
      currentLang as Locale,
      rest[1],
      locale,
    );

    if (alternate) return `${getLocalizedPath(locale, "/blog")}/${alternate}`;

    return getLocalizedPath(locale, "/blog");
  }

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

export function Header({ lang, content, actions }: HeaderProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const activeGroup = isOpen ? null : openGroup;
  const navItems = NAV_ORDER.map((key) =>
    content.menuItems.find((item) => (item.route ?? "packages") === key),
  ).filter((item): item is HeaderContent["menuItems"][number] =>
    Boolean(item),
  );
  const targetLocale =
    publishedLocales.find((locale) => locale !== lang) ?? defaultLocale;
  const targetHref = getLanguageHref(pathname, targetLocale);

  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const focusFirstRef = useRef(false);
  const hoverOpenedRef = useRef<string | null>(null);

  useHeaderMenuAnimation(menuRef, isOpen);
  useHeaderScroll(headerRef, isOpen, pathname);

  useEffect(() => {
    if (activeGroup === null) return;

    if (focusFirstRef.current) {
      focusFirstRef.current = false;
      navRef.current
        ?.querySelector<HTMLAnchorElement>(
          `[data-nav-sub="${activeGroup}"] a[href]`,
        )
        ?.focus();
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;

      if (target instanceof Node && !navRef.current?.contains(target)) {
        setOpenGroup(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [activeGroup]);

  const closeGroup = (restoreFocus: boolean) => {
    if (restoreFocus && activeGroup !== null) {
      navRef.current
        ?.querySelector<HTMLButtonElement>(
          `[data-nav-toggle="${activeGroup}"]`,
        )
        ?.focus();
    }

    hoverOpenedRef.current = null;
    setOpenGroup(null);
  };

  const handleNavKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (activeGroup === null) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeGroup(true);
      return;
    }

    const sub = navRef.current?.querySelector<HTMLElement>(
      `[data-nav-sub="${activeGroup}"]`,
    );
    const links = sub
      ? Array.from(sub.querySelectorAll<HTMLAnchorElement>("a[href]"))
      : [];
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);

    if (index === -1) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      links[(index + 1) % links.length].focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      links[(index - 1 + links.length) % links.length].focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      links[0].focus();
    } else if (event.key === "End") {
      event.preventDefault();
      links[links.length - 1].focus();
    }
  };

  useLayoutEffect(() => {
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
      "a[href]",
    );

    firstLink?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }

      if (event.key === "Tab") {
        const links = menuRef.current?.querySelectorAll<HTMLAnchorElement>(
          "a[href]",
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

          <nav
            ref={navRef}
            className={styles["site-nav"]}
            aria-label={content.navigationLabel}
            inert={isOpen}
            onKeyDown={handleNavKeyDown}
          >
            <ul className={styles["site-nav-list"]}>
              {navItems.map((item) => {
                const href = item.route
                  ? getLocalizedPath(lang, item.route)
                  : undefined;
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = activeGroup === item.number;
                const childCurrent = Boolean(
                  [...(item.overview ? [item.overview] : []), ...(item.children ?? [])].some((child) =>
                    isCurrentPath(pathname, getLocalizedPath(lang, child.route)),
                  ),
                );
                const isCurrent = href ? isCurrentPath(pathname, href) : false;
                const subId = `site-nav-sub-${item.number}`;

                return (
                  <li
                    key={item.number}
                    className={styles["site-nav-item"]}
                    onPointerEnter={(event) => {
                      if (!hasChildren || event.pointerType !== "mouse") return;
                      hoverOpenedRef.current = item.number;
                      setOpenGroup(item.number);
                    }}
                    onPointerLeave={(event) => {
                      if (!hasChildren || event.pointerType !== "mouse") return;
                      if (openGroup === item.number) closeGroup(false);
                    }}
                    onBlur={(event) => {
                      if (
                        hasChildren &&
                        !event.currentTarget.contains(event.relatedTarget)
                      ) {
                        setOpenGroup((current) =>
                          current === item.number ? null : current,
                        );
                      }
                    }}
                  >
                    {href && (
                      <Link
                        href={href}
                        className={styles["site-nav-link"]}
                        aria-current={isCurrent ? "page" : undefined}
                        onClick={() => closeGroup(false)}
                      >
                        {item.label}
                      </Link>
                    )}

                    {hasChildren && (
                      <button
                        type="button"
                        className={`${styles["site-nav-link"]} ${styles["site-nav-toggle"]}`}
                        data-nav-toggle={item.number}
                        data-current={childCurrent ? "true" : undefined}
                        aria-expanded={isExpanded}
                        aria-controls={subId}
                        aria-label={href ? item.label : undefined}
                        onClick={() => {
                          if (hoverOpenedRef.current === item.number) {
                            hoverOpenedRef.current = null;
                            return;
                          }

                          setOpenGroup(isExpanded ? null : item.number);
                        }}
                        onKeyDown={(event) => {
                          if (event.key === "ArrowDown") {
                            event.preventDefault();
                            focusFirstRef.current = true;

                            if (isExpanded) {
                              focusFirstRef.current = false;
                              navRef.current
                                ?.querySelector<HTMLAnchorElement>(
                                  `[data-nav-sub="${item.number}"] a[href]`,
                                )
                                ?.focus();
                            } else {
                              setOpenGroup(item.number);
                            }
                          }
                        }}
                      >
                        {!href && item.label}
                        <span
                          className={styles["site-nav-chevron"]}
                          aria-hidden="true"
                        >
                          <ChevronIcon />
                        </span>
                      </button>
                    )}

                    {hasChildren && (
                      <ul
                        id={subId}
                        className={styles["site-nav-sub"]}
                        data-nav-sub={item.number}
                        data-open={isExpanded ? "true" : "false"}
                        inert={!isExpanded}
                      >
                        {[
                          ...(item.overview ? [item.overview] : []),
                          ...(item.children ?? []),
                        ].map((child) => {
                          const childHref = getLocalizedPath(lang, child.route);

                          return (
                            <li key={child.route}>
                              <Link
                                href={childHref}
                                className={styles["site-nav-sublink"]}
                                aria-current={
                                  isCurrentPath(pathname, childHref)
                                    ? "page"
                                    : undefined
                                }
                                onClick={() => closeGroup(false)}
                              >
                                <span
                                  className={styles["site-nav-subicon"]}
                                  aria-hidden="true"
                                >
                                  <SubIcon route={child.route} />
                                </span>
                                {child.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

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
            {content.menuItems.map((item) => {
              const menuRoute = item.route ?? item.overview?.route;
              const href = menuRoute
                ? getLocalizedPath(lang, menuRoute)
                : undefined;
              const isCurrent = href ? isCurrentPath(pathname, href) : false;

              return (
                <div className={styles["site-menu-group"]} key={item.number}>
                  {href ? (
                    <Link
                      href={href}
                      id={`site-menu-group-${item.number}`}
                      className={styles["site-menu-link"]}
                      aria-current={isCurrent ? "page" : undefined}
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
                  ) : (
                    <p
                      className={`${styles["site-menu-link"]} ${styles["site-menu-link-static"]}`}
                      id={`site-menu-group-${item.number}`}
                    >
                      <span className={styles["site-menu-number"]}>
                        {item.number}
                      </span>
                      <span className={styles["site-menu-link-label"]}>
                        {item.label}
                      </span>
                    </p>
                  )}

                  {item.children && (
                    <div
                      className={styles["site-menu-sub"]}
                      role="group"
                      aria-labelledby={`site-menu-group-${item.number}`}
                    >
                      {item.children.map((child) => {
                        const childHref = getLocalizedPath(lang, child.route);

                        return (
                          <Link
                            key={child.route}
                            href={childHref}
                            className={styles["site-menu-sublink"]}
                            aria-current={
                              isCurrentPath(pathname, childHref)
                                ? "page"
                                : undefined
                            }
                            onClick={() => setIsOpen(false)}
                          >
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className={styles["site-menu-aside"]}>
            <div className={styles["site-menu-live"]}>
              <p className={styles["site-menu-live-status"]}>
                <span
                  className={styles["site-menu-live-dot"]}
                  aria-hidden="true"
                />
                {content.liveLabel}
              </p>
              <div className={styles["site-menu-actions"]}>
                <a
                  className={styles["site-menu-live-link"]}
                  href={`tel:${contactDetails.phone}`}
                  aria-label={actions.phoneLabel}
                >
                  <span
                    className={`${styles["site-menu-live-icon"]} ${styles["site-menu-ic-call"]}`}
                    aria-hidden="true"
                  >
                    <CallIcon />
                  </span>
                  {content.callLabel}
                </a>
                <a
                  className={styles["site-menu-live-link"]}
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={actions.whatsappLabel}
                >
                  <span
                    className={`${styles["site-menu-live-icon"]} ${styles["site-menu-ic-wa"]}`}
                    aria-hidden="true"
                  >
                    <WhatsAppIcon />
                  </span>
                  WhatsApp
                </a>
                <ButtonLink
                  className={styles["site-menu-quote"]}
                  href={`${getLocalizedPath(lang, "/contact")}?kanal=teklif#contact-form`}
                  aria-label={actions.quoteLabel}
                  icon={<ArrowIcon />}
                  onClick={() => setIsOpen(false)}
                >
                  {actions.quote}
                </ButtonLink>
              </div>
            </div>

            <div className={styles["site-menu-languages"]}>
              {publishedLocales.map((locale) => (
                <Link
                  key={locale}
                  href={getLanguageHref(pathname, locale)}
                  hrefLang={locale}
                  lang={locale}
                  className={styles["site-menu-language"]}
                  aria-current={locale === lang ? "true" : undefined}
                  onClick={() => {
                    rememberLocale(locale);
                    setIsOpen(false);
                  }}
                >
                  <GlobeIcon />
                  {languageNames[locale]}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
