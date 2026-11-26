[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/aresma29/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/aresma29/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# ScribbleLedger — the household budget, hand-drawn

A household budget site that looks like the paper notebook a family actually keeps — sketchy hand-drawn borders, hachure-filled charts, handwritten notes in the margins — while every number is real and every control works.

The book belongs to one concrete family: **Keluarga Prasetyo of Semarang** — Andi (Trans Semarang bus driver, Rp 4.200.000/month), Sari (gorengan stall + catering, Rp 3.650.000/month), Dimas (2nd-year SMA) and Kirana (4th-grade SD). November 2026 income: Rp 7.850.000. Grocery prices are noted from Indomaret Gayamsari and Pasar Peterongan (November 2026); PLN and BPJS figures follow the official November 2026 tariffs.

## What works

Six routes, all reached from the top navigation:

- **Ringkasan (Overview)** — remaining money this month with an animated ticker, a hatched donut of where the money went, the latest notes, the family, and three months of income-vs-spending bars.
- **Amplop (Budget)** — eight envelope budgets. Spending per envelope is computed live from the transaction notes, so adding a note moves the bars. Over-budget envelopes are flagged in red pencil.
- **Catatan Belanja (Transactions)** — the full ledger, filterable by envelope. The form adds a note (date, kind, envelope, amount) and every balance, envelope bar, and summary updates at once; added notes can be removed.
- **Tagihan (Bills)** — eight recurring bills (house rent, PLN, IndiHome, two school fees, PDAM, BPJS, RT dues) with due dates, sources, and a working paid/unpaid toggle that recomputes the totals.
- **Kalkulator (Calculators)** — a savings-goal date planner (pick a goal, monthly saving, start date → finish month and date) and a “what-if I cut this” simulator (pick an envelope, slide the cut % → monthly/yearly saving, in rupiah and in kilograms of rice at the noted Rp 12.900/kg).
- **Target (Goals)** — four savings goals with progress bars; the +Rp 50.000 / +Rp 100.000 buttons record a contribution and move the bars and totals.

A month switcher (September / October / November 2026) recomputes everything: balances, envelopes, bills, and calculators.

## Design

- **Hand-drawn ledger aesthetic, hand-rolled**: uneven-radius sketchy borders, wobbly red underlines, diagonal hachure fills on SVG charts, warm lined-paper background. No chart library, no vendored drawing library — the sketchiness is plain CSS and SVG.
- **Quiet motion**: animated number tickers on money figures, a subtle shimmer on the hero total, gentle fade-in entrances. All motion is disabled under `prefers-reduced-motion`.
- **Discipline**: one palette (paper, pencil ink, red/blue/green pencil), system fonts only, SVG icons only, text contrast ≥ 4.5:1, visible focus states, responsive at 375 / 768 / 1024 / 1440.
- **Zero network**: no CDN, no external scripts, fonts, or images. All charts are hand-built SVG.

## Run it

```sh
# Serve the static site (any static server; Node 22 shown)
node --run serve 2>/dev/null || npx --yes serve app
# or simply open app/index.html in a browser
```

To build the submission output exactly as the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/app/, out/screenshots/, out/dossier.json
```

Requires Node 22+. No dependencies, no install step.

## Files

- `app/index.html` — page shell, navigation, month switcher
- `app/style.css` — the paper-and-pencil design system
- `app/data.js` — the Prasetyo family's three months of real bookkeeping
- `app/views.js` — one render function per route
- `app/charts.js` — hand-built hatched SVG donut and bars
- `app/main.js` — routing, forms, toggles, calculators
- `main.ts` — copies `app/` + `screenshots/` to `/output`, writes `dossier.json`
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

Screenshots in `screenshots/` are real captures of the running site (desktop overview, budget envelopes, calculators, and a 390×844 phone view), taken with headless Chromium.
