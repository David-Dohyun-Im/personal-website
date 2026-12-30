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

## Linking a name
On the home page and My failures, write `{{Korea University}}` and it becomes a dotted link that shows a picture on hover. Names, links and photo credits are in `places.mjs`; the pictures are in `images/scenes/`. Photo licenses are listed at `/images/scenes/credits.txt`.

## Side rail
On long pages, each `##` heading gets a dash in the side rail, and the dash for the section being read is highlighted. Posts get one when they have two or more headings; the blog list gets one per year once there is more than one year.

## Local build
`node build.mjs` → `dist/`

## Fonts
The site uses ABC Diatype (Dinamo), a licensed font. Do not commit the font files. The build reads them from the Vercel env vars `FONT_DIATYPE_REGULAR` and `FONT_DIATYPE_MEDIUM` (base64 Latin WOFF2 subsets). Without them, the site uses system fonts.
