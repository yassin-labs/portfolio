/**
 * Renders the raster brand assets (favicon PNG, Apple touch icon, Open Graph image) from the
 * same mark used on the site. Run with `pnpm assets`; the outputs are committed to /public.
 */
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const root = resolve(import.meta.dirname, '..');
const fontPath = resolve(
  root,
  'node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2',
);

const mark = (size: number) => `
<svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#a5abff"/><stop offset="1" stop-color="#5359ee"/></linearGradient></defs>
  <rect width="64" height="64" rx="15" fill="#10121c"/>
  <rect x="1" y="1" width="62" height="62" rx="14" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="2"/>
  <path d="M18 17 L32 34 L46 17 M32 34 V50" fill="none" stroke="url(#g)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="18" cy="17" r="4" fill="#10121c" stroke="#a5abff" stroke-width="3"/>
  <circle cx="46" cy="17" r="4" fill="#10121c" stroke="#a5abff" stroke-width="3"/>
  <circle cx="32" cy="50" r="4" fill="#10121c" stroke="#a5abff" stroke-width="3"/>
</svg>`;

const og = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: 'GeistLocal'; src: url('${pathToFileURL(fontPath).href}'); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; background: #0a0b10; color: #eceef6; font-family: 'GeistLocal', sans-serif; position: relative; overflow: hidden; }
.glow { position: absolute; inset: 0; background: radial-gradient(720px 360px at 18% -4%, rgba(99,102,241,.28), transparent 70%); }
.grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px); background-size: 40px 40px; mask-image: radial-gradient(ellipse at 80% 100%, #000 10%, transparent 65%); }
.wrap { position: relative; padding: 76px 84px; height: 100%; display: flex; flex-direction: column; justify-content: space-between; }
.brand { display: flex; align-items: center; gap: 20px; font-size: 34px; font-weight: 600; letter-spacing: -.01em; }
.brand span { color: #a6acc2; font-weight: 400; }
h1 { font-size: 82px; font-weight: 600; letter-spacing: -.03em; line-height: 1.05; }
p { margin-top: 22px; font-size: 38px; color: #8e95ff; font-weight: 500; }
.meta { font-size: 26px; color: #8c92aa; }
</style></head><body><div class="glow"></div><div class="grid"></div>
<div class="wrap">
  <div class="brand">${mark(64)}<div>Yassin <span>Labs</span></div></div>
  <div><h1>Yassin Mechergui</h1><p>AI Integration &amp; Software Development</p></div>
  <div class="meta">Dortmund, Germany</div>
</div></body></html>`;

const dir = await mkdtemp(join(tmpdir(), 'yl-assets-'));
const browser = await chromium.launch();

async function render(
  html: string,
  width: number,
  height: number,
  out: string,
  transparent = false,
) {
  const file = join(dir, `${out.replace(/[^a-z0-9]/gi, '_')}.html`);
  await writeFile(file, html);
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(file).href);
  await page.evaluate('document.fonts.ready');
  await page.screenshot({ path: resolve(root, 'public', out), omitBackground: transparent });
  await page.close();
  console.log('wrote public/' + out);
}

const iconPage = (size: number) =>
  `<!doctype html><body style="margin:0;background:transparent">${mark(size)}</body>`;

await render(og, 1200, 630, 'og-image.png');
await render(iconPage(180), 180, 180, 'apple-touch-icon.png');
await render(iconPage(32), 32, 32, 'favicon-32.png', true);
await browser.close();
// Sanity check: files exist and are PNGs.
for (const f of ['og-image.png', 'apple-touch-icon.png', 'favicon-32.png']) {
  const buf = await readFile(resolve(root, 'public', f));
  if (buf.subarray(1, 4).toString() !== 'PNG') throw new Error(`${f} is not a PNG`);
}
