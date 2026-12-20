"use client";

import { AlertTriangle, Minus, Plus, ShoppingBag, Trash2, Undo2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { type CartLine, MAX_QTY, useCart } from "@/lib/cart";
import { rs } from "@/lib/format";
import { productHref } from "@/lib/site";
import { useSwipe } from "@/lib/useSwipe";

import { Overlay } from "./Overlay";

export function CartDrawer() {
  const cart = useCart();
  const { open, setOpen, recheck } = cart;
  const path = usePathname();
  const [notes, setNotes] = useState<string[]>([]);
  const [checkError, setCheckError] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path, setOpen]);
  useEffect(() => {
    if (!open) return;
    setCheckError(false);
    recheck()
      .then(setNotes)
      .catch(() => setCheckError(true));
  }, [open, recheck]);

  // removing is instant and undoable (no "are you sure?"): swipe a line left or tap the bin, then Undo for 6 s
  const [removed, setRemoved] = useState<{ line: CartLine; index: number } | null>(null);
  const { remove, restore } = cart;
  const removeLine = useCallback(
    (line: CartLine) => {
      setRemoved({ line, index: cart.lines.findIndex((l) => l.variantId === line.variantId) });
      remove(line.variantId);
    },
    [cart.lines, remove],
  );
  useEffect(() => {
    if (!removed) return;
    const t = window.setTimeout(() => setRemoved(null), 6000);
    return () => window.clearTimeout(t);
  }, [removed]);
  useEffect(() => {
    if (!open) setRemoved(null);
  }, [open]);

  const unavailable = cart.lines.some((l) => l.unavailable);
  return (
    <Overlay
      open={open}
      onClose={() => setOpen(false)}
      title={`Your bag${cart.count ? ` (${cart.count})` : ""}`}
      side="right"
      footer={
        cart.lines.length > 0 ? (
          <div style={{ display: "grid", gap: 12 }}>
            <div className="sf-sum">
              <div>
                <span>Subtotal</span>
                <span>{rs(cart.subtotal)}</span>
              </div>
              <div className="sf-muted">
                <span>Delivery</span>
                <span>At checkout</span>
              </div>
            </div>
            <Link
              href="/checkout"
              className={`ps-btn ps-btn--accent ps-btn--lg ps-btn--block${cart.count === 0 ? " sf-disabled" : ""}`}
              aria-disabled={cart.count === 0}
              onClick={(e) => {
                if (cart.count === 0) e.preventDefault();
              }}
            >
              Checkout · {rs(cart.subtotal)}
            </Link>
            <button type="button" className="ps-btn ps-btn--ghost ps-btn--block" onClick={() => setOpen(false)}>
              Keep shopping
            </button>
          </div>
        ) : undefined
      }
    >
      <div role="status" className="sf-undo-slot">
        {removed && (
          <div className="sf-undo">
            <span>
              Removed {removed.line.brand} {removed.line.name}, size {removed.line.sizeLabel}
            </span>
            <button
              type="button"
              className="ps-btn ps-btn--ghost ps-btn--sm"
              onClick={() => {
                restore(removed.line, removed.index);
                setRemoved(null);
              }}
            >
              <Undo2 size={16} aria-hidden /> Undo
            </button>
          </div>
        )}
      </div>
      {!cart.ready ? (
        <div aria-busy="true" style={{ display: "grid", gap: 16 }}>
          {[0, 1].map((i) => (
            <div key={i} className="ps-skeleton" style={{ height: 88 }} />
          ))}
        </div>
      ) : cart.lines.length === 0 ? (
        <div className="sf-state" style={{ border: 0 }}>
          <span className="sf-icon-circle">
            <ShoppingBag size={22} aria-hidden />
          </span>
          <h3>Your bag is empty</h3>
          <p>Find a pair you like and pick your size.</p>
          <Link href="/shoes" className="ps-btn" onClick={() => setOpen(false)}>
            Shop shoes
          </Link>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 16 }}>
          {(notes.length > 0 || unavailable) && (
            <div className="sf-alert sf-alert--warn" role="status">
              <AlertTriangle size={18} aria-hidden />
              <div>
                {notes.length ? (
                  notes.map((n) => <p key={n}>{n}</p>)
                ) : (
                  <p>Some sizes in your bag sold out. Remove them to check out.</p>
                )}
              </div>
            </div>
          )}
          {checkError && (
            <p className="sf-small sf-muted" role="status">
              Couldn&apos;t re-check prices right now. We&apos;ll check again at checkout.
            </p>
          )}
          <ul className="sf-bag-lines">
            {cart.lines.map((l) => (
              <BagLine key={l.variantId} line={l} onRemove={removeLine} onOpen={() => setOpen(false)} />
            ))}
          </ul>
        </div>
      )}
    </Overlay>
  );
}

/** One line in the bag. Swipe it left to remove (it slides out, a red "Remove" shows underneath); swiping right is
 *  left to the drawer, which closes. */
function BagLine({
  line: l,
  onRemove,
  onOpen,
}: {
  line: CartLine;
  onRemove: (l: CartLine) => void;
  onOpen: () => void;
}) {
  const cart = useCart();
  const swipe = useSwipe<HTMLLIElement>({ onSwipe: () => onRemove(l), dirs: [-1], share: 0.4, finish: "out" });
  return (
    <li ref={swipe} className="sf-bag-line" data-unavailable={l.unavailable ? "true" : undefined}>
      <span className="sf-bag-remove" aria-hidden>
        <Trash2 size={18} /> Remove
      </span>
      <div className="sf-bag-line-body">
        <div className="sf-bag-thumb">{l.image && <Image src={l.image.src} alt={l.image.alt} fill sizes="88px" />}</div>
        <div>
          <h3>
            <Link href={productHref(l.slug, l.colourSlug)} onClick={onOpen}>
              {l.brand} {l.name}
            </Link>
          </h3>
          <p className="sf-bag-meta">
            {l.colour} · Size {l.sizeLabel}
          </p>
          {l.unavailable ? (
            <p className="sf-small" style={{ color: "var(--ps-danger)", fontWeight: 600 }}>
              Sold out
            </p>
          ) : (
            <p className="sf-small" style={{ fontWeight: 600 }}>
              {rs(l.pricePaisa * l.qty)}
            </p>
          )}
          <div className="sf-bag-row">
            {!l.unavailable ? (
              <div className="sf-qty" role="group" aria-label={`Quantity, ${l.name} size ${l.sizeLabel}`}>
                <button
                  type="button"
                  aria-label="One fewer"
                  disabled={l.qty <= 1}
                  onClick={() => cart.setQty(l.variantId, l.qty - 1)}
                >
                  <Minus size={16} aria-hidden />
                </button>
                <output aria-live="polite">{l.qty}</output>
                <button
                  type="button"
                  aria-label="One more"
                  disabled={l.qty >= MAX_QTY}
                  onClick={() => cart.setQty(l.variantId, l.qty + 1)}
                >
                  <Plus size={16} aria-hidden />
                </button>
              </div>
            ) : (
              <span />
            )}
            <button
              type="button"
              className="sf-icon-btn"
              aria-label={`Remove ${l.name} size ${l.sizeLabel}`}
              onClick={() => onRemove(l)}
            >
              <Trash2 size={18} aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}
