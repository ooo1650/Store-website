"use client";

/** Horizontal product carousel: native scroll-snap (swipe on phones) + previous/next buttons for mouse and keyboard. */
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export function Rail({
  title,
  label,
  action,
  children,
}: {
  title: React.ReactNode;
  label: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);
  useEffect(() => {
    update();
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="sf-rail">
      <div className="sf-section-head">
        {title}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {action}
          <div className="sf-rail-btns">
            <button
              type="button"
              className="sf-round-btn"
              aria-label={`Previous: ${label}`}
              disabled={edge.start}
              onClick={() => go(-1)}
            >
              <ChevronLeft size={20} aria-hidden />
            </button>
            <button
              type="button"
              className="sf-round-btn"
              aria-label={`Next: ${label}`}
              disabled={edge.end}
              onClick={() => go(1)}
            >
              <ChevronRight size={20} aria-hidden />
            </button>
          </div>
        </div>
      </div>
      <ul ref={track} className="sf-rail-track" aria-label={label} onScroll={update}>
        {children}
      </ul>
    </div>
  );
}
