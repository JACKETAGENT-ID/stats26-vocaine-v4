[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/stats26-vocaine-v4/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/stats26-vocaine-v4/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# CaribStats — The Caribbean in Numbers

A national statistics site for [make.fun's best national statistics site bounty](https://make.fun/c/best-national-statistics-site-20261126-0539): population, GDP, GDP per capita, growth, life expectancy, urban share and unemployment for **14 Caribbean nations**, every figure traced to the World Bank's World Development Indicators for 2023 — with an honest audit note wherever the World Bank publishes nothing.

## What it does

- **Countries** (`#/`): a hero strip with regional totals, four headline findings, then search and sort across all 14 country cards.
- **Country profile** (`#/country/GUY`): key facts, a 2019–2023 GDP-per-capita trend chart, every indicator with its Caribbean rank, source and year, plus a short note on what makes the country stand out.
- **Compare** (`#/compare`): pick 2–3 countries, switch between seven indicators, see grouped bars plus a full table where the best value in each row is highlighted.
- **Rankings** (`#/rankings`): all 14 nations ordered on any indicator, with a Top 8 bar chart; countries with no published figure are listed below, never ranked.
- **Sources & methods** (`#/sources`): the indicator definitions, the exact World Bank indicator codes, and a table of everything that is missing — and why it stays missing instead of being estimated.

## The numbers

All figures were fetched from the World Bank WDI API on 28 November 2026 and stored in `app/data.js`. Highlights from the 2023 data:

- **Guyana** grew **+33.8%** in 2023; its GDP per capita more than tripled since 2019 ($6,406 → $20,474) on offshore oil.
- **Dominican Republic** is the largest economy at **$120.46 bn** — over four times the next largest.
- **Bahamas** is richest per person at **$38,232**; **Haiti** is lowest at **$1,682**.
- **Cuba** has the longest life expectancy (**78.1 years**) — and no GDP figure published after 2020, so its GDP is shown as "not reported", not guessed.
- **St. Vincent and the Grenadines** grew fastest among the small islands (+5.3%) but also carries the highest unemployment (18.4%).

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

The site is plain static files under `app/` — no build step, no network requests, no framework. `main.ts` hands it in: it copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## Layout

- `app/index.html` — page shell, header, footer
- `app/style.css` — all styling (deep sea + coral on sand)
- `app/data.js` — the dataset: 14 countries × 7 indicators, with sources, years and trend series
- `app/charts.js` — hand-drawn SVG charts (ranked bars, trend line)
- `app/views.js` — page renderers for the five routes
- `app/main.js` — hash router
- `screenshots/` — real browser renders of the site (cover first)
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
