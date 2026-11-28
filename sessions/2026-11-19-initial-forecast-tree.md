---
date: 2026-11-19
topic: Initial forecast tree from existing repository scenarios
---

# Session: Initial forecast tree from existing repository scenarios

## Ideas discussed

- The user requested a sub-agent to construct predictions from the repository's existing work after the forecast rules were established. A delegated author developed the paired forecast files; the parent agent integrated navigation, unresolved checks, and validation.
- The first tree follows lunar-led expansion: shared services, local material supply, household residence, and demonstrated independence from Earth support. A delayed-services path preserves the possibility of later development after a missed near-term milestone. Each fork distinguishes a capability from its complement rather than treating motives that can coexist as competing outcomes.
- Near-term indicators and dated outcomes connect the five-to-ten-year view to fifty-, hundred-, and thousand-year horizons. Unexpanded leaves retain unspecified later possibilities; the tree does not exhaust orbital, Martian, or other routes to expansion.
- Probabilities are initial subjective estimates conditional on the full ancestral scenario. They are not measurements, calibrated model outputs, or user-approved canon. Confidence is recorded separately; long-horizon estimates remain especially uncertain. [Conditional and path probabilities](../wiki/concepts/conditional-and-joint-probability.md)
- Physics validation is conditional: the existing laws and engineering constraints remain binding, and unresolved manufacturing, life-support, transport, and cost questions stay open. A public program does not demonstrate a working mine; local production does not demonstrate a household community; residence does not demonstrate independent survival.
- Review distinguished outcome criteria from possible motives: demonstrated independence can qualify regardless of whether its sponsors deliberately pursued civilization backup. Earlier milestone windows do not require uninterrupted persistence between deadlines, and revised criteria cannot replace the scoring target of an older forecast.
- Consistency and motives: public procurement can supply early demand, but later users need funded purposes and accessible services. The tree preserves limited development and continuing import dependence. It introduces no approved future date or retcon.

## Decisions

- User authorization covers creating the forecast content with a sub-agent. It does not promote the existing wiki scenarios or new probabilities to canon.
- Publish synchronized English and Taiwan Traditional Chinese trees using the existing forecast rules, with observable criteria, evidence dates, confidence, reasons for estimates, and session provenance.
- Scope the first tree to lunar-led pathways. Optional AI demand, development limits, exports, orbital computing, and modular accelerators retain their separate premises and unresolved checks.
- Future sessions may revise these forecasts without human approval while preserving prior estimates and the reasons for material changes.
- Validation passed for both language trees: matching metadata, connected acyclic parent/child structure, reciprocal navigation, sibling deadlines and probability totals, total probability across the current leaf frontier, and local links. No canon or wiki claims were changed.

## Entries created or changed

- [forecasts/index](../forecasts/index.md) and [forecasts-tw/index](../forecasts-tw/index.md) — new forecast roots and navigation for the paired outcome nodes linked below them; initial baseline and probability record.
- [README](../README.md) — added entry points to both forecast trees.
- [open-questions](../open-questions.md) and [open-questions-tw](../open-questions-tw.md) — linked the forecast tree to existing feasibility checks and recorded the outstanding probability-calibration question.

### Initial outcome inventory

All nodes below were created as active forecasts with matching files under `forecasts-tw/` and were consolidated on 2026-11-24 into [forecasts/lunar-expansion](../forecasts/lunar-expansion.md) and [forecasts-tw/lunar-expansion](../forecasts-tw/lunar-expansion.md) without changing probabilities, criteria, or evidence cutoff. Probabilities are conditional on their full ancestral path; each adjacent pair shares a parent and question. The dated baseline and criteria are preserved in the initial repository revision.

| Outcome node | Parent | Initial conditional probability |
|---|---|---|
| [`lunar-services-2036`](../forecasts/lunar-expansion.md) | `index` | 65% |
| [`no-lunar-services-2036`](../forecasts/lunar-expansion.md) | `index` | 35% |
| [`local-consumables-2076`](../forecasts/lunar-expansion.md) | `lunar-services-2036` | 55% |
| [`no-local-consumables-2076`](../forecasts/lunar-expansion.md) | `lunar-services-2036` | 45% |
| [`delayed-lunar-services-2076`](../forecasts/lunar-expansion.md) | `no-lunar-services-2036` | 45% |
| [`still-no-lunar-services-2076`](../forecasts/lunar-expansion.md) | `no-lunar-services-2036` | 55% |
| [`local-supply-households-2126`](../forecasts/lunar-expansion.md) | `local-consumables-2076` | 40% |
| [`local-supply-no-households-2126`](../forecasts/lunar-expansion.md) | `local-consumables-2076` | 60% |
| [`import-path-households-2126`](../forecasts/lunar-expansion.md) | `no-local-consumables-2076` | 15% |
| [`import-path-no-households-2126`](../forecasts/lunar-expansion.md) | `no-local-consumables-2076` | 85% |
| [`early-households-independent-3026`](../forecasts/lunar-expansion.md) | `local-supply-households-2126` | 45% |
| [`early-households-not-independent-3026`](../forecasts/lunar-expansion.md) | `local-supply-households-2126` | 55% |
| [`later-households-independent-3026`](../forecasts/lunar-expansion.md) | `local-supply-no-households-2126` | 20% |
| [`later-households-not-independent-3026`](../forecasts/lunar-expansion.md) | `local-supply-no-households-2126` | 80% |

## Open questions raised

- Which base rates, cost and reliability evidence, procurement records, and sensitivity checks would justify revising the initial probability allocations and outcome thresholds?
- Existing checks for public commitments, shared-service access, local resource production, household residence, and independent supply chains remain unresolved; the forecasts do not close them by assigning probabilities.
