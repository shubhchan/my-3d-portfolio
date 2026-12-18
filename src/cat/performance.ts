import { clips, sample, type Motion, type Pose } from "./rig";
import { phrase, phrases, type Phrase } from "./expression";

export const extras = ["Hello", "Wink", "Nap", "Jump", "Present"] as const;
export type Extra = (typeof extras)[number];
export type Style = "Auto" | "Neutral" | Phrase;
export const styles: Style[] = [
  "Auto",
  "Neutral",
  ...(Object.keys(phrases) as Phrase[]),
];
export type Choice = { extra?: Extra; expression?: Style };
type Face = Pick<
  Pose,
  "leftEye" | "rightEye" | "mouth" | "mouthWidth" | "pupilRadius"
>;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

// A cycle has matching position and velocity at both ends, including short phrases.
export function styleFace(face: Face, style: Style, phase: number, weight = 1) {
  if (style === "Auto") return;
  let mouth = 0,
    width = 1,
    lid = 1,
    radius = 19;
  if (style !== "Neutral") {
    const keys = phrases[style],
      t = phase * keys[keys.length - 1][0];
    const shape = phrase(style, t);
    const envelope = smooth(Math.min(1, phase * 8, (1 - phase) * 8));
    mouth = shape.mouth * envelope;
    width = mix(1, shape.mouthWidth, envelope);
    const response = Math.sin(Math.PI * phase) ** 2;
    lid =
      1 -
      response * (style === "Yawn" ? 0.94 : style === "Smile" ? 0.64 : 0.14);
    radius = 19 + response * (style === "Surprise" ? 4 : 1);
  }
  face.mouth = mix(face.mouth, mouth, weight);
  face.mouthWidth = mix(face.mouthWidth, width, weight);
  face.leftEye = mix(face.leftEye, lid, weight);
  face.rightEye = mix(face.rightEye, lid, weight);
  face.pupilRadius = mix(face.pupilRadius, radius, weight);
}

// Scroll is the clock, so reversing or pausing keeps both renderers in sync.
const cues: [Phrase, number, number][][] = [
  [
    ["Smile", 0.12, 0.4],
    ["Surprise", 0.4, 0.76],
  ],
  [
    ["Yawn", 0.16, 0.46],
    ["Smile", 0.59, 0.89],
  ],
  [
    ["Chirp", 0.19, 0.48],
    ["Hello", 0.5, 0.89],
  ],
];
export function travelFace(
  face: Face,
  travel?: { leg: number; t: number; weight: number },
) {
  if (!travel) return;
  const { leg, t, weight } = travel;
  for (const [style, start, end] of cues[leg % cues.length]) {
    if (t <= start || t >= end) continue;
    const u = (t - start) / (end - start);
    styleFace(face, style, u, weight * smooth(Math.min(1, u * 6, (1 - u) * 6)));
  }
}

export function studioPose(motion: Motion, t: number, style: Style) {
  const p = sample(motion, t, true);
  styleFace(p, style, t);
  return p;
}
export type Layer = { pose: Pose; amount: number };
// Fade back through the station pose before changing prop or gesture.
function channel<T extends string>() {
  let current: T | undefined,
    phase = 0,
    level = 0;
  return (
    wanted: T | undefined,
    dt: number,
    duration: (name: T) => number,
    still: boolean,
  ) => {
    if (still) {
      current = wanted;
      level = wanted ? 1 : 0;
      phase = 0.45;
    } else {
      if (!level && wanted !== current) {
        current = wanted;
        phase = 0;
      }
      level = Math.min(
        1,
        Math.max(
          0,
          level + ((current && current === wanted ? 1 : -1) * dt) / 0.28,
        ),
      );
      if (current) phase = (phase + dt / duration(current)) % 1;
    }
    return { current, phase, level: smooth(level) };
  };
}
const duration = (m: Extra) => clips[m].seconds;
const expressionDuration = (name: Style) =>
  name === "Neutral" || name === "Auto"
    ? 1
    : Math.max(1.5, phrases[name][phrases[name].length - 1][0] * 1.6);
export function createPerformance() {
  const body = channel<Extra>(),
    expression = channel<Style>();
  return (
    choice: Choice,
    face: Face,
    dt: number,
    weight: number,
    still: boolean,
  ) => {
    const b = body(choice.extra, dt, duration, still);
    const e = expression(
      choice.expression === "Auto" ? undefined : choice.expression,
      dt,
      expressionDuration,
      still,
    );
    let layer: Layer | undefined;
    if (b.current && b.level) {
      const pose = sample(
        b.current,
        still ? clips[b.current].still : b.phase,
        true,
      );
      const amount = b.level * (1 - weight);
      for (const key of [
        "leftEye",
        "rightEye",
        "mouth",
        "mouthWidth",
        "pupilRadius",
      ] as const)
        face[key] = mix(face[key], pose[key], amount);
      layer = { pose, amount };
    }
    if (e.current) styleFace(face, e.current, e.phase, e.level * (1 - weight));
    return layer;
  };
}
export function blendPose(p: Pose, { pose, amount }: Layer) {
  for (const key of [
    "x",
    "y",
    "width",
    "height",
    "tilt",
    "leftEar",
    "rightEar",
    "leftFoot",
    "rightFoot",
    "leftLift",
    "rightLift",
    "faceX",
    "faceY",
    "faceAngle",
  ] as const)
    p[key] = mix(p[key], pose[key], amount);
  for (const arm of ["left", "right"] as const)
    for (let j = 0; j < 4; j++)
      p[arm][j] = mix(p[arm][j], pose[arm][j], amount);
  p.propScale *= 1 - amount;
}

// The Studio can interrupt a clip at any phase. Start from what was visible,
// shrink the old prop, and switch the SVG artwork while it is out of view.
export function transitionPose(from: Pose, to: Pose, t: number) {
  const k = smooth(Math.min(1, t));
  const p = { ...to };
  for (const key of Object.keys(to) as (keyof Pose)[]) {
    const a = from[key],
      b = to[key];
    if (typeof a === "number" && typeof b === "number")
      Object.assign(p, { [key]: mix(a, b, k) });
  }
  for (const arm of ["left", "right"] as const)
    p[arm] = to[arm].map((v, i) => mix(from[arm][i], v, k)) as Pose["left"];
  if (from.prop !== to.prop) {
    const current = k < 0.5 ? from : to;
    p.prop = current.prop;
    p.front = current.front;
    p.propScale = current.propScale * smooth(Math.abs(2 * k - 1));
  }
  return p;
}
