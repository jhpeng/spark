// Spark Web Portal — Interactive Forecast Event Map
// Consumes enriched JSON embedded by web/build.py (tree + fork metadata, rationale, signals).
//
// Every node is an event (a fork question). Its outcomes are the labelled branches leaving it:
// "Happens" / "Doesn't happen" for a binary fork, the outcome names for a graded fork. A branch
// leads to the next event that history faces, or to an end-state cap holding its path probability.

const NS = "http://www.w3.org/2000/svg";

// Geometry is in CSS pixels at zoom 1, so SVG text renders at its stylesheet size.
const EVENT_W = 248;
const END_W = 112;
const END_H = 46;
const START_W = 78;          // room left of the first event for the baseline marker
const CURVE_W = 52;          // horizontal run in which sibling branches fan out
const PILL_LEAD = 8;         // gap between the end of the fan and a branch pill
const PILL_TAIL = 16;        // gap between a branch pill and the node it leads to
const PILL_PAD_X = 10;
const PILL_DOT_W = 13;
const PILL_PROB_GAP = 8;
const PILL_H = 26;
const PILL_LINE_H = 15;
const PILL_MAX_UNITS = 26;   // visual width units per graded-outcome line (CJK = 2)
const PILL_MAX_LINES = 2;
const ROW_GAP = 18;
const PAD_X = 20;
const PAD_Y = 22;
const TITLE_UNITS = 30;
const TITLE_MAX_LINES = 3;
const LINE_H = 18;
const TITLE_Y0 = 42;
const YEAR_RE = /\b(20\d{2}|21\d{2}|30\d{2})\b/;
const HEADING_PREFIX_RE = /^\s*\d{4}\s*(?:\([^)]*\)|（[^）]*）)?\s*[—–-]\s*/;

function charUnits(ch) {
  return ch.charCodeAt(0) > 0x2e7f ? 2 : 1;
}

// Visual-width aware truncation (CJK wide chars count as 2 units)
function truncateVisual(str, maxUnits) {
  let units = 0;
  let out = "";
  for (const ch of str) {
    const w = charUnits(ch);
    if (units + w > maxUnits) return out.trimEnd() + "…";
    out += ch;
    units += w;
  }
  return out;
}

function wrapVisualLines(str, maxUnitsPerLine, maxLines) {
  const text = (str || "").trim();
  if (!text) return [""];
  const lines = [];
  let cur = "";
  let curUnits = 0;
  let lastBreakIdx = -1;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const w = charUnits(ch);
    if (curUnits + w > maxUnitsPerLine) {
      if (lines.length === maxLines - 1) {
        lines.push(truncateVisual(cur + text.slice(i), maxUnitsPerLine));
        return lines;
      }
      // Prefer a word break, unless it would strand a short fragment such as a leading
      // year before CJK text; then break at the character, as CJK text normally does.
      let breakUnits = 0;
      for (let j = 0; j < lastBreakIdx; j++) breakUnits += charUnits(cur[j]);
      if (lastBreakIdx > 0 && ch !== " " && breakUnits >= maxUnitsPerLine * 0.6) {
        const keepFrom = cur[lastBreakIdx] === " " ? lastBreakIdx + 1 : lastBreakIdx;
        lines.push(cur.slice(0, lastBreakIdx).trimEnd());
        cur = cur.slice(keepFrom) + ch;
        curUnits = 0;
        lastBreakIdx = -1;
        for (let j = 0; j < cur.length; j++) {
          curUnits += charUnits(cur[j]);
          if (cur[j] === " " || cur[j] === "（" || cur[j] === "(") lastBreakIdx = j;
        }
      } else {
        lines.push(cur.trimEnd());
        cur = ch === " " ? "" : ch;
        curUnits = ch === " " ? 0 : w;
        lastBreakIdx = -1;
      }
    } else {
      if (ch === " " || ch === "（" || ch === "(") lastBreakIdx = cur.length;
      cur += ch;
      curUnits += w;
    }
  }
  if (cur.trim()) lines.push(cur.trim());
  return lines.length ? lines : [""];
}

function svgEl(tag, attrs = {}, text) {
  const el = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
  if (text !== undefined) el.textContent = text;
  return el;
}

function pct(value, digits = 1) {
  return typeof value === "number" ? `${value.toFixed(digits)}%` : "—";
}

export function initForecastMindMaps() {
  document.querySelectorAll('[data-component="forecast-tree"]').forEach((container) => {
    if (container.dataset.mmBound === "1") return;
    const dataEl = container.querySelector("script.sp-forecast-data");
    const canvas = container.querySelector(".sp-forecast-canvas");
    if (!dataEl || !canvas) return;

    let payload;
    try {
      payload = JSON.parse(dataEl.textContent || "{}");
    } catch (_) {
      return;
    }
    const nodes = payload.nodes || [];
    if (!nodes.length) return;
    container.dataset.mmBound = "1";

    const labels = payload.labels || {};
    const resLabels = labels.res_labels || {};
    const confLabels = labels.conf_labels || {};
    const lifecycleLabels = labels.lifecycle_labels || {};
    const baselineLabel = labels.baseline || "Baseline";
    const pathShort = labels.path_short || "path";
    const happensLabel = labels.branch_happens || "Happens";
    const notHappensLabel = labels.branch_not_happens || "Doesn't happen";
    const byYearTpl = labels.by_year || "By {year}";

    // Each slot is the baseline or an outcome. A slot with children shows the event those
    // children resolve; a slot without children is an end state. The slot's own outcome is
    // drawn on the branch that enters it.
    const byId = Object.fromEntries(nodes.map((n) => [n.id, { ...n, children: [] }]));
    let root = null;
    nodes.forEach((n) => {
      const node = byId[n.id];
      if (n.parent && byId[n.parent]) {
        byId[n.parent].children.push(node);
      } else if (!root) {
        root = node;
      }
    });
    if (!root || !root.children.length) return;
    const allNodes = Object.values(byId);

    function yearOf(text) {
      const m = (text || "").match(YEAR_RE);
      return m ? m[1] : "";
    }
    function byYear(year) {
      return year ? byYearTpl.replace("{year}", year) : "";
    }

    allNodes.forEach((n) => {
      n.isEvent = n.children.length > 0;
      if (n.isEvent) {
        const first = n.children[0];
        n.binary = n.children.length === 2;
        // Forecast template order: the event achieved first, its complement second.
        n.eventTitle = n.binary
          ? first.label
          : (first.fork_heading || "").replace(HEADING_PREFIX_RE, "").trim() || first.label;
        n.eventYear = yearOf(first.deadline) || yearOf(first.eyebrow);
        n.eventQuestion = first.question || "";
        n.eventDeadline = first.deadline || "";
        n.eventSignals = first.signals || "";
        n.eventAnchor = first.fork_anchor || "";
        n.children.forEach((ch, i) => {
          ch.branchKind = n.binary ? (i === 0 ? "yes" : "no") : "multi";
          ch.branchName = n.binary ? (i === 0 ? happensLabel : notHappensLabel) : ch.label;
        });
      }
    });

    function getAncestorSet(id) {
      const set = new Set();
      let cur = byId[id];
      while (cur) {
        set.add(cur.id);
        cur = cur.parent ? byId[cur.parent] : null;
      }
      return set;
    }

    canvas.replaceChildren();

    // Toolbar: Resolution filters + Leaf sum check + Zoom controls
    const toolbar = document.createElement("div");
    toolbar.className = "sp-mm-toolbar";

    const filterGroup = document.createElement("div");
    filterGroup.className = "sp-mm-controls-group";
    const presentRes = ["all", ...Array.from(new Set(allNodes.filter((n) => n.parent).map((n) => n.resolution)))];
    let activeFilter = "all";

    presentRes.forEach((rk) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sp-btn" + (rk === "all" ? " sp-btn--active" : "");
      btn.textContent = rk === "all" ? (labels.filter_all || "All") : (resLabels[rk] || rk);
      btn.addEventListener("click", () => {
        activeFilter = rk;
        filterGroup.querySelectorAll("button").forEach((b) => b.classList.toggle("sp-btn--active", b === btn));
        render();
      });
      filterGroup.appendChild(btn);
    });

    const rightGroup = document.createElement("div");
    rightGroup.className = "sp-mm-controls-group";

    if (typeof payload.leaf_sum === "number") {
      const sumBadge = document.createElement("span");
      sumBadge.className = "sp-badge sp-badge--occurred";
      sumBadge.textContent = `${labels.leaf_sum_check || "Leaf Sum"}: ${payload.leaf_sum.toFixed(1)}%`;
      rightGroup.appendChild(sumBadge);
    }

    let zoom = 1;
    const ZOOM_MIN = 0.4;
    const ZOOM_MAX = 1.6;
    const ZOOM_STEP = 0.2;
    const zoomOutBtn = document.createElement("button");
    zoomOutBtn.type = "button";
    zoomOutBtn.className = "sp-btn";
    zoomOutBtn.textContent = "−";
    zoomOutBtn.title = labels.zoom_out || "Zoom Out";
    zoomOutBtn.setAttribute("aria-label", zoomOutBtn.title);

    const zoomFitBtn = document.createElement("button");
    zoomFitBtn.type = "button";
    zoomFitBtn.className = "sp-btn";
    zoomFitBtn.textContent = labels.zoom_reset || "Fit";

    const zoomInBtn = document.createElement("button");
    zoomInBtn.type = "button";
    zoomInBtn.className = "sp-btn";
    zoomInBtn.textContent = "+";
    zoomInBtn.title = labels.zoom_in || "Zoom In";
    zoomInBtn.setAttribute("aria-label", zoomInBtn.title);

    rightGroup.append(zoomOutBtn, zoomFitBtn, zoomInBtn);
    toolbar.append(filterGroup, rightGroup);
    canvas.appendChild(toolbar);

    // Viewport: sticky year axis above a pannable stage with edge fades.
    const viewport = document.createElement("div");
    viewport.className = "sp-mm-viewport";
    const axis = document.createElement("div");
    axis.className = "sp-mm-axis";
    axis.setAttribute("aria-hidden", "true");
    const axisTrack = document.createElement("div");
    axisTrack.className = "sp-mm-axis-track";
    axis.appendChild(axisTrack);
    const stage = document.createElement("div");
    stage.className = "sp-mm-stage";
    viewport.append(axis, stage);

    const scrollWrap = document.createElement("div");
    scrollWrap.className = "sp-mm-scroll";

    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "sp-mm-svg");
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-label", payload.title || "Forecast event map");
    scrollWrap.appendChild(svg);
    stage.appendChild(scrollWrap);
    canvas.appendChild(viewport);

    // Measure text with the live stylesheet; fall back to an estimate while hidden.
    function measure(text, cls) {
      const t = svgEl("text", { class: cls, x: -9999, y: -9999 }, text);
      svg.appendChild(t);
      let w = 0;
      try {
        w = t.getComputedTextLength();
      } catch (_) {
        w = 0;
      }
      t.remove();
      if (w > 0) return w;
      let units = 0;
      for (const ch of text) units += charUnits(ch);
      return units * 6.8;
    }

    // --- Layout -----------------------------------------------------------------------

    const columns = [];
    (function collect(node, depth) {
      node.depth = depth;
      (columns[depth] ||= []).push(node);
      node.children.forEach((ch) => collect(ch, depth + 1));
    })(root, 0);

    allNodes.forEach((n) => {
      if (n.isEvent) {
        n.w = EVENT_W;
        n.titleLines = wrapVisualLines(n.eventTitle, TITLE_UNITS, TITLE_MAX_LINES);
        n.subY = TITLE_Y0 + (n.titleLines.length - 1) * LINE_H + 22;
        n.barY = n.subY + 9;
        n.h = n.barY + 12;
      } else {
        n.w = END_W;
        n.h = END_H;
      }
      if (!n.parent) return;
      // Branch pill: dot (binary only), outcome name (1–2 lines), conditional probability.
      const pill = {};
      pill.lines = n.branchKind === "multi"
        ? wrapVisualLines(n.branchName, PILL_MAX_UNITS, PILL_MAX_LINES)
        : [n.branchName];
      pill.prob = n.cond || "—";
      const textW = Math.max(...pill.lines.map((l) => measure(l, "sp-mm-branch-label")));
      const probW = measure(pill.prob, "sp-mm-branch-prob");
      pill.dot = n.branchKind !== "multi";
      pill.textX = PILL_PAD_X + (pill.dot ? PILL_DOT_W : 0);
      pill.probX = pill.textX + textW + PILL_PROB_GAP;
      pill.w = Math.ceil(pill.probX + probW + PILL_PAD_X);
      pill.h = pill.lines.length > 1 ? PILL_H + (pill.lines.length - 1) * PILL_LINE_H : PILL_H;
      n.pill = pill;
    });

    // Column widths and the gap before each column, sized to the widest pill entering it.
    const colX = [];
    const colW = columns.map((col) => Math.max(...col.map((n) => n.w)));
    columns.forEach((col, d) => {
      if (d === 0) {
        colX[0] = PAD_X + START_W;
        return;
      }
      const pillW = Math.max(...col.map((n) => n.pill.w));
      colX[d] = colX[d - 1] + colW[d - 1] + CURVE_W + PILL_LEAD + pillW + PILL_TAIL;
      col.forEach((n) => {
        n.pill.x = colX[d - 1] + colW[d - 1] + CURVE_W + PILL_LEAD;
      });
    });
    root.x = colX[0];
    columns.forEach((col, d) => col.forEach((n) => { n.x = colX[d]; }));

    // Tidy tree: leaves stack in order; each event centres on its branches.
    let cursorY = PAD_Y;
    (function placeY(node) {
      if (!node.isEvent) {
        const slotH = Math.max(node.h, node.pill ? node.pill.h : 0);
        node.y = cursorY + slotH / 2;
        cursorY += slotH + ROW_GAP;
        return;
      }
      node.children.forEach(placeY);
      node.y = (node.children[0].y + node.children[node.children.length - 1].y) / 2;
    })(root);

    const lastCol = columns.length - 1;
    const baseW = colX[lastCol] + colW[lastCol] + PAD_X;
    const baseH = cursorY - ROW_GAP + PAD_Y;
    svg.setAttribute("viewBox", `0 0 ${baseW} ${baseH}`);

    // Year axis: the deadline year(s) of the events in each column.
    const axisCols = columns.map((col, d) => {
      const years = [...new Set(col.filter((n) => n.isEvent).map((n) => n.eventYear).filter(Boolean))].sort();
      const label = years.length > 1 ? `${years[0]}–${years[years.length - 1]}` : (years[0] || "");
      const el = document.createElement("span");
      el.className = "sp-mm-axis-label";
      el.textContent = label;
      axisTrack.appendChild(el);
      const hasEvent = col.some((n) => n.isEvent);
      return { el, cx: colX[d] + (hasEvent ? EVENT_W : colW[d]) / 2, label, hasEvent };
    });

    function syncViewport() {
      const left = scrollWrap.scrollLeft;
      axisTrack.style.transform = `translateX(${-left}px)`;
      axisCols.forEach((col) => {
        col.el.style.left = `${col.cx * zoom}px`;
      });
      stage.classList.toggle("sp-mm-stage--more-left", left > 2);
      stage.classList.toggle("sp-mm-stage--more-right", left + scrollWrap.clientWidth < scrollWrap.scrollWidth - 2);
    }
    scrollWrap.addEventListener("scroll", syncViewport, { passive: true });
    if ("ResizeObserver" in window) {
      new ResizeObserver(syncViewport).observe(scrollWrap);
    }

    // Render at true scale (zoom 1) inside a pannable viewport; zoom keeps the view centred.
    function applyZoom(next) {
      const prev = zoom;
      zoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, next));
      const cx = (scrollWrap.scrollLeft + scrollWrap.clientWidth / 2) / prev;
      const cy = (scrollWrap.scrollTop + scrollWrap.clientHeight / 2) / prev;
      svg.style.width = `${Math.round(baseW * zoom)}px`;
      svg.style.height = `${Math.round(baseH * zoom)}px`;
      scrollWrap.scrollLeft = cx * zoom - scrollWrap.clientWidth / 2;
      scrollWrap.scrollTop = cy * zoom - scrollWrap.clientHeight / 2;
      zoomOutBtn.disabled = zoom <= ZOOM_MIN;
      zoomInBtn.disabled = zoom >= ZOOM_MAX;
      syncViewport();
    }
    function fitZoom() {
      const avail = scrollWrap.clientWidth;
      return avail > 0 ? Math.min(1, avail / baseW) : 1;
    }
    zoomInBtn.addEventListener("click", () => applyZoom(zoom + ZOOM_STEP));
    zoomOutBtn.addEventListener("click", () => applyZoom(zoom - ZOOM_STEP));
    zoomFitBtn.addEventListener("click", () => {
      applyZoom(fitZoom());
      scrollWrap.scrollTo({ left: 0, top: 0 });
    });
    applyZoom(1);
    // Open with the baseline in view: left edge, vertically centred on the first event.
    scrollWrap.scrollTop = root.y - scrollWrap.clientHeight / 2;
    syncViewport();

    // Mouse drag-to-pan (touch and trackpads pan natively). A drag never triggers a click.
    let pan = null;
    let suppressClick = false;
    scrollWrap.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      pan = { x: e.clientX, y: e.clientY, left: scrollWrap.scrollLeft, top: scrollWrap.scrollTop, moved: false, id: e.pointerId };
    });
    scrollWrap.addEventListener("pointermove", (e) => {
      if (!pan || e.pointerId !== pan.id) return;
      const dx = e.clientX - pan.x;
      const dy = e.clientY - pan.y;
      if (!pan.moved && Math.hypot(dx, dy) < 5) return;
      if (!pan.moved) {
        pan.moved = true;
        scrollWrap.classList.add("sp-mm-scroll--panning");
        scrollWrap.setPointerCapture(e.pointerId);
      }
      scrollWrap.scrollLeft = pan.left - dx;
      scrollWrap.scrollTop = pan.top - dy;
    });
    const endPan = () => {
      if (!pan) return;
      suppressClick = pan.moved;
      pan = null;
      scrollWrap.classList.remove("sp-mm-scroll--panning");
    };
    scrollWrap.addEventListener("pointerup", endPan);
    scrollWrap.addEventListener("pointercancel", endPan);
    scrollWrap.addEventListener("click", (e) => {
      if (suppressClick) {
        e.stopPropagation();
        e.preventDefault();
        suppressClick = false;
      }
    }, true);

    // --- Inspector ----------------------------------------------------------------------

    const inspector = document.createElement("div");
    inspector.className = "sp-mm-inspector";
    inspector.setAttribute("aria-live", "polite");
    inspector.innerHTML = `
      <div>
        <div class="sp-eyebrow" data-ins="path"></div>
        <h3 data-ins="title"></h3>
        <p data-ins="question"></p>
        <p data-ins="rationale"></p>
        <div class="sp-mm-inspector-extra" data-ins="signals-wrap" hidden>
          <strong>${labels.signals_label || "Validation & Revision Signals"}:</strong>
          <span data-ins="signals"></span>
        </div>
        <div class="sp-mm-inspector-actions">
          <a class="sp-btn" data-ins="jump" hidden>${labels.jump_to_fork || "Jump to Fork ↓"}</a>
        </div>
      </div>
      <div class="sp-mm-inspector-stats" data-ins="stats"></div>
    `;
    canvas.appendChild(inspector);

    const insPath = inspector.querySelector('[data-ins="path"]');
    const insTitle = inspector.querySelector('[data-ins="title"]');
    const insQuestion = inspector.querySelector('[data-ins="question"]');
    const insRationale = inspector.querySelector('[data-ins="rationale"]');
    const insSignalsWrap = inspector.querySelector('[data-ins="signals-wrap"]');
    const insSignals = inspector.querySelector('[data-ins="signals"]');
    const insJump = inspector.querySelector('[data-ins="jump"]');
    const insStats = inspector.querySelector('[data-ins="stats"]');

    function metric(value, label) {
      const box = document.createElement("div");
      box.className = "sp-metric";
      const v = document.createElement("div");
      v.className = "sp-metric-value";
      v.textContent = value;
      const l = document.createElement("div");
      l.className = "sp-metric-label";
      l.textContent = label;
      box.append(v, l);
      return box;
    }

    function fillCommon(node, { title, question, deadline, rationale, signals, anchor }) {
      const chain = [];
      let cur = node;
      while (cur) {
        chain.unshift(cur.id);
        cur = cur.parent ? byId[cur.parent] : null;
      }
      insPath.textContent = `${labels.inherited_path || "Path"}: ${chain.join(" → ")}`;
      insTitle.textContent = title;
      const dlPart = deadline ? ` (${labels.deadline || "Deadline"}: ${deadline})` : "";
      insQuestion.textContent = question ? `${question}${dlPart}` : "";
      insRationale.textContent = rationale || "";
      insSignals.textContent = signals ? " " + signals : "";
      insSignalsWrap.hidden = !signals;
      if (anchor) {
        insJump.setAttribute("href", `#${anchor}`);
        insJump.hidden = false;
      } else {
        insJump.hidden = true;
      }
    }

    function showEvent(node) {
      fillCommon(node, {
        title: `${byYear(node.eventYear)} — ${node.eventTitle}`.replace(/^ — /, ""),
        question: node.eventQuestion,
        deadline: node.eventDeadline,
        rationale: labels.branch_hint || "",
        signals: node.eventSignals,
        anchor: node.eventAnchor,
      });
      insStats.replaceChildren(
        ...node.children.map((ch) => metric(ch.cond || "—", ch.branchName)),
        metric(node.parent ? pct(node.cum) : "100.0%", labels.path_prob || "Cumulative Path"),
      );
    }

    function showOutcome(node) {
      const parent = byId[node.parent];
      fillCommon(node, {
        title: `${byYear(parent.eventYear)} · ${node.branchKind === "multi" ? "" : node.branchName + " — "}${node.label}`.replace(/^ · /, ""),
        question: node.question,
        deadline: node.deadline,
        rationale: node.rationale,
        signals: node.signals,
        anchor: node.fork_anchor,
      });
      insStats.replaceChildren(
        metric(node.cond || "—", labels.conditional_prob || "Conditional"),
        metric(pct(node.cum), labels.path_prob || "Cumulative Path"),
        metric(confLabels[node.confidence] || node.confidence || "—", labels.confidence || "Confidence"),
        metric(resLabels[node.resolution] || lifecycleLabels[node.resolution] || node.resolution || "—", labels.resolution || "Resolution"),
      );
    }

    // --- Rendering ----------------------------------------------------------------------

    let selected = null; // { kind: "event" | "outcome", id }

    function select(kind, id) {
      selected = { kind, id };
      render(`${kind}:${id}`);
      if (kind === "event") showEvent(byId[id]);
      else showOutcome(byId[id]);
    }

    function makeButton(g, key, ariaLabel, onSelect) {
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", ariaLabel);
      g.dataset.key = key;
      g.addEventListener("click", onSelect);
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      });
    }

    function stateClass(base, isActive, isDim) {
      return base + (isActive ? ` ${base}--active` : isDim ? ` ${base}--dim` : "");
    }

    function render(focusKey) {
      svg.replaceChildren();
      const activeSet = selected ? getAncestorSet(selected.id) : null;
      const matches = (n) => !n.parent || activeFilter === "all" || n.resolution === activeFilter;
      const edgeLayer = svgEl("g");
      const nodeLayer = svgEl("g");

      // Column guides
      axisCols.forEach((col) => {
        if (!col.hasEvent) return;
        edgeLayer.appendChild(svgEl("line", {
          x1: col.cx, y1: 0, x2: col.cx, y2: baseH - PAD_Y / 2, class: "sp-mm-guide",
        }));
      });

      // Baseline marker leading into the first event
      const startX = PAD_X + 6;
      edgeLayer.appendChild(svgEl("line", {
        x1: startX, y1: root.y, x2: root.x, y2: root.y,
        class: "sp-mm-edge" + (activeSet ? " sp-mm-edge--active" : ""), "stroke-width": 2,
      }));
      edgeLayer.appendChild(svgEl("circle", { cx: startX, cy: root.y, r: 5, class: "sp-mm-start-dot" }));
      edgeLayer.appendChild(svgEl("text", { x: PAD_X, y: root.y - 12, class: "sp-mm-start-year" }, yearOf(root.label)));
      edgeLayer.appendChild(svgEl("text", { x: PAD_X, y: root.y + 22, class: "sp-mm-start-label" }, baselineLabel));

      (function draw(n) {
        const isActive = !!(activeSet && activeSet.has(n.id));
        const isDim = !matches(n) || (activeSet && !isActive);

        if (n.parent) {
          // Branch: fan out from the event, run level into the pill, then on to the next node.
          const p = byId[n.parent];
          const x1 = p.x + p.w;
          const xf = x1 + CURVE_W;
          const d = `M ${x1} ${p.y} C ${x1 + CURVE_W * 0.55} ${p.y}, ${x1 + CURVE_W * 0.45} ${n.y}, ${xf} ${n.y} L ${n.x} ${n.y}`;
          const strokeW = Math.max(1.2, Math.min(5.2, 1 + ((typeof n.cum === "number" ? n.cum : 50) / 100) * 5));
          edgeLayer.appendChild(svgEl("path", {
            d,
            "stroke-width": strokeW.toFixed(2),
            class: stateClass("sp-mm-edge", isActive, isDim) + ` sp-mm-edge--${n.branchKind}`,
          }));

          const pill = n.pill;
          const isPicked = selected && selected.kind === "outcome" && selected.id === n.id;
          const pg = svgEl("g", {
            class: stateClass("sp-mm-branch", isActive, isDim) + ` sp-mm-branch--${n.branchKind}` + (isPicked ? " sp-mm-branch--picked" : ""),
            transform: `translate(${pill.x}, ${n.y - pill.h / 2})`,
          });
          pg.appendChild(svgEl("title", {}, `${n.branchName === n.label ? "" : n.branchName + ": "}${n.label}`));
          pg.appendChild(svgEl("rect", { width: pill.w, height: pill.h, rx: Math.min(13, pill.h / 2), class: "sp-mm-branch-box" }));
          if (pill.dot) {
            pg.appendChild(svgEl("circle", { cx: PILL_PAD_X + 4, cy: pill.h / 2, r: 3.6, class: "sp-mm-branch-dot" }));
          }
          const firstBaseline = pill.h / 2 - ((pill.lines.length - 1) * PILL_LINE_H) / 2 + 4.5;
          pill.lines.forEach((line, i) => {
            pg.appendChild(svgEl("text", { x: pill.textX, y: firstBaseline + i * PILL_LINE_H, class: "sp-mm-branch-label" }, line));
          });
          pg.appendChild(svgEl("text", { x: pill.probX, y: pill.h / 2 + 4.5, class: "sp-mm-branch-prob" }, pill.prob));
          makeButton(pg, `outcome:${n.id}`, `${n.branchName}, ${n.cond || "—"}, ${pathShort} ${pct(n.cum)}: ${n.label}`, () => select("outcome", n.id));
          nodeLayer.appendChild(pg);
        }

        const g = svgEl("g", { transform: `translate(${n.x}, ${n.y - n.h / 2})` });
        if (n.isEvent) {
          g.setAttribute("class", stateClass("sp-mm-node", isActive, isDim));
          g.appendChild(svgEl("rect", { width: n.w, height: n.h, class: "sp-mm-node-box" }));
          g.appendChild(svgEl("text", { x: 14, y: 21, class: "sp-mm-year" }, truncateVisual(byYear(n.eventYear), 30)));
          n.titleLines.forEach((line, li) => {
            g.appendChild(svgEl("text", { x: 14, y: TITLE_Y0 + li * LINE_H, class: "sp-mm-title" }, line));
          });
          const reach = n.parent ? pct(n.cum) : "100.0%";
          g.appendChild(svgEl("text", { x: 14, y: n.subY, class: "sp-mm-sub" }, n.parent ? `${pathShort} ${reach}` : `${baselineLabel} · ${reach}`));
          g.appendChild(svgEl("rect", { x: 14, y: n.barY, width: n.w - 28, height: 2.5, class: "sp-mm-bar-bg" }));
          const cumPct = n.parent && typeof n.cum === "number" ? n.cum : 100;
          g.appendChild(svgEl("rect", { x: 14, y: n.barY, width: Math.max(4, ((n.w - 28) * cumPct) / 100), height: 2.5, class: "sp-mm-bar-fill" }));
          makeButton(g, `event:${n.id}`, `${byYear(n.eventYear)}: ${n.eventTitle} (${pathShort} ${reach})`, () => select("event", n.id));
        } else {
          g.setAttribute("class", stateClass("sp-mm-end", isActive, isDim) + ` sp-mm-end--${n.resolution}`);
          g.appendChild(svgEl("title", {}, n.label));
          g.appendChild(svgEl("rect", { width: n.w, height: n.h, rx: n.h / 2, class: "sp-mm-end-box" }));
          g.appendChild(svgEl("text", { x: 18, y: 20, class: "sp-mm-end-value" }, pct(n.cum)));
          const resText = resLabels[n.resolution] || n.resolution || "";
          g.appendChild(svgEl("text", { x: 18, y: 35, class: "sp-mm-end-sub" }, truncateVisual(`${pathShort} · ${resText}`, 16)));
          makeButton(g, `outcome:${n.id}`, `${labels.end_state || "End state"}: ${n.label} (${pathShort} ${pct(n.cum)}, ${resText})`, () => select("outcome", n.id));
        }
        nodeLayer.appendChild(g);
        n.children.forEach(draw);
      })(root);

      svg.append(edgeLayer, nodeLayer);
      if (focusKey) {
        // Re-rendering replaces the focused element; keep keyboard focus on the selection.
        const target = [...nodeLayer.querySelectorAll("[data-key]")].find((el) => el.dataset.key === focusKey);
        if (target) target.focus({ preventScroll: true });
      }
    }

    const resetBtn = container.querySelector('[data-action="reset-tree"]');
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        selected = null;
        activeFilter = "all";
        filterGroup.querySelectorAll("button").forEach((b, i) => b.classList.toggle("sp-btn--active", i === 0));
        render();
        showEvent(root);
      });
    }

    render();
    showEvent(root);
  });
}

window.SparkInitForecastTrees = initForecastMindMaps;
initForecastMindMaps();
