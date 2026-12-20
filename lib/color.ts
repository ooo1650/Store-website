/**
 * Accent colour from Settings → CSS variables, with WCAG AA contrast guaranteed:
 *  --ps-accent       the owner's colour (buttons, highlights)
 *  --ps-accent-ink   text on the accent: white if it reaches 4.5:1, else ink
 *  --sf-accent-text  the accent darkened until it reaches 4.5:1 on paper and white (kickers, sale prices, links)
 */
const INK = "#0E0E10";
const PAPER = "#F6F5F2";

function rgb(hex: string): [number, number, number] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
}

function luminance(hex: string): number {
  const [r, g, b] = rgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function darken(hex: string, amount: number): string {
  return `#${rgb(hex)
    .map((c) =>
      Math.round(c * (1 - amount))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

export function accentVars(input: string | undefined): Record<string, string> {
  const accent = /^#[0-9a-fA-F]{6}$/.test(input ?? "") ? input!.toUpperCase() : "#FF5A1F";
  const ink = contrast(accent, "#FFFFFF") >= 4.5 ? "#FFFFFF" : INK;
  let text = accent;
  for (let step = 0; step < 20 && (contrast(text, PAPER) < 4.5 || contrast(text, "#FFFFFF") < 4.5); step++) {
    text = darken(accent, (step + 1) * 0.04);
  }
  return { "--ps-accent": accent, "--ps-accent-ink": ink, "--sf-accent-text": text };
}
