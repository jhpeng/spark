# Forecast graph improvements

- **Previous iteration:** 010-forecast-graph
- **Presentation medians** — Clarity (Cl) 4, scientific fidelity (F) 4, design craft (Cr) 4, interaction and accessibility (A) 3, bilingual parity (P) 4, reuse (L) 4. Interaction and accessibility scored lowest at 3/5.
- **Human review** — `approve step 5`. No human sector scores. R1–R4 and R6 passed. R5 remains failed. No survey items were deferred. Forecasts were unchanged, so calibration was skipped.

### I1 — Keep the focused 2027 link visible while the graph loads (R5)

In the [English](../../forecasts/index.md) and [Taiwan Traditional Chinese](../../forecasts-tw/index.md) directories, the first two graph links held still. The next link moved down 830 px on desktop and 261 px on phones, leaving the viewport in 9 of 12 trials. Have `web/build.py` reserve responsive space from the local SVG viewBox (358 × 282 for both lunar industry diagrams). Share the sizing work with `lunar-polar-payload-delivery#I7` and verify each diagram separately.

With a cold cache, hold the SVG response. Follow the 2031 graph shortcut, then Tab past the 2036 fork and methods to the 2027 miss. Confirm the request began. Release it without scrolling or refocusing. Check that the focused link stays fully visible and the caption and following text stay put. Repeat at 1440 and 390 px in both languages, with scripts in both themes and without scripts in dark mode. Check blocked images, Tab to 2029 and Back. **Sectors** A, Cr, L. **Size** 2 tickets.

### I2 — Test review effects separately by crew experience

The [battery trial](../../wiki/concepts/forecasting-and-causal-inference.md#causal-inference) and [its translation](../../wiki-tw/concepts/forecasting-and-causal-inference.md#因果推論) assume equal pass rates within each experience group. With equal group sizes, 90% and 50% without assignment versus 80% and 60% with assignment average 70% in both arms. The group effects are −10 and +10 percentage points. Distinguish who requests, is assigned and receives a review. Define the average assignment effect, compare arms separately within each group and explain what evidence supports the new crew's 50% estimate. In both tournament discussions cite Hauenstein Table 4 for the effect reversals and retain Table 1 for sample sizes. **Sectors** F, Cl, L. **Size** 1 ticket.

### I3 — Let keyboard readers skip the comparison

From the last Wallops directory link to the Space events table, the new comparison increased the trip from one Tab to 18 in both languages. Add a localized shortcut before the comparison that reaches the events heading with the table next in the Tab order. Keep the graph reachable in sequence. Test both routes with and without scripts, including Back and sticky header clearance. Recheck the timeline from 2031 to Mars samples, now 13 Tabs instead of 12 and 30 px longer on English phones. **Sectors** A, Cl, L. **Size** 1 ticket.

### I4 — Give all four diagram layouts the same conditions

The compact [English SVG](../../assets/media/forecast-graph/lunar-industry.svg) omits annual use. The compact [Chinese SVG](../../assets/media/forecast-graph/lunar-industry-tw.svg) limits the freight effect to use, though pilot funding could also change. Make both keys name both tests, annual use in 2034–2036 and qualifying funding. Point readers to the adjacent thresholds and the 2041 site, power and output checks. Compare both layouts against the source forks in each edition, including the dashed influence, solid history and 25/50/25 split. Add a repeatable check for drift in numbers, arrow endpoints and conditions across all four layouts. Inspect at 781, 782 and 783 px of embedded width and with images blocked. **Sectors** Cl, F, P, L. **Size** 2 tickets.

### I5 — Show the outcome and both probabilities together on phones

At the 2036 lunar fork, four Right presses reveal the full `services-and-demand-2036` label and 25% conditional probability at 390 px. Six reveal 10% path probability too but crop the label. Keep the label associated with both values as the table scrolls. Contain wide tables on the [polar power page](../../wiki/tech/lunar-south-pole-industrial-power.md) and [its translation](../../wiki-tw/tech/lunar-south-pole-industrial-power.md), where overflow reached 267 and 93 px. Test keyboard access to all columns, visible focus and Back in both themes and editions. Coordinate with `forecast-outlook#I5` for the directory tables. **Sectors** A, Cr, Cl. **Size** 2 tickets.

### I6 — Explain the 35% assumption when readers first see it

Both 2036 outlooks give 35% recovery before the graph explains that the rate covers all 2031 utility misses. At first use, identify its application to the narrower 2029 recovery history as an assumption. Link to the comparison and keep the 45% conditional utility estimate distinct from 40% across histories. Check that a reader who skips the graph can explain why the outlook selects delay. The numerical sensitivity and downstream forecast work remain under `lunar-polar-payload-delivery#I1`. **Sectors** Cl, F, P. **Size** 1 ticket.

### I7 — Show dates and reasons for the selected outcome

All 14 audited map outcomes per edition lacked a distinct evidence cutoff. Extend the date check in `lunar-polar-payload-delivery#I10` to the launch and industry forks, including `two-operators` and `services-and-demand-2036`. In the [2031 lunar fork](../../forecasts/lunar-expansion.md#2031-a-utility-attracts-funded-users-after-polar-landings-recover), the two `late-access-*` outcomes show one shared Argonaut paragraph. Distinguish shared evidence from reasons for each estimate and revision signals such as independent appropriations and commissioning. Compare both inspectors with their source Markdown and retain links to the full forks. **Sectors** Cl, F, L. **Size** 2 tickets.

### I8 — Align the landing pad criteria for 2041

The [English industry milestone](../../forecasts/lunar-expansion.md#lunar-industry-milestones) says “sintered/stabilized”. The [Chinese milestone](../../forecasts-tw/lunar-expansion.md#月球工業的里程碑) and both fork questions require sintered pads. Clarify the criterion for `pilot-factory-2041` and `pilot-delayed-2041` consistently in both trees and directories. Test documented sintering, stabilization alone and missing records while holding berms, power and production fixed. Keep stabilization alone undecided until the wording is reconciled. Preserve the prior rule and record any material revision. **Sectors** F, P, Cl. **Size** 1–2 tickets.

### I9 — Make citations and navigation readable in both editions

At 390 px the methods bibliographies split surnames and years midword. Reflow citations and check the longest names, years and domains for clipping. Light-mode navigation measured 3.32∶1 for active links and 3.70∶1 for group headings. Rail titles measured 4.18∶1 in light mode and 4.39∶1 in dark mode. Use existing tokens for at least 4.5∶1 on normal text. Localize the English landmark names “Primary Sections”, “Primary Navigation” and “Page Context” in the Chinese edition. Inspect the accessibility tree and rendered text in both themes and languages. **Sectors** Cr, A, P. **Size** 2 tickets.
