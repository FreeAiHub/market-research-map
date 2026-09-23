# market-research-map: a dashboard that lays out an affiliate-niche plan across countries

Single-page React dashboard for comparing affiliate niches by country: search volume, cost
per click, expected click-through rate and the affiliate programmes that pay in each market.
The rows are a plan someone can read and argue with, not measured campaign results.

## Status

Front end builds and runs on local data. No README existed before this one. Only two
commits, both 2026-03-22.

## What works

- Vite + React 19 + TypeScript single-page app. Confirmation: `package.json`,
  `client/src/main.tsx`, `vite.config.ts`.
- Six JSON files hold all content, and the page imports them directly. Confirmation:
  `client/src/pages/Home.tsx` (imports `@/data/*.json`), `client/src/data/market-map.json`,
  `keywords.json`, `offers.json`, `seasons.json`, `stats.json`, `status.json`.
- `market-map.json` has 10 niche-and-country rows, `keywords.json` has 20 queries across four
  niches, `offers.json` carries payout notes per niche and country.
- Express server serves the built app and falls back to `index.html` for client routes.
  Confirmation: `server/index.ts`.
- Netlify build config, pnpm 10 on Node 20, publish directory `dist/public`.
  Confirmation: `netlify.toml`.
- Type check and formatting scripts. Confirmation: `package.json` (`check`: `tsc --noEmit`,
  `format`: `prettier --write .`).
- `wouter@3.7.1` is patched from `patches/wouter@3.7.1.patch`. Confirmation: `package.json`
  field `pnpm.patchedDependencies`.

## Quick start

```bash
git clone https://github.com/FreeAiHub/market-research-map.git
cd market-research-map
pnpm install
pnpm dev            # Vite dev server
pnpm check          # tsc --noEmit
pnpm build          # vite build + esbuild for the server
pnpm start          # node dist/index.js, serves dist/public
```

Confirmed against `package.json` scripts. The lockfile is `pnpm-lock.yaml`, so use pnpm.

## How it is put together

```
client/src/data/*.json      six files, hand-edited
        │
        ▼
client/src/pages/Home.tsx   imports the JSON, renders sections
client/src/App.tsx          wouter: "/" → Home, everything else → NotFound
client/src/components/ui/*  53 shadcn/radix components
        │
        ▼
vite build ──► dist/public
        │
        ▼
server/index.ts (express)   static files + SPA fallback for every route
```

Read path only: nothing writes to a database or calls an API. Editing the plan means editing
`client/src/data/*.json`.

## What the data is

`stats.json` holds budget and target figures ($10K monthly Ad Grants budget, $45K monthly
ceiling across ten accounts, 13% best CTR). These are the plan the dashboard is built to
track, not results recorded from a live account.

`status.json` is the honest part of the repository: it marks components ready or pending and
notes what is still missing, for example that GA4/UTM tracking is structured but not deployed
to a live account, and that the paid test waits on offer research.

## What is not here yet

- The Google Maps component is a reference file, not a used view. `client/src/components/Map.tsx`
  is documentation for wiring a map, and no page renders it with the niche data.
- No API key is committed, and nothing reads one for Maps. `@types/google.maps` is present in
  devDependencies only.
- `vitest` is listed in devDependencies, but there are no test files and no test script.
- Numbers in `market-map.json`, `keywords.json` and `stats.json` come from manual research.
  The repository records no source, date or export for them.
- The map covers four niches and five markets. Any row outside those is not in the data.
- An Umami analytics snippet in `client/index.html` reads `VITE_ANALYTICS_ENDPOINT` and
  `VITE_ANALYTICS_WEBSITE_ID`; neither variable is documented in a `.env.example` here.
- `package.json` names the project `novagrant-dashboard` while the repository is
  `market-research-map`. The banner reads "NovaGrant — Ad Grants Command Center"
  (`client/index.html`).

## License

MIT, declared in `package.json`. No `LICENSE` file is committed.
