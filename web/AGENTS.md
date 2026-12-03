# Web presentation and design consistency rules

Applies to `web/`, `assets/media/`, and any visual or interactive presentation of repository content. Read [templates/AGENTS.md](../templates/AGENTS.md) for bilingual synchronization and link rules, [canon/AGENTS.md](../canon/AGENTS.md) for status and branch meanings, [wiki/AGENTS.md](../wiki/AGENTS.md) for entry metadata, and [forecasts/AGENTS.md](../forecasts/AGENTS.md) for forecast tree structure. For phased implementation milestones, see [web/ROADMAP.md](ROADMAP.md).

## Core principles

1. **Markdown is the single source of truth.** All worldbuilding, physical validation, forecast trees, stories, session logs, and open questions live in their existing Markdown directories. `web/build.py` deterministically compiles Markdown into static files under `dist/`. Session logs are internal working records and are never published: the build skips `sessions/` and drops content's session citations, removing a whole sentence or list item when it exists only to cite a session. Do not add session pages, navigation, search records, or links to the portal. Never hand-edit `dist/`, and never duplicate or fork worldbuilding prose inside HTML templates or JavaScript.
2. **Zero-dependency Python SSG stack.** Build tooling uses Python 3 (standard library first). Frontend output uses semantic HTML5, modular CSS driven by `web/tokens.css`, vanilla ES Modules, SVG/Canvas visualizations, and KaTeX for math. Do not introduce Node.js, npm, React, Tailwind, or alternative CSS/JS frameworks without explicit maintainer approval. Two exceptions are approved: the dev-time [Modern Web Guidance](#modern-web-guidance) CLI, which never enters the build, `web/check.py`, CI, or `dist/`; and three.js, vendored at a pinned version under `web/vendor/three/` for [3D scenes](#3d-scenes).
3. **English for code and rules.** Keep agent guides, component specs, code, identifiers, comments, and schemas in English. User-facing UI strings live exclusively in `web/i18n/en.json` and `web/i18n/zh-tw.json`.

## Design tokens and styling discipline

The visual identity is **Editorial Observatory**: a high-craft scientific publication meets precision observatory instrument. Default dark mode uses **Obsidian & Warm Starlight** (neutral carbon-ink surfaces, warm alabaster typography, solar amber focal accents, editorial serif display titles paired with clean sans-serif prose and tabular monospace telemetry); optional light mode uses **Archival Paper**. Avoid generic dark-navy/neon-cyan dashboard tropes, full-page background grid clutter, and plain-text ASCII visualizations.

- **`web/tokens.css` is authoritative.** All colors, typography, spacing, borders, radii, shadows, z-index layers, and semantic badge colors (`status`, `grounding`, `resolution`, `lifecycle`, `kind`) are defined in `web/tokens.css`.
- **No hardcoded colors.** Do not write hex (`#...`), `rgb()`, `rgba()`, `hsl()`, or named colors in `web/styles/*.css`, `web/templates/*`, or `web/js/*`. Always reference CSS custom properties (`var(--...)`). Canvas and SVG scripts must read active token values via `getComputedStyle(document.documentElement)`.
- **No ad-hoc inline styles.** Do not add inline `style="..."` attributes in templates or Markdown. Only registered visualization engines may set computed geometric properties (e.g., coordinates, dimensions, transforms).
- **Theme extensibility.** Preserve token-driven light-mode readiness; never assume dark-only raw values inside components.

## Page archetypes and component whitelist

- **Fixed page archetypes.** Every generated page must use one of the six approved archetypes defined in [web/COMPONENTS.md](COMPONENTS.md): `home`, `wiki-entry`, `forecast-tree`, `canon-doc`, `story`, or `index-log`. Do not create bespoke one-off layouts for individual Markdown entries.
- **Approved components only.** Markdown entries may embed only the declarative visual blocks (`spark-visual`) and UI components registered in [web/COMPONENTS.md](COMPONENTS.md). Never embed raw `<script>`, custom `<style>`, or arbitrary `<canvas>` tags inside Markdown content.
- **Adding a new component or animation engine.** Before using a new component or animation type:
  1. Document its purpose, props/JSON schema, and accessibility behavior in [web/COMPONENTS.md](COMPONENTS.md).
  2. Implement it under `web/js/` using only `web/tokens.css` tokens and respecting `prefers-reduced-motion`.
  3. Register its schema in `web/check.py`.

## 3D scenes

Before adding, changing, or reviewing a 3D scene — a `scene-3d` block in any page, a model or kit file under `web/js/three/`, or the vendored three.js — read [web/SCENES-3D.md](SCENES-3D.md). It owns the Observatory Maquette look, the block schema and hero placement, the kit and model contracts, fidelity rules, and scene verification.

## Modern Web Guidance

[Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) (MWG) is a catalog of vetted web-platform guides with Baseline compatibility data. Every agent uses it through its CLI, with or without an agent-specific plugin.

- **Command.** `DISABLE_TELEMETRY=1 npx -y modern-web-guidance@1.0.2`, written `mwg` below. This pinned version is the single place to bump it; `mwg --help` lists commands. It needs Node 22+ and network access on first run. If it is unavailable, continue without it and say so in your report.
- **Telemetry stays off.** Every MWG call, including calls an agent plugin or skill issues, runs with `DISABLE_TELEMETRY=1` in its environment; add it to any MWG command that lacks it.
- **Browser support policy.** This project's Baseline target is Baseline Widely available. Use Newly available features only behind feature detection with graceful degradation (`@supports`, `"startViewTransition" in document`). Never add polyfills; use a lightweight fallback or redesign instead.
- **Precedence.** This guide wins over MWG. Translate guide examples into repository terms: `var(--...)` tokens for every color, UI strings in `web/i18n/`, new components registered through [web/COMPONENTS.md](COMPONENTS.md) and `web/check.py`.

When writing or changing HTML, CSS, or client-side JS in `web/`:

1. Run `mwg search "<capability>"` with a 2–5 word query per capability (`"light dismiss dialog"`, `"balanced heading wrap"`); split compound tasks into separate searches.
2. Run `mwg retrieve <id>[,<id>...]` for each matching guide plus the discipline guide that applies (`html`, `css`, `js`, `accessibility`, `performance`, `color`, `typography`).
3. Implement, then check the code against every retrieved guide's patterns and fallbacks under the policy above. Name each guide ID that shaped the change in your report.

For a broad modernization audit, run `mwg legacy-scan web --json`, keep or drop each finding by its `keepWhen` / `dropWhen` rubric, and report the verified findings before editing. The scan checks only about 20% of the catalog, so zero findings does not mean the code is modern.

## Scientific evidence and reasoning integrity

- **Preserve rigor.** Rendering must preserve all calculations, assumptions, citations, branch scopes, and unresolved checks. Never silently omit, simplify, or hide caveats in ways that make `draft` or `speculative` material appear established or canon.
- **Mandatory metadata badges.**
  - Wiki entries must prominently display `kind`, `status` (`canon` | `draft` | `retconned`), and `grounding` (`established` | `plausible` | `speculative`).
  - Forecast trees must prominently display `evidence_cutoff`, `updated`, `lifecycle`, and per-outcome conditional probability, cumulative path probability, confidence, and `resolution`.
- **Structured validation sections.** Recognize standard `## Validation` / `## 驗證` subsections (`Physics` / `物理`, `Consistency` / `一致性`, `Motive` / `動機`) and render them with clear visual distinction while keeping the underlying Markdown unchanged.

## Static media and diagrams (`assets/media/`)

- Store static illustrations and diagrams in `assets/media/<slug>/` with lowercase-kebab filenames (e.g., `assets/media/lunar-resource-utilization/ice-extraction-flow.svg`). Prefer clean vector `.svg` for diagrams and compressed `.webp`/`.png` for editorial illustrations (aspect ratio `16:9` or `3:2`).
- Match the **Editorial Observatory** visual style: calm neutral carbon-ink (`#0b0c0f`) or transparent backgrounds, warm alabaster (`#f2efe9`) linework, solar amber (`#e2a856`) focal highlights, and understated scientific clarity — avoid neon cyberpunk glows, cluttered lens flares, or cartoon styling.
- Every embedded image must include:
  - Descriptive `alt` text and caption in the page's language (synchronized across English and Taiwan Traditional Chinese).
  - Explicit scale disclosure in the caption or `alt` text: **Schematic (not to scale)** / **示意圖（非等比例）** or **To scale** / **等比例圖**.
  - Physical consistency with [canon/laws.md](../canon/laws.md).

## Bilingual UI synchronization

- Never hardcode user-visible UI labels in templates or JS. Add every UI key to both `web/i18n/en.json` and `web/i18n/zh-tw.json` in the same change.
- Language switching must link exact bilingual counterparts (`wiki/` ↔ `wiki-tw/`, `forecasts/` ↔ `forecasts-tw/`, `stories/` ↔ `stories-tw/`, `canon/<name>.md` ↔ `canon/<name>-tw.md`, `open-questions.md` ↔ `open-questions-tw.md`).

## Verification gate

Before committing any web, visual, or content change affecting the portal:
1. Run `python3 web/check.py` — this executes all static quality gates (frontmatter & enum validation, bilingual 1:1 file and i18n symmetry, zero hardcoded colors in `web/styles/` and `web/js/`, zero inline styles in `web/templates/`, `spark-visual` JSON schema & bilingual parity, image `alt` & path checks, forecast branch polarity (achieved outcome first in two-outcome forks), no `sessions/` pages or references in `dist/`) AND runs `python3 web/build.py` to verify zero unresolved placeholders and zero broken internal links in `dist/`.
2. Confirm exit code `0` (`SPARK WEB CHECK PASSED`).
3. For any visual, layout, or visualization change, visually verify the rendered result (e.g., capture a screenshot via headless Chrome and inspect it directly) to confirm no text clipping, alignment skew, or broken layout before reporting done.
4. Enable the repository pre-commit hook once per local clone via `git config core.hooksPath .githooks` so [.githooks/pre-commit](../.githooks/pre-commit) runs `python3 web/check.py` automatically before every commit.
5. For local preview: `python3 -m http.server 8001 -d dist`.
6. Deployment to GitHub Pages is automated via [.github/workflows/deploy-web.yml](../.github/workflows/deploy-web.yml) on push to `main` (or manual `workflow_dispatch`), gated on `python3 web/check.py`.
