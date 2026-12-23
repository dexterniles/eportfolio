// Builds public/og.png, the 1200×630 preview card shown when the site link is shared.
// Re-run after changing your name or program, or to feature a different model:  npm run og
// Uses headless Chromium, like `npm run covers`.
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { site } from '../src/site.config.ts';

// Any transparent cover render works here.
const FEATURED = 'src/content/projects/images/arbor-press.png';

const data = (path, type) => `data:${type};base64,${readFileSync(path).toString('base64')}`;
const font = data('node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2', 'font/woff2');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<!doctype html><style>
  @font-face { font-family: Figtree; src: url(${font}); font-weight: 300 900; }
  body { margin: 0; width: 1200px; height: 630px; background: #eef1f1; color: #14201f; font-family: Figtree; position: relative; overflow: hidden; }
  div { position: absolute; left: 80px; top: 50%; transform: translateY(-50%); width: 500px; }
  h1 { margin: 0; font-size: 92px; font-weight: 600; line-height: 1; letter-spacing: -0.035em; }
  p { margin: 28px 0 0; font-size: 32px; line-height: 1.35; color: #52605f; }
  img { position: absolute; right: -150px; top: 15px; height: 600px; }
</style>
<div><h1>${esc(site.name)}</h1><p>${site.program.split(' · ').map(esc).join('<br>')}</p></div>
<img src="${data(FEATURED, 'image/png')}">`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og.png' });
await browser.close();
console.log('Wrote public/og.png');
