# Chiyo’s Father

Open `/?studio` to scrub a clip, adjust its pose, or save the current frame as JSON. The portfolio reads the same clips from `rig.ts`. The portfolio and studio share the same WebGL 2 model. The original animation references are in `public/gifs`.

## Add a motion

Add an entry inside `clips` in `rig.ts`. Register its icon and library entry in `Studio.tsx`. Add a selectable gesture to `extras` in `performance.ts` for the portfolio. For example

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

Each frame starts from a new pose. Phase goes from 0 to 1. Match the endpoints for a seamless loop. The still frame is shown when reduced motion is enabled. To reproduce an exported pose, pass the JSON object's `pose` as `studioPose` to Tunnel with `paused` set. Overrides replace channel values.

## Channels

- Coordinates follow the supplied JPEG, with positive x right and positive y down. Left and right are screen directions.
- x, y, tilt, width and height translate, rotate and scale around (373, 493). Angles are degrees. Scale 1 is neutral.
- leftEar, rightEar, leftFoot and rightFoot rotate the contour tips. The body and shading share a continuous leg path.
- left and right are quadratic arm curves [controlX, controlY, handX, handY] rooted at (237, 421) and (505, 411). front moves both arms above the body.
- faceX, faceY and faceAngle position the face. leftEye and rightEye set openness from 0 to 1. gazeX and gazeY move both pupils. mouth sets jaw opening.
- prop selects none, book, laptop, letter or gift. propX, propY, propAngle, propScale and opacity place the object relative to the body. Build props in `actions.ts`.

## Interactive portfolio scenes

The portfolio and Motion Studio use `../components/Tunnel.tsx` with the meshes built by `scripts/flight-cat.mjs`. The body and arms share the gold material from `palette.ts`. The face shader paints the features and deforms the feet and ears.

One renderer moves between stations. Reduced motion uses still frames from the same WebGL scene. Slow frames reduce sampling through `graphics.ts`. WebGL 2 initialization or context failures display a retry button.

Run `bun scripts/check-motion.mjs` and `bun scripts/check-studio.mjs` for motion checks. With Playwright installed and Vite running, use `bun scripts/check-graphics.cjs` to test WebGL, context recovery, and the studio.

## Footwork

The timing and stride curves live in `stride.ts`. Walk takes 5.8 seconds for a round trip, Skip takes 3 seconds, and Dance repeats the one-second rhythm of `party-19049214.gif`. The mesh blends foot movement below the hips in `bodyShader.ts`. The studio Walk and Skip clips convert the same curves to screen coordinates using leftLift and rightLift for the swing foot. The first control in each motion panel restores its original prop and task.

## Facial motion and reference archive

See [the motion archive](../../docs/cat-motion/README.md) for all six source clips, timing data, reference strips, expression controls and ideas for future clips. The automatic facial animation and editable presets are in [expression.ts](expression.ts).

## Scroll choreography

`useCatJourney.ts` measures the route and shares one pose between the departing and arriving cats. In `stride.ts`, `journeyPose` supplies a left-facing walk into Projects, a walk with a full turn into About and two dance beats into Contact. Both use the same yaw curve. The SVG route supplies the foot position and the progress stroke in both scroll directions. `withJourney` blends in the current station motion at each end. The two stations share a stride through the handoff.

## Airflow and interaction

`airflow.ts` approximates the body with a tilted oval. The vertical gap depends on the projected height, bank angle and the distance from each incoming line to the center. Tracers slow down and bunch together at the windward surface. A warm highlight increases with the square of normalized wind speed. The streams split around the ears and paws and recover downstream with a small travelling wake. The Three.js line geometry and particles sample the same field. This is a visual approximation. The wind slider controls wind speed from 5 to 50 m/s.

`interaction.ts` maps pointer, click and focus targets to the cat's pointing direction. It also shares the flight yaw and shoulder motion. Run `node scripts/check-motion.mjs` to test the airflow, gait and expression curves.


### Walking and eye direction

The paced scroll targets four steps in 1.65 seconds into Projects and five in 2 seconds into About. The rate is a ceiling. Slow scrolling and reversing still sample the same foot positions. The last crossing keeps its dance tempo.

The reference strips in docs/cat-motion show prominent dark pupils and sustained poses. Both renderers use createExpressionPlayer in expression.ts. The eyes stay open at rest, in wind and on the track. Selecting Dance adds a single 480 ms squint. Gestures open them and enlarge the pupils. A hover smile narrows both lids and a tap winks. At full route weight both stations use 86% opening and an 18-unit pupil radius. Both renderers use solid dark pupils without highlights.

Forward uses the Walk clip. Backward faces away from travel with shorter steps and a 6.4-second round trip. On the first two tracks, scroll reversal blends into a backstep across 12% of the route while keeping the same planted foot.

## Studio and portfolio playback

Open `/?studio` for the 3D preview. The library has 13 clips. Space toggles playback and the left and right arrow keys step at 60 frames per second when keyboard focus is outside the controls. Changing a clip or expression during playback blends from the displayed pose for 320 ms. Paused edits are immediate. Save pose includes overrides in JSON.

Play on site passes the selected clip and expression in the URL. Playback uses the site's speed, interaction and wind settings. The wind tunnel hosts Glide, About hosts Reading, Contact hosts Delivery and Projects previews the remaining clips. Manual slider values stay in the editor. Each station can select the five extra gestures and facial styles independently.

The reading cycle lasts 4.6 seconds. The gaze crosses two lines with a shorter return sweep and drops to the second line. A hand shifts as the book tilts near the end. Pointer input briefly takes priority. The same curve drives the 3D book, wrists and gaze. Named expression styles are explicit selections. Auto preserves the ordinary station reactions.

Rebuild both `flight-cat.bin` and `flight-cat-lite.bin` when the surface changes. The v2 layout stores a 32-bit count of coordinate components followed by float32 positions, normalized signed int16 surface normals and uint16 triangle indices. The normals come from the gradient of the original surface field. Keep the mesh URL version synchronized with any layout changes.
