"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";
import styles from "./PageLoader.module.css";

const MIN_VISIBLE = 500;
const EXIT_DURATION = 500;
const MAX_WAIT = 10000;

const LOGO_OUTER =
  "M 1941,1030 L 600,1026 A 400,400 0 0 0 1319,1244 L 1473,1244 C 1490,1244 1460,1274 1450,1290 C 1430,1322 1405.03,1353.82 1377.03,1382.71 C 1349.04,1411.60 1318.31,1437.66 1286.61,1459.63 C 1254.92,1481.59 1221.83,1499.72 1186.84,1514.07 C 1151.86,1528.42 1114.77,1539.11 1076.29,1545.49 C 1037.82,1551.87 997.74,1553.80 958.03,1550.90 C 918.31,1547.99 879.94,1540.33 843.61,1528.95 C 807.28,1517.58 772.80,1502.45 739.90,1483.39 C 706.99,1464.34 675.43,1441.10 645.91,1414.54 C 616.38,1387.97 589.10,1358.27 565.48,1327.06 C 541.86,1295.86 522.10,1263.36 506.05,1229.26 C 490.01,1195.15 477.57,1159.28 468.79,1121.59 C 460.02,1083.91 455.08,1044.63 454.93,1004.90 C 454.77,965.17 459.46,925.22 468.22,887.65 C 476.98,850.09 489.56,814.55 505.43,780.34 C 521.30,746.14 540.52,713.04 563.67,681.76 C 586.82,650.48 613.70,621.08 642.93,594.73 C 672.15,568.38 703.55,545.22 736.36,525.93 C 769.17,506.63 803.59,491.04 839.70,479.14 C 875.82,467.25 913.78,459.01 953.19,455.40 C 992.61,451.79 1032.69,452.94 1071.39,458.59 C 1110.09,464.25 1147.55,474.26 1182.80,488.03 C 1218.04,501.80 1251.32,519.42 1283.20,540.92 C 1315.08,562.43 1345.95,588.05 1374.34,616.52 C 1402.74,644.98 1428.49,676.19 1449.58,708.49 L 1738.5,476.0 C 1755.5,466.5 1758.0,448.0 1747.0,425.0 C 1744.04,420.48 1718.22,388.39 1690.14,357.94 C 1662.06,327.48 1631.78,298.80 1600.20,272.70 C 1568.61,246.60 1535.63,222.88 1501.80,201.51 C 1467.98,180.14 1433.36,161.12 1397.84,144.42 C 1362.32,127.71 1325.90,113.32 1288.44,101.21 C 1250.98,89.10 1212.48,79.24 1172.86,71.67 C 1133.23,64.09 1092.55,58.89 1051.19,56.72 C 1009.83,54.54 967.76,55.44 926.54,59.01 C 885.32,62.58 845.19,68.78 806.22,77.44 C 767.26,86.09 729.40,97.20 692.48,110.60 C 655.56,124.01 619.57,139.70 584.40,157.55 C 549.23,175.39 514.91,195.43 481.68,217.81 C 448.46,240.19 416.36,264.93 385.43,292.12 C 354.51,319.30 324.65,349.03 297.11,379.73 C 269.57,410.43 244.23,442.23 221.11,475.09 C 198.00,507.94 177.11,541.84 158.48,576.73 C 139.85,611.62 123.47,647.49 109.38,684.29 C 95.29,721.08 83.51,758.83 74.29,797.55 C 65.06,836.27 58.38,875.98 54.48,916.71 C 50.57,957.44 49.47,999.52 51.25,1041.41 C 53.02,1083.30 57.69,1124.51 65.05,1164.01 C 72.41,1203.51 82.36,1241.72 94.43,1279.16 C 106.50,1316.60 120.76,1353.20 137.25,1388.90 C 153.74,1424.61 172.45,1459.41 193.42,1493.27 C 214.39,1527.13 237.61,1560.05 263.16,1591.93 C 288.72,1623.80 316.91,1654.80 346.91,1683.80 C 376.90,1712.79 408.38,1739.41 440.87,1763.62 C 473.36,1787.84 506.88,1809.73 541.19,1829.45 C 575.50,1849.17 610.66,1866.68 646.80,1881.89 C 682.95,1897.09 720.08,1910.01 758.31,1920.54 C 796.55,1931.08 835.98,1939.29 876.40,1944.85 C 916.82,1950.42 958.25,1953.23 999.96,1952.97 C 1041.67,1952.71 1083.46,1949.50 1123.79,1943.56 C 1164.12,1937.63 1203.18,1928.99 1241.14,1917.90 C 1279.09,1906.81 1315.94,1893.28 1351.84,1877.57 C 1387.74,1861.87 1422.71,1844.07 1456.85,1824.10 C 1491.00,1804.13 1524.31,1781.87 1556.86,1756.89 C 1589.40,1731.90 1621.15,1704.22 1651.07,1674.85 C 1681.00,1645.48 1708.99,1614.51 1734.46,1582.59 C 1759.94,1550.67 1783.05,1517.67 1803.85,1483.68 C 1824.65,1449.69 1843.14,1414.72 1859.39,1378.86 C 1875.64,1343.00 1889.68,1306.30 1901.39,1268.69 C 1913.10,1231.07 1922.43,1192.49 1929.05,1152.73 C 1935.68,1112.96 1939.62,1072.02 1940.54,1029.65 Z";
const LOGO_ARCH = "M 600,916 A 398,398 0 0 1 1382,914 L 600,916 Z";

type LoaderPhase = "idle" | "active" | "leaving";

let phase: LoaderPhase = "idle";
let shownAt = 0;
let leavingAt = 0;
let currentPathname: string | null = null;
let hideTimer: number | null = null;
let safetyTimer: number | null = null;
const listeners = new Set<() => void>();

function clearTimer(timer: number | null) {
  if (timer !== null) window.clearTimeout(timer);
  return null;
}

function setPhase(next: LoaderPhase) {
  phase = next;

  if (next === "leaving") leavingAt = Date.now();

  if (next === "idle") {
    delete document.documentElement.dataset.pageLoader;
  } else {
    document.documentElement.dataset.pageLoader = next;
  }

  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return phase;
}

function getServerSnapshot(): LoaderPhase {
  return "idle";
}

function finishNavigation() {
  safetyTimer = clearTimer(safetyTimer);

  if (phase !== "active") return;

  const wait = Math.max(0, MIN_VISIBLE - (Date.now() - shownAt));

  hideTimer = clearTimer(hideTimer);
  hideTimer = window.setTimeout(() => {
    setPhase("leaving");
    hideTimer = window.setTimeout(() => {
      hideTimer = null;
      setPhase("idle");
    }, EXIT_DURATION);
  }, wait);
}

function startNavigation() {
  hideTimer = clearTimer(hideTimer);
  safetyTimer = clearTimer(safetyTimer);
  safetyTimer = window.setTimeout(finishNavigation, MAX_WAIT);

  if (phase === "active") return;

  shownAt = Date.now();
  setPhase("active");
}

function syncAnimations(element: HTMLElement) {
  const now = Date.now();

  element.getAnimations({ subtree: true }).forEach((animation) => {
    const name =
      animation instanceof CSSAnimation ? animation.animationName : "";
    const leaving = name.includes("exit") || name.includes("lockup-out");
    const elapsed = now - (leaving ? leavingAt : shownAt);

    if (elapsed > 0) animation.currentTime = elapsed;
  });
}

function handleClick(event: MouseEvent) {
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

  if (
    !anchor ||
    anchor.hasAttribute("download") ||
    (anchor.target && anchor.target !== "_self")
  ) {
    return;
  }

  const url = new URL(anchor.href, window.location.href);

  if (
    url.origin !== window.location.origin ||
    url.pathname === window.location.pathname
  ) {
    return;
  }

  startNavigation();
}

function handlePopState() {
  if (window.location.pathname !== currentPathname) {
    startNavigation();
  }
}

export function PageLoader() {
  const pathname = usePathname();
  const loaderRef = useRef<HTMLDivElement>(null);
  const loaderPhase = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useLayoutEffect(() => {
    if (loaderRef.current) syncAnimations(loaderRef.current);
  }, [loaderPhase]);

  useEffect(() => {
    if (currentPathname !== null && currentPathname !== pathname) {
      finishNavigation();
    }

    currentPathname = pathname;
  }, [pathname]);

  useEffect(() => {
    document.addEventListener("click", handleClick);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  if (loaderPhase === "idle") return null;

  return (
    <div
      ref={loaderRef}
      className={styles["page-loader"]}
      data-phase={loaderPhase}
      aria-hidden="true"
    >
      <svg className={styles["page-loader-defs"]} focusable="false">
        <defs>
          <symbol id="page-loader-mark" viewBox="0 0 2000 2000">
            <path d={LOGO_OUTER} />
            <path d={LOGO_ARCH} />
          </symbol>
        </defs>
      </svg>

      <div className={styles["page-loader-lockup"]}>
        <span className={styles["page-loader-mark"]}>
          <svg
            className={styles["page-loader-mark-base"]}
            viewBox="0 0 2000 2000"
            focusable="false"
          >
            <use href="#page-loader-mark" />
          </svg>
          <span className={styles["page-loader-mark-fill"]}>
            <svg
              className={styles["page-loader-mark-fill-inner"]}
              viewBox="0 0 2000 2000"
              focusable="false"
            >
              <use href="#page-loader-mark" />
            </svg>
          </span>
        </span>

        <span
          className={styles["page-loader-wordmark"]}
          data-text="eGenHub"
        />

        <span className={styles["page-loader-progress"]} />
      </div>
    </div>
  );
}
