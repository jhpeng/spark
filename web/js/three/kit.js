import * as THREE from "three";

// Each synchronous builder gets its own materials, anchors and disposable resources.
let current;
const roles = ["hull", "structure", "radiator", "accent"];

export function assemble(build, params) {
  if (current) throw new Error("Nested model assembly");
  const mat = Object.fromEntries(roles.map(role => [role, new THREE.MeshStandardMaterial({
    roughness: 0.85, metalness: 0.03, flatShading: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1
  })]));
  const edge = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.72 });
  const anchors = new Map();
  const resources = new Set([...Object.values(mat), edge]);
  const dispose = () => {
    for (const resource of resources) resource.dispose();
    resources.clear();
  };
  current = { mat, edge, anchors, resources };
  try {
    const { root } = build(params);
    if (!root?.isGroup) throw new Error("Expected a synchronous model group");
    const originals = new Map();
    root.traverse(object => {
      if (object.isMesh) originals.set(object, object.material);
    });
    return {
      root, anchors, dispose,
      theme(token) {
        for (const role of roles) mat[role].color.set(token(role));
        edge.color.set(token("edge"));
      },
      select(id) {
        for (const [object, original] of originals) {
          object.material = id && original === mat.accent ? mat.structure : original;
        }
        anchors.get(id)?.object.traverse(object => {
          if (object.isMesh && originals.get(object) !== mat.structure) object.material = mat.accent;
        });
      }
    };
  } catch (error) {
    dispose();
    throw error;
  } finally {
    current = null;
  }
}

function mesh(geometry, material, { edges = true, castShadow = true } = {}) {
  current.resources.add(geometry);
  const object = new THREE.Mesh(geometry, material);
  object.castShadow = castShadow;
  object.receiveShadow = true;
  if (edges) {
    const lines = new THREE.EdgesGeometry(geometry, 24);
    current.resources.add(lines);
    object.add(new THREE.LineSegments(lines, current.edge));
  }
  return object;
}

function instanced(geometry, material, count) {
  const object = new THREE.InstancedMesh(geometry, material, count);
  object.castShadow = object.receiveShadow = true;
  current.resources.add(object);
  current.resources.add(geometry);
  return object;
}

function anchor(id, object, offset = [0, 0, 0]) {
  if (current.anchors.has(id)) throw new Error("Duplicate model anchor");
  current.anchors.set(id, { object, offset: new THREE.Vector3(...offset) });
}

// Cylinders run along X. Shallow stepped end caps close both ends.
function cylinderModule({ length_m: length, radius_m: radius }) {
  const { hull, structure } = current.mat;
  const group = new THREE.Group();
  function section(x, width, r, material, end = r) {
    const part = mesh(new THREE.CylinderGeometry(end, r, width, 32), material);
    part.rotation.z = -Math.PI / 2;
    part.position.x = x;
    group.add(part);
  }
  section(0, length * 0.88, radius, hull);
  for (const side of [-1, 1]) {
    const band = side * length;
    section(band * 0.288, length * 0.036, radius * 1.018, structure);
    section(band * 0.288, length * 0.017, radius * 1.03, hull);
    section(band * 0.424, length * 0.032, radius * 1.024, structure);
    section(band * 0.461, length * 0.042, radius * (side > 0 ? 1 : 0.78), hull, radius * (side > 0 ? 0.78 : 1));
    section(band * 0.486, length * 0.012, radius * 0.62, structure);
    section(band * 0.496, length * 0.008, radius * 0.51, hull);
    section(band * 0.501, length * 0.01, radius * 0.43, structure);
    section(band * 0.504, length * 0.012, radius * 0.39, hull);
  }
  return group;
}

// A two-sided sheet in XY, framed on both faces.
function radiatorPanel({ width_m: width, height_m: height, depth_m: depth, divisions }) {
  const { radiator, structure, accent } = current.mat;
  const panel = new THREE.Group();
  const bar = depth * 0.38;
  panel.add(mesh(new THREE.BoxGeometry(width, height, depth), radiator));
  for (const side of [-1, 1]) {
    const rim = mesh(new THREE.BoxGeometry(width + bar, bar, depth * 1.4), structure);
    rim.position.y = side * height / 2;
    const rail = mesh(new THREE.BoxGeometry(bar, height, depth * 1.4), structure);
    rail.position.x = side * width / 2;
    panel.add(rim, rail);
  }
  const ribs = instanced(new THREE.BoxGeometry(bar * 0.4, height, depth * 1.12), structure, divisions - 1);
  for (let i = 1; i < divisions; i++) {
    ribs.setMatrixAt(i - 1, new THREE.Matrix4().makeTranslation(width * (i / divisions - 0.5), 0, 0));
  }
  panel.add(ribs, mesh(new THREE.BoxGeometry(width, bar * 1.6, depth * 1.26), accent));
  return panel;
}

// Open web between two chords running along Z.
function truss({ length_m: length, height_m: height, beam_m: beam, bays }) {
  const frame = new THREE.Group();
  for (const side of [-1, 1]) {
    const chord = mesh(new THREE.BoxGeometry(beam, beam, length), current.mat.structure);
    chord.position.y = side * height / 2;
    frame.add(chord);
  }
  const span = length / bays;
  const struts = instanced(new THREE.BoxGeometry(beam * 0.7, beam * 0.6, Math.hypot(span, height)), current.mat.hull, bays);
  for (let i = 0; i < bays; i++) {
    const transform = new THREE.Matrix4().makeRotationX((i % 2 ? 1 : -1) * Math.atan2(height, span));
    struts.setMatrixAt(i, transform.setPosition(0, 0, span * (i + 0.5) - length / 2));
  }
  frame.add(struts);
  return frame;
}

export const kit = {
  THREE, mesh, instanced, anchor,
  get mat() { return current.mat; },
  parts: { cylinderModule, radiatorPanel, truss }
};
