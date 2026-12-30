# personal-website

A writing-first personal website. A dependency-free static site, deployed on Vercel.

## Writing a new post
Create `posts/<slug>.md` and push. It deploys automatically to `/blog/<slug>`.

```
---
title: Title
date: 2026-12-30
---
Body. Separate paragraphs with a blank line. Supports ## headings, [links](url), **bold**, *italic*.
```

## Local build
`node build.mjs` → `dist/`

## Fonts
ABC Diatype (Dinamo) is a licensed font. Do not commit the font files. The build reads them from the Vercel env vars `FONT_DIATYPE_REGULAR` and `FONT_DIATYPE_MEDIUM` (base64 WOFF2). Without them, the site uses system fonts.
