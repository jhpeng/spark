# Adrian skill proposals

## Decided

### P1 — `approve` ends the run after Step 5

- **Status:** applied
- **Iteration:** 001-booster-reflight-cadence
- **Decision:** accepted by the human after the 001 Step 6 retro: "apply all proposals." (recorded
  under `### 6 Retro` in `adrian/status.md`)
- **Applied in:** 001-booster-reflight-cadence
- **Target:** `references/loop.md` (Human checkpoints), `SKILL.md` §3, and
  `references/step-5-evaluate.md` (Improvement branch). The pruning also touches
  `references/step-1-topic.md`, `references/step-4-build.md` and `references/step-6-retro.md`.
- **Evidence:** `loop.md` says "after an approval, it continues through Steps 5–7 and closes the
  iteration". `step-5-evaluate.md` says "the run continues through Steps 6 and 7". In iteration 001,
  the orchestrator followed those rules after `approve`. The human replied: "What are you trying to
  do? approve only mean approve step 5. I will strart step 6 on other agent." The rule of when a run
  continues is also stated in seven places: `SKILL.md` §3, `loop.md`, and the endings of the
  step 1, 4, 5 and 6 files.
- **Change:** In `loop.md`, replace the approval clause with: "after an approval, the run finishes
  Step 5's improvement pass and ends; the next `/adrian` runs Steps 6–7 and closes the iteration."
  Add "Step 5 `done` after an approval" to the stop list in `SKILL.md` §3. In
  `step-5-evaluate.md`, end the Improvement branch with "End the step `done` and stop with one line
  saying `/adrian` runs the retro and close." Make `SKILL.md` §3 the only statement of when a run
  continues. Delete the "the run continues to Step N" clauses from the step 1, 4 and 6 files, so
  each step file only sets its end status.
- **Expected outcome:** `approve` means what the human meant, and the retro and close can run in a
  fresh context. Later changes to when a run continues need one edit instead of seven.

### P2 — Route human-directed skill changes through a recorded proposal

- **Status:** applied
- **Iteration:** 001-booster-reflight-cadence
- **Decision:** accepted by the human after the 001 Step 6 retro: "apply all proposals." (recorded
  under `### 6 Retro` in `adrian/status.md`)
- **Applied in:** 001-booster-reflight-cadence
- **Target:** `references/step-5-evaluate/rework.md` (new route) and `references/loop.md` (opening
  paragraph)
- **Evidence:** At Step 5, the human asked for "a new sector for scoring which is the
  visualization", then corrected it: "That sector is to score the 3d visual for each page."
  `rework.md` has no route for a change to the skill. The orchestrator edited the skill itself in
  `.agents/my-skills` commits `4207714` and `51a96b2`, with no worker dispatch recorded and no
  entry in `adrian/proposals.md`. Neither commit used the `adrian <NNN> P<n>:` form, and
  `4207714` also changed the unrelated `SKILL.md` description. The first reading (any visuals) was
  wrong and cost a second edit and a second scoring round. Both V rounds used three single-sector
  reviewers with no evidence run, outside `scorers.md`. `loop.md` ("The loop changes only through
  a retro proposal the human accepted at a topic pick") also conflicts with the rule index, which
  allows direct guide edits.
- **Change:** Add a fourth route to `rework.md`: "**A change to the skill itself** (a sector, a
  rubric, a step): dispatch one worker to add it to `adrian/proposals.md` as
  `P<n>`, quoting the request, and apply it per `modification.md`, changing
  only what the request names. Move it to **Decided** as `applied (human-directed, <NNN> step
  <n>)`. Commit it in `.agents/my-skills` as `adrian <NNN> P<n>: <change>` and push. Then run the
  three-scorer protocol in `scorers.md` for the changed sectors only. Have the report worker quote
  the applied rule text under **Decision** in `review.md` so the human confirms the reading. End
  `waiting for review`." In `loop.md`, change the opening rule to "The loop changes only through a
  proposal the human accepted, at a topic pick or by a direct request during an iteration;
  `adrian/proposals.md` records why."
- **Expected outcome:** Every skill change has a P-number, a quoted reason and a scoped commit. A
  misread request is caught when the human reads the applied rule text, before scorers spend a
  round. Changed sectors are scored under the same protocol as the rest.

### P3 — Leave Visualization unscored while the `scene-3d` engine is unbuilt

- **Status:** applied
- **Iteration:** 001-booster-reflight-cadence
- **Decision:** accepted by the human after the 001 Step 6 retro: "apply all proposals." (recorded
  under `### 6 Retro` in `adrian/status.md`)
- **Applied in:** 001-booster-reflight-cadence
- **Target:** `references/sectors.md` (Visualization scale), `references/step-5-evaluate/scorers.md`,
  `references/step-5-evaluate/report.md`, and `scripts/adrian.py` (`cmd_record_ledger`)
- **Evidence:** `web/SCENES-3D.md` says "Standard defined; engine not yet built. `web/build.py`
  and `web/check.py` reject `scene-3d` blocks until ROADMAP Phase 7 step 7.2 is marked done." In
  iteration 001, all ten changed pages scored 1/5 from all three reviewers because no page can yet
  hold a scene. The V median of 1 reflects missing tooling, not the topic's work. Three reviewers
  were dispatched to confirm the absence. `record-ledger` accepts only 1–5 for every code, so the
  first ledger row records a 1 with nothing to separate it from a real failure.
- **Change:** In `sectors.md`, add: "While `web/SCENES-3D.md` says the engine is not built, record
  `V` as `-` and skip page scoring." Make the scorers' Visualization instruction in `scorers.md`
  conditional on that status. In `report.md`, have the report show "V not scored: `scene-3d` engine
  not built" in place of the page table. In `adrian.py`, let `record-ledger --scores` accept `-` in
  the `V` position.
- **Expected outcome:** Ledger V values measure scene quality once scenes are possible. No scorer
  time goes to confirming that scenes cannot exist.

### P4 — Plan 3D scenes for spatial pages once the engine exists

- **Status:** applied
- **Iteration:** 001-booster-reflight-cadence
- **Decision:** accepted by the human after the 001 Step 6 retro: "apply all proposals." (recorded
  under `### 6 Retro` in `adrian/status.md`)
- **Applied in:** 001-booster-reflight-cadence
- **Target:** `references/step-1-topic/spec.md` (Requirements) and `references/step-3-plan/plan.md`
  (ticket bands)
- **Evidence:** `sectors.md` says "Step 1 requirements and Step 3 tickets name the sector a
  judgement check belongs to". No job file in Steps 1–4 asks for a visual, yet Step 5 now scores 3D
  scenes on every changed page. In iteration 001, no requirement or ticket mentioned a scene. The
  improve file's I5 had to propose the stage-reuse scene after the fact.
- **Change:** In `spec.md`, add to Requirements: "When `web/SCENES-3D.md` marks the engine built and
  a changed page makes a spatial claim (layout, assembly, scale, trajectory), add a Visualization
  requirement naming the page and the claim its scene shows." In `plan.md`, add to the knowledge
  band: "a scene deliverable for each Visualization requirement, following `web/SCENES-3D.md`, in
  the ticket that writes the page."
- **Expected outcome:** V scores work the build was asked to produce, so the sector can rise
  through planning rather than only through a later improve proposal.

### P5 — Verifiers test claims of missing evidence against rendered sources

- **Status:** applied
- **Iteration:** 001-booster-reflight-cadence
- **Decision:** accepted by the human after the 001 Step 6 retro: "apply all proposals." (recorded
  under `### 6 Retro` in `adrian/status.md`)
- **Applied in:** 001-booster-reflight-cadence
- **Target:** `references/plan-verifier.md` (Step 2 checklist, Source reality, and Procedure) and
  `references/build-verifier.md` (Procedure)
- **Evidence:** The survey kept CRS-25 "with stage identity open". Ticket 01 recorded that "the
  cited NASA sources leave stage history open for that flight". The Step 2 plan verifier and the
  Step 4 build verifier both passed this. SpaceX's NG-25 page shows the booster's ninth flight
  only after JavaScript renders. The Step 5 evidence run loaded it, and R1 and R3 failed. The
  correction took 12 dispatches (ticket 05, a Step 4 rerun and a full Step 5 rescore).
  `adrian/lessons.md` now records the lesson, but neither verifier file tells the checker to read
  `lessons.md`.
- **Change:** In `plan-verifier.md`, extend **Source reality**: "Every claim that a source leaves a
  fact open or unverified was tested against the source's rendered page and the operator's own
  record; a text-only fetch does not establish absence." Add `adrian/lessons.md` to the files
  given to the checker in both verifier procedures. In `build-verifier.md`, add a matching check
  bullet for changed entries.
- **Expected outcome:** Missing-evidence errors like CRS-25 are caught in Steps 2–4, before a full
  rescore, and lessons reach the agents that check work as well as those that write it.

### P6 — Bilingual review and a changed-page inventory

- **Status:** applied
- **Iteration:** 001-booster-reflight-cadence
- **Decision:** accepted by the human after the 001 Step 6 retro: "apply all proposals." (recorded
  under `### 6 Retro` in `adrian/status.md`)
- **Applied in:** 001-booster-reflight-cadence
- **Target:** `references/step-5-evaluate/report.md`, `references/step-5-evaluate/scorers.md`,
  `references/loop.md` (iteration files table), and `scripts/adrian.py` (new `changed-pages`
  command)
- **Evidence:** The human asked for "a website for scoring or review page which will link to all
  created and modified pages and list removed pages". The human also asked: "Please also provide
  traditional chiese version for the review page. The switcher to different language should be the
  same as other page." The iteration produced `review-tw.md` and `scorecard-tw.md`, which are
  outside the skill's file table, and the orchestrator kept a standing note to keep them in sync.
  For Visualization, each of the three scorers built the list of changed pages separately in each
  of two rounds.
- **Change:** Add `adrian.py changed-pages`. It lists the added, modified and removed published
  pages (both languages) from `git diff --name-status <Base>...HEAD`, paired English with Taiwan
  Traditional Chinese. In `scorers.md`, give its output to every scorer. In `report.md`:
  - add a **Pages** section to `review.md` from that output, linking added and modified pages and
    listing removed ones;
  - have the report worker also write `review-tw.md` and `scorecard-tw.md` as Taiwan Traditional
    Chinese mirrors with matching scores and links, updating both whenever either is revised.

  Add both files to `loop.md`'s iteration files table.
- **Expected outcome:** The human reviews in either language without asking each iteration.
  Scorers and the review share one deterministic page list. The localhost preview is deliberately
  left out until it is requested again.

### P7 — Keep orchestrator carry-forward notes apart from verbatim human notes

- **Status:** applied
- **Iteration:** 001-booster-reflight-cadence
- **Decision:** accepted by the human after the 001 Step 6 retro: "apply all proposals." (recorded
  under `### 6 Retro` in `adrian/status.md`)
- **Applied in:** 001-booster-reflight-cadence
- **Target:** `references/loop.md` (Status file template) and `SKILL.md` §2
- **Evidence:** In iteration 001, `### 5 Evaluate` in `adrian/status.md` holds "If the review or
  scorecard is revised, synchronize the Taiwan Traditional Chinese versions…", which no human
  wrote. `### 7 Close` is the orchestrator's paraphrase of the preview request, including a
  process ID. Meanwhile, the human's localhost and translation messages appear only in the step
  sessions. `SKILL.md` §2 requires human decisions "verbatim" but gives the orchestrator no
  labelled place for duties it must carry to a later step.
- **Change:** In `loop.md`'s Notes template, show human text as `> ` quotes and add a line format
  for carried duties: `- **Orchestrator:** <duty for this step, and the human message it comes
  from>`. In `SKILL.md` §2, record every human request that bears on a later step as a quote under
  that step's heading, with any derived duty on an `Orchestrator:` line.
- **Expected outcome:** Step workers and the Step 7 close worker can tell what the human said from
  what the orchestrator inferred. The verbatim decisions that Step 7 quotes stay exact.

### P8 — Prune restated and lint-enforced lines

- **Status:** applied
- **Iteration:** 001-booster-reflight-cadence
- **Decision:** accepted by the human after the 001 Step 6 retro: "apply all proposals." (recorded
  under `### 6 Retro` in `adrian/status.md`)
- **Applied in:** 001-booster-reflight-cadence
- **Target:** `references/sectors.md`, `references/loop.md`, `references/modification.md`, and
  `references/step-1-topic.md` through `references/step-6-retro.md`
- **Evidence:** This is the `writing-for-agents` pruning audit from the 001 retro.
  - `sectors.md`: "Earlier seven-score ledger rows end at `L` and have no Visualization score."
    describes rows that never existed (no `adrian/ledger.tsv` before 001). Its last line,
    "`web/check.py` gates format, links, and bilingual parity separately from the judgement scores.",
    repeats `SKILL.md`'s **Gates** bullet.
  - `loop.md`: "Enable the commit hook once per clone with `git config core.hooksPath .githooks`…"
    repeats Spark's rule index "Before committing" paragraph.
  - `modification.md`: "When moving a file to another depth, update every relative link inside it.
    Keep links in SKILL.md free of `#anchor` fragments." is enforced by `adrian.py lint-skill`,
    which the same file requires after every edit.
  - Steps 1–6 each open with "Run inside the topic loop's orchestrator frame.", which `SKILL.md` §3
    already states for every step.
- **Change:** Delete those four `sectors.md`, `loop.md` and `modification.md` sentences, and the
  opening frame line of steps 1–6. Keep Step 7's line, because it states real exceptions. Run
  `lint-skill` to confirm `loop.md` is still reachable from `SKILL.md`.
- **Expected outcome:** Shorter files with one source for each rule, and no stale sentence about
  ledger rows that never existed.
