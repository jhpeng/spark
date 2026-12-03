---
date: 2026-12-03
topic: booster-reflight-cadence
---

# Session: booster-reflight-cadence

This session was Adrian iteration 001. The agent offered three candidate topics. The human picked the booster reflight cadence candidate, which re-estimates the reusable-launch milestones through 2036 and carries the changes into 2051. The survey, build and evaluation used evidence through 2 December 2026.

## Ideas discussed

- **A recovered first stage adds dependable capacity only when its operator keeps delivering payloads on flown cores** (agent extrapolation; the human adopted it by picking candidate A). The topic measures the time from the first orbital recovery to the first qualifying delivery on a reflown core, and from there to six such deliveries in one calendar year. It also tests whether a shared pad outage or a delayed payload manifest can remove several deliveries at once. Passed: it was checked against [physical laws](../canon/laws.md) and the [master timeline](../canon/timeline.md) with no canon conflict. Its only physical premise is that each delivery needs working flight hardware and a deliverable trajectory.
- **Four programmes as a timing comparison** (agent extrapolation): Falcon 9, New Glenn, Long March 10B and Zhuque-3. The fleets were chosen because they had already reported recoveries. Falcon 9 is the only one observed to reach six deliveries in a year, so the comparison can show how long a ramp may take but cannot give a success rate. Passed the survey check. A worldwide census that includes stalled and cancelled programmes was deferred. Isar Aerospace's reusable vehicle announcement, the MaiaSpace order and ESA's Prometheus test are kept as leads for that census.
- **Falcon 9 ramp** (real-world observation). The first programme recovery was on 21 December 2015. The first verified delivery on a recovered core was SES-10 on 30 March 2017, 465 days later and 356 days after that core was recovered following CRS-8. Six deliveries in 2018 were each matched to a flown core and to the customer's delivery record: Iridium-5, CRS-14, GRACE-FO / Iridium-6, SES-12, CRS-15 and Merah Putih. They show that Falcon 9 reached the six-delivery threshold by 7 August 2018, at most 495 days after SES-10. SpaceX reported 157 Falcon 9 launches on flown boosters in 2025. Those are launch counts, and they cannot show which launches delivered for a customer or how much civil capacity was spare. Passed: all nine intervals reproduce. Reworked: the survey checker found that one proposed Falcon example flew for a defence ministry, outside the civil and commercial scope, and SES-12 replaced it.
- **Challenger fleets** (real-world observation). New Glenn recovered its core on NG-2 on 13 November 2025 and flew it again on NG-3 on 19 April 2026, after 157 days. AST SpaceMobile reported that NG-3 left BlueBird 7 below the planned orbit and that the satellite was later deorbited, so NG-3 is not a qualifying delivery. A 28 May test anomaly then left the shared pad needing restoration, and EnduroSat later reserved two launches, the first planned for 2029. Long March 10B recovered its first stage on its first flight on 10 July 2026. Zhuque-3 recovered on its Y2 flight on 19 August 2026. None of the three had a verified delivery on a reflown core by the cutoff, so their transitions stay open: 384, 145 and 105 days had passed since their first recoveries. Passed.
- **Necessary capacity bound** (agent extrapolation). The annual number of qualifying deliveries can be no larger than the smallest of four counts: ready recovered cores *R*, upper stages *U*, launch-site opportunities *S* and compatible payloads *D*. With illustrative counts of 8, 7, 8 and 7, the bound is 7. A shared outage that takes three site slots out of the year lowers it to 5. Losing a buyer's three payloads lowers it to 4. Passed: reproduced, and recorded as an illustration rather than a forecast.
- **Re-estimated early forks with explicit scenario weights** (agent extrapolation). The weights are judgments and are labelled as such. They allow one common cause to affect several fleets instead of multiplying independent per-fleet chances.
  - 2031 `two-operators`: 70% → 65%. The open delivery milestones and shared site and buyer constraints lower the chance of a second fleet.
  - 2036 `three-early` (after a 2031 success): 70% → 60%.
  - 2036 `three-late` (after a 2031 miss): 30% → 25%.
  - The 2036 marginal moves from 58% to 47.75%, and the 2051 marginal from 69.5% to 66.9375%.
  - The selected path of success at all three checkpoints falls from 39.2% to 31.2% (65% × 60% × 80%).
  - In the shared-constraint stress case the success probabilities are 55%, 31.5% and 62.875%.

  Passed: independent checks reproduced the sibling sums, all 14 path products and both sets of marginals, and `adrian.py check-forecasts` passed all 107 forks.
- **Inherited 2051 inputs kept** (agent extrapolation). The 2051 forks keep 80% after a 2036 success and 55% after a miss. The observed ramp covers only an initial six-delivery year, which says little about three operators each sustaining twelve deliveries in both 2050 and 2051. Passed with a sensitivity warning: moving the 55% input by ten points moves the 2051 marginal by 5.225 points in the central case and 6.85 in the stress case.
- **CRS-25 counts as a qualifying reflight** (real-world observation). Reworked. The survey and build first left CRS-25 (29 November 2026) out of the reflight tally because NASA's delivery reports do not name the stage's history. A text-only fetch of SpaceX's NG-25 mission page also returned no stage history, because the page renders it with JavaScript. The first evaluation loaded the rendered page, which records the booster's ninth flight. It found that leaving the flight out failed R1 (evidence) and R3 (worked example). After the human's correction request, both stage-reuse entries pair SpaceX's record with NASA's delivery confirmation, and both trees count the mission once. The 2018 threshold, the cutoff and every probability are unchanged.
- **Fleet cadence is not the same as usable civil purchase opportunities** (agent extrapolation). An operator's own constellation can fill its manifest. Civil lunar resupply therefore depends on civil buyers being able to book compatible flights at a competitive delivered price. Passed the integration check in both timelines.
- **Visualization as a scoring sector** (user premise). The human first asked for a sector judging whether a topic provides "useful and great" visualization. Reviewers scored the rendered 2D forecast map 3/5 under that rubric. The human then said it should score the 3D visual on each page. All ten added or modified portal pages scored 1/5, because Spark's `scene-3d` renderer is not built and no page can hold a scene.

## Decisions

- **Topic pick:** `pick A`. No skill proposals were pending at the pick.
- **Scope** (agent proposal, accepted with the pick): compare the four fleets. Use operators with separate control for the worldwide count, and use civil and commercial cases for the detailed comparisons. Keep the existing thresholds, deadlines and 2051 conditional inputs. New forks were out of scope, including ones for launch prices, spare civil slots, military procurement, lunar supply and station schedules. Comparable spare civil slots and prices (D2) were deferred, along with the worldwide census (D1).
- **Review requests during Step 5:**
  - Preview and review page: "Please host the webpage at localhost to let me to review. And, stop hosting at step 7. Also, I want a website for scoring or review page which will link to all created and modified pages and list removed pages. The review page will also be remove at step 7.  Please create a sub-agent to do these." The preview was a temporary review aid and was not added to the portal.
  - CRS-25: `/adrian changes: correct CRS-25`. This was routed as a fifth build ticket and then re-scored. All five requirements passed afterwards.
  - Visualization: "I want a new sector for scoring which is the visualization. Which judge if topic provide useful and great visuaization." Then: "That sector is to score the 3d visual for each page." Visualization became the eighth Adrian scoring sector, scoring the 3D visual on each page.
  - Translation: "Please also provide traditional chiese version for the review page. The switcher to different language should be the same as other page."
- **Review decision:** `approve`, followed by "What are you trying to do? approve only mean approve step 5. I will strart step 6 on other agent." The approval covered the evaluation only, and the retro ran as a separate step. The human gave no sector scores. The final agent medians are Evidence grounding 4, Probability coherence 4, Calibration 3, Causal depth 3, Resolvability 4, Integration 4, Topic leverage 4 and Visualization 1.
- **Skill proposals:** `apply all proposals.` The retro wrote eight proposals, and all eight (P1–P8) were applied to the Adrian skill and recorded as applied in [Adrian's proposal record](https://github.com/jhpeng/spark/blob/cfeeb3aa69e3062719989fd127b7d95bacd0fc28/adrian/proposals.md):
  - P1: `approve` ends the run after Step 5.
  - P2: human-directed skill changes go through a recorded proposal.
  - P3: Visualization stays unscored while the `scene-3d` engine is unbuilt. This iteration's ledger therefore records `V` as `-`, although Step 5 scored it 1.
  - P4: spatial pages get planned 3D scenes once the engine exists.
  - P5: verifiers test claims of missing evidence against rendered sources.
  - P6: bilingual review packages with a changed-page inventory.
  - P7: orchestrator notes are kept apart from verbatim human notes.
  - P8: restated and lint-enforced lines are pruned.
- **Canon:** no canon claim or canon timeline entry changed. All content changes are drafts or forecast revisions.

## Entries created or changed

- [From booster recovery to repeat orbital delivery](../wiki/concepts/booster-reflight-cadence.md) and its [Taiwan Traditional Chinese counterpart](../wiki-tw/concepts/booster-reflight-cadence.md): draft, new, `kind: concept`, `grounding: plausible`. The entry covers observed milestone dates and open transitions for the four fleets, the illustrative capacity bound with its outage and buyer-loss cases, and the limits of the comparison.
- [Reusing orbital launch stages](../wiki/tech/orbital-launch-stage-reuse.md) and its [Taiwan Traditional Chinese counterpart](../wiki-tw/tech/orbital-launch-stage-reuse.md): draft, updated, `grounding: established`. It adds paired stage and delivery records for Falcon 9 (including the six 2018 deliveries and CRS-25), New Glenn's NG-2 and NG-3, Long March 10B and Zhuque-3. It also adds a rule for matching records and separates SpaceX's company-wide launch count from its Falcon 9 count.
- [Competition among reusable launch operators](../forecasts/reusable-launch-competition.md) and its [Taiwan Traditional Chinese counterpart](../forecasts-tw/reusable-launch-competition.md): active tree, updated, evidence cutoff 2 December 2026. Six early outcomes were re-estimated: `two-operators` / `fewer-than-two`, `three-early` / `fewer-early` and `three-late` / `fewer-late`. Path probabilities were recalculated for all eight 2051 outcomes, from `sustained-three-early` through `below-cadence-fewer-late`. No forks or outcomes were added or retired. The tree adds new sections on flight evidence and fleet-readiness judgments and a stress case. The revision history keeps the earlier figures.
- [Forecast index](../forecasts/index.md) and [預測樹目錄](../forecasts-tw/index.md): updated. The integrated timeline carries the 65%, 60% and 80% selected launch path (31.2% overall) and the revised marginals, and notes the launch tree's own cutoff. It also ties civil lunar resupply to bookable compatible flights.
- [Open questions](../open-questions.md#when-does-early-space-capacity-confer-durable-commercial-advantage) and [待解問題](../open-questions-tw.md): updated the durable commercial advantage question. Its scope now covers the reflight checks, and it adds reflight evidence checks and revised reflight terms.
- Adrian records, outside the portal:
  - `adrian/predictions.tsv` holds 14 dated snapshots of the revised outcomes.
  - [Improvement proposals for this topic](../adrian/improve/booster-reflight-cadence.md) lists I1–I5 for a later iteration. They cover a wider reference class, temporary versus persistent outages, year-end and operator-control attribution, bookable civil slots, and a 3D stage-reuse scene once the renderer exists.
  - [Cross-topic lessons](../adrian/lessons.md) gained four entries.
  - `adrian/ledger.tsv` holds the iteration's metrics row.

## Open questions raised

- Which completed challenger flights identify a recovered core and confirm delivery to the agreed trajectory? New Glenn, Long March 10B and Zhuque-3 each need a verified same-core delivery and then a six-delivery year. Each scoring year also needs evidence of who controls the manifest and authorizes returns to flight. These checks are tracked in [Open questions](../open-questions.md#when-does-early-space-capacity-confer-durable-commercial-advantage).
- How many compatible slots can independent civil buyers actually book, and at what delivered price, as opposed to capacity filled by captive or government payloads? (Deferred as D2, and proposed as I4.)
- How should a launch and its delivery be assigned to a calendar year when they fall on either side of New Year? When does a midyear change of control merge two fleets into one operator? (Proposed as I3.)
- Should the 2051 inputs separate temporary disruptions from persistent losses of a pad, a buyer or an independently controlled fleet, and when does multi-year competitor evidence justify re-estimating the inherited 80% and 55% inputs? (Proposed as I2.)
- Would a dated worldwide census of reusable-stage programmes, including stalled and cancelled ones, change the estimates for a second and third operator? (Deferred as D1, and proposed as I1.)
