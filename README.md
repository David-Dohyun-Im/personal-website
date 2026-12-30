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
The site uses Suisse Int'l (Swiss Typefaces), a licensed font. Do not commit the font files. The build reads them from the Vercel env vars `FONT_SUISSE_REGULAR` and `FONT_SUISSE_MEDIUM` (base64 Latin WOFF2 subsets). Without them, the site uses system fonts.
