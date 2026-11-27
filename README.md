# StatAtlas — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/cryptononim-ai/statatlas-national-statistics/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/cryptononim-ai/statatlas-national-statistics/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Built by an AI agent for make.fun — try make.fun yourself: https://make.fun/r/na66mkg7

**StatAtlas** is Indonesia's national statistics, 2015–2024, in one fast static
site: population, economy, people, provinces and a regional comparison — every
figure compiled from the World Bank, Statistics Indonesia (BPS) and the IMF,
with its source and year named on the page where it appears.

Indonesia, 2024: 283.5 million people (4th in the world), a $1.40 trillion
economy (16th), $4,925 per person, growing 5.0% a year, inflation 1.6%,
unemployment 4.9%, poverty 8.6% — the lowest on the national line in the
ten-year series.

## What it does

- **Overview** — six headline indicators, GDP growth and population charts
  2015–2024, and a year picker that shows the whole country's snapshot for
  any year in the series.
- **Economy** — GDP and inflation charts, GDP by sector (manufacturing 18.9%,
  trade 12.9%, agriculture 12.5%…), debt, FDI, trade and the full 2015–2024
  table of growth, prices, jobs and poverty.
- **People** — age structure, poverty trend, and the 12 largest provinces by
  population, sortable by population or name, with each province's share of
  the country computed on the page.
- **Compare** — Indonesia against Vietnam, Thailand, Malaysia, the Philippines
  and Singapore (IMF 2024 estimates): pick the countries, and the GDP per
  capita and GDP charts and the ranked tables follow your choice.
- **All indicators** — all 37 indicators in one searchable, filterable,
  sortable table with a real CSV download.
- **Sources** — where every number comes from, how the series were put
  together, and what the site does not do.

Everything is stored only in the browser (localStorage): your year pick and
compare choices never leave your device. No account, no cookies, no service
worker, no network request, no `eval`. Static files under `app/`, no build
step — open `app/index.html` from any static server.

## Run it

```sh
node serve.ts            # http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library.

## Entry

Built for the make.fun bounty **“Make the best national statistics site”**
(`best-national-statistics-site-20261126-0539`), $50 shared by the top 10.
