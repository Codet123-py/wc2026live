# World Cup 2026 — Live Dashboard

A live FIFA World Cup 2026 dashboard: group standings, a live scorecard,
fixture browser, AI-generated news feed, and an AI match predictor.
Built with React + Vite, deployable to Vercel.

## What's inside

```
.
├── api/
│   ├── news.js        ← serverless function: live news (Anthropic + web search)
│   └── predict.js      ← serverless function: AI match prediction (Anthropic)
├── src/
│   ├── App.jsx          ← the entire UI
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── .env.example
```

## Data sources

| Feature                | Source                                                              | Key required                  |
|-------------------------|----------------------------------------------------------------------|--------------------------------|
| Live scores             | [TheSportsDB](https://www.thesportsdb.com/free_sports_api) free API  | None — public test key `"3"` is hard-coded in `App.jsx` |
| Group standings          | Static, verified data baked into `App.jsx`                          | —                              |
| Live news feed           | Anthropic API + web search, via `/api/news`                         | **Yes** — `ANTHROPIC_API_KEY`  |
| AI match predictor       | Anthropic API, via `/api/predict`                                   | **Yes** — `ANTHROPIC_API_KEY`  |
| Ads                      | Google AdSense (`ca-pub-9387445023303588`)                          | Needs a real ad-unit slot ID   |

The Anthropic calls run through serverless functions in `/api` so your API
key stays on the server and is never shipped to the browser.

## Local development

```bash
npm install
cp .env.example .env.local   # then paste your real ANTHROPIC_API_KEY
npm run dev
```

`vite dev` will serve the frontend; to test the `/api` functions locally too,
use the Vercel CLI instead:

```bash
npm i -g vercel
vercel dev
```

## Deploy to Vercel

1. Push this folder to a GitHub repo (or run `vercel` directly from this folder).
2. Import the repo in the [Vercel dashboard](https://vercel.com/new), or run:
   ```bash
   vercel
   ```
3. In **Project Settings → Environment Variables**, add:
   ```
   ANTHROPIC_API_KEY = sk-ant-...
   ```
4. Redeploy (`vercel --prod`). Vercel auto-detects the Vite framework and
   the `/api` functions — no extra config needed beyond the env var.

## AdSense

The publisher ID `ca-pub-9387445023303588` is already wired in
(`useAdSense()` in `App.jsx` injects the script tag). To actually serve
ads you also need an **ad-unit slot ID** from your AdSense dashboard —
open `App.jsx`, find:

```js
const ADSENSE_SLOT = "XXXXXXXXXX"; // ← add your ad-unit slot ID here
```

and replace the placeholder. AdSense also requires your deployed domain
to be added and verified in your AdSense account before ads will render.

## Updating match data

Fixture results, standings, and the news/scorers fallback content all
live as plain JS objects near the top of `src/App.jsx` (`RESULTS`,
`TODAY`, `UPCOMING`, `STND`). Edit them directly as the tournament
progresses — there's no database or CMS involved.
