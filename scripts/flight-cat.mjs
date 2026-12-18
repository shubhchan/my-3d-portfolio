// Bake the continuous surface offline. Units are local to the model.
import { MarchingCubes } from "three/addons/objects/MarchingCubes.js";
import { MeshBasicMaterial } from "three";
import { writeFileSync } from "node:fs";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { BufferGeometry, BufferAttribute } from "three";
const compact = process.argv.includes("--compact");
const n = compact ? 56 : 104;
const shape = new MarchingCubes(
  n,
  new MeshBasicMaterial(),
  false,
  false,
  120000,
);
shape.isolation = 0;
function union(a, b, k) {
  return Math.min(a, b) - Math.max(0, k - Math.abs(a - b)) ** 2 / (4 * k);
}
for (let i = 0; i < n; i++)
  for (let j = 0; j < n; j++)
    for (let k = 0; k < n; k++) {
      const x = Math.abs((i * 2) / n - 1),
        y = (j * 2) / n - 1,
        z = (k * 2) / n - 1;
      const r = 0.387 - 0.079 * y;
      const body =
        (Math.sqrt(
          (x / r) ** 2 + (z / (r * 0.85)) ** 2 + ((y - 0.028) / 0.73) ** 2,
        ) -
          1) *
        0.4;
      const t = Math.min(1, Math.max(0, (y - 0.5) / 0.38));
      const ear =
        Math.hypot(x - 0.146 - 0.044 * t, y - 0.5 - 0.38 * t, z * 1.12) -
        (0.182 - 0.155 * t);
      const u = Math.min(1, Math.max(0, (-y - 0.55) / 0.318));
      const foot =
        Math.hypot(x - 0.131 + 0.017 * u, y + 0.55 + 0.318 * u, z) -
        (0.119 - 0.093 * u);
      shape.setCell(i, j, k, -union(union(body, ear, 0.063), foot, 0.052));
    }
shape.update();
const raw = new BufferGeometry();
raw.setAttribute(
  "position",
  new BufferAttribute(
    shape.geometry.attributes.position.array.slice(0, shape.count * 3),
    3,
  ),
);
const mesh = mergeVertices(raw, 0.0001);
// Pack the animated lower body together for a single partial GPU update.
// Preserve triangle order, winding and every coordinate.
const source = mesh.attributes.position.array;
const vertices = new Float32Array(source.length);
const remap = new Uint16Array(source.length / 3);
let next = 0;
for (const feet of [true, false]) {
  for (let i = 0; i < source.length; i += 3) {
    if ((source[i + 1] < -0.6) !== feet) continue;
    remap[i / 3] = next;
    vertices.set(source.subarray(i, i + 3), next++ * 3);
  }
}
const indices = mesh.index.array.map((i) => remap[i]);
const bytes = Buffer.concat([
  Buffer.from(new Uint32Array([vertices.length]).buffer),
  Buffer.from(vertices.buffer),
  Buffer.from(new Uint16Array(indices).buffer),
]);
writeFileSync(compact ? "public/flight-cat-lite.bin" : "public/flight-cat.bin", bytes);
console.log(vertices.length / 3, indices.length / 3);
