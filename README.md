# personal-website

David Im's personal website, https://dohyun.im. Next.js (App Router), fully prerendered, deployed on Vercel on every push to `main`.

## Editing the text
- Home: `content/home.md`
- My failures: `content/failures.md`
- A new post: create `content/posts/<slug>.md` and push. It appears in the list on the home page and at `/blog/<slug>`. With no published posts, the home page has no blog section.

```
---
title: Title
date: 2026-12-30
subtitle: One line under the title (optional)
cover: /images/cover.jpg (optional)
draft: true (optional, keeps the post off the site)
---
Body. Separate paragraphs with a blank line. Supports ## and ### headings, > quotes, - and 1. lists, ![alt](/images/x.jpg), [links](url), **bold**, *italic*.
```

Put images in `public/images/`.

## Linking a name
Write `{{Korea University}}` in any text and it becomes a dotted link that shows a picture on hover. Names, links and photo credits are in `lib/places.ts`; the pictures are in `public/images/scenes/`. Photo licenses are listed at `/images/scenes/credits.txt`.

## Side rail
Each `##` heading gets a dash, and the dash for the section being read is longer and darker. On the home page, `<!-- Label -->` above a paragraph gives it a dash.

## Local
`npm install`, then `npm run dev`.

## Fonts
The site uses ABC Diatype (Dinamo), a licensed font. Do not commit the font files. The build reads them from the Vercel env vars `FONT_DIATYPE_REGULAR` and `FONT_DIATYPE_MEDIUM` (base64 Latin WOFF2 subsets). Without them, the site uses system fonts.
