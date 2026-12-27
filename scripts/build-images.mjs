import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const assets = fileURLToPath(new URL('../public/assets/', import.meta.url));
const photoPath = process.argv[2];

const monogram = Buffer.from(`<svg width="1100" height="1400" viewBox="0 0 1100 1400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="light" cx="50%" cy="43%" r="49%">
      <stop stop-color="#510b1b" stop-opacity=".9"/>
      <stop offset="1" stop-color="#260510" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="Q" x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#ffd6db"/>
      <stop offset=".41" stop-color="#ff6178"/>
      <stop offset=".71" stop-color="#a81131"/>
      <stop offset="1" stop-color="#3b0714"/>
    </linearGradient>
  </defs>
  <rect width="1100" height="1400" fill="url(#light)"/>
  <g fill="none" stroke="#ed355e">
    <circle cx="549" cy="639" r="400" stroke-opacity=".21" stroke-width="2"/>
    <circle cx="549" cy="639" r="358" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 17"/>
    <path d="M190 639h65m589 0h65M550 277v64m0 595v64" stroke-opacity=".55" stroke-width="2"/>
  </g>
  <path fill="url(#Q)" fill-rule="evenodd" d="M540 318c164 0 262 91 262 262v104c0 164-98 268-262 268S278 848 278 684V580c0-171 98-262 262-262Zm0 111c-87 0-132 55-132 151v104c0 101 45 157 132 157s132-56 132-157V580c0-96-45-151-132-151Z"/>
  <path d="m557 745 258 181-64 91-255-184Z" fill="url(#Q)"/>
</svg>`);

await mkdir(assets, { recursive: true });

const art = photoPath
  ? await sharp(path.resolve(photoPath)).rotate().resize({ width: 1100, height: 1400, fit: 'inside' }).png().toBuffer()
  : await sharp(monogram).png().toBuffer();

for (const width of [160, 420, 720, 1100]) {
  await sharp(art)
    .resize({ width })
    .webp({ quality: 78, alphaQuality: 75, effort: 5, smartSubsample: true })
    .toFile(path.join(assets, `portrait-${width}.webp`));
}

const shareArt = await sharp(art).resize({ width: 515, height: 630, fit: 'inside' }).png().toBuffer();
const shareText = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <text x="72" y="268" font-family="sans-serif" font-weight="900" font-size="71" fill="#f4f1ec">ABDUL QAYYUM</text>
  <text x="78" y="334" font-family="sans-serif" font-weight="700" font-size="24" fill="#ff3d5a" letter-spacing="12">THE SERIES</text>
  <text x="78" y="410" font-family="sans-serif" font-size="20" fill="#b7b2bd">AI &amp; Data Solutions Architect</text>
</svg>`);

await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([{ input: shareArt, gravity: 'southeast' }, { input: shareText }])
  .jpeg({ quality: 88 })
  .toFile(path.join(assets, 'og-image.jpg'));
