// Coordinates are in the original portrait's front view. Angles use degrees.
// Arms use absolute quadratic Bézier control and end points, left to right on screen.
export type Arm = [number, number, number, number];
export type Prop = "none" | "laptop" | "book" | "letter" | "gift";
export const rest = () => ({
  x: 0,
  y: 0,
  tilt: 0,
  width: 1,
  height: 1,
  leftEar: 0,
  rightEar: 0,
  leftFoot: 0,
  rightFoot: 0,
  left: [162, 528, 159, 650] as Arm,
  right: [594, 531, 579, 650] as Arm,
  front: false,
  faceX: 0,
  faceY: 0,
  faceAngle: 0,
  leftEye: 1,
  rightEye: 1,
  gazeX: 0,
  gazeY: 0,
  mouth: 0.25,
  prop: "none" as Prop,
  propX: 0,
  propY: 0,
  propAngle: 0,
  propScale: 1,
  opacity: 1,
});
export type Pose = ReturnType<typeof rest>;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function bend(a: Arm, b: Arm, t: number): Arm {
  return [
    mix(a[0], b[0], t),
    mix(a[1], b[1], t),
    mix(a[2], b[2], t),
    mix(a[3], b[3], t),
  ];
}
function smooth(a: number, b: number, t: number) {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
}
const beat = (t: number) => Math.sin(t * Math.PI * 2);
const pulse = (t: number, a: number, b: number) =>
  Math.max(0, 1 - Math.abs(t - a) / b);
function hold(p: Pose, prop: Prop) {
  p.front = true;
  p.prop = prop;
  p.left = [130, 590, 282, 544];
  p.right = [615, 590, 462, 544];
}
// Each clip receives a fresh pose and normalized phase [0,1). Keep end poses
// continuous. Durations in seconds, still is the reduced-motion preview phase.
type Clip = {
  seconds: number;
  still: number;
  apply: (p: Pose, t: number) => void;
};
export const clips = {
  Hello: {
    seconds: 4.68,
    still: 0.7,
    apply(p, t) {
      const lift = smooth(0.08, 0.25, t) - smooth(0.84, 0.99, t);
      p.left = bend(p.left, [26, 450, 119 + 24 * beat(5 * t), 232], lift);
      p.faceAngle = -4 * lift;
      p.mouth += lift * (0.44 + 0.3 * beat(t * 7));
      p.rightEar = 8 * pulse(t, 0.67, 0.05);
    },
  },
  Dance: {
    seconds: 1,
    still: 0.15,
    apply(p, t) {
      const s = beat(t);
      p.y -= 47 * s * s;
      p.tilt = 8 * s;
      p.x = 25 * s;
      p.left = [107, 431 - 100 * s, 14, 347 + 104 * s];
      p.right = [592, 431 + 100 * s, 724, 347 - 104 * s];
      p.leftFoot = 31 * s;
      p.rightFoot = -31 * s;
      p.mouth = 0.9;
    },
  },
  Glide: {
    seconds: 2.96,
    still: 0.2,
    apply(p, t) {
      p.x = 88 * beat(t);
      p.tilt = 22 * beat(t + 0.25);
      p.y -= 34 * beat(t * 2);
      p.left = [148, 471, 63, 503];
      p.right = [598, 472, 693, 499];
      p.gazeX = 9 * beat(t + 0.25);
      p.leftFoot = 14;
      p.rightFoot = -14;
    },
  },
  Wink: {
    seconds: 3.2,
    still: 0.45,
    apply(p, t) {
      const k = smooth(0.25, 0.4, t) - smooth(0.55, 0.67, t);
      p.leftEye = 1 - 0.98 * k;
      p.leftEar = -16 * k;
      p.rightEar = 6 * k;
      p.tilt = -7 * k;
      p.mouth += 0.72 * k;
      p.right = bend(p.right, [702, 468, 602, 260], k);
    },
  },
  Nap: {
    seconds: 4.6,
    still: 0.1,
    apply(p, t) {
      p.tilt = 58;
      p.leftEye = p.rightEye = 0.03;
      p.mouth = 0.1;
      p.faceY = 8;
      p.height = 0.93 + 0.015 * beat(t);
      p.width = 1 + 0.02 * beat(t);
      p.leftEar = -9 * pulse(t, 0.3, 0.07);
      p.left = [175, 550, 207, 640];
      p.right = [622, 500, 585, 630];
    },
  },
  Jump: {
    seconds: 2.4,
    still: 0.48,
    apply(p, t) {
      const u = Math.max(0, Math.min(1, (t - 0.28) / 0.4)),
        air = 4 * u * (1 - u);
      const squash = pulse(t, 0.22, 0.06) + pulse(t, 0.74, 0.06);
      p.height = 1 - 0.12 * squash - 0.08 * air;
      p.width = 1 + 0.1 * squash;
      p.y += 44 * squash - 65 * air;
      p.left = bend(p.left, [87, 511, 36, 306], air);
      p.right = bend(p.right, [660, 511, 710, 306], air);
      p.leftFoot = 25 * air;
      p.rightFoot = -25 * air;
      p.mouth += 0.7 * air;
    },
  },
  Typing: {
    seconds: 2,
    still: 0.25,
    apply(p, t) {
      hold(p, "laptop");
      const s = beat(4 * t);
      p.left = [110, 593, 306, 520 + 30 * s];
      p.right = [635, 593, 440, 520 - 30 * s];
      p.gazeY = 5;
      p.faceY = 9 + 3 * beat(t * 8);
      p.gazeX = 6 * beat(t);
    },
  },
  Reading: {
    seconds: 4.6,
    still: 0.3,
    apply(p, t) {
      hold(p, "book");
      p.propY = 10 * beat(t);
      p.faceY = 11;
      p.gazeY = 4;
      p.gazeX = 8 * beat(t * 2);
      p.faceAngle = 4 * beat(t);
      p.left = [119, 586, 231, 550 + p.propY];
      p.right = [626, 586, 515, 550 + p.propY];
    },
  },
  Delivery: {
    seconds: 8.21,
    still: 0.53,
    apply(p, t) {
      hold(p, "letter");
      const reach = smooth(0.33, 0.53, t) - smooth(0.62, 0.78, t),
        fly = smooth(0.59, 0.76, t);
      p.propX = 225 * reach + 146 * fly;
      p.propY = -40 * reach - 390 * fly;
      p.propAngle = 14 * fly;
      p.propScale = 1 - 0.55 * fly;
      p.opacity = 1 - smooth(0.66, 0.76, t);
      if (t > 0.76) {
        p.propX = p.propY = p.propAngle = 0;
        p.propScale = 1;
        p.opacity = smooth(0.85, 0.98, t);
      }
      p.gazeX = 9 * reach;
      p.left = bend(p.left, [269, 613, 486, 525], reach);
      p.right = bend(p.right, [651, 587, 702, 525], reach);
    },
  },
  Present: {
    seconds: 4,
    still: 0.5,
    apply(p, t) {
      hold(p, "gift");
      const k = smooth(0.23, 0.45, t) - smooth(0.68, 0.91, t);
      p.propY = 53 - 70 * k;
      p.propScale = 0.9 + 0.19 * k;
      p.mouth += 0.7 * k;
      p.left[3] += p.propY;
      p.right[3] += p.propY;
    },
  },
} satisfies Record<string, Clip>;
export type Motion = keyof typeof clips;
export const motions = Object.keys(clips) as Motion[];
export function sample(motion: Motion, t: number): Pose {
  const p = rest();
  p.y = -16 + 16 * beat(t + 0.25);
  p.leftEye = p.rightEye = 1 - 0.96 * pulse(t, 0.82, 0.026);
  clips[motion].apply(p, t);
  return p;
}
