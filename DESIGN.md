# Premium Shoe website: design system

The storefront's rules, built on `docs/BRAND.md` and `packages/brand` (tokens.css + base.css). When this file and
BRAND.md disagree, BRAND.md wins. All storefront CSS lives in `app/globals.css` and uses the `sf-` prefix. Shared
primitives (`.ps-btn`, `.ps-chip`, `.ps-badge`, `.ps-input`, `.ps-tile`, `.ps-display`) come from the brand package.

**Feel:** a bold, clean sports-shoe store. Off-white paper, ink type, big shoes on warm-grey tiles, one loud accent.
It's our own identity: the wordmark is plain type (condensed PREMIUM + regular SHOE with an accent slash). Brands
appear only as text (chips, filters, the product's brand line). No logos of any company, no "trusted by" badges.

## 1. Colour

| Use | Token |
|---|---|
| Page background | `--ps-paper` (#F6F5F2) |
| Cards, inputs, header | `--ps-surface` (#FFF) |
| Product photo tiles, skeletons, hero panel | `--ps-stone` (#E7E4DF) |
| Text / primary buttons / selected chips | `--ps-ink` |
| Secondary text | `--ps-ink-soft`; captions and hints `--ps-muted` |
| Borders | `--ps-line` (1px) |
| Call to action (Add to bag, Shop now, Place order), cart badge, focus ring | `--ps-accent` with text in `--ps-accent-ink` |
| Accent as **text** (sale price, % off, small icons) | `--sf-accent-text` |
| Low stock | `--ps-warning` (dot + "Only a few left") |
| Sold out | stone background, struck label |
| Errors | `--ps-danger` / `--ps-danger-soft` |

The accent comes from Settings and is rendered server-side on `<html style>` (no flash). `lib/color.ts` keeps it
**AA**: `--ps-accent-ink` becomes ink when white text on the accent falls under 4.5:1 (true for the default
orange), and `--sf-accent-text` is the accent darkened until it reaches 4.5:1 on paper and white.
One accent element per group: never two accent buttons side by side. No blue anywhere: links are ink + underline.

## 2. Type

| Role | Style |
|---|---|
| Hero headline | `.ps-display`, `--ps-display-lg` (40→72 px), up to 2 lines |
| Page titles, product name | `.ps-display`, `--ps-display-md` (32→48 px) |
| Section titles | `.ps-display`, `--ps-display-sm` (24→32 px) |
| Facts under a title (brand · sport, order number) | `.sf-meta`: 16 px, 500, `--ps-ink-soft`. Never a label **above** a heading (no eyebrows/kickers) |
| Card brand line | 12 px uppercase `--ps-muted`; card name 16 px / 600 |
| Body | Inter 16 px / 1.5, max 65ch |
| Prices | 600, tabular numbers; sale price in `--sf-accent-text`, old price struck in `--ps-muted` |

Fonts are the brand's own files (Archivo with the width axis, Inter), loaded with `next/font/local` so they are
preloaded and get metric-matched fallbacks (no layout shift, no Google request).

## 3. Space, shape, elevation

- **8 px grid.** Every margin, padding and gap is a multiple of 8 (4 only inside small controls). Tokens:
  `--ps-space-2` 8 · `-4` 16 · `-5` 24 · `-6` 32 · `-7` 48 · `-8` 64.
- Page gutter: 16 px (phone) → 24 px (≥ 768) → 32 px (≥ 1200). Content max width 1280 px.
- Section rhythm: 48 px between home sections on phones, 64 px from 768 px.
- Radius: product tiles and big cards 20 px (`--ps-radius-lg`), small cards 14 px, inputs 10 px, buttons/chips pill.
- **Shadows only on hover** (and on floating sheets/drawers): `--ps-shadow-lift`. At rest, cards use a 1 px border
  or nothing.

## 4. Product imagery

- Photos sit on `--ps-stone` square tiles (`.ps-tile`), `object-fit: contain`, with padding so shoes never touch
  the edge. Every image box has a fixed `aspect-ratio`, so nothing shifts while loading.
- `next/image` with the backend's WebP renditions (400/800/1600, chosen by `lib/image-loader.ts`) and accurate
  `sizes`. Only the hero image is `priority`; everything else lazy-loads.
- **Hero:** the shoe is large, rotated −12°, overflowing a stone panel, and floats gently (6 s ease-in-out,
  8 px). The panel shares the photo background, so the tilted square's corners disappear into it.
- Alt text comes from the admin (`alt_text`); if empty, we write "Brand Name in Colour".

## 5. Motion

| What | How |
|---|---|
| Product card hover | lift 4 px + `--ps-shadow-lift`, photo scales 1.04 (200 ms) |
| Hero shoe | slow float (the only looping motion, asked for in the brief) |
| Drawer / sheet / modal | slides from its side 250 ms ease-out; closes back to it in 140 ms ease-in (transitions, reversible) |
| Page change | old page fades out 140 ms (ease-in), new page fades in + rises 8 px over 250 ms (View Transitions via `components/PageTransition.tsx`); header and footer stay still; filter/sort changes on the same page don't animate |
| Hero slide change | new picture slides 32 px in from the side it came from + fades (250 ms); never on first paint |
| Bag count goes up | the badge pops once (1 → 1.16 → 1, 200 ms) |
| Press | scale .98 (150 ms) |
| Page / swipe row past its end (touch) | stretches with resistance (rubber band), springs back on release (`--ps-spring`, 450 ms); `components/Elastic.tsx` |
| Drag a panel back (touch) | bag →, menu ←, sheets ↓ follow the finger 1:1, scrim fades with it; past ¼ or a flick (≥ 0.4 px/ms) closes, less springs back (`Overlay.tsx`) |
| Hero swipe | the picture follows the finger; ⅓ of the width or a flick changes slide (`lib/useSwipe.ts`) |
| Bag line swipe left | slides out over a red "Remove", then "Removed … Undo" for 6 s (the bin button does the same) |

**Touch first on phones:** on touch screens (`pointer: coarse`) you swipe; the rail and gallery arrow buttons are
hidden (dots and thumbnails stay), and the browser's own bounce / pull-to-refresh is off so our elastic edges don't
double up (`styles/gestures.css`). Thresholds and the rubber-band curve are shared with Studio:
`packages/brand/gestures.ts`. Under reduced motion the elastic edges are off; swipes still work without the spring.

Easing `--ps-ease`. Everything is off under `prefers-reduced-motion` (tokens.css zeroes durations; the float is
disabled outright). Sections don't animate in: one authored moment (the hero) beats the same fade on every block. Animations only use `transform` and `opacity`, so they never shift layout.

## 6. Layout and components

- **Header** (sticky, white, 64 px): wordmark · main nav (desktop) · search field (desktop) / search button
  (phone, opens a full-width row) · bag button with count badge · menu button (phone). The search is a plain
  GET form to `/shoes?q=` so it works before JavaScript loads.
- **Product card**: tile with photo → brand (xs, uppercase, muted) → name (16/600) → price row → colour dots
  (max 4, "+2"). Badges top-left on the tile: "New", "−20%", "Coming soon", "Sold out". The whole card is one link.
- **Chips**: `.ps-chip` (pill, 32 px tall with a 44 px hit area). Selected = ink.
- **Size picker**: grid of 56×48 buttons. In stock: white + border. Low: amber dot, "Only a few left" under the
  grid when picked. Sold out: stone, struck label, `aria-disabled`, accessible name ends "sold out".
  Exact counts are never shown (the API doesn't have them).
- **Bag**: a drawer from the right (full-width on phones). Checkout is a single page.
- **Phone product page**: a fixed bottom bar with price + "Add to bag" (safe-area aware).
- **Filters**: sidebar ≥ 1024 px; a bottom sheet on smaller screens. Every filter is a link, so filtered
  listings have shareable, indexable URLs (`/shoes?category=running&size=42`).

- **Promises** ("Why buy from us", pre-order steps): `.sf-why`, a ruled list (2 px ink rule above each item, small
  accent icon inline with the title). Not a grid of identical icon cards.

### On phones (designed for 360 px, not the desktop squeezed)
- **Offer bar**: one left-aligned row, title at most 2 lines, arrow at the edge; the extra text is for screen readers only.
- **Shop by sport**: a swipe row with about 2.4 tiles showing (the cut-off tile signals more), snapping to tile starts.
  The grid comes back from 768 px.
- **Product page**: the sticky buy bar shows only while the in-page Add to bag is off screen, so there are never two
  of them; the page keeps its bottom padding, so nothing jumps.
- **Checkout**: each step runs edge to edge (rules top and bottom, no box), so the fields get the full width.
- **Footer**: contact links flow in a row; Shop and Help sit side by side.
- **Overlays** (menu, bag, filters, size guide) render into `document.body` (`Overlay.tsx` portal). The sticky header
  has `backdrop-filter`, which would otherwise trap a `position: fixed` panel inside the header.

## 7. States (every list)

- **Loading**: stone skeletons with the content's shape (never a spinner for lists).
- **Empty**: lucide icon in a stone circle, one-line title, one-line hint, one action.
- **Error**: danger-soft panel, a plain sentence ("Couldn't load shoes."), a Retry action.

## 8. Accessibility

- AA contrast everywhere (see §1). Visible focus ring: 3 px accent ring from base.css on every interactive element.
- Tap targets ≥ 44 × 44 px. Keyboard: skip link, drawer/menu/modals trap focus and close on Esc, focus returns
  to the button that opened them. Galleries and carousels have buttons, not only swipe.
- One `h1` per page, sections labelled by their headings. Form fields have visible labels and inline errors
  linked with `aria-describedby`; the first invalid field gets focus.
- Works from **360 px** wide; no horizontal page scroll (carousels scroll inside themselves).

## 9. Voice

Short, plain, confident. "We'll call you to confirm." "Only a few left." "Sold out." Prices `Rs 12,500`.
Never "Your request has been submitted successfully".
