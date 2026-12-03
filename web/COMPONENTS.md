# Spark Web Components & Page Archetypes Registry

This file is the authoritative whitelist of page layouts, UI components, data-driven visualizations, and declarative animation blocks (`spark-visual`) for the Spark web portal. Read [web/AGENTS.md](AGENTS.md) before modifying this registry.

Any component, archetype, or animation engine not listed here is **unapproved** and must not be emitted by `web/build.py` or embedded in Markdown.

---

## 1. Approved Page Archetypes

Every generated HTML page in `dist/` must use one of these six templates under `web/templates/`.

| Archetype ID | Source Paths | Purpose & Required Regions |
|---|---|---|
| `home` | Generated root (`/`, `/zh-tw/`) | Project overview, entry reading map, quick links to Canon, active Forecast Trees, Wiki categories, Knowledge Graph launcher, and repository stats (`canon` vs `draft` counts). |
| `wiki-entry` | `wiki/<kind>/*.md`, `wiki-tw/<kind>/*.md` | Three-column long-form reader: Left nav tree, Center header metadata card (`kind`, `status`, `grounding`, `era`) + structured prose + Validation evidence cards + Open Questions links, Right sticky TOC + `depends_on` + Backlinks. |
| `forecast-tree` | `forecasts/*.md`, `forecasts-tw/*.md` | Forecast overview metadata (`id`, `period`, `evidence_cutoff`, `updated`, `lifecycle`), interactive probability tree canvas, milestone criteria table, and structured fork cards with conditional/cumulative probabilities and revision history. |
| `canon-doc` | `canon/laws*.md`, `canon/timeline*.md` | Authoritative reference layout: numbered physical-law cards (for `laws`) or filterable shared/branch timeline view (for `timeline`), plus cross-references to dependent entries. |
| `story` | `stories/*.md`, `stories-tw/*.md` | Distraction-minimized narrative reading column paired with a collapsible "Worldbuilding Basis" panel listing `uses` dependencies, branch scope, and canon/draft status of referenced entries. |
| `index-log` | `open-questions*.md`, Knowledge Graph page | Filterable registry or archival log view: filter controls (by branch, category, or date) + structured table/list view. |

The `wiki-entry`, `forecast-tree`, `canon-doc`, and `story` archetypes provide an optional **hero region** below the metadata strip, filled only by a `scene-3d` block with `"placement": "hero"` ([web/SCENES-3D.md](SCENES-3D.md#hero-placement)); without one the region is not rendered.

Every archetype displays the last modification time below its main heading. The HTML `time` element carries the Git commit timestamp with seconds and its original UTC offset. On page load and navigation, the browser displays it in the reader’s time zone with the local offset, formatted in the page language. Document pages use the last commit affecting their Markdown source. Home and graph pages use the most recent content change in the sections they include for that language, including additions and removals. If the build has no recorded time, it displays a localized “unavailable” value.

---

## 2. Core UI Components

All components must consume CSS custom properties exclusively from `web/tokens.css` and user-visible labels exclusively from `web/i18n/{en,zh-tw}.json`.

| Component | Class Prefix | Contract |
|---|---|---|
| Global Header | `.sp-header` | Brand link, search trigger (`/` or `Ctrl/Cmd+K`), exact 1:1 language switcher (`EN` / `繁中`), theme toggle (when enabled), mobile nav drawer button. |
| Navigation Tree | `.sp-nav` | Collapsible groups matching repository taxonomy (`Forecasts`, `Canon`, `Wiki` → `Concepts / Tech / Society / Places / Eras`, `Stories`, `Open Questions`). The forecast directory is the first item in its group. Supports filtering by `status` and `grounding`. |
| Metadata Strip | `.sp-meta` | Displays frontmatter key-value pairs as semantic badges (`status`, `grounding`, `kind`, `lifecycle`, `evidence_cutoff`, `updated`). |
| Validation Evidence Card | `.sp-validation` | Automatically wraps `## Validation` / `## 驗證` subsections (`Physics` / `物理`, `Consistency` / `一致性`, `Motive` / `動機`) with distinct accent borders (`--val-*-accent`), monospace calculation highlights, and an aggregated citation list. |
| Dependency & Backlink Panel | `.sp-relations` | Renders outbound `depends_on` / `uses` links and build-computed inbound backlinks with each target's `status` and `grounding` indicator. |
| Open Questions Callout | `.sp-open-q` | Highlights unresolved checks at the end of an entry and links directly to `open-questions.md` / `open-questions-tw.md`. |
| Citation List | `.sp-citations` | Deduplicated list of external scientific/institutional sources cited in the page. |
| Search Modal | `.sp-search` | Client-side instant search over `search-index-{en,zh-tw}.json` with keyboard navigation (`ArrowUp`/`ArrowDown`/`Enter`/`Esc`). |

---

## 3. Data-Driven Visualizations (Auto-Generated)

These engines consume build-time JSON emitted by `web/build.py`. Authors do not hand-code them in Markdown.

| Engine | Script | Input Data | Behavior |
|---|---|---|---|
| Interactive Forecast Mind-Map | `web/js/forecast-tree.js` | One embedded JSON payload per Markdown tree overview. A topic page with several baseline questions renders a separate map and leaf total for each. | Renders an interactive horizontal event map (never a raw ASCII text dump). Each card is an event: the fork question its outcomes answer, titled with the achieved outcome for a binary fork or the fork heading for a graded fork, with its deadline year and the path probability of reaching it. Outcomes are labelled pills on the branches leaving the event: `Happens` (solid branch, filled dot) and `Doesn't happen` (dashed branch, hollow dot) for a binary fork, following the template's achieved-first row order, or the outcome names for a graded fork; each pill shows the conditional probability. A branch leads to the next event or to an end-state cap showing the leaf's cumulative path probability and resolution. Branch polarity never uses the resolution colours. Branches are weighted by cumulative path probability. Events, pills and end caps are keyboard-operable buttons; selecting one illuminates its ancestral path from baseline and updates an attached inspector (an event shows its question, deadline, signals and branch split; an outcome shows its conditional & cumulative probabilities, confidence, resolution and rationale). |
| Knowledge Dependency Graph | `web/js/knowledge-graph.js` | `dist/graph.json` | Interactive graph of all entries and `depends_on` / `uses` edges, filterable by `kind`, `status`, and `grounding`, with node preview and click-to-navigate. |
| Structured Timeline | `web/js/timeline.js` | Parsed `canon/timeline*.md` | Filterable view separating shared premises from named-branch timelines. |

---

## 4. Declarative Visual & Animation Blocks (`spark-visual`)

Authors and agents may embed approved physics/engineering animations in Markdown using a fenced code block with language tag `spark-visual` containing valid JSON.

### 4.1 Common Envelope Schema (Required for All Types)

```json
{
  "type": "orbital-transfer | energy-budget | phase-progression | scene-3d",
  "id": "lowercase-kebab-unique-within-page",
  "title": "Human-readable title in the page's language",
  "scale_mode": "schematic | to-scale",
  "caption": "Short explanation including explicit scale/assumption note",
  "params": {}
}
```

Validation rules enforced by `web/check.py`:
- `type` must be one of the approved engine IDs in Section 4.2.
- `id` must be lowercase-kebab and unique within the page (matching across EN and ZH-TW counterparts).
- `scale_mode` is mandatory (`"schematic"` or `"to-scale"`); the renderer automatically displays a visible scale badge from `web/i18n/`.
- `title` and `caption` must be non-empty strings localized to the file's language.
- All animation engines must provide Play / Pause / Reset controls and honor `@media (prefers-reduced-motion: reduce)` by rendering a clear static keyframe state by default.

### 4.2 Approved Animation Engines

#### `orbital-transfer`
- **Script**: `web/js/animations/orbital-transfer.js`
- **Use case**: Illustrating orbital acceleration, momentum recoil, flyby/rendezvous geometry, and lunar-Earth cargo trajectories.
- **Required `params`**:
  - `origin_label` (string), `target_label` (string)
  - `delta_v_km_s` (number > 0)
  - `payload_mass_t` (number > 0)
  - `show_recoil` (boolean) — highlights equal-and-opposite impulse on the accelerator/station.

#### `energy-budget`
- **Script**: `web/js/animations/energy-budget.js`
- **Use case**: Interactive physics calculator & animated flow showing kinetic energy ($E = \frac{1}{2}mv^2$), conversion efficiency, average power ($P_{\text{avg}} = E/t$), and storage buffering.
- **Required `params`**:
  - `mass_t` (number > 0), `mass_range_t` (`[min, max]`)
  - `delta_v_km_s` (number > 0), `delta_v_range_km_s` (`[min, max]`)
  - `efficiency` (number in `(0, 1]`)
  - `cadence_per_day` (number > 0)

#### `phase-progression`
- **Script**: `web/js/animations/phase-progression.js`
- **Use case**: Step-by-step progression of infrastructure milestones (e.g., lunar `S → L → H → I` or modular base expansion).
- **Required `params`**:
  - `stages` (array of 2–6 objects, each with `code`, `label`, `summary`, and optional `metric`).

#### `scene-3d`
- **Script**: `web/js/three/stage.js`, with the style kit `web/js/three/kit.js` and per-subject models in `web/js/three/models/`. Status: specified, not yet implemented; the build rejects the type until [ROADMAP](ROADMAP.md) Phase 7.2 is done.
- **Use case**: Interactive three.js 3D scenes that show spatial structure: base layouts, spacecraft, formations, stage-by-stage growth.
- **Required `params`**: `model` (string, a registered model ID). Optional: `model_params`, `placement` (`inline` | `hero`), `camera`, `focus`, `annotations`, `views`, `poster`.
- **Schema, look, model contract, accessibility, and verification**: [web/SCENES-3D.md](SCENES-3D.md). Adding a model or kit part follows that file, not Section 5.

---

## 5. Procedure for Adding New Components or Engines

1. Propose and document the new archetype, UI component, or `spark-visual` engine in this file (`web/COMPONENTS.md`) with its exact schema and accessibility behavior.
2. Implement styles using only `web/tokens.css` variables; never hardcode colors or inline styles.
3. Add all new UI labels to both `web/i18n/en.json` and `web/i18n/zh-tw.json`.
4. Add schema validation rules to `web/check.py`.
5. Verify with `python3 web/build.py` and `python3 web/check.py`.
