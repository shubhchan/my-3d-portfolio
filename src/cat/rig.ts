import { armSwing } from "./interaction";
import { neutralFace } from "./expression";
import { duration, stride, type Step } from "./stride";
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
  leftLift: 0,
  rightLift: 0,
  leftFoot: 0,
  rightFoot: 0,
  left: [162, 528, 159, 650] as Arm,
  right: [594, 531, 579, 650] as Arm,
  front: false,
  faceX: 0,
  faceScale: 1,
  faceY: 0,
  faceAngle: 0,
  pupilRadius: 19,
  leftEye: 1,
  rightEye: 1,
  gazeX: 0,
  gazeY: 0,
  mouth: 0.25,
  mouthWidth: 1,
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
  smooth(0, 1, 1 - Math.abs(t - a) / b);

export function reading(t: number) {
  // Two lines per spread. The eyes lead the head and return between lines.
  const line = (t * 2) % 1;
  const scan = smooth(0.04, 0.78, line) - smooth(0.82, 1, line);
  const lower = smooth(0.4, 0.5, t) - smooth(0.9, 1, t);
  const turn = pulse(t, 0.9, 0.09);
  return {
    x: 17 * scan - 8.5,
    y: 4 + 3 * lower,
    angle: 2.6 * beat(2 * t - 0.18),
    lift: 7 * beat(t) - 10 * turn,
    bank: 1.8 * beat(t - 0.12) + 3 * turn,
    turn,
  };
}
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
function locomotion(step: Step): Clip {
  return {
    seconds: duration[step],
    still: 0.12,
    apply(p, t) {
      animateStation(p, step, 0, 0, 0, stride(step, t), 1);
    },
  };
}
export const clips = {
  Walk: locomotion("Walk"),
  Backward: locomotion("Backward"),
  Skip: locomotion("Skip"),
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
  Dance: locomotion("Dance"),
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
        air = Math.sin(Math.PI * u) ** 2;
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
      const page = reading(t);
      p.propY = page.lift;
      p.propAngle = page.bank;
      p.faceY = 8 + page.y;
      p.gazeY = page.y;
      p.gazeX = page.x;
      p.faceAngle = page.angle;
      p.left = [119, 586, 231, 550 + page.lift - 2.5 * page.bank];
      p.right = [
        626,
        586 - 38 * page.turn,
        515 - 55 * page.turn,
        550 + page.lift + 2.5 * page.bank - 51 * page.turn,
      ];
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
export function sample(motion: Motion, t: number, autoFace = false): Pose {
  const p = rest();
  p.y = -16 + 16 * beat(t + 0.25);
  p.mouth = 0;
  clips[motion].apply(p, t);
  if (!autoFace) {
    const leftEye = motion === "Wink" || motion === "Nap" ? p.leftEye : 1;
    const rightEye = motion === "Nap" ? p.rightEye : 1;
    return { ...p, ...neutralFace, leftEye, rightEye };
  }
  if (motion === "Reading") p.leftEye = p.rightEye = 0.81;
  if (motion === "Typing") p.leftEye = p.rightEye = 0.88;
  if (motion === "Hello" || motion === "Jump" || motion === "Present")
    p.pupilRadius += p.mouth * 3;
  return p;
}

// Layer interaction over the station pose, then blend toward the shared gait.
export function animateStation(
  p: Pose,
  motion: Motion,
  time: number,
  progress: number,
  aim: number,
  gait: ReturnType<typeof stride>,
  amount: number,
) {
  const lift = Math.sin(Math.PI * progress) ** 2;
  const reach = smooth(0, 0.78, lift);
  if (motion === "Typing") {
    p.right = bend(p.right, [660, 478, 790, 400 + aim * 210], reach);
  } else if (motion === "Reading") {
    p.left = bend(
      p.left,
      [64, 394, 118 + 55 * Math.sin(progress * 19), 166],
      reach,
    );
  } else if (motion === "Delivery") {
    const flight = smooth(0.19, 0.74, progress);
    const travel = progress < 0.76 ? flight : 0;
    p.propX = 295 * travel;
    p.propY = 9 * Math.sin(time * 2) - 385 * travel;
    p.propAngle = 19 * travel;
    p.propScale = 1 - flight + smooth(0.76, 1, progress);
    p.left = bend(p.left, [110, 510, 85, 371], lift);
    p.right = bend(p.right, [707, 390, 684, 228], lift);
  }
  p.propScale *= 1 - amount;
  p.x = gait.x * 385 * amount;
  p.y = mix(p.y, -gait.y * 400, amount);
  p.tilt += -gait.roll * 50 * amount;
  p.leftFoot = -gait.left.x * 210 * amount;
  p.rightFoot = -gait.right.x * 210 * amount;
  p.leftLift = gait.left.y * 280 * amount;
  p.rightLift = gait.right.y * 280 * amount;
  p.faceX += 23 * gait.turn * amount;
  p.faceY *= 1 - amount;
  p.leftEar = p.rightEar = 5 * gait.pass * amount;
  const spread = gait.spread;
  p.left = bend(
    p.left,
    bend(
      [147 - 40 * gait.swing, 534, 161 - 86 * gait.swing, 639 + 26 * gait.pass],
      [110, 406 + 85 * gait.pass, 74, 374 - 110 * gait.pass],
      spread,
    ),
    amount,
  );
  p.right = bend(
    p.right,
    bend(
      [599 + 40 * gait.swing, 534, 585 + 86 * gait.swing, 639 - 26 * gait.pass],
      [636, 406 - 85 * gait.pass, 672, 374 + 110 * gait.pass],
      spread,
    ),
    amount,
  );
  p.left[3] -= amount * lift * 175;
  p.right[3] -= amount * lift * 175;
}
export function animateGlide(
  p: Pose,
  time: number,
  progress: number,
  wind: number,
  tilt: number,
) {
  p.tilt = (-tilt * 180) / Math.PI;
  p.x = 0;
  p.y = -16 * Math.sin(time * 1.65);
  p.left = [160, 486, 143 + 285 * armSwing(0, wind, time), 713];
  p.right = [582, 479, 599 + 285 * armSwing(1, wind, time), 703];
  p.left = bend(p.left, [90, 360, 94, 160], Math.sin(Math.PI * progress) ** 2);
}

// Keep the illustrated face in three-quarter view, even on the back half of a turn.
export function turnPortrait(p: Pose, yaw: number) {
  const side = Math.sin(yaw);
  const profile = side * side;
  p.width *= 1 - 0.13 * profile;
  p.faceScale = 1 - 0.22 * profile;
  p.faceX += 31 * side;
  p.faceAngle += 3 * side;
}
