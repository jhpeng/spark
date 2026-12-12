import { kit } from "../kit.js";

export function build() {
  const { THREE, mat, mesh, parts, anchor } = kit;
  const root = new THREE.Group();
  const hull = parts.cylinderModule({ length_m: 4.6, radius_m: 1.23 });
  hull.position.z = -2.25;
  const panel = parts.radiatorPanel({ width_m: 4.45, height_m: 2.86, depth_m: 0.11, divisions: 8 });
  panel.position.z = 2.6;
  root.add(hull, panel);
  for (const x of [-1.33, 1.33]) {
    const support = parts.truss({ length_m: 3.56, height_m: 0.48, beam_m: 0.085, bays: 8 });
    support.position.set(x, 0, 0.765);
    root.add(support);
    for (const z of [-1.02, 2.48]) {
      const bracket = mesh(new THREE.BoxGeometry(0.32, 0.86, 0.23), mat.structure);
      bracket.position.set(x, 0, z);
      root.add(bracket);
    }
  }
  anchor("panel", panel, [-1.25, 0.76, 0.06]);
  anchor("hull", hull, [1.93, 0.86, -0.72]);
  return { root };
}
