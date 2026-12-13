---
date: 2026-12-13
topic: forecast-graph
---

# Session: forecast-graph

## Ideas discussed

**User premise and topic request.** The user proposed directed links across forecast trees and asked how to ground them in evidence, physical constraints and human decisions.

```text
> [$adrian](/data/public/workspace/github/spark/.agents/my-skills/spark/skills/adrian/SKILL.md) improve how forecast be presented. The current forecast is like a tree structure. However, it should be much more complicated if we consider the inference from others forecast tree. So it will be a general graph structure. I think that makes more sense. Also, so the link between each node, or the edge between each node, is a causal relationship. So the edge has a direction, which means if this node happens, then what can happen next? Right? Or this is just my idea. So can you help me to do some research on how people do a future prediction in a rigorous way, using data, using, like to predict the future using the physics law, the business ambition, the political influence, a lot.
```

**Agent extrapolation, tested as a worked example.** Could cheaper freight help a lunar factory? The agent chose the [launch](../forecasts/reusable-launch-competition.md) and [lunar industry](../forecasts/lunar-expansion.md) forecasts because two competing effects meet at one decision. More flights could make an outpost easier to supply. Cheaper imported oxygen could also cost a local producer its first buyer. A commercial buyer could compare equivalent deliveries at the same tank and time, while a public sponsor might pay a premium for supply security.

**Observations and limits.** In the [launch evidence](../wiki/tech/orbital-launch-stage-reuse.md), 81 of 110 flights carried internal primary payloads. An outside customer still needs a compatible slot at a competitive price. The [procurement evidence](../wiki/society/state-funded-space-industry.md) showed the IM-5 option still unexercised on 30 September 2026. Bookings, funded orders and operating records answer different questions. The dashed freight arrow remains a hypothesis. Solid arrows identify the history behind each estimate. Direction and chronology alone cannot establish cause.

**Validation of the alternative route**

- The selected outlook keeps the 2031 utility miss and delay. On the alternative route the industry tree gives utility success 40% across histories. The separate 45% estimate conditions on recovered access. Given the 40% event, the 2036 split is 25% shared use with qualifying funding, 50% shared use without it and 25% shortfall.
- South Pole service logs must show at least two independently funded customer programmes using at least two utility types between them in each year of 2034–2036. A paying industrial buyer or public industrial programme must also fund a pilot rated for at least one tonne per year for the first outcome. A confirmed 2035 use miss means a shortfall even with funding. Missing decisive evidence leaves the fork unresolved.
- Both tests on this route give 40% × 25% = 10%. Conditional on that history, 60% operation by 2041 gives 6% of all histories on this route, leaving four percentage points for delay. Launch evidence closed on 2 December 2026 and industry evidence on 28 November. Assuming comparable populations, the 65% launch event overlaps the 10% route by 0–10 percentage points. A 6.5% overlap would require an independence assumption. Neither the effect of cheaper freight nor the probability of the whole timeline has been estimated.
- In the [polar power example](../wiki/tech/lunar-south-pole-industrial-power.md), a 40 kW load over 150 hours of darkness needs 6 MWh delivered, or 3 MWh from storage with 20 kW supplied continuously. These minima leave capacity and viability open. Operation still requires site works for repeated landings, pads and berms, nuclear or hybrid power of at least 40 kWe for 180 cumulative days and verified production of a tonne of lunar material, with power and output tested in the same twelve months.
- The methods draft used a hypothetical battery trial to separate observed differences from an intervention. The 82% and 58% observed rates and the two Brier scoring conventions (0.09 and 0.18) checked out. Equal 70% trial averages can conceal opposite effects within experience groups. Short forecasting tournaments cannot validate decades of lunar predictions.

## Decisions

**Step 1 scope approval was never sought.** This iteration predated the scope checkpoint. The agent selected a bilingual static example covering 2031–2041, a linked methods draft and a narrow reader repair conditional on reproduced navigation loss. The comparison follows the outlook and directory and remains readable as linked text without the image. The trees retain separate probability totals. The scope excluded automatic propagation, a network of all 21 trees, graph editing, spatial modelling, map selection restoration and changes to topic files, odds, criteria, dates, timeline choices or canon.

During Step 5 the user requested a future approval checkpoint.

> I want step 1 first sattle my idea then move forward after human approve. Add this into session and review by retro step.

**Step 5 result approval**

```text
> [$adrian](/data/public/workspace/github/spark/.agents/my-skills/spark/skills/adrian/SKILL.md) approve step 5
```

The user accepted the result with **R5 still failed**. R1–R4 and R6 passed. No rework, rescoring or human sector scores followed. All three graders gave clarity 4, fidelity 4, craft 4, accessibility 3, parity 4 and reuse 4 out of 5. Calibration was skipped because no forecast changed. Five tickets were planned and six completed, including a closing repair for hidden law headings. There were no prerequisite spin-offs or dropped requirements.

Chrome 159 reproduced lost Back focus on all eight scripted baseline trips. After repairs all 144 return trips restored the source link and all 408 fragment landings cleared the header, including 48 formerly hidden law headings. All 36 validation labels reached at least 8.04∶1 contrast. The two layouts fit around the 782 px switch. Both editions were checked at 1440 × 900 and 390 × 844 with local fonts, light and dark themes and native dark navigation. Physical phones, assistive technology and remote font swaps remain untested. The web and forecast checks passed on 120 pages and 115 forks. All 14 audited outcome pairs agreed across editions.

**Step 6 proposal decision**

> apply all proposals

- **P1 — Settle the idea with the user and require approval before Step 2** — applied. Future runs stop for explicit approval of the latest summary, including after revisions.
- **P2 — Keep independent reviewers isolated through grading** — applied. An agent listing revealed another audit after the first reader submitted the reading and audit. A fresh grader scored the saved work. The orchestrator now handles availability checks and replaces exposed reviewers for affected phases.
- **P3 — Test the reader route across inserted content** — applied. Check every changed landing, the route across the insertion and visible focus beyond delayed media.
- **P4 — Let iteration lint count unchecked boxes** — applied. Review the evidence for each pass, including both gate results.

Intent and standards reviews passed after repairs to reviewer permissions and ticket evidence requirements. The private Adrian changes were pushed through `f0632b2` after lint and 19 tests passed.

**Step 6 retro approval and request to close**

> approve step 6 and start working on step 7

## Entries created or changed

- [Forecasting and causal inference](../wiki/concepts/forecasting-and-causal-inference.md) and [Taiwan Traditional Chinese](../wiki-tw/concepts/forecasting-and-causal-inference.md) — one new concept draft covering reference cases, physical bounds, incentives, interventions, revision and scoring.
- [Forecast directory](../forecasts/index.md) and [Taiwan Traditional Chinese](../forecasts-tw/index.md) — added the 2031 shortcut, worked comparison, evidence links and revision signals. No forecast trees, forks or outcomes were added, revised or retired.
- [English diagram](../assets/media/forecast-graph/lunar-industry.svg) and [Taiwan Traditional Chinese diagram](../assets/media/forecast-graph/lunar-industry-tw.svg) — new wide and compact views of the proposed influence, conditional alternatives and operating test.
- [Reader navigation](../web/js/app.js) — ordinary links, fragments, stale request cancellation and history focus restoration. [Shared styles](../web/styles/base.css) — heading clearance, visible link focus, citations, badges and validation labels. No new rendering engine.
- [Forecast graph improvements](../adrian/improve/forecast-graph.md) — nine follow-ups. Reconciled [outlook](../adrian/improve/forecast-outlook.md) and [lunar delivery](../adrian/improve/lunar-polar-payload-delivery.md) work without closing partial fixes. Updated [lessons](../adrian/lessons.md) on subgroup comparisons, assumptions at first use and testing focus past late images.

## Open questions raised

- **R5 remains open under forecast-graph I1.** With a cold cache, hold the SVG response, follow the 2031 graph link, Tab past the fork and methods to 2027, then release the image without moving focus. The heading and first two links stayed stable, but the focused link shifted 830 px on desktop or 261 px on phones and left the viewport in 9 of 12 trials. Reserve responsive image space and repeat both widths and languages with and without scripts. I3 covers the jump from one to 18 Tabs between Wallops and Space events. The timeline gained one Tab in both editions and 30 px on English phones only.
- **Which evidence would support a causal effect?** I2 separates review requests, assignment and receipt, tests effects within experience groups and points to Hauenstein Table 4 for reversals. Estimating the chance of both 2036 tests passing given both 2031 events requires a joint model. The additional 21% recovery history leaves demand unclassified. I6 calls for identifying the 35% recovery transfer at first use. Applying the rate for all utility misses to the selected subset assumes comparable histories. The subset sensitivity spans 0–83.84% under the comparison assumptions and remains with lunar delivery I1.
- **What qualifies as operation?** Both fork questions require sintered pads. The English milestone also mentions stabilization. Stabilization alone remains undecided under I8.
- **Can readers recover every condition?** I4 covers omitted annual use in compact English and the narrower freight explanation in compact Chinese. I5 covers phone tables that obscure the outcome when both percentages are visible. I7 covers missing inspector cutoffs and shared explanations. I9 covers broken citation wrapping, navigation contrast and untranslated landmark names.
- **Deferred tooling issue, Step 4.** Three intermittent exits with status 143 interrupted a reduced-motion run, the preview server during keyboard trials and an inspector replay. The cause remains unknown. For separate tooling follow-up, start a fresh HTTP preview on port 9010, run the combined motion suites and run `bash /tmp/spark010/final/replay.sh` through inspector capture. The probes are temporary local files. Record the process that exits and the last completed stage. The original runs required splitting the suite, restarting the server and resuming `components.sh`, `sheets.sh` and `results.py` with saved route outputs. A fresh full replay later passed.
