# Glass & Glow Generator

Tune a glassmorphism card with a live preview, then copy the CSS or Tailwind classes. Every setting lives in the URL, so any look can be shared as a link.

**Live:** https://tools.rajatweb.io · **Case study:** https://rajatweb.io/projects/glass-generator

![Screenshot](docs/screenshot.png)

## Features

- Live preview over four backdrops (aurora, mesh, shapes, grid with text) that show how blur and saturation behave
- Controls for blur, saturation, tint and its opacity, border, radius, shadow and an optional glow with a pulse
- Five presets: Frosted, Clear, Smoke, Neon, Aurora
- Copy-ready CSS (with `-webkit-` prefix and a reduced-motion guard) or Tailwind arbitrary-value classes
- Shareable URL state; light and dark themes; keyboard and screen-reader friendly controls

The preview renders the exact CSS shown in the code panel, so what you see is what you copy.

## Stack

- React 19 + TypeScript, built with Vite, no UI dependencies
- Vitest + Testing Library
- Hosted on Cloudflare Workers (static assets)

## Run it locally

```bash
nvm use            # Node 22
npm install
npm run dev
```

| Command             | What it does                    |
| ------------------- | ------------------------------- |
| `npm run dev`       | Start the dev server            |
| `npm run build`     | Typecheck and build to `dist/`  |
| `npm test`          | Run the tests once              |
| `npm run lint`      | Lint with ESLint                |
| `npm run typecheck` | Typecheck without building      |
| `npm run format`    | Format everything with Prettier |

## Architecture

- `src/lib/glass.ts` — the settings model, presets, and pure functions that turn settings into CSS, Tailwind classes and a query string (and back). Fully unit-tested.
- `src/lib/useUrlState.ts` — keeps settings and the chosen backdrop in sync with the URL.
- `src/App.tsx` — controls, preview and code panel. The preview injects `toCss(settings, '.preview__card')` into a `<style>` tag.

## Deploying

Hosted on Cloudflare Workers (static assets). `wrangler.jsonc` tells Wrangler to upload `dist/` and to serve `index.html` for unknown paths.

The repo is connected in the Cloudflare dashboard (Workers & Pages → Create → Import a repository) with:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Environment variable: `NODE_VERSION` = `22`

Every push to `main` deploys; other branches get preview URLs. CI on GitHub runs lint, format check, typecheck, tests and build on every pull request. Its deploy job stays off unless the repo variable `DEPLOY_FROM_ACTIONS` is `true` and the secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are set.

## Licence

MIT © Rajat Kumar
