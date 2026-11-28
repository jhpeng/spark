---
title: Combining conditional probabilities and bounding joint outcomes
kind: concept
era: null
status: draft
grounding: established
depends_on: []
---

# Combining conditional probabilities and bounding joint outcomes

## Summary

A probability applies to a specified set of possible histories. Knowing how often two things occur separately leaves open how often they coincide. The calculation depends on whether the evidence gives a conditional probability or only two marginal probabilities.

## Within a branching history

If event A has positive probability, the fraction of its histories that also contain B is `P(B | A) = P(A ∩ B) / P(A)`. Multiplying `P(A)` by this conditional gives the joint probability. Along a longer path each factor conditions on **all** earlier events. Add the resulting path probabilities when the paths are mutually exclusive and together cover the outcome of interest. The multiplication rule works for dependent events. [MIT, Mathematics for Computer Science, §§17.1–17.5](https://openlearninglibrary.mit.edu/assets/courseware/v1/719e1038eca434492b93878d25b122db/asset-v1%3AOCW%2B6.042J%2B2T2019%2Btype%40asset%2Bblock/MIT6_042JS15_Session29.pdf)

## Across two separately estimated events

If both marginals describe the same population under the same baseline assumptions, the overlap is at most the smaller marginal. The union fits within the whole population, so the overlap is at least the sum of the marginals minus one, or zero if that sum is negative. In symbols, `max(0, P(A) + P(B) − 1) ≤ P(A ∩ B) ≤ min(P(A), P(B))`. Multiplying the two marginals additionally assumes independence. [UC Berkeley, addition and multiplication rules](https://stat20.berkeley.edu/spring-2024/3-probability/02-cond-prob-indep/notes.html)

For example, suppose 70 of 100 missions have a relay and 60 have a lander. At least 30 must have both, since only 30 lack a relay. At most 60 can have both, since there are only 60 landers. Every overlap in that range is compatible with the counts. These illustrative numbers come from the example alone.
