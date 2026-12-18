# Cat rendering performance

Start Vite on port 5173. With Playwright and its Chromium browser available, run `node scripts/profile-cat.cjs`. This optional development check needs Playwright installed separately. It measures animation frame intervals and browser long tasks. Each mode runs in a fresh browser context at 1006 × 519 and DPR 1. The script allows 1.3 seconds after the first render, samples the hero for 1.6 seconds, scrolls down over 4.5 seconds, samples Contact for 1.6 seconds, then returns over 3 seconds. Programmatic scrolling bypasses wheel pacing.

## Local Chromium comparison

| Phase | 3D fps before → after | 3D p95 frame ms before → after | 3D worst frame ms before → after | 3D long tasks before → after | Final 2D fps |
| --- | --- | --- | --- | --- | --- |
| Hero | 20 → 54 | 100 → 33 | 100 → 33 | 8 → 0 | 60 |
| Down | 17 → 44 | 117 → 33 | 283 → 83 | 28 → 3 | 60 |
| Contact | 18 → 59 | 83 → 17 | 100 → 33 | 16 → 0 | 60 |
| Up | 18 → 49 | 117 → 33 | 217 → 50 | 18 → 0 | 59 |

These are individual runs with software WebGL available. Results vary with machine load. Another shared-renderer run measured 35 fps in the hero. The final downward pass still had three long tasks, the longest lasting 78 ms. Chromium still logged driver ReadPixels warnings. The app does not call readPixels directly.

The default 3D path leaves the SVG fallback paused. The original 2D run averaged 57–60 fps and recorded zero long tasks. The largest improvements followed sharing the renderer and reducing geometry and texture costs on small surfaces. See src/cat/README.md for the rendering lifecycle and asset rebuild commands.

## Geometry follow-up

I consulted the CloudAI-X [animation](https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-animation/SKILL.md), [performance](https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-performance/SKILL.md) and [geometry](https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-geometry/SKILL.md) guides. The renderer caches one pristine body per resolution, clones it for independent poses, and creates wind tracers only for the hero. Arms reuse ring coordinates and skip repeated poses.

The mesh baker places foot vertices first. Each walking update sends 1,143 of 12,178 vertices for the full mesh or 367 of 3,558 for the compact mesh, for both positions and normals. The initial upload still includes the whole mesh. Run `node scripts/check-motion.mjs` to verify packing.

The final standalone Chromium run averaged 57, 50, 59 and 53 fps in 3D across hero, down, Contact and up. The downward pass recorded two long tasks, with a worst frame of 67 ms. 2D averaged 60, 60, 60 and 59 fps. In a separate run that overlapped the build, 3D scrolling down averaged 30 fps and peaked at 133 ms per frame. These samples describe local variability and do not isolate individual changes.
