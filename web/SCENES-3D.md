# 3D scenes (`scene-3d`)

A page may show a three.js 3D scene to explain something spatial: how a lunar base is laid out, what a spacecraft looks like, how an accelerator formation is arranged. Every scene, whoever builds it, looks like part of one set of **Observatory Maquette** models: precise, matte scale models on an observatory bench, in the site's Editorial Observatory style. This file is the standard for building, embedding, and refining scenes. It extends [web/AGENTS.md](AGENTS.md) and the `spark-visual` envelope in [web/COMPONENTS.md](COMPONENTS.md); their rules still apply.

## Status

Standard defined; engine not yet built. `web/build.py` and `web/check.py` reject `scene-3d` blocks until [ROADMAP Phase 7](ROADMAP.md) step 7.2 is marked done. Embed scenes in content only after that. Until then, this file is the specification for implementing the engine, kit, and checks.

## Ownership: who controls what

Consistency comes from one rule: models supply **geometry only**. Everything that sets the look belongs to shared code.

| Layer | Path | Owns | Who changes it |
|---|---|---|---|
| Page block | `spark-visual` JSON in Markdown | Which model, its parameters, camera, views, localized title/caption/annotations, hero placement | Any agent writing a page |
| Engine | `web/js/three/stage.js` | Renderer, camera, lights, background, environment, controls, annotation pins, loading, accessibility, theming, budgets | Engine maintenance only; changes affect every scene |
| Kit | `web/js/three/kit.js` | Material roles, mesh helpers, the shared parts library, anchors | Any agent, following [Kit](#kit-webjsthreekitjs) |
| Model | `web/js/three/models/<model-id>.js` + `<model-id>.meta.json` | Parametric geometry for one subject, built from the kit | Any agent, following [Models](#models) |
| three.js | `web/vendor/three/` | Pinned, vendored library | Version upgrades only, following [Vendored three.js](#vendored-threejs) |

## When a page uses a scene

Use a scene when the reader needs to see **spatial** structure: layout, assembly, relative size, geometry, or how a structure changes shape between stages. Quantities, flows, and probabilities belong to the existing engines (`energy-budget`, `phase-progression`, forecast maps); a timeline is not a scene.

Any archetype that renders Markdown may contain scenes: `wiki-entry`, `forecast-tree`, `canon-doc`, `story`. Limits: at most **2 scenes per page**, hero included.

## Page block

A scene is a `spark-visual` block with `"type": "scene-3d"`. The common envelope (`id`, `title`, `scale_mode`, `caption`) applies unchanged.

```json
{
  "type": "scene-3d",
  "id": "lunar-base-overview",
  "title": "Lunar surface base at the logistics stage",
  "scale_mode": "schematic",
  "caption": "Schematic (not to scale): pressurized habitats under regolith shielding beside a landing pad; later-stage modules shown translucent.",
  "params": {
    "model": "lunar-surface-base",
    "model_params": { "stage": "L", "habitat_modules": 4 },
    "placement": "hero",
    "camera": "three-quarter",
    "annotations": [
      { "anchor": "habitat", "label": "Pressurized habitat", "note": "Buried under regolith for radiation shielding.", "grounding": "plausible" },
      { "anchor": "landing-pad", "label": "Landing pad" }
    ],
    "views": [
      { "label": "Stage S", "model_params": { "stage": "S" }, "camera": "top" },
      { "label": "Stage L", "focus": "habitat" }
    ],
    "poster": "assets/media/lunar-base-development/lunar-base-overview.webp"
  }
}
```

| Field | Required | Rule |
|---|---|---|
| `model` | yes | A model ID with a file in `web/js/three/models/`. |
| `model_params` | no | Keys and values valid against the model's `meta.json`; omitted keys take its defaults. |
| `placement` | no | `"inline"` (default) or `"hero"`. See [Hero placement](#hero-placement). |
| `camera` | no | `"three-quarter"` (default), `"front"`, `"side"`, or `"top"`; framed to the model's bounds. |
| `focus` | no | An anchor ID; the camera frames that anchor's object instead of the whole model. |
| `annotations` | no | 0–8 items. `anchor` must be in the model's `meta.json` anchors; `label` (short noun phrase) required; `note` (one sentence) and `grounding` (`established` \| `plausible` \| `speculative`) optional. |
| `views` | no | 2–6 items, each with a required `label` and optional `model_params` (merged over the block's), `camera`, `focus`. The scene opens on the first view. |
| `poster` | no | Fallback image; see [Fallback](#fallback). |

All words live in the block, localized to the file's language; models contain no reader-facing text. Bilingual parity: the EN and ZH-TW blocks with the same `id` share `model`, `model_params`, `placement`, `camera`, `focus`, `poster`, annotation anchors and order, and view count with each view's non-text fields. Only `title`, `caption`, `label`, and `note` differ.

### Hero placement

`"placement": "hero"` displays the scene full-width at the top of the page, below the metadata strip. One hero per page. Write the hero block directly after the `# ` title and before the first `## ` heading, so the source order matches the rendered order; the build places it in the archetype's hero region. The hero uses a wider frame and opens with a slow turntable rotation that stops at the first interaction.

## Observatory Maquette: the look

The engine and kit enforce this look. When writing a model, follow the material rules below; the engine handles the rest.

- **Form.** Clean, readable volumes with modest detail, like a museum scale model: small bevels, real proportions, no surface noise or greebling for its own sake.
- **Surfaces.** Matte, flat-colored role materials with crisp, thin edge lines drawn by the kit. No image textures, normal maps, or photoreal materials.
- **Light.** One warm key light at a low sun angle (about 30° elevation) casting soft shadows, plus a dim cobalt fill. Models add no lights.
- **Background.** The figure's token surface color. `surface` scenes stand on a regolith ground patch that fades into the background; `space` scenes float, with a sparse, static starfield in the dark theme only.
- **Accent.** Solar amber (`mat.accent`) marks the focal subject or the selected annotation, and nothing else. A model uses it on at most one part.
- **Camera.** Perspective lens with a 35° field of view; orbit and zoom within limits; surface scenes never go below the horizon.
- **Motion.** Calm. Models may animate only what the page discusses (a rotating habitat ring, a deploying radiator), via `update(t)`. No pulsing, flashing, bloom, glow, lens flares, or particle effects.
- **Scale cues.** A habitat-scale scene includes `parts.humanFigure()` (1.8 m) near the subject. A `to-scale` scene also shows `parts.scaleBar()` in meters.

## Engine (`web/js/three/stage.js`)

The engine implements the look and the page behavior for every scene. Requirements:

- **Mounting.** Registered in `web/js/visuals.js` as `scene-3d`. It loads three.js with a dynamic `import()` when the figure comes within one viewport of the screen (the hero loads immediately), and reserves the frame's size with CSS `aspect-ratio` beforehand so nothing shifts: 16:9 inline, 21:9 hero, 4:3 below 820 px.
- **Rendering.** WebGL2 `WebGLRenderer` with antialiasing, device pixel ratio capped at 2, sRGB output, and soft shadow maps. It renders on demand (after interaction, view change, resize, theme change, or while `update` runs), stops when the figure is off screen, and disposes the renderer, geometries, and materials when the page is navigated away (`app.js` swaps pages without a reload).
- **Theme.** Reads every `--viz3d-*` token through `getComputedStyle`, and re-reads and re-renders when `data-theme` changes.
- **Controls.** OrbitControls (drag to orbit, wheel or pinch to zoom, panning off) with distance limits derived from the model's bounds. Keyboard when the canvas has focus: arrow keys orbit, `+`/`−` zoom, `R` resets. Control-row buttons: Reset view; Play/Pause whenever a turntable or `update` exists; the view stepper when `views` exists. All button labels come from `web/i18n/`.
- **Annotations.** Numbered HTML pins projected onto anchor positions, with a matching numbered list below the canvas that shows label, note, and a grounding badge. Activating a pin or list item moves the camera to frame that anchor and highlights it in amber. Pins whose anchor the current view does not register are hidden.
- **Accessibility.** The canvas has `role="img"` and an `aria-label` made from the title and caption. The caption and annotation list are ordinary HTML text. With `prefers-reduced-motion: reduce`, the turntable and `update` start paused and camera moves are instant.
- **Budgets.** In development builds the engine warns in the console when a scene exceeds 150,000 rendered triangles or 300 draw calls.

## Kit (`web/js/three/kit.js`)

The kit is the only route by which models touch three.js. Models import `kit` from `../kit.js`; it exposes:

| Member | Purpose |
|---|---|
| `kit.THREE` | The three.js namespace, for geometry classes, `Group`, vectors, and math. |
| `kit.mat.<role>` | Shared materials, one per role (table below). |
| `kit.mesh(geometry, material, opts)` | Creates a mesh with edge lines and shadows; `opts.edges` and `opts.castShadow` default to `true`. |
| `kit.instanced(geometry, material, count)` | Creates an instanced mesh for repeated items (panels, bolts, lights). |
| `kit.parts.<name>(opts)` | Parametric parts library, in meters. |
| `kit.anchor(id, object, offset)` | Registers an annotation and focus target at an object, with an optional `[x, y, z]` offset in meters. |

| Material role | Token | Use for |
|---|---|---|
| `hull` | `--viz3d-hull` | Pressure vessels, spacecraft bodies, primary structures |
| `structure` | `--viz3d-structure` | Trusses, frames, mechanisms, legs |
| `regolith` | `--viz3d-regolith` | Ground, berms, shielding soil, rocky bodies |
| `glass` | `--viz3d-glass` | Windows, domes, transparent covers (translucent) |
| `solar` | `--viz3d-solar` | Photovoltaic surfaces |
| `radiator` | `--viz3d-radiator` | Heat-rejection panels |
| `accent` | `--viz3d-accent` | The single focal part (see the accent rule in the look) |
| `ghost` | `--viz3d-ghost` | Planned, later-stage, or speculative parts (translucent) |

Edge lines use `--viz3d-edge`; the engine's lights use `--viz3d-key-light` and `--viz3d-fill-light`; stars use `--viz3d-star`. A new material role requires a new `--viz3d-*` token in both themes in `web/tokens.css` and a row in this table, in the same change.

**Parts library.** The initial set: `cylinderModule`, `dome`, `inflatableHabitat`, `truss`, `solarArray`, `radiatorPanel`, `regolithBerm`, `dish`, `dockingPort`, `landingPad`, `terrainPatch`, `sphereBody`, `orbitRing`, `humanFigure`, `scaleBar`. The library grows: when geometry you write for a model would plausibly serve another subject, add it to `kit.parts` instead of keeping it in the model. Part options are in meters and named in `snake_case` with units (`radius_m`, `length_m`, `tilt_deg`). A kit change reaches every model, so its verification covers every model (see [Verification](#verification)).

## Models

A model is a parametric builder for one subject, reusable across pages: one `lunar-surface-base` serves the lunar base wiki entry and every forecast that shows a base stage, through different `model_params`.

**Files.** `web/js/three/models/<model-id>.js` and `web/js/three/models/<model-id>.meta.json`; `<model-id>` is lowercase-kebab and names the subject, not the page.

**`meta.json`.**

```json
{
  "id": "lunar-surface-base",
  "summary": "Surface base: habitats, shielding berms, power, landing pad; grows by stage.",
  "environment": "surface",
  "params": {
    "stage": { "type": "enum", "values": ["S", "L", "H", "I"], "default": "S" },
    "habitat_modules": { "type": "integer", "min": 1, "max": 12, "default": 2, "unit": "count" },
    "show_planned": { "type": "boolean", "default": true }
  },
  "anchors": ["habitat", "landing-pad", "power-field", "berm"]
}
```

`environment` is `"surface"` or `"space"`. Parameter types are `enum`, `integer`, `number` (with `min`, `max`, `unit`), and `boolean`; every parameter has a `default`. Anchors are lowercase-kebab.

**`build` contract.**

```js
import { kit } from "../kit.js";

export function build(params) {
  const { THREE, mat, parts, mesh, anchor } = kit;
  const root = new THREE.Group();
  const hab = parts.cylinderModule({ radius_m: 2.2, length_m: 8 });
  root.add(hab);
  anchor("habitat", hab, [0, 3, 0]);
  return { root };            // optional: update(t) for page-discussed motion
}
```

- `params` arrives fully resolved: defaults applied, values validated. Geometry uses real units in meters.
- Every anchor in `meta.json` is registered under at least one parameter set.
- A new parameter on an existing model defaults to the old geometry, so pages already using the model render unchanged.
- The file stays under 500 lines; larger models move reusable geometry into the kit.

**Static rules, enforced by `web/check.py`.** A model file imports only `../kit.js`. It creates meshes through `kit.mesh`, `kit.instanced`, and `kit.parts`, and takes materials from `kit.mat`. These never appear in a model file: `new THREE.Mesh(`, any `Material(`, `Light(`, `Camera(`, `Scene(`, `WebGLRenderer`, `Color(`, color literals (`#…`, `0x…`, `rgb(`, `hsl(`), `fetch(`, `import(`, `document`, `window`, `localStorage`, `requestAnimationFrame`, `setTimeout`, `setInterval`.

## Fidelity: a scene is a claim

A 3D model persuades more than prose, so it carries the page's scientific discipline ([web/AGENTS.md: Scientific evidence and reasoning integrity](AGENTS.md#scientific-evidence-and-reasoning-integrity)):

- Every annotation names something the page text states; a `note` restates the page and adds no new claim. An annotation's `grounding`, when given, matches the grounding the page assigns to that element.
- Unlabeled detail stays generic and in neutral roles, and implies no capability the page does not discuss (no unmentioned reactors, weapons, or vehicles).
- Dimensions in a `to-scale` scene match the numbers in the page text. Anything else is `schematic`, and the caption says so.
- Parts that the page describes as planned, later-stage, or speculative use `mat.ghost`, switchable through a model parameter.
- A branch-scoped page shows only its branch's configuration.
- When a page's claims change, update its scene's parameters and annotations in the same change, in both languages.

## Fallback

When WebGL, JavaScript, or the three.js load is unavailable, the figure still shows its title, caption, and annotation list as text, plus a localized "3D view unavailable" note. The optional `poster` adds a still image of the opening view in the dark theme, shown while loading and in place of a failed render. It lives at `assets/media/<page-slug>/<scene-id>.webp` and follows the static-media rules in [web/AGENTS.md](AGENTS.md#static-media-and-diagrams-assetsmedia). Its alt text is the block's title and caption. Posters become required for hero scenes once a poster-render script exists (ROADMAP Phase 7.4).

## Vendored three.js

three.js is the approved exception to the zero-dependency stack. It is vendored, not installed: no npm, no CDN.

```text
web/vendor/three/
├── manifest.json        # {"version": "r<NNN>", "files": {"<path>": "sha256-…"}}
└── r<NNN>/
    ├── three.module.min.js
    ├── addons/controls/OrbitControls.js
    └── LICENSE
```

- Files come from the official three.js release at the pinned version; `web/check.py` verifies every hash in `manifest.json`.
- On pages that contain a `scene-3d` block, `web/build.py` emits an import map that maps `three` and `three/addons/` to the vendored directory, placed before the module scripts. Only `stage.js` and `kit.js` import three.js; models reach it through `kit.THREE`.
- The renderer is WebGL2. WebGPU rendering stays out until it reaches Baseline Widely available.
- Upgrading: replace the version directory, update `manifest.json`, and verify every model (see [Verification](#verification)).

## Workflow: adding or refining a scene

1. **Name the spatial question.** Write one sentence stating what the reader should see that the prose conveys poorly. Done when that sentence exists and is spatial; it becomes the opening of the caption. If it is about quantities or time, use an existing engine instead and stop here.
2. **Find a model.** Read every `web/js/three/models/*.meta.json`. Done when you have picked a model whose parameters and anchors cover every element the scene will label, or have listed the elements no model covers.
3. **Build or extend the model.** Write a new model or add parameters and anchors to an existing one, following [Models](#models) and [Fidelity](#fidelity-a-scene-is-a-claim). Done when every `meta.json` anchor is registered and the model file follows every static rule.
4. **Promote shared geometry.** Done when no function in the model would serve a different subject; any that would are now `kit.parts`.
5. **Embed in both languages.** Add the block to the page and its counterpart, deciding inline or hero. Done when the two blocks differ only in `title`, `caption`, `label`, and `note`.
6. **Verify.** See below.

## Verification

1. Run `python3 web/check.py` and confirm exit code `0`.
2. Screenshot with headless Chrome using WebGL through SwiftShader (`--use-angle=swiftshader --enable-unsafe-swiftshader`). Capture each changed scene in its opening view and every view, in dark and light themes, at 1440 px and 390 px widths. A kit, engine, or three.js change instead covers the opening view of **every** model in the dark theme.
3. Inspect each screenshot and the console. Done when every check holds: the subject is framed and unclipped; pins and labels do not overlap or clip; amber appears only on the focal part or selection; ghost parts read as translucent; the scale cue is present where required; the console shows no errors or budget warnings.
