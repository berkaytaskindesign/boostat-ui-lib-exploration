# Boostat UI Library Comparison Prototype

Compare **Untitled UI** vs **Hero UI** using the same Prompts and Project Analysis screens.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and choose a demo.

## Demos

| Demo | URL | Library |
|------|-----|---------|
| Landing | `/` | Neutral (no UI kit) |
| Demo 1 | `/untitled/` | Untitled UI (React Aria + Tailwind v4 theme) |
| Demo 2 | `/hero/` | HeroUI v3 (`@heroui/react`) |

## Screens

Both demos share identical content and logic:

1. **Prompts** — table with Created Date as the last column, search, pagination, row selection
2. **Project Analysis** — metrics, score/position charts, distribution charts with hover tooltips

Inter is used across all demos. Each demo loads its own CSS bundle to prevent style leakage.

## Build

```bash
npm run build
npm run preview
```

## Deploy (Vercel)

1. Push this repo to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Use the defaults: **Framework Preset: Vite**, **Build Command:** `npm run build`, **Output Directory:** `dist`.
4. Deploy. `vercel.json` includes rewrites so `/hero/*` and `/untitled/*` client routes work.

Live URLs after deploy:

- Landing: `https://<your-project>.vercel.app/`
- Untitled UI: `https://<your-project>.vercel.app/untitled/`
- Hero UI: `https://<your-project>.vercel.app/hero/`
