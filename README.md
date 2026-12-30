# personal-website

David Im's personal website, https://dohyun.im. Next.js (App Router), fully prerendered, deployed on Vercel on every push to `main`.

## Editing the text
- Home: `content/home.md`
- My failures: `content/failures.md`
- Thoughts: create `content/posts/<slug>.md` and push. It appears at `/thoughts` and `/thoughts/<slug>` (format below)
- Sume: `content/sume.md`
- Moments: put photos in `public/images/moments/` and list them in `content/moments.json` (file, width, height, alt). A video is an `.mp4` there, with its first frame next to it as a `.webp` of the same name. Strip location data first: the repo is public

```
---
title: Title
date: 2026-12-30
subtitle: One line under the title (optional)
cover: /images/cover.jpg (optional)
draft: true (optional, keeps the post off the site)
---
Body. Separate paragraphs with a blank line. Supports ## and ### headings, > quotes, - and 1. lists, `---` lines, ![alt](/images/x.jpg), [links](url), **bold**, *italic*.
```

Put images in `public/images/`. A line with `[[name]]` puts in a drawing from `lib/figures.tsx`.

## Linking a name
Write `{{Korea University}}` in any text and it becomes a dotted link that shows a picture on hover. Names, links and photo credits are in `lib/places.ts`; the pictures are in `public/images/scenes/`. Investors on the Sume page have a `bio` there instead, shown as a card. Photo licenses are listed at `/images/scenes/credits.txt`.

## Side rail
The tabs are in `components/Rail.tsx`.

## Local
`npm install`, then `npm run dev`.

## Fonts
The site uses ABC Diatype (Dinamo), a licensed font. Do not commit the font files. The build reads them from the Vercel env vars `FONT_DIATYPE_REGULAR` and `FONT_DIATYPE_MEDIUM` (base64 Latin WOFF2 subsets). Without them, the site uses system fonts.
