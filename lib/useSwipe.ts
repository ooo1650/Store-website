"use client";

/** Horizontal swipe on an element (hero slides, bag lines). While the finger is down the element gets
 *  data-swiping and a --drag CSS variable (px) that follows the finger 1:1; CSS decides what moves (with `translate`,
 *  so it never fights a running transform animation). On release it finishes when past `share` of the width or flicked
 *  (>= 0.4 px/ms), else --drag returns to 0 and the CSS spring carries it back.
 *  Needs `touch-action: pan-y` on the element: vertical scrolling stays with the browser, sideways moves come here.
 *  A direction not in `dirs` is left alone, so an outer gesture (closing the bag drawer) can take it. */
import { axisOf, prefersReducedMotion, rubber, shouldFinish, Velocity } from "@premium-shoe/brand/gestures";
import { useEffect, useRef } from "react";

type Dir = 1 | -1;
type Options = {
  /** -1 = swiped left (next / remove), 1 = swiped right (previous) */
  onSwipe: (dir: Dir) => void;
  dirs?: Dir[];
  share?: number;
  /** "out": keep moving off the side before onSwipe (removing a row). "snap": jump back and call onSwipe at once. */
  finish?: "out" | "snap";
};

const OUT_MS = 160;

export function useSwipe<T extends HTMLElement>(options: Options) {
  const ref = useRef<T>(null);
  const opts = useRef(options);
  opts.current = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let g: { x0: number; y0: number; dir: Dir | 0; dx: number; vel: Velocity } | null = null;
    let swipedAt = 0;
    const set = (px: number) => el.style.setProperty("--drag", `${px}px`);

    const start = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        g = null;
        return;
      }
      const t = e.touches[0];
      g = { x0: t.clientX, y0: t.clientY, dir: 0, dx: 0, vel: new Velocity() };
    };
    const move = (e: TouchEvent) => {
      if (!g || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - g.x0;
      if (!g.dir) {
        const a = axisOf(dx, t.clientY - g.y0);
        if (!a) return;
        const d: Dir = dx < 0 ? -1 : 1;
        if (a !== "x" || !(opts.current.dirs ?? [1, -1]).includes(d)) {
          g = null;
          return;
        }
        g.dir = d;
        el.dataset.swiping = "";
      }
      if (e.cancelable) e.preventDefault();
      g.dx = dx;
      g.vel.add(dx);
      // past the start in the other direction: resist
      set(dx * g.dir > 0 ? dx : rubber(dx, el.offsetWidth));
    };
    const end = () => {
      if (!g?.dir) {
        g = null;
        return;
      }
      const { dir, dx, vel } = g;
      g = null;
      swipedAt = performance.now();
      const w = el.offsetWidth;
      delete el.dataset.swiping;
      if (!shouldFinish(dx * dir, w, vel.get() * dir, opts.current.share ?? 0.2)) {
        set(0);
        return;
      }
      if (opts.current.finish === "out" && !prefersReducedMotion()) {
        el.dataset.leaving = "";
        set(dir * w);
        window.setTimeout(() => {
          delete el.dataset.leaving;
          opts.current.onSwipe(dir);
        }, OUT_MS);
        return;
      }
      // snap: no spring back, the new content brings its own motion
      el.dataset.swiping = "";
      set(0);
      opts.current.onSwipe(dir);
      requestAnimationFrame(() => requestAnimationFrame(() => delete el.dataset.swiping));
    };
    // a swipe that ends over a link or button must not also tap it
    const click = (e: MouseEvent) => {
      if (performance.now() - swipedAt < 350) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchmove", move, { passive: false });
    el.addEventListener("touchend", end);
    el.addEventListener("touchcancel", end);
    el.addEventListener("click", click, true);
    return () => {
      el.removeEventListener("touchstart", start);
      el.removeEventListener("touchmove", move);
      el.removeEventListener("touchend", end);
      el.removeEventListener("touchcancel", end);
      el.removeEventListener("click", click, true);
    };
  }, []);

  return ref;
}
