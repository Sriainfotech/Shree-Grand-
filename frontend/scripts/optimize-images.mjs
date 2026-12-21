// Generates responsive WebP variants of every photo in public/images into
// public/images/opt/<name>-<width>.webp. Originals are untouched (they stay
// as the <img src> fallback). Re-run after adding/replacing a photo:
//   node scripts/optimize-images.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = "public/images";
const OUT = "public/images/opt";
const WIDTHS = [480, 768, 1080, 1600];
fs.mkdirSync(OUT, { recursive: true });

let before = 0;
let after = 0;
for (const file of fs.readdirSync(SRC)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const name = path.parse(file).name;
  const input = path.join(SRC, file);
  before += fs.statSync(input).size;
  const { width } = await sharp(input).metadata();
  // Never upscale: use real widths up to the original, plus the original width itself.
  const sizes = [...new Set([...WIDTHS.filter((w) => w < width), width])];
  for (const w of sizes) {
    const out = path.join(OUT, `${name}-${w}.webp`);
    await sharp(input).resize({ width: w }).webp({ quality: 74, effort: 5 }).toFile(out);
    after += fs.statSync(out).size;
  }
  console.log(name, sizes.join(","));
}
console.log(`originals ${(before / 1024).toFixed(0)} KB -> all webp variants ${(after / 1024).toFixed(0)} KB`);

// Manifest the app reads (src/lib/img.ts) to build srcset strings.
const manifest = {};
for (const f of fs.readdirSync(OUT)) {
  const m = f.match(/^(.*)-(\d+)\.webp$/);
  if (m) (manifest[m[1]] ??= []).push(Number(m[2]));
}
for (const k of Object.keys(manifest)) manifest[k].sort((a, b) => a - b);
fs.writeFileSync("src/data/image-widths.json", JSON.stringify(manifest, null, 1) + "\n");

// Brand logos: the originals (public/logo.png 2.2 MB, public/img/logo/logo.png
// 700 KB) are far larger than their on-screen size, so ship small WebP copies.
const logos = [
  ["public/logo.png", "public/logo-240.webp", 240],
  ["public/logo.png", "public/logo-480.webp", 480],
  ["public/img/logo/logo.png", "public/img/logo/logo-400.webp", 400],
];
for (const [input, output, w] of logos) {
  await sharp(input).resize({ width: w }).webp({ quality: 85, alphaQuality: 90, effort: 6 }).toFile(output);
  console.log(output, (fs.statSync(output).size / 1024).toFixed(0), "KB");
}
