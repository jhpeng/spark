# Forecast outlook improvements

- **Previous iteration:** 005-forecast-outlook
- **Presentation medians** — Clarity (Cl) 4, scientific fidelity (F) 5, design craft (Cr) 4, interaction and accessibility (A) 3, bilingual parity (P) 4, reusability (L) 5. Interaction and accessibility scored lowest at 3/5.
- **Human review** — `approve`. All five requirements passed. The reviewer gave no sector scores or change requests. No survey items were deferred. Calibration was skipped because no forecast estimates changed.

### I1 — Put the explanation within reach of the selected branch

After Enter, the metrics, reasoning and fork link were offscreen at both 390 and 1440 px. Reaching the link took 78 Tabs from `funded-early`, 20 from `mars-partner-relay`, 10 from `no-mars-partner-relay` and 56 from `later-mars-moon-cargo-returned`. Chrome exposed focus alone. Give the selected button an accessible state and an immediate keyboard route to a named inspector and back. Test branch changes and reset in both languages with real keystrokes. Check screen-reader announcements too, since only Chrome’s accessibility tree was inspected. **Sectors** A, Cl, L. **Size** 2 tickets.

### I2 — Land on the requested year with or without scripts

The 2036 and 2041 outlook links open maps that foreground other milestones. On a script-free phone the relay landing shows 2051 odds, with the 2036 table 16,606 px below it in English. The service landing starts with 2031. In [English](../../forecasts/index.md) and [Taiwan Traditional Chinese](../../forecasts-tw/index.md), add direct links to the [2036 relay fork](../../forecasts/international-space-exploration.md) and the [2041 early-use delivery fork](../../forecasts/sovereign-orbital-connectivity.md) alongside the map links. Open each interactive map at the corresponding event. Verify the 75% / 25% split and the 80% conditional / 48% path pair from the links. **Sectors** Cl, A, P. **Size** 2 tickets.

### I3 — Restore focus when readers return to a selected map

Iteration 010-forecast-graph changed `web/js/app.js` to preserve the page during same-document history traversal. Select `later-mars-moon-cargo-returned` in the [English crew map](../../forecasts/crewed-exploration-to-mars.md) or [Taiwan Traditional Chinese map](../../forecasts-tw/crewed-exploration-to-mars.md). Activate the inspector's fork link or Earth-return assessment and go Back. In Chrome 159 at 390 and 1440 px, all eight trips kept the inspector text and scroll position. All eight left focus on the page body. Focus the destination heading and restore the exact visible inspector link on return. Verify sibling switches, reset and multiple maps on one page in both languages. **Sectors** A, Cl, L. **Size** 1–2 tickets.

### I4 — Name the delivery condition in the English 2041 outlook

The [English outlook](../../forecasts/index.md) labels 16.8% as recovery and 4% as continued delay. As in the [Taiwan edition](../../forecasts-tw/index.md), specify that both shares also require accepted delivery in 2037–2041. Check `funded-recovered` (24% × 70% = 16.8%) and `funded-still-delayed` (16% × 25% = 4%) against the [calculation](../../forecasts/sovereign-orbital-connectivity.md#what-changes-after-a-delay). Preserve the early path’s 48% and the 68.8% total. **Sectors** Cl, P, F. **Size** 1 ticket.

### I5 — Keep table names and outcome labels visible

Three [directory tables](../../forecasts/index.md#what-the-new-branches-imply-through-2051) share one region name and lack table names. At 390 px horizontal scrolling separates some odds from their outcomes. Give each table and scroll region a distinct localized caption or label for decisions, partner relay or events. Keep the outcome alongside its odds while scrolling. Verify names in the accessibility tree and keyboard scrolling in both themes and languages. **Sectors** A, Cr, Cl. **Size** 1–2 tickets.

### I6 — Make sources easy to find in long explanations

Inspector text spans screens and strips citation links, though all 20 tested links worked at the original forks. The parser recognizes the shared Earth-return assessment only when its link stands alone after a table. Group reasons, checks and sources under clear headings. Preserve validated Markdown links in the inspector and support an explicit assessment link alongside prose. Test all 14 crew outcomes per edition, ordinary citations and unrelated links to prevent assigning a source to the wrong fork. **Sectors** Cl, Cr, F, L. **Size** 2 tickets.
