---
date: 2026-12-12
topic: lunar-polar-payload-delivery
---

# Session: lunar-polar-payload-delivery

## Ideas discussed

- **User premise.** Revisit Adrian 002 to improve how readers understand lunar polar deliveries.
- **Agent extrapolation, verified against the forecast.** Adrian 008 used six hypothetical cases to explain how cargo and service count. By 31 December 2027 the test requires at least two successful uncrewed soft landings at or south of 80°S since 2026, at least 500 kg of payload and a working relay or navigation service at year-end. Griffin carrying FLIP alone falls short by one landing and 20 kg. Adding IM-4 gives **480 + 79 = 559 kg**. That pair passes with service and misses during a confirmed total outage.
- **Agent extrapolation, verified.** Only a confirmed miss triggers the 31 December 2029 retest. Landings and cargo carry forward. A late IM-4 can complete the pair, or restored service alone can qualify the earlier deliveries. Either route fails without service at the second deadline.

The [mission records](../wiki/tech/lunar-landing-and-relay-missions.md#delivery-survey-and-survival-checks) distinguish FLIP’s design mass and IM-4’s planned cargo from actual deliveries. Verify coordinates, count each accepted payload once and check dated service records. If evidence cannot settle a fork at assessment, both outcomes stay unresolved.

## Decisions

The user chose the Presentation track and the earlier lunar topic.

> `[$adrian](/data/public/workspace/github/spark/.agents/my-skills/spark/skills/adrian/SKILL.md) improve presentation.`

> 002-lunar-polar-payload-delivery

All four planned tickets closed. Three scorers passed R1–R4 on first review. An independent English reader identified all six decisions. The 58 seconds from dispatch to recording included setup. Checks covered eight Chrome views across both languages, themes and device sizes, 20 intermediate views and four complete text fallbacks with images and scripts blocked. All 78 tables, six maps and eight inspector selections matched the baseline. All seven sensitivity rows reproduced. The automated checks passed for 118 pages and 115 forks.

The [ledger](../adrian/ledger.tsv) records medians of 4/5/4/4/5/4 for clarity, fidelity, craft, accessibility, parity and reuse. The user approved the result without scores.

> `[$adrian](/data/public/workspace/github/spark/.agents/my-skills/spark/skills/adrian/SKILL.md) approve`

### Retrospective

The user accepted P1–P4.

> Apply all proposals.

The comparison with Machine led to P5–P12 and a request to keep the script inside the private skill. Its CLI and tests now share the skill’s `scripts/` directory.

> ``How can we improve [$adrian](/data/public/workspace/github/spark/.agents/my-skills/spark/skills/adrian/SKILL.md) from `../machine/.agents/skills/adrian/`?``

> apply all recommended improvements

> `Please place the adrian script under [$adrian](/data/public/workspace/github/spark/.agents/my-skills/spark/skills/adrian/SKILL.md)`

A second comparison led to P13–P15.

> ``What can we learn from `../machine/.agents/skills/adrian/` to improve [$adrian](/data/public/workspace/github/spark/.agents/my-skills/spark/skills/adrian/SKILL.md) ?``

> Do we have complain system for agent?

> `Yes, apply these into [$adrian](/data/public/workspace/github/spark/.agents/my-skills/spark/skills/adrian/SKILL.md)`

| Proposal | Title | Final status |
|---|---|---|
| P1 | Measure access to the next result | applied |
| P2 | Preserve unfinished work when a topic changes tracks | applied |
| P3 | Time the first reading separately | applied |
| P4 | Keep one Presentation spec outline | applied |
| P5 | Protect the reviewed plan | applied |
| P6 | Challenge the selected spec before surveying | applied |
| P7 | Account for every review and repair | applied |
| P8 | Check the plan from the implementer's seat | applied |
| P9 | Review all skill changes before closing | applied |
| P10 | Reconcile shared fixes across topics | applied |
| P11 | Reuse an unchanged forecast check | applied |
| P12 | Revise a failed build approach without weakening the target | applied |
| P13 | Collect workflow complaints from every role | applied |
| P14 | Classify complaints by where the obstacle arose | applied |
| P15 | Account for every complaint before cleanup | applied |

The user approved the retrospective.

> `[$adrian](/data/public/workspace/github/spark/.agents/my-skills/spark/skills/adrian/SKILL.md) approve`

Independent standards and intent reviews passed for the private changes from `fb97588` through `9df3644`. The final repairs protected examples inside Markdown lists, excluded sample proposals from open work and forced a fresh check when build records were ambiguous. All 19 tests and three lints passed. The new early reviews await a qualifying plan.

## Entries created or changed

- Updated the worked example in [Lunar expansion](../forecasts/lunar-expansion.md#access-results-and-sensitivity) and [its Taiwan edition](../forecasts-tw/lunar-expansion.md#運輸達標結果與敏感度). Added [English](../assets/media/lunar-expansion/polar-access.svg) and [Taiwan Traditional Chinese](../assets/media/lunar-expansion/polar-access-tw.svg) diagrams with localized descriptions, scale captions and selectable prose.
- The pending, low-confidence forecast retains **31%** on time, **66%** recovery given a miss and **45.5%** for the full recovery path. The central calculation gives 66.40% and 46.05% for the latter two. No wiki entry, canon, forecast tree, fork, outcome, resolution or `web/` component or engine changed. Calibration was skipped.
- Updated the [lunar proposals](../adrian/improve/lunar-polar-payload-delivery.md), [Mars proposals](../adrian/improve/mars-relay-resilience.md) and [lessons](../adrian/lessons.md). A calibration test on a copy selected the revised 35% and 65% pair. Mars I7 retains the discrepancy between 134 snapshots before revision and 138 after. Explanations appeared on all ten relay selections per edition, closing Mars I8.

## Open questions raised

No new worldbuilding question arose. The example draws on I2 and I4. All five [research proposals](../adrian/improve/lunar-polar-payload-delivery.md#research) remain open, covering the 2036 transfer assumption, site and manifest checks, vehicle eligibility, survival through lunar darkness, shared provider risks, service verification and comparison groups.

[Presentation I6–I10](../adrian/improve/lunar-polar-payload-delivery.md#presentation) cover the remaining reader issues.

- **I6 and I10** — Some wording mentions only relay. All eight inspector selections omitted the 3 December 2026 evidence cutoff.
- **I7** — A delayed diagram moved the caption and table 764 px on desktop and 243 px on phones. Direct visits to the recovery fork never requested the image, leaving that effect unknown.
- **I8** — The estimates moved 1,174–1,409 px farther down. Tab worked from the example. The route from page top remains untested and the sticky header hid the linked wiki heading.
- **I9** — At 660 px article width, row text shrank from 20.25 to 13.64 px and notes measured 11.06 px. Compact labels rely on prose for eligibility. Both diagrams need manual synchronization.

### Deferred verification issue

At 17:51 UTC two deliberate mismatches escaped both checks. Reproduce in separate disposable copies of [the translated lunar forecast](../forecasts-tw/lunar-expansion.md). In one, change only the 2027 fork’s `證據截點` date. In the other, change only the 2028 fork’s parent from `south-pole-access-2027` to `no-south-pole-access-2027`. From each Spark root run `python3 web/check.py` and `python3 .agents/skills/adrian/scripts/adrian.py check-forecasts`.

Both commands passed both mutations. The checker skips parent and cutoff comparisons. Its parser missed 85 inherited paths and all 115 cutoffs in the Taiwan edition. An independent comparison recognizing `前置路徑` and `證據截點` in memory confirmed that **all 115 actual forks agreed on both fields**. Automated detection remains a separate tooling task.

### Workflow follow-up

The retrospective covered eight earlier notes and eight complaints. P2 and P10 preserved unfinished work, P5 and P11 addressed plan and evidence checks, and the lessons cover map data before initialization, delayed requests and responsive type. The 15 px scrollbar needed no further action because measurements used the layout viewport. Two temporary helper errors each cost one retry and warranted no lasting change.

At 18:01 UTC three orchestration and handoff reports traced to one early review request. Under P9 both reviewers rechecked the final diff (`fbf9555f` replacing `5dddc7a5`) and the orchestrator repeated the tests, lints and forecast check. Two reviewers separately reread truncated output. At close a third tooling incident omitted 1,189 tokens from the combined records, requiring one focused reread of the lunar proposals. All three follow the [lesson on reviewing large diffs](../adrian/lessons.md).

One verification retry at close confirmed the mission link against the rendered heading. Only the temporary check retained the comma in “Delivery, survey and survival checks”, so the link needed no change.
