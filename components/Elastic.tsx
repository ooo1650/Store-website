"use client";

/** Elastic edges on touch screens: pull the page past its top or bottom, or a swipe row (shoe rails, sport tiles,
 *  chips, photos) past its first or last item, and it stretches with growing resistance, then springs back on
 *  release. The same feel on iPhone and Android: the browser's own bounce / glow / pull-to-refresh is switched off in
 *  styles/gestures.css so it doesn't double up.
 *
 *  One passive listener set for the whole site (no scroll blocking). The page moves #sf-shell (header to footer;
 *  nothing position: fixed lives inside it: overlays and the buy bar are portalled to <body>). A row moves itself.
 *  Off under prefers-reduced-motion and while an overlay is open. */
import { axisOf, prefersReducedMotion, rubber } from "@premium-shoe/brand/gestures";
import { useEffect } from "react";

type Gesture = {
  x0: number;
  y0: number;
  axis: "x" | "y" | null;
  row: HTMLElement | null;
  target: HTMLElement | null;
  last: number | null;
  anchor: number | null;
  edge: 1 | -1;
  moved: boolean;
};

/** nearest ancestor that really scrolls sideways */
function rowOf(el: Element | null): HTMLElement | null {
  for (let n = el; n && n !== document.body; n = n.parentElement) {
    if (!(n instanceof HTMLElement) || n.closest("[data-no-elastic]")) return null;
    if (n.scrollWidth > n.clientWidth + 1) {
      const ox = getComputedStyle(n).overflowX;
      if (ox === "auto" || ox === "scroll") return n;
    }
  }
  return null;
}

function springBack(el: HTMLElement) {
  el.style.transition = "transform var(--ps-dur-spring) var(--ps-spring)";
  el.style.transform = "";
  const done = () => {
    el.style.transition = "";
    el.removeEventListener("transitionend", done);
  };
  el.addEventListener("transitionend", done);
  window.setTimeout(done, 600);
}

export function Elastic() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: coarse)").matches) return;
    const shell = document.getElementById("sf-shell");
    let g: Gesture | null = null;

    const start = (e: TouchEvent) => {
      if (e.touches.length !== 1 || prefersReducedMotion() || document.body.style.overflow === "hidden") {
        g = null;
        return;
      }
      const t = e.touches[0];
      g = {
        x0: t.clientX,
        y0: t.clientY,
        axis: null,
        row: rowOf(e.target as Element),
        target: null,
        last: null,
        anchor: null,
        edge: 1,
        moved: false,
      };
    };

    const move = (e: TouchEvent) => {
      if (!g || e.touches.length !== 1) return;
      const t = e.touches[0];
      if (!g.axis) {
        g.axis = axisOf(t.clientX - g.x0, t.clientY - g.y0);
        if (!g.axis) return;
        g.target = g.axis === "x" ? g.row : shell;
        if (!g.target) {
          g = null;
          return;
        }
      }
      const el = g.target!;
      const pos = g.axis === "x" ? t.clientX : t.clientY;
      let atStart: boolean, atEnd: boolean, size: number;
      if (g.axis === "x") {
        atStart = el.scrollLeft <= 0;
        atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
        size = el.clientWidth;
      } else {
        const se = document.scrollingElement ?? document.documentElement;
        atStart = se.scrollTop <= 0;
        atEnd = se.scrollTop + window.innerHeight >= se.scrollHeight - 1;
        size = window.innerHeight;
      }
      // the stretch starts where the finger keeps pushing past an edge (also mid-gesture, after scrolling to it)
      if (g.anchor === null && g.last !== null) {
        const d = pos - g.last;
        if (atStart && d > 0) [g.anchor, g.edge] = [g.last, 1];
        else if (atEnd && d < 0) [g.anchor, g.edge] = [g.last, -1];
      }
      g.last = pos;
      if (g.anchor === null) return;
      const pull = pos - g.anchor;
      if (pull * g.edge <= 0) {
        // went back past where it started stretching: normal scrolling again
        g.anchor = null;
        el.style.transform = "";
        return;
      }
      g.moved = true;
      el.style.transition = "none";
      const off = rubber(pull, size);
      el.style.transform = g.axis === "x" ? `translate3d(${off}px,0,0)` : `translate3d(0,${off}px,0)`;
    };

    const end = () => {
      if (g?.moved && g.target) springBack(g.target);
      g = null;
    };

    const opts = { passive: true } as const;
    document.addEventListener("touchstart", start, opts);
    document.addEventListener("touchmove", move, opts);
    document.addEventListener("touchend", end, opts);
    document.addEventListener("touchcancel", end, opts);
    return () => {
      document.removeEventListener("touchstart", start);
      document.removeEventListener("touchmove", move);
      document.removeEventListener("touchend", end);
      document.removeEventListener("touchcancel", end);
    };
  }, []);
  return null;
}
