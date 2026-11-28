/**
 * Builds the BexyTV icons and the social share image from the owner's logo.
 *
 *   npm run assets
 *
 * Outputs: src/app/icon.svg, src/app/apple-icon.png, src/app/favicon.ico,
 * public/brand/bexytv-icon-{192,512}.png, public/og/bexytv-share.png
 */
import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = { ink: '#07080d', panel: '#0a0e13', cyan: '#00d5f1', sky: '#6ee7ff', violet: '#a78bfa', pink: '#f472b6', white: '#f5f5f5', muted: '#9aa1b3' };

const logo = await readFile(out('public/brand/bexytv-logo.svg'), 'utf8');
/** The "B" glyph path from the logo (bbox ≈ x 98–210, y 111–257). */
const bPath = logo.match(/<path d="(M98[^"]+)"/)[1];

/** App icon: the logo's TV frame with its B, on a dark tile. */
const iconSvg = (size = 64, { rounded = true } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${rounded ? 14 : 0}" fill="${C.ink}"/>
  <rect x="9" y="11" width="46" height="36" rx="7" fill="${C.panel}" stroke="${C.cyan}" stroke-width="3"/>
  <path d="M32 47v5M24 53h16" stroke="${C.cyan}" stroke-width="3" stroke-linecap="round"/>
  <g transform="translate(4.3 -4.1) scale(0.18)"><path d="${bPath}" fill="${C.white}"/></g>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const ogBackground = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="o1" cx="0.12" cy="0.1" r="0.6"><stop offset="0" stop-color="#1e3a8a" stop-opacity="0.75"/><stop offset="1" stop-color="${C.ink}" stop-opacity="0"/></radialGradient>
    <radialGradient id="o2" cx="0.9" cy="0.55" r="0.55"><stop offset="0" stop-color="#7c3aed" stop-opacity="0.55"/><stop offset="1" stop-color="${C.ink}" stop-opacity="0"/></radialGradient>
    <linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="${C.sky}"/><stop offset="0.6" stop-color="${C.violet}"/><stop offset="1" stop-color="${C.pink}"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="${C.ink}"/>
  <rect width="1200" height="630" fill="url(#o1)"/>
  <rect width="1200" height="630" fill="url(#o2)"/>
  <text x="64" y="268" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="700" fill="${C.white}">Live TV, sport</text>
  <text x="64" y="334" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="700" fill="url(#t)">&amp; movies in 4K</text>
  <text x="64" y="398" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="${C.muted}">50,000+ channels</text>
  <text x="64" y="432" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="${C.muted}">200,000+ movies &amp; series</text>
  <text x="64" y="466" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="${C.muted}">USA · Canada · Europe</text>
  <rect x="64" y="500" width="236" height="56" rx="28" fill="url(#t)"/>
  <text x="182" y="536" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="${C.ink}">Plans from $35</text>
  <text x="1136" y="590" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="${C.muted}">bexytv.tv</text>
</svg>`;

async function main() {
  await mkdir(out('public/brand'), { recursive: true });
  await mkdir(out('public/og'), { recursive: true });

  await writeFile(out('src/app/icon.svg'), iconSvg(64));
  for (const s of [192, 512]) await sharp(Buffer.from(iconSvg(s))).png().toFile(out(`public/brand/bexytv-icon-${s}.png`));
  await sharp(Buffer.from(iconSvg(180, { rounded: false }))).png().toFile(out('src/app/apple-icon.png'));
  const icoPngs = await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await sharp(Buffer.from(iconSvg(size))).png().toBuffer() })));
  await writeFile(out('src/app/favicon.ico'), pngToIco(icoPngs));

  const logoPng = await sharp(Buffer.from(logo)).resize({ height: 120 }).png().toBuffer();
  const devices = await sharp(out('public/images/hero/bexytv-screens.webp')).resize({ width: 600 }).png().toBuffer();
  await sharp(Buffer.from(ogBackground))
    .composite([
      { input: logoPng, left: 64, top: 64 },
      { input: devices, left: 560, top: 170 },
    ])
    .png({ compressionLevel: 9 })
    .toFile(out('public/og/bexytv-share.png'));
  console.log('Brand assets written.');
}

main();
