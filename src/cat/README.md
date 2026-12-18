# Chiyo’s Father

Open `/?studio` to scrub a clip, adjust its pose, or save the current frame as JSON. The portfolio reads the same clips from `rig.ts`. This folder contains the complete 2D character. It needs React and no external images. The original animation references are in `public/gifs`.

## Add a motion

Add an entry inside `clips` in `rig.ts`. The homepage and studio pick it up automatically. For example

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
