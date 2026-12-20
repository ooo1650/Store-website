/**
 * Size conversion per brand (EU / UK / US men / US women / foot length). Brands cut their lasts differently,
 * so these are approximate guides, not promises. The shop's sizes are labelled in EU.
 */
export type SizeRow = { eu: string; uk: string; usM: string; usW: string; cm: string };
export type SizeChart = { brand: string; note: string; rows: SizeRow[] };

const row = (eu: string, uk: string, usM: string, usW: string, cm: string): SizeRow => ({ eu, uk, usM, usW, cm });

const GENERAL: SizeRow[] = [
  row("36", "3.5", "4", "5.5", "22.5"),
  row("37", "4", "4.5", "6", "23"),
  row("38", "5", "5.5", "7", "24"),
  row("39", "6", "6.5", "8", "24.5"),
  row("40", "6.5", "7", "8.5", "25"),
  row("41", "7.5", "8", "9.5", "26"),
  row("42", "8", "8.5", "10", "26.5"),
  row("43", "9", "9.5", "11", "27.5"),
  row("44", "9.5", "10", "11.5", "28"),
  row("45", "10.5", "11", "12.5", "29"),
  row("46", "11", "11.5", "13", "29.5"),
];

export const SIZE_CHARTS: SizeChart[] = [
  { brand: "General", note: "Use this if your brand isn't listed.", rows: GENERAL },
  {
    brand: "Nike",
    note: "Runs true to size; wide feet may prefer half a size up.",
    rows: [
      row("38", "5", "5.5", "7", "24"),
      row("38.5", "5.5", "6", "7.5", "24"),
      row("39", "6", "6.5", "8", "24.5"),
      row("40", "6", "7", "8.5", "25"),
      row("40.5", "6.5", "7.5", "9", "25.5"),
      row("41", "7", "8", "9.5", "26"),
      row("42", "7.5", "8.5", "10", "26.5"),
      row("42.5", "8", "9", "10.5", "27"),
      row("43", "8.5", "9.5", "11", "27.5"),
      row("44", "9", "10", "11.5", "28"),
      row("44.5", "9.5", "10.5", "12", "28.5"),
      row("45", "10", "11", "12.5", "29"),
      row("46", "11", "12", "13.5", "30"),
    ],
  },
  {
    brand: "Adidas",
    note: "Adidas uses thirds of EU sizes; we list the nearest whole/half size.",
    rows: [
      row("36", "3.5", "4", "5", "22.1"),
      row("37", "4.5", "5", "6", "22.9"),
      row("38", "5", "5.5", "6.5", "23.3"),
      row("39", "6", "6.5", "7.5", "24.2"),
      row("40", "6.5", "7", "8", "24.6"),
      row("41", "7.5", "8", "9", "25.5"),
      row("42", "8", "8.5", "9.5", "25.9"),
      row("43", "9", "9.5", "10.5", "26.7"),
      row("44", "9.5", "10", "11", "27.1"),
      row("45", "10.5", "11", "12", "28"),
      row("46", "11", "11.5", "12.5", "28.4"),
    ],
  },
  {
    brand: "ASICS",
    note: "Running models fit snug in the toe; between sizes, go up.",
    rows: [
      row("39", "5.5", "6.5", "8", "24.5"),
      row("40", "6", "7", "8.5", "25.25"),
      row("41.5", "7", "8", "9.5", "26"),
      row("42", "7.5", "8.5", "10", "26.5"),
      row("42.5", "8", "9", "10.5", "27"),
      row("43.5", "8.5", "9.5", "11", "27.5"),
      row("44", "9", "10", "11.5", "28"),
      row("44.5", "9.5", "10.5", "12", "28.5"),
      row("45", "10", "11", "12.5", "29"),
      row("46", "10.5", "11.5", "13", "29.5"),
    ],
  },
  {
    brand: "Onitsuka Tiger",
    note: "Slim, low-profile last: wide feet should go half a size up.",
    rows: [
      row("36", "3.5", "4.5", "6", "22.5"),
      row("37", "4", "5", "6.5", "23"),
      row("37.5", "4.5", "5.5", "7", "23.5"),
      row("39", "5.5", "6.5", "8", "24.5"),
      row("40", "6", "7", "8.5", "25"),
      row("41.5", "7", "8", "9.5", "26"),
      row("42", "7.5", "8.5", "10", "26.5"),
      row("43.5", "8.5", "9.5", "11", "27.5"),
      row("44", "9", "10", "11.5", "28"),
      row("45", "10", "11", "12.5", "29"),
    ],
  },
  {
    brand: "New Balance",
    note: "Several models come in wide fits; ask us when you order.",
    rows: [
      row("37", "4", "4.5", "6", "22.5"),
      row("38", "5", "5.5", "7", "23.5"),
      row("39.5", "6", "6.5", "8", "24.5"),
      row("40", "6.5", "7", "8.5", "25"),
      row("41.5", "7.5", "8", "9.5", "26"),
      row("42", "8", "8.5", "10", "26.5"),
      row("42.5", "8.5", "9", "10.5", "27"),
      row("43", "9", "9.5", "11", "27.5"),
      row("44", "9.5", "10", "11.5", "28"),
      row("45", "10.5", "11", "12.5", "29"),
      row("46.5", "11.5", "12", "13.5", "30"),
    ],
  },
];

export function chartFor(brand: string | undefined): SizeChart {
  return SIZE_CHARTS.find((c) => c.brand.toLowerCase() === (brand ?? "").toLowerCase()) ?? SIZE_CHARTS[0];
}

export const MEASURE_STEPS = [
  "Stand on a sheet of paper with your heel against a wall, in the socks you'll wear.",
  "Mark the tip of your longest toe and measure from the wall to the mark in centimetres.",
  "Measure both feet and use the longer one. Pick the row with that length (or the next one up).",
];
