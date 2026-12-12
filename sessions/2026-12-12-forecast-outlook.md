---
date: 2026-12-12
topic: forecast-outlook
---

# Session: forecast-outlook

## Ideas discussed

- **User premise.** Combine year navigation with explanations of forecast odds so readers can follow a date to the evidence behind a branch.
- **Agent extrapolation, verified.** The [2041 European service example](../forecasts/sovereign-orbital-connectivity.md#what-changes-after-a-delay) shows why three percentages can answer different questions. Given civil use by 2031, the chance of accepted delivery in 2037–2041 is **80%**. The chance of both events is **48%** (60% × 80%). Deliveries after recovery or continued delay add 16.8 and 4 percentage points, bringing the total across all histories to **68.8%**.
- **Agent extrapolation, verified.** Readers can share the reasoning for a question while comparing opposite outcomes. Both [2036 Mars relay outcomes](../forecasts/international-space-exploration.md) retain the 2031 checks on orbiter lifetime, replacements and signed allocations. Across 21 maps per language, shared paragraphs filled 92 gaps, individual explanations filled eight and links to one crew assessment filled 14. All 250 outcomes per edition now have a reason or a reference.

## Decisions

For Adrian 005, the user requested a presentation improvement and picked both A (explanations) and B (year navigation). Search stayed outside the scope.

> `[$adrian](/data/public/workspace/github/spark/.agents/my-skills/spark/skills/adrian/SKILL.md) improve how content be presented.`

> Can we do A, B together?

All five requirements passed the first scoring round. Checks covered 115 forks, 118 pages and 15 tests. At 390 px, the sampled pages fit in both languages and themes. A sixth ticket corrected a test that required a fixed gap after scrolling. All 112 repeat jumps left the full heading visible. The user approved the result without separate scores.

> approve

The user accepted the first four changes to Adrian.

> Apply all proposals.

The Elephant–Goldfish comparison led to three further changes, P5–P7.

> `Can you look into elephant-goldfish model to see if we can learn from it to improve [$adrian](/data/public/workspace/github/spark/.agents/my-skills/spark/skills/adrian/SKILL.md) ?`

> `Can you apply three improvements you recommend on [$adrian](/data/public/workspace/github/spark/.agents/my-skills/spark/skills/adrian/SKILL.md) ?`

| Proposal | Title | Final status |
|---|---|---|
| P1 | Define success at the reader's destination | applied |
| P2 | Check what each probability label counts | applied |
| P3 | Point design tickets to the private registry and roadmap | applied |
| P4 | Keep Presentation evaluation focused on the three reviewer roles | applied |
| P5 | Give scorer A an unaided first reading | applied |
| P6 | Define fresh dispatch and disclose limits | applied |
| P7 | Check older improvements before offering them | applied |

The user approved the retrospective after all seven changes reached the private skills repository.

> approve step 6

## Entries created or changed

- [Forecast outlook](../forecasts/index.md) · [Taiwan edition](../forecasts-tw/index.md) — linked seven periods and the 13-topic directory, then explained the three 2041 figures together.
- [Crewed exploration](../forecasts/crewed-exploration-to-mars.md) · [Taiwan edition](../forecasts-tw/crewed-exploration-to-mars.md) — linked seven forks per edition to the shared Earth-return assessment.
- `web/build.py` and the new `web/test_forecast.py` — extracted reasons and review signals from each fork’s own Markdown, restored three approximation signs and added regression tests.
- `web/js/forecast-tree.js`, `web/i18n/en.json` and `web/i18n/zh-tw.json` — distinguished shared reasoning, individual reasons and review signals in the map inspector.
- `web/templates/forecast-map.html` and `web/styles/base.css` — hid inactive maps, kept keyboard focus visible and confined horizontal scrolling to wide tables.

No wiki entries, canon, forecast estimates, tree structure or media assets changed. Calibration was skipped.

## Open questions raised

The [six reader follow-ups](../adrian/improve/forecast-outlook.md) cover the remaining presentation issues.

- How can keyboard and screen-reader users reach an explanation immediately and recover their selection on Back? One source link took 78 Tab presses to reach.
- Can links open the requested event directly, even without scripts, and keep citations accessible in long explanations?
- How can tables keep labels beside their odds while scrolling? Can the English 2041 text make the delivery condition as explicit as the Taiwan edition does?
