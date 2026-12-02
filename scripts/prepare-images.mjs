// Prepares the portfolio images from one portrait photo.
//
//   node scripts/prepare-images.mjs --photo "C:/path/to/me.jpg" --name "Ana Lima" --role "Backend Developer" \
//        [--initials AL] [--bg "#f2f2f0"] [--ink "#151515"] [--accent "#ff9900"]
//
// Writes:
//   src/assets/photo.jpg   the portrait, at most 1600 px tall (Astro makes the smaller sizes)
//   public/og.jpg          1200×630 link preview: name and role on the page colors, photo on the right
//   public/favicon.svg     initials on the ink color, with an accent dot
//
// Uses sharp, which Astro already installs. Nothing leaves your computer.
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(resolve(root, 'package.json'));
const sharp = require('sharp');

const args = process.argv.slice(2);
const opt = (k, d) => {
  const i = args.indexOf(`--${k}`);
  return i >= 0 ? args[i + 1] : d;
};
const photo = opt('photo');
const name = opt('name');
if (!photo || !name) {
  console.error('Usage: node scripts/prepare-images.mjs --photo <file> --name "<Name>" [--role "<Role>"] [--initials XY] [--bg #hex] [--ink #hex] [--accent #hex]');
  process.exit(1);
}
const role = opt('role', '');
const bg = opt('bg', '#f2f2f0');
const ink = opt('ink', '#151515');
const accent = opt('accent', '#ff9900');
const initials = opt('initials', name.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase());
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// 1. Portrait
await sharp(photo).rotate().resize({ height: 1600, withoutEnlargement: true }).jpeg({ quality: 84, mozjpeg: true }).toFile(resolve(root, 'src/assets/photo.jpg'));

// 2. Link preview
const portrait = await sharp(photo).rotate().resize(420, 630, { fit: 'cover', position: 'attention' }).toBuffer();
const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${bg}"/>
  <text x="72" y="300" font-family="Arial, Helvetica, sans-serif" font-size="88" font-weight="300" letter-spacing="-3" fill="${ink}">${esc(name)}</text>
  <text x="76" y="372" font-family="Arial, Helvetica, sans-serif" font-size="38" fill="${ink}" fill-opacity="0.66">${esc(role)}</text>
  <rect x="76" y="420" width="64" height="6" fill="${accent}"/>
</svg>`;
await sharp(Buffer.from(card)).composite([{ input: portrait, left: 780, top: 0 }]).jpeg({ quality: 84 }).toFile(resolve(root, 'public/og.jpg'));

// 3. Favicon
writeFileSync(
  resolve(root, 'public/favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${ink}"/><text x="16" y="21.5" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="300" letter-spacing="-1" fill="${bg}">${esc(initials)}</text><circle cx="25.5" cy="7" r="2" fill="${accent}"/></svg>`,
);
console.log('Wrote src/assets/photo.jpg, public/og.jpg and public/favicon.svg');
