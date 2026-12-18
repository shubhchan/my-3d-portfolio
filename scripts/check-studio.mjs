// Use Vite's TypeScript loader so this exercises the same shared rig as the site.
import assert from "node:assert/strict";
import { createServer } from "vite";

const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { motions, reading } = await vite.ssrLoadModule("/src/cat/rig.ts");
  const {
    travelFace,
    styles,
    studioPose,
    transitionPose,
    createPerformance,
    extras,
  } = await vite.ssrLoadModule("/src/cat/performance.ts");
  function same(a, b) {
    for (const k of Object.keys(a)) {
      if (typeof a[k] === "number")
        assert.ok(
          Math.abs(a[k] - b[k]) < 1e-6,
          k + " seam " + a[k] + " " + b[k],
        );
      else if (Array.isArray(a[k])) same(a[k], b[k]);
      else assert.equal(a[k], b[k]);
    }
  }
  const { journeyPose } = await vite.ssrLoadModule("/src/cat/stride.ts");
  for (const leg of [0, 1, 2]) {
    const neutral = studioPose("Reading", 0, "Neutral");
    let peak = 0;
    for (let i = 0; i <= 100; i++) {
      const face = { ...neutral },
        reverse = { ...neutral };
      travelFace(face, journeyPose(leg, i / 100));
      travelFace(reverse, journeyPose(leg, i / 100, 1));
      same(face, reverse);
      if (i === 0 || i === 100) same(face, neutral);
      peak = Math.max(peak, face.mouth);
    }
    assert.ok(peak > 0.6);
  }
  for (const motion of motions) {
    for (const style of styles)
      same(studioPose(motion, 0, style), studioPose(motion, 1, style));
    const old = studioPose("Reading", 0.72, "Smile"),
      next = studioPose(motion, 0.37, "Auto");
    same(transitionPose(old, next, 0), old);
    same(transitionPose(old, next, 1), next);
  }
  assert.ok(reading(0.05).x < reading(0.36).x);
  assert.ok(reading(0.63).y > reading(0.13).y);
  for (const fps of [24, 30, 60, 120]) {
    const play = createPerformance();
    for (const extra of extras) {
      for (let i = 0; i < fps; i++) {
        const face = studioPose("Reading", 0.5, "Auto");
        const layer = play(
          { extra, expression: "Smile" },
          face,
          1 / fps,
          0,
          false,
        );
        assert.ok(face.mouth >= 0 && face.mouth <= 1);
        if (i === fps - 1) assert.equal(layer.amount, 1);
      }
      const face = studioPose("Reading", 0.5, "Auto");
      const expected = { ...face };
      assert.equal(
        play({ extra, expression: "Smile" }, face, 1 / fps, 1, false).amount,
        0,
      );
      same(face, expected);
    }
  }
  console.log(
    motions.length +
      " clips, " +
      styles.length +
      " face styles, transitions, reading and handoffs passed",
  );
} finally {
  await vite.close();
}
