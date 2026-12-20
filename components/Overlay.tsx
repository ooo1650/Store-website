"use client";

/** Modal surface for the menu, bag drawer, filter sheet, size guide and photo zoom.
 *  role=dialog + aria-modal, focus moves in and is trapped, Esc closes, focus returns to the opener, page doesn't scroll.
 *  Motion: CSS transitions (so a close can be reversed mid-way); it slides in over 250 ms and stays mounted for a
 *  quicker ease-in exit (data-state="closed") before it unmounts.
 *  Touch: drag a panel back the way it came to close it (bag → right, menu ← left, sheets ↓ down): it follows the
 *  finger 1:1 and the scrim fades with it; past a quarter of the panel or a flick closes, anything less springs back.
 *  Pulling the wrong way stretches with resistance. A sheet's content scrolls first: the pull only takes over at its top.
 *  Rendered into document.body: an ancestor with backdrop-filter/transform (the sticky header) would otherwise
 *  become the containing block for position: fixed and clip the panel to its own box. */
import { X } from "lucide-react";
import { axisOf, rubber, shouldFinish, Velocity } from "@premium-shoe/brand/gestures";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  side: "right" | "left" | "bottom" | "center";
  children: React.ReactNode;
  footer?: React.ReactNode;
  hideTitle?: boolean;
  /** No title bar: the close button floats in the corner (pop-ups). */
  bare?: boolean;
};

/** Matches --ps-dur-exit (140 ms) plus a frame. */
const EXIT_MS = 160;

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])';

export function Overlay({ open, onClose, title, side, children, footer, hideTitle, bare }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const id = useId();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  // stays true while the exit plays; opening again mid-exit just flips data-state back and the transition reverses
  const [shown, setShown] = useState(open);
  if (open && !shown) setShown(true);
  useEffect(() => {
    if (open || !shown) return;
    const t = window.setTimeout(() => setShown(false), EXIT_MS);
    return () => window.clearTimeout(t);
  }, [open, shown]);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const first =
      panel.current?.querySelector<HTMLElement>("[data-autofocus]") ??
      panel.current?.querySelector<HTMLElement>(FOCUSABLE);
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeRef.current();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null,
      );
      if (!items.length) return;
      const [a, z] = [items[0], items[items.length - 1]];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, [open]);

  // drag to close (touch)
  useEffect(() => {
    const el = panel.current;
    if (!open || !el || side === "center") return;
    const axis = side === "bottom" ? "y" : "x";
    const sign = side === "left" ? -1 : 1; // the direction that closes it
    let g: { x0: number; y0: number; on: boolean; dist: number; vel: Velocity } | null = null;
    const size = () => (axis === "y" ? el.offsetHeight : el.offsetWidth);
    const paint = (dist: number) => {
      el.style.transform = axis === "y" ? `translateY(${dist * sign}px)` : `translateX(${dist * sign}px)`;
      if (scrim.current) scrim.current.style.opacity = String(1 - Math.max(0, dist) / size());
    };

    const start = (e: TouchEvent) => {
      const t = e.touches[0];
      const skip = (e.target as Element).closest("input, textarea, select, [data-swiping], [data-no-drag]");
      g =
        e.touches.length === 1 && !skip
          ? { x0: t.clientX, y0: t.clientY, on: false, dist: 0, vel: new Velocity() }
          : null;
    };
    const move = (e: TouchEvent) => {
      if (!g) return;
      const t = e.touches[0];
      const dx = t.clientX - g.x0;
      const dy = t.clientY - g.y0;
      if (!g.on) {
        const a = axisOf(dx, dy);
        if (!a) return;
        // an inner swipe (a bag line) claimed it, or it's the other axis: leave it
        if (a !== axis || (e.target as Element).closest("[data-swiping]")) {
          g = null;
          return;
        }
        if (axis === "y") {
          const body = el.querySelector<HTMLElement>(".sf-panel-body");
          const inBody = !!body?.contains(e.target as Node);
          // in the content: scrolling wins unless it's already at the top and the finger goes down
          if (inBody && (body!.scrollTop > 0 || dy < 0)) {
            g = null;
            return;
          }
        }
        g.on = true;
        el.style.transition = "none";
        if (scrim.current) scrim.current.style.transition = "none";
      }
      if (e.cancelable) e.preventDefault();
      const raw = (axis === "x" ? dx : dy) * sign;
      g.dist = raw > 0 ? raw : rubber(raw, size());
      g.vel.add(raw);
      paint(g.dist);
    };
    const end = () => {
      if (!g?.on) {
        g = null;
        return;
      }
      const close = shouldFinish(g.dist, size(), g.vel.get());
      g = null;
      // closing: the inline position is cleared in the same frame as data-state="closed" (layout effect below), so
      // the exit transition starts from where the finger let go
      if (close) return closeRef.current();
      el.style.transition = "transform var(--ps-dur-spring) var(--ps-spring)";
      el.style.transform = "";
      if (scrim.current) {
        scrim.current.style.transition = "";
        scrim.current.style.opacity = "";
      }
      window.setTimeout(() => {
        if (!g) el.style.transition = "";
      }, 500);
    };

    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchmove", move, { passive: false });
    el.addEventListener("touchend", end);
    el.addEventListener("touchcancel", end);
    return () => {
      el.removeEventListener("touchstart", start);
      el.removeEventListener("touchmove", move);
      el.removeEventListener("touchend", end);
      el.removeEventListener("touchcancel", end);
    };
  }, [open, side, shown]);
  useLayoutEffect(() => {
    if (open) return;
    for (const n of [panel.current, scrim.current]) n?.removeAttribute("style");
  }, [open]);

  if (!shown || typeof document === "undefined") return null;
  const state = open ? "open" : "closed";
  return createPortal(
    <>
      <div ref={scrim} className="sf-overlay" data-state={state} onClick={open ? onClose : undefined} aria-hidden />
      <div
        ref={panel}
        data-state={state}
        inert={!open}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        className={`sf-panel sf-panel--${side}${bare ? " sf-panel--bare" : ""}`}
      >
        <div className="sf-panel-head">
          <h2 id={id} className={hideTitle ? "sf-visually-hidden" : undefined}>
            {title}
          </h2>
          <button type="button" className="sf-icon-btn" onClick={onClose} aria-label="Close">
            <X size={22} aria-hidden />
          </button>
        </div>
        <div className="sf-panel-body">{children}</div>
        {footer && <div className="sf-panel-foot">{footer}</div>}
      </div>
    </>,
    document.body,
  );
}
