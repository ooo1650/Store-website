import localFont from "next/font/local";

/** The brand's own font files (packages/brand → @fontsource), loaded via next/font so they're preloaded and get
 *  metric-matched fallbacks (no layout shift). Latin subset only: the site's copy is English. */
export const archivo = localFont({
  src: "../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--sf-font-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  adjustFontFallback: "Arial",
});

export const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--sf-font-inter",
  adjustFontFallback: "Arial",
});
