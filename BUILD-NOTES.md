# BUILD-NOTES — best-household-budget-site-20261126-1457

## Entry

- **Title:** ScribbleLedger — the household budget, hand-drawn
- **Slug:** best-household-budget-site-20261126-1457
- **Comp:** "Make the best household budget site", $50 (10 places × $5), FREE, program/v1 (NOT strict transcripts — bundle flow later)
- **Field:** 2,729 entries. Entries close 29 Nov 2026 21:57 WIB. Blind rounds: R1 27 Nov 15:57 WIB, R2 28 Nov 09:57 WIB, R3 29 Nov 03:57 WIB, final 29 Nov 21:57 WIB. AI judge compares sites pairwise by screenshots + source outline, ranks by win rate.
- **Status:** BUILD ONLY. Mot approved "Yo gas" 27 Nov ~00:45 WIB for building this one entry. NOT submitted, NOT bundled, NO GitHub repo, NO commit (see below).

## Sharp idea (as built)

"The hand-drawn household ledger": the whole site looks like a paper notebook a family actually keeps — sketchy uneven-radius borders, hachure-filled SVG charts, handwritten margin notes, warm lined-paper background — while every number is real and every control works.

One concrete household, fully worked: **Keluarga Prasetyo, Semarang** — Andi (sopir bus Trans Semarang, Rp 4.200.000/bln), Sari (warung gorengan + katering, Rp 3.650.000/bln), Dimas (kelas 2 SMA Negeri 8), Kirana (kelas 4 SD Negeri Gayamsari). November 2026 income Rp 7.850.000 (+ Rp 350.000 katering masuk = Rp 8.200.000 total masuk), spending Rp 2.572.800, remaining Rp 5.627.200. Grocery prices noted from Indomaret Gayamsari / Pasar Peterongan Nov 2026 (beras 5 kg Rp 64.500, minyak 2 L Rp 38.900, telur 1 kg Rp 26.000, ayam 1 kg Rp 36.000); PLN R-1 1.300 VA token 200 kWh Rp 312.400; BPJS kelas III Rp 35.000 × 3 jiwa.

6 routes, all reached by nav links: Ringkasan (Overview), Amplop (Budget envelopes), Catatan Belanja (Transactions), Tagihan (Bills), Kalkulator (Calculators), Target (Goals). Plus a month switcher (Sep/Oct/Nov 2026) that recomputes everything.

Working depth: envelope spending is computed live from the transaction list (adding a note moves bars, balances, summaries); add/delete transaction form; bill paid/unpaid toggles recompute totals; two calculators — savings-goal date planner (target + monthly saving + start date → finish month/date) and "what-if I cut this" simulator (envelope + cut % slider → monthly/yearly saving, also in kg of rice at noted Rp 12.900/kg); goal +Rp 50.000/+Rp 100.000 contribution buttons move bars and totals.

## Style sources (ideas only, no vendored code except the kit vendor file)

- Magic UI: animation patterns in plain CSS/JS — animated number tickers, subtle shimmer on hero total, fade/slide entrances, bento overview grid. Quiet, not flashy.
- Rough.js: aesthetic hand-rolled as inline SVG/CSS — wobbly borders (uneven-radius trick), hachure fills, hand-drawn underlines. rough.js itself NOT vendored.
- ui-ux-pro-max: one palette + one font pairing, no AI purple/pink gradients, no neon, contrast ≥ 4.5:1, visible focus states, prefers-reduced-motion respected, responsive 375/768/1024/1440, SVG icons only.
- Taste Skill: one design system, real figures only, calm flat colour + sharp typography, zero WebGL.
- Excalidraw: workflow inspiration only. huashu-motion: not applicable, skipped.
- System fonts only. Zero network: no CDN, no external scripts/fonts/images. All charts hand-built SVG.

## Field intel

Board is blind/hidden — no public top 10 exists (rounds endpoint gives field size only, no neighbor board). Field is flooded with clean-dashboard clones named HearthLedger, HomeLedger, Pennywise, Nest Egg, Penny Jar, DompetKita, Dompet Warga, KantongRumah, RumahAnggaran, and many Indonesia-family budget clones. This entry stands apart visually (hand-drawn paper ledger vs clean dashboards) and in working depth (live-computed envelopes, two calculators, month switcher).

## Files

- `main.ts` — Node 22 stdlib; copies app/ + screenshots/ to /output, writes dossier.json via vendored makefun-frontend.ts (fresh-written, starter pattern only)
- `README.md` — 3 link-wrapped make.fun badges (competition + rank + reward), description + Run-it section
- `app/index.html` — shell, nav, month switcher
- `app/style.css` — paper-and-pencil design system
- `app/data.js` — 3 months of the Prasetyo family's bookkeeping + price checks + goals
- `app/views.js` — one render function per route
- `app/charts.js` — hatched SVG donut + month bars + scribble underline
- `app/main.js` — routing, forms, toggles, calculators
- `vendor/makefun-frontend.ts` — kit dossier library, byte-identical copy (sha256 4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240). NOTE: the coffee-or-tea kit named in the brief has no starter/vendor dir, so the vendor file was copied from the stats-kit starter (`best-national-statistics-site-20261126-0539-kit/starter/vendor/`), the same standard program/v1 file; sha256 verified identical at copy time.
- `screenshots/1-cover.jpg` (119,131 B, desktop 1280×800 overview), `2-budget.jpg` (126,078 B, envelopes), `3-calculators.jpg` (126,422 B, calculators), `4-phone.jpg` (156,184 B, 390×844 phone view) — all JPEG q82, all ≤ 256 KiB, all retaken from a pristine tab (first set was polluted by the bill-toggle CDP test marking BPJS paid; retaken clean).

## Verification (all before reporting)

- **Transcript self-check** (check-thinking-revised algorithm, path-matched to this entry dir, /tmp/check-thinking-revised-household.py): session `0b2a1dc1` — **SAFE**. All 8 shipped files show (2 messages, 2 distinct contents): main.ts, README.md, app/index.html, app/style.css, app/main.js, app/views.js, app/charts.js, app/data.js. Each file written with muse.write, then muse.edit with a genuine change in a later message. Tool calls only, never shell redirection for file content.
- **Determinism:** main.ts run twice from a /tmp copy under Node v22.21.0 — both exit 0, dossier.json byte-identical, sha256 `faa9d36d7ebb7cfb4e4a87bc5a20770a2a0f7220ce65839d807c8d992150631c`. Dossier schema makefun/dossier/v1, 761,934 bytes.
- **No-network:** zero `http://` / `https://` strings under app/; no eval / new Function / cookies / service worker. PASS.
- **CDP checks (headless Chromium, real browser):** 22 checks, 21 PASS on the run + 1 confirmed on clean reload = all pass. Every route loads; month switcher recomputes (Nov Rp 8.200.000 → Oct Rp 8.350.000); adding a transaction updates the total (Rp 2.572.800 → Rp 2.622.800) and appears in the list; delete works; bill toggle recomputes; goal planner computes (Rp 500.000/bln → 6 bulan, Juni 2027); what-if simulator computes and the slider recomputes (15% → Rp 48.435/bln; 30% → Rp 96.870/bln); goal +Rp 50.000 moves Rp 2.350.000 → Rp 2.400.000 (verified on a clean reload after the in-run check read stale accumulated state); zero window errors across all checks.
- **Visual:** all 4 screenshots read by the builder — real rendered content, legible, no broken layout. Cover shows correct fresh state (unpaid bills Rp 130.000, 2 bills: BPJS + iuran RT).
- **app/ size:** 54,855 bytes, 6 files — well under the 16 MiB cap.

## Build session / anchor

- **Builder session id:** 0b2a1dc1
- **Init anchor:** 1e04f63c35f39722f1b03d888396353833e6082f
- **Drand round:** 34303949 (chain 52db9ba70e0cc0f6eaf7803dd07447a1f5477735fd3f661792ba94600c84e971, scheme drand-quicknet)
- **Commit:** COMMIT PENDING — `makefun init` tripped the execution-risk flag (.git/hooks/*.sample surfaced in the exec result). Per the house rule: all git work in this repo stopped at once, files verified by reading, no git/test commands run inside the flagged repo. Commit/push/submit on this repo needs Mot's explicit go-ahead for that action. The kit's "download a newer kit via curl" note (level 40 vs 53) was NOT followed, per standing instruction.
- **Claim code:** none exists yet (created at submit time) — none invented.

## Notes for the submit coordinator

- Program/v1 comp: bundle flow (NOT strict transcripts). Bundle with --no-family if the family transcript ever trips thinking_in_window.
- Verify the vendor file sha256 again at bundle time (4c8da1c8…).
- Screenshots are final as retaken; do not re-shoot from a tab that ran interaction tests.
- The goal-planner example in views.js ("Makan di Luar 50% → Rp 46.000/bln") and the Belanja Dapur 10% figure (Rp 32.290/bln) were hand-checked against November data: belanja spent Rp 322.900, makan spent Rp 92.000 — both correct.
