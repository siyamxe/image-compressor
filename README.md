# PNG Resizer

Free in-browser PNG resizer and compressor — resize and compress PNG files
with no uploads, no sign-up and no watermark, transparency preserved. Batch
process, convert formats (JPG/WebP supported), strip EXIF metadata, and
compare before/after, all on the visitor's device.

**Live URL:** https://pngresizer.online
(`site` in `astro.config.mjs`; worker name `png-resizer` in `wrangler.toml`)

## Stack

- [Astro](https://astro.build) 5 — static site, real multi-page routing
- [Tailwind CSS](https://tailwindcss.com) 3 via `@astrojs/tailwind`
- `@astrojs/sitemap` for `sitemap-index.xml`
- The compressor itself is vanilla client-side JS (Canvas API) in
  `src/components/Compressor.astro`; JSZip (CDN) powers Download All.
- Dark mode via Tailwind's `class` strategy + a pre-paint inline script.
- UI strings are translated with the built-in 6-language dictionary
  (en/es/fr/de/pt/hi) in `src/components/I18n.astro`; long-form page copy is
  English.

## Commands

| Command           | Action                                        |
| ----------------- | --------------------------------------------- |
| `npm install`     | Install dependencies                          |
| `npm run dev`     | Start the dev server at `localhost:4321`      |
| `npm run build`   | Build the production site to `dist/`          |
| `npm run preview` | Preview the production build locally          |

## Structure

```
public/            favicon.svg, robots.txt
src/
  layouts/         Layout.astro (head, meta, theme script, Header/Footer)
  components/      Header, Footer, Compressor (the tool), I18n
  pages/           index, guide, formats, faq, about, contact,
                   privacy-policy, terms, 404
  pages/tools/     resize-png, compress-png, compress-jpeg, compress-webp
```

## Deploy

Run `npm run build` and publish `dist/` to any static host, or deploy with
`npx wrangler deploy` (see `wrangler.toml`) to Cloudflare at pngresizer.online.
Every page
is a real directory with its own `index.html`, so clean URLs work out of the
box.
