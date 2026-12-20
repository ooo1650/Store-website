"use client";

import { sizeName } from "@/lib/format";
import type { Size } from "@/lib/types";

export function SizePicker({
  sizes,
  value,
  onChange,
  groupRef,
  invalid,
}: {
  sizes: Size[];
  value: number | null;
  onChange: (id: number) => void;
  groupRef: React.RefObject<HTMLDivElement | null>;
  invalid: boolean;
}) {
  const focusIndex = Math.max(
    0,
    sizes.findIndex((s) => s.variant_id === value),
  );
  const move = (from: number, dir: number) => {
    const btns = groupRef.current?.querySelectorAll<HTMLButtonElement>("button");
    if (!btns?.length) return;
    btns[(from + dir + btns.length) % btns.length].focus();
  };
  if (!sizes.length) return <p className="sf-small sf-muted">Sizes coming soon.</p>;
  return (
    <div
      ref={groupRef}
      className="sf-size-grid"
      role="radiogroup"
      aria-labelledby="size-label"
      aria-invalid={invalid || undefined}
    >
      {sizes.map((s, i) => {
        const out = s.availability === "sold_out";
        const checked = s.variant_id === value;
        return (
          <button
            key={s.variant_id}
            type="button"
            role="radio"
            className="sf-size"
            aria-checked={checked}
            aria-disabled={out || undefined}
            data-low={s.availability === "low" || undefined}
            aria-label={`${sizeName(s.size_system, s.size_label)}${out ? ", sold out" : s.availability === "low" ? ", only a few left" : ""}`}
            tabIndex={i === focusIndex ? 0 : -1}
            onClick={() => {
              if (!out) onChange(s.variant_id);
            }}
            onKeyDown={(e) => {
              if (["ArrowRight", "ArrowDown"].includes(e.key)) {
                e.preventDefault();
                move(i, 1);
              }
              if (["ArrowLeft", "ArrowUp"].includes(e.key)) {
                e.preventDefault();
                move(i, -1);
              }
            }}
          >
            {s.size_label}
          </button>
        );
      })}
    </div>
  );
}
