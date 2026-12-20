// The storefront is also deployed from its own repository (Vercel demo), where packages/brand and the monorepo's
// node_modules don't exist. So it carries a copy in vendor/brand: the brand package plus the two font files
// lib/fonts.ts loads. packages/brand stays the only place to edit; this script refreshes the copy.
//
//   node scripts/sync-brand.mjs           refresh vendor/brand
//   node scripts/sync-brand.mjs --check   exit 1 if the copy is out of date (make lint runs this)
//
// Outside the monorepo (no ../packages/brand) it does nothing: the copy is all there is.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(import.meta.dirname, "..", "..");
const BRAND = path.join(ROOT, "packages", "brand");
const DEST = path.join(import.meta.dirname, "..", "vendor", "brand");
const FONTS = [
  "@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2",
  "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
];
const check = process.argv.includes("--check");

if (!fs.existsSync(BRAND)) process.exit(0);

const walk = (dir) =>
  fs
    .readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && !e.parentPath.includes("node_modules"))
    .map((e) => path.relative(dir, path.join(e.parentPath, e.name)));

/** relative path in vendor/brand → where it comes from */
const wanted = new Map(walk(BRAND).map((f) => [f, path.join(BRAND, f)]));
for (const f of FONTS) wanted.set(path.join("fonts", path.basename(f)), path.join(ROOT, "node_modules", f));

const upToDate =
  fs.existsSync(DEST) &&
  walk(DEST).sort().join() === [...wanted.keys()].sort().join() &&
  [...wanted].every(([rel, src]) => fs.readFileSync(path.join(DEST, rel)).equals(fs.readFileSync(src)));

if (check) {
  if (!upToDate) {
    console.error("✗ storefront/vendor/brand is out of date: run `npm run sync-brand -w storefront`.");
    process.exit(1);
  }
  console.log("✓ storefront/vendor/brand matches packages/brand");
} else if (!upToDate) {
  fs.rmSync(DEST, { recursive: true, force: true });
  for (const [rel, src] of wanted) {
    fs.mkdirSync(path.dirname(path.join(DEST, rel)), { recursive: true });
    fs.copyFileSync(src, path.join(DEST, rel));
  }
  console.log("✓ refreshed storefront/vendor/brand from packages/brand");
}
