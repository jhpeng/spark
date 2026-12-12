import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { assemble } from "./kit.js";

const directions = {
  "three-quarter": [1, 0.51, 0.83],
  side: [1, 0, 0],
  front: [0, 0, 1],
  top: [0, 1, 0.001]
};

// Fit the corners of each part in camera space. The long gap between the
// panel and the hull leaves a lot of empty space inside a bounding sphere.
function frame(object, direction, camera) {
  const bounds = new THREE.Box3().setFromObject(object);
  const center = bounds.getCenter(new THREE.Vector3());
  const right = new THREE.Vector3().crossVectors(camera.up, direction).normalize();
  const up = new THREE.Vector3().crossVectors(direction, right);
  const slope = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / 1.23;
  const points = [];
  for (const part of object.children) {
    const { min, max } = new THREE.Box3().setFromObject(part);
    for (const x of [min.x, max.x]) for (const y of [min.y, max.y]) for (const z of [min.z, max.z]) {
      points.push(new THREE.Vector3(x, y, z).sub(center));
    }
  }

  // Solve both frustum planes for distance and lateral offset. A nearer
  // corner projects farther out, so the box center alone can leave the
  // model visibly off-center in a perspective view.
  function fit(axis, tangent) {
    const low = Math.min(...points.map(p => p.dot(axis) - tangent * p.dot(direction)));
    const high = Math.max(...points.map(p => p.dot(axis) + tangent * p.dot(direction)));
    center.addScaledVector(axis, (low + high) / 2);
    return (high - low) / (2 * tangent);
  }
  const distance = Math.max(fit(right, slope * camera.aspect), fit(up, slope));
  return { center, distance };
}

function starField() {
  // Fixed screen coordinates, independent of the camera and the subject bounds.
  let seed = 171;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const xy = [];
  for (let i = 0; i < 180; i++) xy.push(random() * 2 - 1, random() * 2 - 1, 0);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(xy, 3));
  const material = new THREE.PointsMaterial({ size: 1.2, sizeAttenuation: false, transparent: true, opacity: 0.55 });
  return new THREE.Points(geometry, material);
}

function makePin(stage, lineLayer, annotation, index, onSelect) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "scene-pin";
  button.textContent = index + 1;
  button.setAttribute("aria-label", (index + 1) + ". " + annotation.label);
  button.hidden = true;
  button.onclick = onSelect;
  const group = document.createElementNS(lineLayer.namespaceURI, "g");
  const path = document.createElementNS(lineLayer.namespaceURI, "path");
  const dot = document.createElementNS(lineLayer.namespaceURI, "circle");
  dot.setAttribute("r", 3.5);
  group.append(path, dot);
  lineLayer.append(group);
  stage.append(button);
  return { button, group, path, dot, id: annotation.anchor };
}

function projectPins(pins, camera, anchors, selected, width, height) {
  const used = [];
  for (const pin of [...pins].sort((a, b) => Number(b.id === selected) - Number(a.id === selected))) {
    const { object, offset } = anchors.get(pin.id);
    const p = object.localToWorld(offset.clone()).project(camera);
    const x = (p.x + 1) * width / 2;
    const y = (1 - p.y) * height / 2;
    const side = x < width / 2 ? -1 : 1;
    const margin = Math.max(26, width * 0.052);
    const left = THREE.MathUtils.clamp(x + side * width * 0.19, margin, width - margin);
    const lift = width < 520 ? 0.27 : 0.15;
    const top = THREE.MathUtils.clamp(y - height * lift, 26, height - 26);
    const hidden = Math.max(Math.abs(p.x), Math.abs(p.y), Math.abs(p.z)) > 1 ||
      used.some(([a, b]) => Math.hypot(a - left, b - top) < 46);
    pin.button.hidden = hidden;
    pin.group.setAttribute("visibility", hidden ? "hidden" : "visible");
    if (hidden) continue;
    used.push([left, top]);
    pin.button.style.transform = `translate(${left}px, ${top}px) translate(-50%, -50%)`;
    pin.path.setAttribute("d", `M${x} ${y} L${left - side * 19} ${top} H${left}`);
    pin.dot.setAttribute("cx", x);
    pin.dot.setAttribute("cy", y);
  }
}

export function mountStage(figure, data, build, fallback) {
  const stage = figure.querySelector(".sp-visual-stage");
  const toolbar = figure.querySelector(".sp-visual-controls");
  const views = Array.from(figure.querySelectorAll("[data-view]"));
  const notes = Array.from(figure.querySelectorAll("[data-note]"));
  const status = stage.querySelector(".scene-status");
  const hint = stage.querySelector(".scene-hint");
  const lines = stage.querySelector(".scene-lines");
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { antialias: true });
  if (!context) {
    fallback();
    return () => {};
  }
  const lifetime = new AbortController();
  const { signal } = lifetime;
  const listen = (node, event, fn) => node.addEventListener(event, fn, { signal });
  const cleanup = [];
  let pending = 0;
  function dispose() {
    if (signal.aborted) return;
    lifetime.abort();
    cancelAnimationFrame(pending);
    for (const release of cleanup.reverse()) release();
    stage.querySelectorAll(".scene-pin").forEach(button => button.remove());
    lines.replaceChildren();
    canvas.remove();
    toolbar.hidden = hint.hidden = true;
    for (const button of notes) {
      button.disabled = true;
      button.removeAttribute("aria-pressed");
    }
  }
  function fail(error) {
    dispose();
    fallback();
    console.info("3D view stopped", error);
  }

  try {
    const renderer = new THREE.WebGLRenderer({ canvas, context, antialias: true });
    cleanup.push(() => renderer.dispose());
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.autoClear = false;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    const model = assemble(build, {});
    cleanup.push(model.dispose);
    const key = new THREE.DirectionalLight();
    key.position.set(6, 6, 9);
    key.intensity = 2.8;
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.normalBias = 0.012;
    Object.assign(key.shadow.camera, { near: 0.1, far: 26 });
    key.shadow.camera.updateProjectionMatrix();
    cleanup.push(() => key.shadow.dispose());
    const fill = new THREE.DirectionalLight();
    fill.position.set(-4, 2, -6);
    fill.intensity = 1.25;
    const ambient = new THREE.AmbientLight();
    ambient.intensity = 1.02;
    scene.add(model.root, key, fill, ambient);
    const stars = starField();
    const background = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 2);
    background.position.z = 1;
    cleanup.push(() => { stars.geometry.dispose(); stars.material.dispose(); });
    stage.prepend(canvas);
    const controls = new OrbitControls(camera, canvas);
    cleanup.push(() => controls.dispose());
    controls.enablePan = false;
    controls.enableZoom = false;
    const radius = new THREE.Box3().setFromObject(model.root).getBoundingSphere(new THREE.Sphere()).radius;
    controls.minDistance = radius * 1.15;
    controls.maxDistance = radius * 10;
    canvas.style.removeProperty("touch-action");
    canvas.tabIndex = 0;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", data.title + ". " + data.caption);
    canvas.setAttribute("aria-describedby", stage.querySelector(".scene-keys").id);

    let visible = false;
    let width, height;
    let selected = null;
    let view = 0;
    let transition;
    let ready = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const pins = data.annotations.map((item, i) => {
      if (!model.anchors.has(item.anchor)) throw new Error("Missing anchor " + item.anchor);
      const select = () => focus(selected === item.anchor ? null : item.anchor);
      listen(notes[i], "click", select);
      return makePin(stage, lines, item, i, select);
    });
    const direction = () => camera.position.clone().sub(controls.target).normalize();
    const subject = () => model.anchors.get(selected)?.object ?? model.root;

    function request() {
      if (visible && !signal.aborted && !pending && !document.hidden) pending = requestAnimationFrame(render);
    }
    function pose(center, axis, distance) {
      controls.target.copy(center);
      camera.position.copy(center).addScaledVector(axis, distance);
      controls.update();
    }
    function move(axis, animate) {
      const { center, distance } = frame(subject(), axis, camera);
      transition = null;
      if (animate && !reduced.matches) {
        const fromAxis = direction();
        transition = { start: performance.now(), from: controls.target.clone(), fromAxis,
          rotation: new THREE.Quaternion().setFromUnitVectors(fromAxis, axis),
          radius: controls.getDistance(), center, distance };
      } else {
        pose(center, axis, distance);
      }
      request();
    }
    function focus(id) {
      selected = id;
      if (ready) hint.hidden = Boolean(id);
      model.select(id);
      pins.forEach((pin, i) => {
        pin.button.setAttribute("aria-pressed", pin.id === id);
        notes[i].setAttribute("aria-pressed", pin.id === id);
        pin.group.toggleAttribute("data-selected", pin.id === id);
      });
      views.forEach((button, i) => button.setAttribute("aria-pressed", !id && i === view));
      // A close-up exactly along the edge would reduce a thin panel to a line.
      const preset = data.views[view].camera;
      const axis = id && preset === "side" ? [1, 0.28, -0.65] : directions[preset];
      move(new THREE.Vector3(...axis).normalize(), ready);
    }
    function preset(index) {
      view = index;
      focus(null);
    }
    function manual() {
      hint.hidden = true;
      transition = null;
      views.forEach(button => button.setAttribute("aria-pressed", false));
    }
    function orbit(horizontal, vertical, scale = 1) {
      manual();
      const offset = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
      offset.theta += horizontal;
      offset.phi = THREE.MathUtils.clamp(offset.phi + vertical, 0.001, Math.PI - 0.001);
      offset.radius *= scale;
      camera.position.setFromSpherical(offset).add(controls.target);
      controls.update();
    }
    function resize() {
      if (!stage.clientWidth || !stage.clientHeight) return;
      const previous = camera.aspect;
      width = stage.clientWidth;
      height = stage.clientHeight;
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (!ready) preset(0);
      else if (Math.abs(previous - camera.aspect) > 0.01) move(direction(), false);
      request();
    }
    function theme() {
      const styles = getComputedStyle(document.documentElement);
      const token = name => styles.getPropertyValue("--viz3d-" + name).trim();
      renderer.setClearColor(styles.getPropertyValue("--bg-surface-subtle").trim());
      model.theme(token);
      key.color.set(token("key-light"));
      ambient.color.copy(key.color).lerp(fill.color, 0.4);
      fill.color.set(token("fill-light"));
      stars.material.color.set(token("star"));
      stars.visible = document.documentElement.dataset.theme !== "light";
      request();
    }
    function render(now) {
      pending = 0;
      if (!visible || document.hidden || signal.aborted || !width) return;
      try {
        if (transition) {
          const t = transition;
          const elapsed = THREE.MathUtils.clamp((now - t.start) / 360, 0, 1);
          const fraction = reduced.matches ? 1 : elapsed * elapsed * (3 - 2 * elapsed);
          const axis = t.fromAxis.clone().applyQuaternion(new THREE.Quaternion().slerp(t.rotation, fraction));
          pose(t.from.clone().lerp(t.center, fraction), axis, THREE.MathUtils.lerp(t.radius, t.distance, fraction));
          if (fraction === 1) transition = null;
          else request();
        }
        renderer.clear();
        if (stars.visible) {
          renderer.render(stars, background);
          renderer.clearDepth();
        }
        renderer.render(scene, camera);
        projectPins(pins, camera, model.anchors, selected, width, height);
        if (!ready) {
          ready = true;
          toolbar.hidden = hint.hidden = false;
          status.hidden = true;
          notes.forEach(button => { button.disabled = false; });
          const { calls, triangles } = renderer.info.render;
          if (triangles > 150000 || calls > 300) console.warn("3D budget exceeded", { calls, triangles });
        }
      } catch (error) { fail(error); }
    }

    controls.addEventListener("change", request);
    controls.addEventListener("start", manual);
    // Leave the first touch gesture to the page. A tap focuses the canvas.
    canvas.addEventListener("pointerdown", event => {
      if (event.pointerType === "touch" && !canvas.matches(":focus")) event.stopImmediatePropagation();
    }, { signal, capture: true });
    listen(canvas, "focus", () => { controls.enableZoom = true; });
    listen(canvas, "blur", () => { controls.enableZoom = false; });
    listen(canvas, "click", () => canvas.focus());
    listen(canvas, "webglcontextlost", fail);
    listen(canvas, "keydown", event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      switch (event.key) {
        case "ArrowLeft": orbit(-0.15, 0); break;
        case "ArrowRight": orbit(0.15, 0); break;
        case "ArrowUp": orbit(0, -0.15); break;
        case "ArrowDown": orbit(0, 0.15); break;
        case "+": case "=": orbit(0, 0, 0.85); break;
        case "−": case "-": orbit(0, 0, 1 / 0.85); break;
        case "r": case "R": preset(0); break;
        case "Escape": canvas.blur(); break;
        default: return;
      }
      event.preventDefault();
    });
    views.forEach((button, i) => listen(button, "click", () => preset(i)));
    listen(toolbar.querySelector("[data-reset]"), "click", () => preset(0));
    listen(toolbar.querySelector('[data-zoom="in"]'), "click", () => orbit(0, 0, 0.85));
    listen(toolbar.querySelector('[data-zoom="out"]'), "click", () => orbit(0, 0, 1 / 0.85));

    const sizing = new ResizeObserver(resize);
    const themes = new MutationObserver(theme);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });
    cleanup.push(() => { sizing.disconnect(); themes.disconnect(); visibility.disconnect(); });
    listen(document, "visibilitychange", request);
    sizing.observe(stage);
    themes.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    visibility.observe(stage);
    theme();
    resize();
    return dispose;
  } catch (error) {
    dispose();
    throw error;
  }
}
