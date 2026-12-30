# personal-website

A writing-first personal website. A dependency-free static site, deployed on Vercel.

## Writing a new post
Create `posts/<slug>.md` and push. It deploys automatically to `/blog/<slug>`.

```
---
title: Title
date: 2026-12-30
subtitle: One line under the title (optional)
cover: /images/cover.jpg (optional, shown 2:1)
---
Body. Separate paragraphs with a blank line. Supports ## and ### headings, > quotes, - lists, ![alt](/images/x.jpg), [links](url), **bold**, *italic*.
```

Put images in `images/`.

## Local build
`node build.mjs` → `dist/`

## Fonts
Headings use Instrument Serif and blog posts use Asta Sans (both Google Fonts, OFL). Other text uses the system sans-serif. Do not commit licensed font files.
