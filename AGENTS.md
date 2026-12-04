# AGENTS.md

## Dev server

- Start the dev server in the background: `npm run dev` runs `astro dev`.
  Use `astro dev --background` style workflows where supported: start it,
  note the local URL (default http://localhost:4321), and check its status /
  logs rather than blocking on a foreground process.
- Do not rely on a foreground `npm run dev` wrapper staying alive; verify the
  server with a status check or by fetching the local URL.

## Build

- `npm run build` outputs the static site to `dist/` — one directory per
  page (real multi-page routing, no hash router).
- `npm run preview` serves the production build locally.
