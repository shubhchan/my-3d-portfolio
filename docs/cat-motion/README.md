# Cat motion archive

The six original GIFs are in [public/gifs](../../public/gifs). The [frame strips](reference-strips.webp) follow the table order, with zero-based frame numbers and elapsed milliseconds. [Timing data](timings.json) records every frame start, image dimensions, duration, sampled indices and file hash. Run `python3 scripts/index-cat-gifs.py` with Pillow installed to rebuild both files. The portfolio does not load the reference GIFs for playback.

## Observations and adaptations

Durations come from the GIF files. The poses and expression timings are interpretations of the sampled footage. The clips have no speech track. The mouth animation does not claim phoneme alignment.

| Source | Frames | Duration | Observed motion | Current use and future options |
| --- | ---: | ---: | --- | --- |
| chiyo-chichi-father.gif | 71 | 2.96 s | Small figure flies across the skyline with a nearly fixed lean. | Glide timing. Keep the original distant silhouette, diagonal crossing and parallax skyline as a possible scene transition. |
| chiyo-chichi-present.gif | 197 | 8.21 s | Holds the parcel at chest height, extends arms around frames 87–109, then watches the handoff. The mouth alternates between small and open shapes. | Delivery timing and Present prop. A two-character exchange and a delayed reaction after release are still available to explore. |
| hello-18857367.gif | 78 | 4.68 s | Enters feet first, settles upright around frame 34, lifts one arm by frame 43, then holds it while the mouth changes. | Hello wave and double mouth accent. A slower entrance with a longer still hold could fit an introduction. |
| merry-christmas-chiyo-chichi.gif | 96 | 4.00 s | The bag stays near the shoulder while the other arm rises. The open mouth briefly contracts, then opens again. | Smile and greeting variation. A one-sided carry pose, hat, cloth lag and seasonal wave are optional. |
| osaka-ayumu.gif | 46 | 4.60 s | Reclined diagonal pose, arms down, little body movement. | Nap pose. Yawn is an authored studio-only expression. A wake-up stretch or a slow gaze shift would work here. |
| party-19049214.gif | 10 | 1.00 s | Alternating raised arms, crossed feet, airborne kick and a changing shadow. Each frame lasts 100 ms. | Dance and Skip. Walk is an extrapolated steadier gait. A stepped 10 fps dance and foot-contact dust are possible variants. |

## Implementation notes

- [Expressions](../../src/cat/expression.ts) share jaw and tongue contours between SVG and WebGL. A phrase key stores seconds, jaw opening and width. The upper lip remains fixed. The texture cache includes both shape channels to allow animation even when the pointer is still.
- [Studio](../../src/cat/Studio.tsx) defaults to Neutral. Choose Auto or a named expression to preview facial movement over one selected clip. The timeline stretches a manual expression across the clip. The live renderer uses authored seconds. Pose overrides take priority. Save pose exports the sampled values. Select Neutral to clear the mouth overrides. The portfolio uses a single Smile on direct hover, tracks the pointer over the cat, and winks on activation. Body gestures never start automatic speech or blinking.
- [Rig](../../src/cat/README.md) documents the pose channels, stride generator and 3D prop actions. The SVG is front-facing. Its coordinates follow the supplied JPEG. The WebGL body is baked by [flight-cat.mjs](../../scripts/flight-cat.mjs). The project viewer's cat.glb is a separate model.
- The laptop sits below the typing arc. Moving it higher obscures the hands. The left hand stays clear of the eyes on the letter toss. Watch the ear tips and outer hand against the viewBox on jump and skip previews.
- The wind-tunnel arrows and drag polar share an illustrative drag model. Airflow is procedural. Protect the space around force labels when changing arm poses. The lower scenes use the same mesh and lights.
- Preserve the pause and reduced-motion behavior. Keep a still pose for each new clip and compare the first and last frame before enabling looping. The static wind poster cannot animate without WebGL.

## Additional ideas to keep

A syllable timeline could replace expression accents if speech is added later. Save cue times separately from the body motion so different voices can share the same clip. Other unused ideas include a closed-mouth listening pose, a cheek puff in strong wind, an ear flick followed by a delayed blink, a landing crouch, and a half-turn before walking away. These are design ideas, not observations from the GIFs.

## One-time greeting and transitions

The portfolio plays one smile and soft blink on the first visible visit to each scene. The hero starts after 0.48 seconds of visible animation time. Reading and Delivery start after 0.72 seconds. Typing starts at 2.04 seconds to follow the walk-in. The 0.95-second response eases back to neutral. Hover triggers a smile, and deliberate activation adds a wink. Pointer exit eases the gaze back to center. Reduced motion skips the greeting. Returning to a scene resumes its existing timeline.

The stride player blends from the displayed gait for 0.4 seconds. Switching directly between steps keeps the prop hidden. The envelope and wrists use independent vertical paths so resetting the hidden envelope does not yank a hand down. Run `node scripts/check-motion.mjs` to check loop endpoints, greeting count and rapid switches at 24, 30, 60 and 120 simulated frames per second.

### Facial continuity

[Greeting frames](greeting-frames.png) samples the actual face texture from the WebGL renderer. Read left to right. The upper and lower eyelids meet on a shared curve and clip the iris. Both jaw contours coincide at rest, and the tongue grows with jaw depth. The SVG studio and canvas share the same paths. Gaze uses a critically damped spring on each axis, preserving velocity on a change of target. Cache keys round only for change detection. Drawing uses fractional positions.

Run `node scripts/check-motion.mjs` after editing these curves. The checks compare gaze positions at equal times across frame rates, test return to neutral and verify continuity across the old blink and jaw thresholds.
