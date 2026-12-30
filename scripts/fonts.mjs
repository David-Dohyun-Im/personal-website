// ABC Diatype (Dinamo) is licensed: never commit the font files to this public repo.
// The Latin WOFF2 subsets live in Vercel env vars (base64) and are written here at build time.
import { mkdirSync, writeFileSync } from 'node:fs';
for (const w of ['regular', 'medium']) {
  const data = process.env['FONT_DIATYPE_' + w.toUpperCase()];
  if (!data) { console.warn(`FONT_DIATYPE_${w.toUpperCase()} is not set: falling back to system fonts`); continue; }
  mkdirSync('public/fonts', { recursive: true });
  writeFileSync(`public/fonts/diatype-${w}.woff2`, Buffer.from(data, 'base64'));
}
