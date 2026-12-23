import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let frame = 0;
let callbacks: Array<() => void> = [];

export function requestScrollRefresh(after?: () => void) {
  if (typeof window === "undefined") return;

  if (after) callbacks.push(after);

  if (frame) return;

  frame = window.requestAnimationFrame(() => {
    frame = 0;

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    const pending = callbacks;

    callbacks = [];
    pending.forEach((callback) => callback());
  });
}
