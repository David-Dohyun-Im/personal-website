# personal-website

David Im's personal website, https://dohyun.im. Next.js (App Router), fully prerendered, deployed on Vercel on every push to `main`.

## Editing the text
- Home: `content/home.md`
- My failures: `content/failures.md`
- Thoughts: create `content/posts/<slug>.md` and push. It appears at `/thoughts` and `/thoughts/<slug>` (format below)
- Moments: put photos in `public/images/moments/` and add `![Caption](/images/moments/x.jpg)` to `content/moments.md`, one per paragraph
- Music: put files in `public/music/` and add `![Title](/music/x.mp3)` to `content/music.md`, one per paragraph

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
The three tabs are in `components/Rail.tsx`.

## Local
`npm install`, then `npm run dev`.

## Fonts
The site uses ABC Diatype (Dinamo), a licensed font. Do not commit the font files. The build reads them from the Vercel env vars `FONT_DIATYPE_REGULAR` and `FONT_DIATYPE_MEDIUM` (base64 Latin WOFF2 subsets). Without them, the site uses system fonts.
