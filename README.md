[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/somitowo007-cell/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/somitowo007-cell/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# DapurLedger — Household Budget Planner

A household budget planner for Indonesian families, in rupiah. Dashboard
with income/spent/remaining cards, a spending donut and a 50/30/20 rule
check; a budget plan page with editable planned amounts per category and
live progress bars; a transactions page with add/filter/delete; and a
savings-goals page with progress trackers. Everything persists in
localStorage, so the budget survives reloads — no account, no network.

Preloaded with a realistic sample: a two-income Jakarta household,
November 2026. Static files under `app/`, no build step. `main.ts` hands
the entry in: it copies `app/` and `screenshots/` to `/output` and writes
`dossier.json` with the vendored make.fun library.
