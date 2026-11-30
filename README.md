# UPP website

The website of [UnifiedPortProject](https://github.com/LeLiamn/UnifiedPortProject): one launcher
for native PC ports of preserved games.

Static site built with [Astro](https://astro.build). No tracking, no client framework: a few
lines of inline JS for the theme toggle and the mobile menu.

## Develop

```
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/
```

## Content

| What | Where |
|---|---|
| Version, download and repo links, game list | `src/site.ts` |
| Pages (overview, games, guide, developers, changelog, legal) | `src/pages/` |
| Launcher screenshots (from `docs/guide/images` of the main repo) | `src/assets/screens/` |
| Colours, typography, shared components | `src/styles/global.css`, `src/components/` |

A new release: bump `version` / `releaseDate` in `src/site.ts` and add an entry to
`src/pages/changelog.astro`. A new game: add it to `games` in `src/site.ts`.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`
(enable *Settings > Pages > Source: GitHub Actions*). For another host, build with
`SITE=https://your.domain BASE=/ npm run build` and upload `dist/`.

## Ground rules

Like the launcher, this site never hosts or links to game files.
