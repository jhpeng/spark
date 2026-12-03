---
date: 2026-12-03
topic: lunar-polar-payload-delivery
---

# Session: lunar-polar-payload-delivery

Adrian iteration 002 revised the South Pole outpost forecast using mission and procurement records through 3 December 2026. The forecast now gives polar access a 31% chance by the end of 2027 and a 66% chance of recovery by the end of 2029 following a 2027 miss. Both dates use the same mission histories. [South Pole outpost forecast](../forecasts/lunar-expansion.md#south-pole-outposts)

## Ideas discussed

- **What counts as access (agent extrapolation, arithmetic verified).** The existing test requires two qualifying first soft landings, at least 500 kg of delivered payload and a usable relay or navigation service at year-end. A vehicle's advertised capacity or an instrument's planned mass cannot establish delivery. The revised roster tracks 13 flight or contract records and four relay routes. It distinguishes cargo, landing vehicles, post-landing hops and shared rides so the same flight or payload is counted once. The modeled inputs still include judgments about flown mass and relay availability. [Mission roster and delivery tests](../wiki/tech/lunar-landing-and-relay-missions.md)
- **What earlier purchases delivered (real-world observations, checked against the original awards).** Neither of the two 2022–2023 NASA CLPS orders had recorded a launch, soft landing or operating original payload by the cutoff. CP-12 was terminated and CS-3 was still pending. Separately, both company-led HAKUTO-R missions launched and neither soft-landed. These records inform schedule judgments. The open order, small samples and differences in vehicle maturity limit the success rate one can infer. [Procurement comparison](../wiki/society/state-funded-space-industry.md#clps-surface-delivery-awards-in-2022-2023)
- **How much recovery offsets an early miss (agent extrapolation, independently reproduced).** The model gives 30.64% early access and 66.40% recovery conditional on an early miss. The published estimates moved from 35% to 31% and from 65% to 66%, respectively. Using those rounded inputs, the delayed route has 45.54% probability from the baseline (69% × 66%), and the two access routes together have 76.54%. A simultaneous MK1 delay and persistent relay disruption lowers conditional recovery to 49.86%, enough to change the selected 2029 outcome. [Access results and sensitivity](../forecasts/lunar-expansion.md#access-results-and-sensitivity)
- **What timely access implies for science (agent extrapolation, independently reproduced).** Many timely-access histories already include a qualifying launch. Given timely access, the 2028 crewed landing or qualifying prospecting launch rose from 80% to 92%. For histories that reach the 2029 science fork, separate assets can supply the measurement and the documented return to operations after darkness. Their joint probability recomputed to 64.84%, retaining the published 65%. Halving the assumed chances of restart per asset lowered it to 38.95%. [Survey and operations model](../forecasts/lunar-expansion.md#2029-survey-and-operation-after-darkness)

## Decisions

- **Topic pick (user decision).** The human chose lunar polar payload delivery with `**A**`. Mission weights, assumptions and probabilities are agent extrapolations.
- **Result review.** The human replied `approve` and gave no sector scores. R2–R4 passed. Two requirements failed at first scoring and remained open at approval. Under R1, the wiki excludes Firefly's accelerated CS-8 delivery on latitude although the operator specifies only the near side and leaves the site to be announced. Under R5, the integrated timeline applies a 35% recovery estimate for the full 2031 miss group to a narrower selected history without specifying the transfer assumption. The published marginals allow 0–83.84% recovery on that history. These findings became topic improvements I2 and I1, respectively. [Topic improvements](../adrian/improve/lunar-polar-payload-delivery.md)
- **Checks and calibration.** Independent calculations reproduced the central estimates, sensitivities and 100% total across the 11 outpost leaves. The forecast gate passed 107 forks and the web gate passed 114 pages. The iteration recorded 61 new prediction snapshots, bringing the total to 75. No outcomes were due and none had a scored pre-deadline resolution. The ledger therefore has no Brier score for the iteration. [Prediction snapshots](../adrian/predictions.tsv) · [Iteration ledger](../adrian/ledger.tsv)
- **Retro decisions.** The human stopped the initial close with `stop`, requested a separate retro approval, and specified where to keep proposals. The request was “Wait. remove the proposals.md and create a section of proposal in retro. Also, we don't need the proposal from previous loop.” The human then decided all eight proposals with `[$adrian](/data/public/workspace/github/spark/.agents/my-skills/spark/skills/adrian/SKILL.md) apply all proposals`. After the eight skill changes were pushed, the human approved the retro and authorized close with `[$adrian](/data/public/workspace/github/spark/.agents/my-skills/spark/skills/adrian/SKILL.md) approve. Please working on step 7`.

| Proposal | Title | Final status | Skill commit |
| --- | --- | --- | --- |
| P1 | Verifiers match each claim's strength to its source | applied | `855e2ce` |
| P2 | Check cross-tree conditioning in the integration ticket and build verifier | applied | `a4caa6d` |
| P3 | Carry method lessons into the tickets that specify the work | applied | `7b5b160` |
| P4 | Say in the review's Decision what approval does with failing requirements | applied | `60cdf02` |
| P5 | Record first-scoring requirement failures in the ledger | applied | `b748244` |
| P6 | Prune a misplaced rule, two duplicates and two stale creation branches | applied | `adf2cef` |
| P7 | Step 6 ends at a human review | applied | `e8bb9ce` |
| P8 | Proposals live in the iteration's `retro.md`, not in `adrian/proposals.md` | applied | `45d994d` |

## Entries created or changed

| Updated pages | Scope |
| --- | --- |
| [Lunar landers, polar rovers and relay missions](../wiki/tech/lunar-landing-and-relay-missions.md) · [繁體中文](../wiki-tw/tech/lunar-landing-and-relay-missions.md) | Draft technology entry, plausible grounding. Adds the flight roster and the evidence required to establish delivered mass, usable service, surface data and operations after darkness. |
| [State-funded space industry](../wiki/society/state-funded-space-industry.md) · [繁體中文](../wiki-tw/society/state-funded-space-industry.md) | Draft society entry, speculative grounding. Extends the funded lunar delivery comparison to NASA's 2022–2023 awards and tracks company-led HAKUTO-R flights separately. |
| [Lunar expansion](../forecasts/lunar-expansion.md) · [繁體中文](../forecasts-tw/lunar-expansion.md) | Updates the existing South Pole outpost tree. Four fork rationales were rebuilt, six conditional probabilities revised and 19 displayed outcome rows changed. All outcome IDs and resolution criteria were retained. |
| [Forecast index](../forecasts/index.md) · [繁體中文](../forecasts-tw/index.md) | Updates the selected history from the 2027 miss through 2029 recovery. The two outpost routes to 2031 contracts sum to 27.72282%. The separate industry estimate of 40% covers operating utilities and buyers across all histories. |
| [Open questions](../open-questions.md#which-program-records-could-calibrate-lunar-milestone-probabilities) · [繁體中文](../open-questions-tw.md) | Updates the existing lunar milestone question with the later procurement cohorts and records needed to resolve access, launch, surface measurements and restart. |

## Open questions raised

- Where will Firefly CS-8 touch down, and what counts as accepted cargo when a landing vehicle also carries instruments? Obtain actual first-touchdown coordinates and cargo masses, confirm the PROMISE ride, and apply one accounting rule to MoonFall vehicles and Chang’e-7's hop. What year-end records establish usable polar relay service, especially when missions share a vehicle, launcher or relay? [Polar milestone records](../open-questions.md#which-program-records-could-calibrate-lunar-milestone-probabilities)
- Does verified continuous operation through darkness meet the restart criterion? What are the separate chances of 2031 recovery after data only, restart only, or neither? Data without restart account for 85.01% of central modeled 2029 misses. [Recovery by missing result](../adrian/improve/lunar-polar-payload-delivery.md)
- What evidence would justify applying the industry tree's 2036 recovery estimate to the selected outpost history? Which additional funded cohorts, matched on supplier maturity and measured from the original award, can constrain schedule and delivery assumptions? [Prioritized follow-up work](../adrian/improve/lunar-polar-payload-delivery.md)
