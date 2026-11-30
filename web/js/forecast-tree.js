// Spark Web Portal — Full Interactive Forecast Mind-Map Engine (Phase 4)
// Consumes enriched JSON embedded by web/build.py (tree + fork metadata, rationale, signals).

const NS = "http://www.w3.org/2000/svg";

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

    // Build parent-child hierarchy and compute tidy horizontal mind-map coordinates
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
    if (!root) return;

    // Geometry is in CSS pixels at zoom 1, so SVG text renders at its stylesheet size.
    const NODE_W = 264;
    const COL_GAP = 56;
    const ROW_GAP = 16;
    const PAD_X = 20;
    const HEADER_H = 10;
    const PAD_Y = 18;
    const TITLE_UNITS = 32;      // visual width units per title line (CJK = 2)
    const TITLE_MAX_LINES = 3;
    const LINE_H = 18;
    const TITLE_Y0 = 42;

    // Collect nodes per depth column in DFS order (preserves non-crossing parent-child ordering)
    const columns = [];
    function collectColumns(node, depth) {
      node.depth = depth;
      if (!columns[depth]) columns[depth] = [];
      columns[depth].push(node);
      node.children.forEach((ch) => collectColumns(ch, depth + 1));
    }
    collectColumns(root, 0);

    // Wrap every label once; each node is sized to its own label.
    Object.values(byId).forEach((n) => {
      n.titleLines = wrapVisualLines(n.label, TITLE_UNITS, TITLE_MAX_LINES);
      n.subY = TITLE_Y0 + (n.titleLines.length - 1) * LINE_H + 22;
      n.barY = n.subY + 9;
      n.h = n.barY + 12;
    });

    const numCols = columns.length;
    // Tidy-tree layout: leaves stack in DFS order; each parent centres on its children,
    // so branches stay grouped and edges stay short at true scale.
    let cursorY = HEADER_H + PAD_Y;
    function placeY(node) {
      if (!node.children.length) {
        node.y = cursorY + node.h / 2;
        cursorY += node.h + ROW_GAP;
        return;
      }
      node.children.forEach(placeY);
      node.y = (node.children[0].y + node.children[node.children.length - 1].y) / 2;
    }
    placeY(root);

    const baseW = PAD_X * 2 + numCols * NODE_W + Math.max(0, numCols - 1) * COL_GAP;
    const baseH = cursorY - ROW_GAP + PAD_Y;

    const colHeaders = columns.map((colNodes, depth) => {
      const x = PAD_X + depth * (NODE_W + COL_GAP);
      colNodes.forEach((node) => {
        node.x = x;
      });
      // Infer period/year header label for this column
      const sample = colNodes[0];
      const yrMatch = (sample.eyebrow + " " + sample.label + " " + sample.deadline).match(/\b(20\d{2}|21\d{2}|30\d{2})\b/);
      return {
        x,
        label: yrMatch ? yrMatch[1] : ""
      };
    });

    const allNodes = Object.values(byId);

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
    const axisLabels = colHeaders.map((col) => {
      const el = document.createElement("span");
      el.className = "sp-mm-axis-label";
      el.textContent = col.label;
      axisTrack.appendChild(el);
      return el;
    });
    const stage = document.createElement("div");
    stage.className = "sp-mm-stage";
    viewport.append(axis, stage);

    // SVG Mind-Map Stage
    const scrollWrap = document.createElement("div");
    scrollWrap.className = "sp-mm-scroll";

    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "sp-mm-svg");
    svg.setAttribute("viewBox", `0 0 ${baseW} ${baseH}`);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", payload.title || "Forecast Mind-Map");
    scrollWrap.appendChild(svg);
    stage.appendChild(scrollWrap);
    canvas.appendChild(viewport);

    function syncViewport() {
      const left = scrollWrap.scrollLeft;
      axisTrack.style.transform = `translateX(${-left}px)`;
      colHeaders.forEach((col, i) => {
        axisLabels[i].style.left = `${(col.x + NODE_W / 2) * zoom}px`;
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
    // Open with the baseline in view: left edge, vertically centred on the root node.
    scrollWrap.scrollTop = root.y - scrollWrap.clientHeight / 2;
    syncViewport();

    // Mouse drag-to-pan (touch and trackpads pan natively). A drag never triggers a node click.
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

    // Rich Fork & Evidence Inspector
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
      <div class="sp-mm-inspector-stats">
        <div class="sp-metric">
          <div class="sp-metric-value" data-ins="cond">—</div>
          <div class="sp-metric-label">${labels.conditional_prob || "Conditional"}</div>
        </div>
        <div class="sp-metric">
          <div class="sp-metric-value" data-ins="cum">—</div>
          <div class="sp-metric-label">${labels.path_prob || "Cumulative Path"}</div>
        </div>
        <div class="sp-metric">
          <div class="sp-metric-value" data-ins="conf">—</div>
          <div class="sp-metric-label">${labels.confidence || "Confidence"}</div>
        </div>
        <div class="sp-metric">
          <div class="sp-metric-value" data-ins="res">—</div>
          <div class="sp-metric-label">${labels.resolution || "Resolution"}</div>
        </div>
      </div>
    `;
    canvas.appendChild(inspector);

    const insPath = inspector.querySelector('[data-ins="path"]');
    const insTitle = inspector.querySelector('[data-ins="title"]');
    const insQuestion = inspector.querySelector('[data-ins="question"]');
    const insRationale = inspector.querySelector('[data-ins="rationale"]');
    const insSignalsWrap = inspector.querySelector('[data-ins="signals-wrap"]');
    const insSignals = inspector.querySelector('[data-ins="signals"]');
    const insJump = inspector.querySelector('[data-ins="jump"]');
    const insCond = inspector.querySelector('[data-ins="cond"]');
    const insCum = inspector.querySelector('[data-ins="cum"]');
    const insConf = inspector.querySelector('[data-ins="conf"]');
    const insRes = inspector.querySelector('[data-ins="res"]');

    // Start with all columns brightly visible (no branch dimmed until user clicks a node)
    let selectedId = null;

    function extractYearTag(node) {
      if (!node.parent) return node.eyebrow || baselineLabel;
      const yrMatch = (node.deadline + " " + node.eyebrow).match(/\b(20\d{2}|21\d{2}|30\d{2})\b/);
      const resText = resLabels[node.resolution] || node.resolution || "";
      if (yrMatch && resText) return `${yrMatch[1]} · ${resText}`;
      return yrMatch ? yrMatch[1] : (node.eyebrow || "");
    }

    function updateInspector(node) {
      const chain = [];
      let cur = node;
      while (cur) {
        chain.unshift(cur.id);
        cur = cur.parent ? byId[cur.parent] : null;
      }
      insPath.textContent = `${labels.inherited_path || "Path"}: ${chain.join(" → ")}`;
      const yrTag = extractYearTag(node);
      insTitle.textContent = node.parent ? `${yrTag} — ${node.label}` : node.label;
      const dlPart = node.deadline ? ` (${labels.deadline || "Deadline"}: ${node.deadline})` : "";
      insQuestion.textContent = node.question ? `${node.question}${dlPart}` : "";
      insRationale.textContent = node.rationale || "";
      if (node.signals) {
        insSignals.textContent = " " + node.signals;
        insSignalsWrap.hidden = false;
      } else {
        insSignalsWrap.hidden = true;
      }
      if (node.fork_anchor) {
        insJump.setAttribute("href", `#${node.fork_anchor}`);
        insJump.hidden = false;
      } else {
        insJump.hidden = true;
      }
      insCond.textContent = node.cond || "100%";
      insCum.textContent = typeof node.cum === "number" ? `${node.cum.toFixed(1)}%` : "100.0%";
      insConf.textContent = node.parent
        ? (confLabels[node.confidence] || node.confidence || "—")
        : baselineLabel;
      insRes.textContent = resLabels[node.resolution] || lifecycleLabels[node.resolution] || node.resolution || "—";
    }

    // Visual-width aware truncation & 2-line wrapping (CJK wide chars count as 2 units)
    function truncateVisual(str, maxUnits) {
      let units = 0;
      let out = "";
      for (const ch of str) {
        const w = ch.charCodeAt(0) > 0x2e7f ? 2 : 1;
        if (units + w > maxUnits) {
          return out.trimEnd() + "…";
        }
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
        const w = ch.charCodeAt(0) > 0x2e7f ? 2 : 1;
        if (curUnits + w > maxUnitsPerLine) {
          if (lines.length === maxLines - 1) {
            lines.push(truncateVisual(cur + text.slice(i), maxUnitsPerLine));
            return lines;
          }
          if (lastBreakIdx > 0 && ch !== " ") {
            const breakCh = cur[lastBreakIdx];
            const splitAt = breakCh === " " ? lastBreakIdx : lastBreakIdx;
            const keepFrom = breakCh === " " ? lastBreakIdx + 1 : lastBreakIdx;
            lines.push(cur.slice(0, splitAt).trimEnd());
            const carry = cur.slice(keepFrom) + ch;
            cur = carry;
            curUnits = 0;
            lastBreakIdx = -1;
            for (let j = 0; j < cur.length; j++) {
              curUnits += cur.charCodeAt(j) > 0x2e7f ? 2 : 1;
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

    function render() {
      svg.replaceChildren();
      const activeSet = selectedId ? getAncestorSet(selectedId) : null;

      // Subtle column period headers & vertical alignment guides
      colHeaders.forEach((col) => {
        const cx = col.x + NODE_W / 2;
        const guide = document.createElementNS(NS, "line");
        guide.setAttribute("x1", String(cx));
        guide.setAttribute("y1", "0");
        guide.setAttribute("x2", String(cx));
        guide.setAttribute("y2", String(baseH - PAD_Y / 2));
        guide.setAttribute("stroke", "var(--border-subtle)");
        guide.setAttribute("stroke-dasharray", "3 6");
        svg.appendChild(guide);
      });

      allNodes.forEach((n) => {
        if (!n.parent || !byId[n.parent]) return;
        const p = byId[n.parent];
        const x1 = p.x + NODE_W;
        const y1 = p.y;
        const x2 = n.x;
        const y2 = n.y;
        const cx = (x1 + x2) / 2;

        const path = document.createElementNS(NS, "path");
        path.setAttribute("d", `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`);
        const cumVal = typeof n.cum === "number" ? n.cum : 50;
        const strokeW = Math.max(1.2, Math.min(5.2, 1 + (cumVal / 100) * 5));
        path.setAttribute("stroke-width", strokeW.toFixed(2));
        const matchesFilter = activeFilter === "all" || n.resolution === activeFilter;
        const isActive = activeSet && activeSet.has(n.id) && activeSet.has(p.id);
        const isDim = !matchesFilter || (activeSet && !isActive);
        path.setAttribute("class", "sp-mm-edge" + (isActive ? " sp-mm-edge--active" : isDim ? " sp-mm-edge--dim" : ""));
        svg.appendChild(path);
      });

      allNodes.forEach((n) => {
        const g = document.createElementNS(NS, "g");
        const matchesFilter = activeFilter === "all" || !n.parent || n.resolution === activeFilter;
        const isActive = activeSet && activeSet.has(n.id);
        const isDim = !matchesFilter || (activeSet && !isActive);
        g.setAttribute("class", "sp-mm-node" + (isActive ? " sp-mm-node--active" : isDim ? " sp-mm-node--dim" : ""));
        g.setAttribute("transform", `translate(${n.x}, ${n.y - n.h / 2})`);
        g.setAttribute("tabindex", "0");
        g.setAttribute("role", "button");
        g.setAttribute("aria-label", `${n.label} (${n.cond || "100%"}, ${n.cum ?? 100}%)`);

        const rect = document.createElementNS(NS, "rect");
        rect.setAttribute("width", NODE_W);
        rect.setAttribute("height", n.h);
        rect.setAttribute("class", "sp-mm-node-box");
        g.appendChild(rect);

        const eyebrow = document.createElementNS(NS, "text");
        eyebrow.setAttribute("x", 14);
        eyebrow.setAttribute("y", 21);
        eyebrow.setAttribute("class", "sp-mm-year");
        eyebrow.textContent = truncateVisual(extractYearTag(n), 30);
        g.appendChild(eyebrow);

        n.titleLines.forEach((lineText, li) => {
          const title = document.createElementNS(NS, "text");
          title.setAttribute("x", 14);
          title.setAttribute("y", TITLE_Y0 + li * LINE_H);
          title.setAttribute("class", "sp-mm-title");
          title.textContent = lineText;
          g.appendChild(title);
        });

        const sub = document.createElementNS(NS, "text");
        sub.setAttribute("x", 14);
        sub.setAttribute("y", n.subY);
        sub.setAttribute("class", "sp-mm-sub");
        const cumText = typeof n.cum === "number" ? `${n.cum.toFixed(1)}%` : "100.0%";
        sub.textContent = n.parent ? `${n.cond || "—"} · ${pathShort} ${cumText}` : `${baselineLabel} · 100.0%`;
        g.appendChild(sub);

        const barBg = document.createElementNS(NS, "rect");
        barBg.setAttribute("x", 14);
        barBg.setAttribute("y", n.barY);
        barBg.setAttribute("width", NODE_W - 28);
        barBg.setAttribute("height", 2.5);
        barBg.setAttribute("class", "sp-mm-bar-bg");
        g.appendChild(barBg);

        const cumPct = typeof n.cum === "number" ? n.cum : 100;
        const barFill = document.createElementNS(NS, "rect");
        barFill.setAttribute("x", 14);
        barFill.setAttribute("y", n.barY);
        barFill.setAttribute("width", Math.max(4, ((NODE_W - 28) * cumPct) / 100));
        barFill.setAttribute("height", 2.5);
        barFill.setAttribute("class", "sp-mm-bar-fill");
        g.appendChild(barFill);

        const select = () => {
          selectedId = n.id;
          render();
          updateInspector(n);
        };
        g.addEventListener("click", select);
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            select();
          }
        });
        svg.appendChild(g);
      });
    }

    const resetBtn = container.querySelector('[data-action="reset-tree"]');
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        selectedId = null;
        activeFilter = "all";
        filterGroup.querySelectorAll("button").forEach((b, i) => b.classList.toggle("sp-btn--active", i === 0));
        render();
        updateInspector(root);
      });
    }

    render();
    updateInspector(byId[selectedId] || root);
  });
}

window.SparkInitForecastTrees = initForecastMindMaps;
initForecastMindMaps();
