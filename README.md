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
Headings use Instrument Serif (Google Fonts, OFL). Body text uses the system sans-serif. Do not commit licensed font files.
