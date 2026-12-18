# Chiyo’s Father

Open `/?studio` to scrub a clip, adjust its pose, or save the current frame as JSON. The portfolio reads the same clips from `rig.ts`. This folder contains the complete 2D character. It needs React and no external images. The original animation references are in `public/gifs`.

## Add a motion

Add an entry inside `clips` in `rig.ts`. Register its icon and library entry in `Studio.tsx`. Add a selectable gesture to `extras` in `performance.ts` for both portfolio renderers. For example

```ts
Nod: {
  seconds: 2, still: .5,
  apply(p,t) {
    const k = Math.sin(Math.PI * t) ** 2
    p.faceY = 16 * k
    p.leftEar = -12 * k
    p.rightEar = 12 * k
    p.left = bend(p.left, [90, 490, 52, 310], k)
  }
},
```

Each frame starts from a new pose. Phase goes from 0 to 1. Match the endpoints for a seamless loop. The still frame is shown when reduced motion is enabled. To reproduce an exported pose, pass the JSON object's `pose` as `offsets` to Mascot with `paused` set. Overrides replace channel values.

## Channels

- Coordinates follow the supplied JPEG, with positive x right and positive y down. Left and right are screen directions. The SVG viewBox is -120 30 980 940.
- x, y, tilt, width and height translate, rotate and scale around (373, 493). Angles are degrees. Scale 1 is neutral.
- leftEar, rightEar, leftFoot and rightFoot rotate the contour tips. The body and shading share a continuous leg path.
- left and right are quadratic arm curves [controlX, controlY, handX, handY] rooted at (237, 421) and (505, 411). front moves both arms above the body.
- faceX, faceY and faceAngle position the face. leftEye and rightEye set openness from 0 to 1. gazeX and gazeY move both pupils. mouth sets jaw opening.
- prop selects none, book, laptop, letter or gift. propX, propY, propAngle, propScale and opacity place the object relative to the body. Draw new props in ObjectInHands in Mascot.tsx.

The rig is drawn from the front. A side or rear view needs new contour artwork. The separate cat.glb project demo has its own geometry.

## Interactive portfolio scenes

The WebGL renderer in `../components/Tunnel.tsx` uses the mesh baked by `node scripts/flight-cat.mjs` from the project root. It projects the face onto the mesh, tracks the pointer, and shares lighting and airflow between scenes. `actions.ts` builds the props and bends the arms in 3D. Its progress parameter runs from zero to one for a gesture, with the normal activity continuing between interactions. The SVG clips remain available in the studio and as fallbacks.

## Footwork

The timing and stride curves live in `stride.ts`. Walk takes 5.8 seconds for a round trip, Skip takes 3 seconds, and Dance repeats the one-second rhythm of `party-19049214.gif`. The mesh blends foot movement below the hips in `bodyShader.ts`. The SVG Walk and Skip clips convert the same curves to screen coordinates using leftLift and rightLift for the swing foot. The first control under each portfolio cat restores its original prop and task.

## Facial motion and reference archive

See [the motion archive](../../docs/cat-motion/README.md) for all six source clips, timing data, reference strips, expression controls and ideas for future clips. The automatic facial animation and editable presets are in [expression.ts](expression.ts).

## Interactive SVG poses

The portfolio uses `animateGlide` and `animateStation` in `rig.ts` to layer gestures onto the SVG clips. Hero drag changes the facing angle in both renderers. The SVG rig compresses and shifts the face in a three-quarter view, keeping both eyes visible at every turn angle. Wind and scroll adjust the bank angle. The project cat walks in and points toward the active summary, the profile cat waves, and the contact cat throws the envelope. The letter follows the gesture timeline so it only leaves the paws during a toss. A gesture during Walk, Skip or Dance raises both paws.

`Mascot.tsx` tracks visible time and input. `createStridePlayer` in `stride.ts` blends steps and props over 400 ms in both renderers. Motion Studio samples the original clips directly so editing a frame stays deterministic.

## Scroll choreography

`useCatJourney.ts` measures the route and shares one pose between the departing and arriving cats. In `stride.ts`, `journeyPose` supplies a left-facing walk into Projects, a walk with a full turn into About and two dance beats into Contact. Both use the same yaw curve. The SVG route supplies the foot position and the progress stroke in both scroll directions. `withJourney` blends in the current station motion at each end. The middle of the route uses the same stride on both renderers even when their selected activities differ.

## Airflow and interaction

`airflow.ts` approximates the body with a tilted oval. The vertical gap depends on the projected height, bank angle and the distance from each incoming line to the center. Tracers slow down and bunch together at the windward surface. A warm highlight increases with the square of normalized wind speed. The streams split around the ears and paws and recover downstream with a small travelling wake. The 2D canvas and the Three.js line geometry and particles sample the same field. This is a visual approximation. The slider below the cat controls wind speed from 5 to 50 m/s.

`interaction.ts` maps pointer, click and focus targets to the cat's pointing direction. It also shares the flight yaw and shoulder motion. Run `node scripts/check-motion.mjs` to test the airflow, gait and expression curves.


## First transition

All stations share one WebGL renderer. The next scene prepares its geometry within 100 px of the viewport. The live canvas moves between stations at the route midpoint. Paused and reduced-motion stations use a snapshot so several can remain visible. The visibility observer stops frame callbacks when another station owns the cat or the page is hidden. SVG animation updates bound attributes directly. Rebuild the small-screen mesh with `node scripts/flight-cat.mjs --compact` after changing its shape. The 2D renderer skips airflow at full travel weight. Foot normals use the local deformation gradient to avoid rebuilding normals on the whole mesh. The quality controller changes the drawing resolution in response to sustained frame times.

### Walking and eye direction

The paced scroll targets four steps in 1.65 seconds into Projects and five in 2 seconds into About. The rate is a ceiling. Slow scrolling and reversing still sample the same foot positions. The last crossing keeps its dance tempo.

The reference strips in docs/cat-motion show prominent dark pupils and sustained poses. Both renderers use createExpressionPlayer in expression.ts. The eyes stay open at rest, in wind and on the track. Selecting Dance adds a single 480 ms squint. Gestures open them and enlarge the pupils. A hover smile narrows both lids and a tap winks. At full route weight both stations use 86% opening and an 18-unit pupil radius. Both renderers use solid dark pupils without highlights.

Forward uses the Walk clip. Backward faces away from travel with shorter steps and a 6.4-second round trip. On the first two tracks, scroll reversal blends into a backstep across 12% of the route while keeping the same planted foot.

## Studio and portfolio playback

Open `/?studio` for the illustrated preview. The library has 13 clips. Space toggles playback and the left and right arrow keys step at 60 frames per second when keyboard focus is outside the controls. Changing a clip or expression during playback blends from the displayed pose for 320 ms. Paused edits are immediate. Save pose includes overrides in JSON.

Play on site passes the selected clip and expression in the URL. Playback uses the site's speed, interaction and wind settings. The wind tunnel hosts Glide, About hosts Reading, Contact hosts Delivery and Projects previews the remaining clips. Manual slider values stay in the editor. Each station can select the five extra gestures and facial styles independently.

The reading cycle lasts 4.6 seconds. The gaze crosses two lines with a shorter return sweep and drops to the second line. A hand shifts as the book tilts near the end. Pointer input briefly takes priority. The same curve drives the 2D illustration and the 3D book, wrists and gaze. Named expression styles are explicit selections. Auto preserves the ordinary station reactions.

## Adaptive rendering

Auto is the default for new visitors. An explicit 2D or 3D selection persists in local storage. In Auto, the browser checks WebGL 2 before loading Three.js. A blocked context, major performance caveat or recognized software renderer goes directly to the illustrated version. The selected 3D option allows software rendering and still falls back to SVG for initialization errors, shader failures or context loss. Press 3D to retry with a new context. Pause and reduced motion apply across renderers.

`frames.ts` batches scroll input, journey sampling and drawing in that order. The browser supplies the display clock. The frame counters in Motion Studio still describe the 60 fps editing timeline. Playback has no fixed 60 fps cap. `graphics.ts` measures active intervals in windows of at least 650 ms and ten samples. It uses a 60 Hz budget until repeated fast samples demonstrate high refresh. A slow window reduces the wind sampling budget through 84%, 70% and 58%. The WebGL canvas keeps at least one drawing pixel per CSS pixel. High-density displays can use up to 2× resolution within a 2.2 million pixel supersampling budget. Load adjustments retain at least 80% of that density. Six healthy windows restore one level. Auto switches to 2D after three additional windows averaging over 42 ms at minimum quality. The 2D version reduces wind samples while keeping the SVG sharp.

`bodyShader.ts` evaluates the eye and mouth contours in portrait coordinates and deforms the feet using two displacement vectors. The arm tubes still use the CPU. In `Tunnel.tsx`, static streamline and tracer buffers receive the projected silhouette and wind parameters through uniforms. The WebGL shader and Canvas2D fallback must use matching airflow equations. Shader compilation starts early when parallel compilation is available.

Run `node scripts/check-motion.mjs` for simulated frame budgets, `node scripts/check-studio.mjs` for pose continuity and `node scripts/check-graphics.cjs` with Playwright and Vite running for fallback, context loss, retry and reduced motion.

## Render clarity

Both render modes use the same section ownership signal. A route change transfers ownership before the draw phase of the same frame. Hardware WebGL requests multisampling on all viewport sizes. Forced software 3D uses supersampling when available. Auto selects SVG on software renderers. The face shader projects interpolated object coordinates onto the front surface and fades details at grazing angles.

Rebuild both `flight-cat.bin` and `flight-cat-lite.bin` when the surface changes. The v2 layout stores a 32-bit count of coordinate components followed by float32 positions, normalized signed int16 surface normals and uint16 triangle indices. The normals come from the gradient of the original surface field. Keep the mesh URL version synchronized with any layout changes.

### Scroll choreography

Each trail reserves 68svh on desktop and 48svh on phones, subject to the minimum and maximum heights in index.css. Reduced motion removes the extra space. The phone layout assigns the first 18% of the later journeys to passing the text in the margin.

Both renderers sample the same normalized scroll phase. Edit the gesture in journeyPose in stride.ts and the matching [expression, start, end] cues in performance.ts. Flight to Projects pairs a smile and a surprised hop. Projects to About pairs a yawn with a spin and smile. About to Contact pairs dance steps with Chirp and Hello. Reversing scroll retraces these cues. Winks remain interactive.
