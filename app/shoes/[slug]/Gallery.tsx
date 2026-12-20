"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

import { Overlay } from "@/components/Overlay";
import type { Img } from "@/lib/types";

export function Gallery({ images, name }: { images: Img[]; name: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  // the photo stays in the lightbox while it closes (Overlay plays a short exit)
  const lastZoom = useRef(0);
  if (zoom !== null) lastZoom.current = zoom;
  const list = useMemo(() => images.filter(Boolean), [images]);
  const zoomed = list[zoom ?? lastZoom.current];
  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
    setI(0);
  }, [list]);

  const go = (n: number) => {
    const el = track.current;
    if (!el || !list.length) return;
    const k = (n + list.length) % list.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: k * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
    setI(k);
  };

  if (!list.length) {
    return (
      <div className="sf-gallery">
        <div
          className="sf-gallery-slide"
          style={{ borderRadius: 20, cursor: "default" }}
          role="img"
          aria-label={`${name}: photo coming soon`}
        />
      </div>
    );
  }
  return (
    <div className="sf-gallery" aria-roledescription="carousel" aria-label={`${name} photos`}>
      <div className="sf-gallery-main">
        <ul
          ref={track}
          className="sf-gallery-track"
          onScroll={(e) => {
            const el = e.currentTarget;
            setI(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
          }}
        >
          {list.map((img, n) => (
            <li key={img.w800 + n} aria-roledescription="slide" aria-label={`${n + 1} of ${list.length}`}>
              <button
                type="button"
                className="sf-gallery-slide"
                aria-label={`Zoom photo ${n + 1}: ${img.alt || name}`}
                onClick={() => setZoom(n)}
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  const im = e.currentTarget.querySelector("img");
                  if (im)
                    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
                  e.currentTarget.classList.add("sf-zooming");
                }}
                onMouseLeave={(e) => e.currentTarget.classList.remove("sf-zooming")}
              >
                <Image
                  src={img.w800}
                  alt={img.alt || name}
                  fill
                  priority={n === 0}
                  fetchPriority={n === 0 ? "high" : undefined}
                  sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"
                />
              </button>
            </li>
          ))}
        </ul>
        {list.length > 1 && (
          <>
            <span className="sf-gallery-count" aria-hidden>
              {i + 1} / {list.length}
            </span>
            <div className="sf-gallery-arrows">
              <button type="button" className="sf-round-btn" aria-label="Previous photo" onClick={() => go(i - 1)}>
                <ChevronLeft size={20} aria-hidden />
              </button>
              <button type="button" className="sf-round-btn" aria-label="Next photo" onClick={() => go(i + 1)}>
                <ChevronRight size={20} aria-hidden />
              </button>
            </div>
          </>
        )}
      </div>
      {list.length > 1 && (
        <ul className="sf-thumbs" aria-label="Choose a photo">
          {list.map((img, n) => (
            <li key={img.w400 + n}>
              <button type="button" aria-current={n === i} aria-label={`Photo ${n + 1}`} onClick={() => go(n)}>
                <Image src={img.w800} alt="" fill sizes="72px" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <Overlay
        open={zoom !== null}
        onClose={() => setZoom(null)}
        title={`${name}, photo ${(zoom ?? 0) + 1}`}
        side="center"
        hideTitle
      >
        {zoomed && (
          <div className="sf-lightbox-img">
            <Image src={zoomed.w1600} alt={zoomed.alt || name} fill sizes="720px" />
          </div>
        )}
        <p className="sf-small sf-muted" style={{ marginTop: 8 }}>
          Pinch to zoom on your phone.
        </p>
      </Overlay>
    </div>
  );
}
