// Bake the continuous surface offline. Units are local to the model.
import { MarchingCubes } from "three/addons/objects/MarchingCubes.js";
import { MeshBasicMaterial } from "three";
import { writeFileSync } from "node:fs";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { BufferGeometry, BufferAttribute } from "three";
const compact = process.argv.includes("--compact");
const n = compact ? 72 : 104;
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
function field(x, y, z) {
  x = Math.abs(x);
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
  return union(union(body, ear, 0.063), foot, 0.052);
}
for (let i = 0; i < n; i++)
  for (let j = 0; j < n; j++)
    for (let k = 0; k < n; k++)
      shape.setCell(
        i,
        j,
        k,
        -field((i * 2) / n - 1, (j * 2) / n - 1, (k * 2) / n - 1),
      );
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
// Keep the lower body contiguous for the motion checks.
// Preserve triangle order, winding and every coordinate.
const source = mesh.attributes.position.array;
const vertices = new Float32Array(source.length);
const remap = new Uint16Array(source.length / 3);
let next = 0;
for (const feet of [true, false]) {
  for (let i = 0; i < source.length; i += 3) {
    if (source[i + 1] < -0.6 !== feet) continue;
    remap[i / 3] = next;
    vertices.set(source.subarray(i, i + 3), next++ * 3);
  }
}
const indices = mesh.index.array.map((i) => remap[i]);
// Sample the smooth surface gradient instead of averaging triangle normals.
// This keeps highlights steady as the irregular marching-cubes triangles turn.
const normals = new Int16Array(vertices.length);
const e = 0.001;
for (let i = 0; i < vertices.length; i += 3) {
  const x = vertices[i],
    y = vertices[i + 1],
    z = vertices[i + 2];
  const dx = field(x + e, y, z) - field(x - e, y, z);
  const dy = field(x, y + e, z) - field(x, y - e, z);
  const dz = field(x, y, z + e) - field(x, y, z - e);
  const scale = 32767 / Math.hypot(dx, dy, dz);
  normals[i] = Math.round(dx * scale);
  normals[i + 1] = Math.round(dy * scale);
  normals[i + 2] = Math.round(dz * scale);
}
const bytes = Buffer.concat([
  Buffer.from(new Uint32Array([vertices.length]).buffer),
  Buffer.from(vertices.buffer),
  Buffer.from(normals.buffer),
  Buffer.from(new Uint16Array(indices).buffer),
]);
writeFileSync(
  compact ? "public/flight-cat-lite.bin" : "public/flight-cat.bin",
  bytes,
);
console.log(vertices.length / 3, indices.length / 3);
