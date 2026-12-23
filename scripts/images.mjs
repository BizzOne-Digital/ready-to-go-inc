// Converts photos from image-drop/ into web-ready files in public/images/.
// Usage: drop files named like the list below (any of .jpg .jpeg .png .webp .avif), then run: npm run images
// A labelled placeholder is written only where no image exists yet.
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const TARGETS = {
  "hero-home": [2400, 1350],
  "about-chauffeur": [1600, 1067],
  "fleet-sedan": [1600, 1000],
  "fleet-suv": [1600, 1000],
  "fleet-sprinter": [1600, 1000],
  "fleet-limousine": [1600, 1000],
  "service-corporate": [1200, 800],
  "service-airport": [1200, 800],
  "service-night": [1200, 800],
  "service-wedding": [1200, 800],
  "cta-skyline": [2400, 800],
  "hero-fleet": [2400, 1000],
  "hero-contact": [2400, 1000],
  "interior-sedan": [1600, 1000],
  "interior-suv": [1600, 1000],
  "interior-sprinter": [1600, 1000],
  "interior-limousine": [1600, 1000],
  "detail-sedan": [1600, 1000],
  "detail-suv": [1600, 1000],
  "detail-sprinter": [1600, 1000],
  "detail-limousine": [1600, 1000],
};

const DROP = "image-drop";
const OUT = path.join("public", "images");
mkdirSync(DROP, { recursive: true });
mkdirSync(OUT, { recursive: true });

const sources = new Map();
for (const file of readdirSync(DROP)) {
  const { name, ext } = path.parse(file);
  if (!/^\.(jpe?g|png|webp|avif)$/i.test(ext)) continue;
  const key = name.toLowerCase();
  if (TARGETS[key]) sources.set(key, path.join(DROP, file));
  else console.warn(`! ${file}: name is not in the list, skipped`);
}

function placeholder(name, w, h) {
  const x = w >= 2400 ? w * 0.72 : w / 2;
  const s = Math.round(h / 28);
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><radialGradient id="g" cx="${x / w}" cy="0.45" r="0.6"><stop offset="0" stop-color="#3a342b"/><stop offset="1" stop-color="#121110"/></radialGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <text x="${x}" y="${h / 2}" text-anchor="middle" font-family="Georgia, serif" font-size="${s * 1.5}" fill="#D4B078">${name}</text>
    <text x="${x}" y="${h / 2 + s * 1.8}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${s * 0.8}" fill="#A3A3A3">Placeholder ${w} x ${h}</text>
  </svg>`);
}

const jpeg = { quality: 82, mozjpeg: true };
let real = 0;
const missing = [];

await Promise.all(
  Object.entries(TARGETS).map(async ([name, [w, h]]) => {
    const out = path.join(OUT, `${name}.jpg`);
    const source = sources.get(name);
    if (source) {
      const meta = await sharp(source).metadata();
      if (meta.width < w || meta.height < h)
        console.warn(`! ${name}: source is ${meta.width}x${meta.height}, smaller than ${w}x${h}; it may look soft`);
      await sharp(source).rotate().resize(w, h, { fit: "cover" }).jpeg(jpeg).toFile(out);
      real++;
    } else if (!existsSync(out)) {
      await sharp(placeholder(name, w, h)).jpeg(jpeg).toFile(out);
      missing.push(name);
    }
  }),
);

// Social sharing image is cropped from the homepage hero.
await sharp(path.join(OUT, "hero-home.jpg")).resize(1200, 630, { fit: "cover", position: "right" }).jpeg(jpeg).toFile(path.join(OUT, "og.jpg"));

console.log(`${real} image(s) processed from ${DROP}/.`);
if (missing.length) console.log(`Placeholders created for: ${missing.join(", ")}`);
