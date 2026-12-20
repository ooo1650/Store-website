import localFont from "next/font/local";

/** The brand's own font files (@fontsource, copied into vendor/brand/fonts by scripts/sync-brand.mjs), loaded via
 *  next/font so they're preloaded and get metric-matched fallbacks (no layout shift). Latin subset only. */
export const archivo = localFont({
  src: "../vendor/brand/fonts/archivo-latin-wdth-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--sf-font-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  adjustFontFallback: "Arial",
});

export const inter = localFont({
  src: "../vendor/brand/fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--sf-font-inter",
  adjustFontFallback: "Arial",
});
