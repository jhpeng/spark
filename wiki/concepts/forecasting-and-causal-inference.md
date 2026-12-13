---
title: Forecasting and causal inference
kind: concept
era: null
status: draft
grounding: established
depends_on:
  - "[Using comparable projects to estimate a base rate](reference-class-evidence.md)"
  - "[Combining conditional probabilities and bounding joint outcomes](conditional-and-joint-probability.md)"
---

# Forecasting and causal inference

## Summary

Will an observatory’s backup battery pass its test by year’s end? Would a design review help it pass? A review can be a useful clue for the first question even when it makes no difference to the outcome.

## What counts as a pass?

Here is a proposed workflow for a **hypothetical** public observatory program on Earth. Freeze the roster and evidence on 31 December 2026. Count each site applying for a battery upgrade once. A pass requires a signed acceptance report dated by 31 December 2027 showing that the battery alone powered a 1 kW instrument continuously for eight hours. A complete register showing cancellation or no timely pass establishes a miss. If the records cannot settle the question, leave it unresolved.

Choose a [reference class](reference-class-evidence.md) of earlier applicants with the same test and follow-up period. Suppose six of ten passed, two missed and two lost contact. The pass rate could be anywhere from 60% to 80%. A single supplier delay could explain both misses, so the sites offer less independent evidence than the count suggests.

## Causal inference

Suppose experienced crews are more likely both to request a design review and to pass the battery test. **Crew experience** is a common cause. Observing who requested a review selects a different mix of crews. Assigning a review to everyone leaves the original mix intact. [Pearl (1995), §§2–3.1](https://proceedings.mlr.press/r0/pearl95a/pearl95a.pdf)

To model one site, draw arrows from experience to both review and acceptance. Add an arrow from review to acceptance. This creates no cycles. The last arrow allows a possible influence that we set to zero in this illustration. For each case below, the opposite outcome takes the remaining probability.

- Half the crews have completed a previous installation. Half are new.
- 80% of experienced crews and 20% of new crews get a review.
- With or without review, experienced crews pass 90% of the time and new crews pass 50% of the time.

Apply these [conditional probabilities](conditional-and-joint-probability.md) to 100 applicants. We expect 40 experienced crews and 10 new ones to get a review. That gives (36 + 5) / 50 = 82% passing, against (9 + 20) / 50 = 58% without review.

At each experience level, some crews get reviews and others do not. If experience accounts for all confounding, assigning everyone a review or assigning none gives the same rate of (90% + 50%) / 2 = 70%. We assumed equal pass rates within each experience group. The gap of 24 percentage points alone cannot tell us if a review helps.

To test that assumption, randomly assign sites to a one-hour engineer review before ordering or to the usual process without it. Compare on-time pass rates by assignment. This identifies the effect of assignment with complete follow-up and no spillovers, such as one site taking another’s engineer slot.

## What tournament results tell us

[Mellers et al. (2014)](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2014---psychological-strategies-for-winning-a-tournament.pdf) reported better scores with probability training and teamwork in a geopolitical tournament. Participants could update forecasts while questions stayed open for a mean of 102 days (pp. 3–4). Figure 3 compares predicted probabilities with observed frequencies.

[Hauenstein et al. (2025)](https://journals.sagepub.com/doi/10.1177/09567976241266481), first published online in 2024, revisited binary questions in an exploratory analysis (Method, Table 1). Accounting for question difficulty, choice and response timing reduced or even reversed some estimated effects on underlying ability. Training could itself change when people answer. A better score leaves the mechanism open, and neither study establishes a gain decades ahead.

## Validation

### How much energy does the instrument need?

The instrument needs 1 kW × 8 h = 8 kWh. By energy conservation, a 7 kWh battery falls short even without losses. Conversion losses raise the required stored energy above 8 kWh.

### Motive to buy

The observatory can weigh avoided losses of observing time against purchase and upkeep costs. Check separately whether the agency has budget authority, whether it placed an order and whether later operating logs show continued service after acceptance.

### Consistency in scoring

Keep each dated prediction and its rules. For example, record 70% on 31 December 2026 for a site with unknown crew experience. If the 1 February 2027 roster reveals a new crew, append the evidence, date and revised 50%. Keep the original for year-ahead comparisons.

Suppose the site passes. Scoring just that event gives (0.70 − 1)² = 0.09. [Brier (1950), Eq. 2 and Table 1](https://citeseerx.ist.psu.edu/document?doi=feee6551179612b9691f021b583d8a99b81b9b86&repid=rep1&type=pdf) sums both categories, giving 0.09 + (0.30 − 0)² = 0.18. Lower is better on either scale.

Use one scale to compare similar resolved questions at similar lead times. Score conditional predictions only when their full prior history occurred. Report unresolved cases separately. **Calibration** takes many cases. Among comparable 70% predictions, do about seven in ten come true? One pass cannot tell us.
