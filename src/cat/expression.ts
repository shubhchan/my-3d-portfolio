export const neutralFace = {
  mouth: 0,
  mouthWidth: 1,
  gazeX: 0,
  gazeY: 0,
  pupilRadius: 19,
  leftEye: 1,
  rightEye: 1,
};
// Time is in seconds. Keys are [time, jaw opening, width].
// These are authored accents based on the reference rhythm, not audio phonemes.
type Key = [number, number, number];
export const phrases = {
  Hello: [
    [0, 0.12, 1],
    [0.13, 0.92, 0.88],
    [0.28, 0.78, 0.9],
    [0.4, 0.04, 1],
    [0.53, 1, 0.71],
    [0.83, 0.94, 0.74],
    [1.05, 0.09, 1],
  ],
  Chirp: [
    [0, 0.12, 1],
    [0.12, 0.68, 0.77],
    [0.24, 0.03, 0.93],
    [0.34, 0.86, 0.9],
    [0.52, 0.1, 1],
  ],
  Smile: [
    [0, 0.12, 1],
    [0.24, 0.62, 1.14],
    [0.64, 0.55, 1.16],
    [0.89, 0.1, 1],
  ],
  Yawn: [
    [0, 0.12, 1],
    [0.48, 0.55, 0.8],
    [1, 1, 0.82],
    [1.52, 0.94, 0.79],
    [2, 0.04, 1],
    [2.4, 0.12, 1],
  ],
  Surprise: [
    [0, 0.1, 1],
    [0.09, 0.97, 0.59],
    [0.5, 0.88, 0.62],
    [0.7, 0.14, 1],
  ],
} satisfies Record<string, Key[]>;
export type Phrase = keyof typeof phrases;
export function phrase(name: Phrase, time: number) {
  const keys = phrases[name];
  for (let i = 1; i < keys.length; i++) {
    const [a, open, width] = keys[i - 1],
      [b, next, w] = keys[i];
    if (time <= b) {
      const u = Math.max(0, (time - a) / (b - a)),
        f = u * u * (3 - 2 * u);
      return {
        mouth: open + (next - open) * f,
        mouthWidth: width + (w - width) * f,
      };
    }
  }
  return { mouth: 0.12, mouthWidth: 1 };
}
const rhythms = {
  Flight: ["Hello", 3.65],
  Typing: ["Chirp", 2],
  Reading: ["Smile", 4.6],
  Delivery: ["Hello", 4.105],
  Walk: ["Smile", 2.4],
  Backward: ["Smile", 2.6],
  Skip: ["Chirp", 1.5],
  Dance: ["Chirp", 1],
} as const;
export function expression(
  action: keyof typeof rhythms,
  seconds: number,
  gesture = 1,
) {
  if (gesture > 0 && gesture < 0.91) {
    const name =
      action === "Delivery"
        ? "Surprise"
        : action === "Typing"
          ? "Chirp"
          : "Hello";
    return phrase(name, Math.max(0, gesture - 0.12) * 1.5);
  }
  const [name, period] = rhythms[action];
  const t = seconds % period;
  if (t < 1.05) return phrase(name, t);
  return {
    mouth:
      0.12 + 0.14 * Math.sin((Math.PI * (t - 1.05)) / (period - 1.05)) ** 2,
    mouthWidth: 1,
  };
}
// Both lids converge on the same curved line. Clip a full-sized pupil
// against this contour so the iris does not flatten during a blink.
export function eyePath(openness: number) {
  const h = Math.max(0, Math.min(1, openness));
  const span = 30 + 6 * h;
  return `M${-span} 2 Q0 ${16 - 71 * h} ${span} 2 Q0 ${16 + 30 * h} ${-span} 2 Z`;
}

// At rest the lower edge exactly retraces the two curves of the lip.
export function mouthPaths(open: number, width = 1) {
  const depth = Math.max(0, Math.min(1, open));
  const half = 23 * width,
    x = 368,
    y = 343 + depth * 42;
  const corner = 338 + depth * 5;
  const lip = `M${x - half} ${corner} Q${x - half * 0.8} 356 ${x} 343 Q${x + half * 0.8} 356 ${x + half} ${corner}`;
  const ctrl = 356 + depth * 29;
  const jaw =
    lip +
    ` Q${x + half * 0.8} ${ctrl} ${x} ${y} Q${x - half * 0.8} ${ctrl} ${x - half} ${corner} Z`;
  const w = half * depth * 0.9;
  const tongue = `M${x - w} ${y - 10 * depth} Q${x} ${y - 26 * depth} ${x + w} ${y - 10 * depth} Q${x} ${y + 5 * depth} ${x - w} ${y - 10 * depth}Z`;
  return { jaw, lip, tongue };
}

// Exact critically damped spring for a stationary target over one frame.
// Keep velocity when the pointer changes direction or leaves the cat.
export function gazeAxis() {
  let position = 0,
    velocity = 0;
  return (target: number, dt: number) => {
    const rate = 21,
      error = position - target;
    const impulse = velocity + rate * error,
      decay = Math.exp(-rate * dt);
    position = target + (error + impulse * dt) * decay;
    velocity = (velocity - rate * impulse * dt) * decay;
    if (Math.abs(position - target) < 0.0001 && Math.abs(velocity) < 0.001) {
      position = target;
      velocity = 0;
    }
    return position;
  };
}

// A single response. Both ends have the neutral value and zero velocity.
export function greeting(t: number, wink = false) {
  const ease = (x: number) => {
    const u = Math.max(0, Math.min(1, x));
    return u * u * (3 - 2 * u);
  };
  const smile = ease(t / 0.32) * (1 - ease((t - 0.53) / 0.42));
  const lid = ease((t - 0.125) / 0.16) * (1 - ease((t - 0.325) / 0.235));
  return {
    mouth: 0.63 * smile,
    mouthWidth: 1 + 0.13 * smile,
    leftEye: wink ? 1 : 1 - lid,
    rightEye: 1 - lid,
  };
}

// Keep the pupil inside the opening as the lids narrow.
export function pupilY(y: number, lid: number) {
  return y * lid + 9 * (1 - lid);
}
export function createExpressionPlayer() {
  const lids = gazeAxis(),
    dilation = gazeAxis();
  let previousAction = "", accent = 0;
  const rest: Partial<Record<string, number>> = {
    Typing: 0.88,
    Reading: 0.81,
    Delivery: 0.9,
    Walk: 0.9,
    Backward: 0.88,
    Skip: 0.97,
    Dance: 0.92,
  };
  return (
    action: string,
    wind: number,
    gesture: number,
    travel: number,
    kind: string,
    time: number,
    dt: number,
  ) => {
    const response = greeting(time, kind === "tap");
    const flight = 0.94 - 0.16 * wind ** 2;
    const base = rest[action] ?? flight;
    const attention = Math.sin(Math.PI * gesture) ** 2;
    // One short squint when Dance is selected, even if the clip loops.
    if (action !== previousAction) {
      accent = action === "Dance" ? 0.48 : 0;
      previousAction = action;
    }
    accent = Math.max(0, accent - dt);
    const squint = Math.sin(Math.PI * accent / 0.48) ** 2;
    const target = base + (1 - base) * attention - 0.68 * squint;
    const smile = response.mouth / 0.63;
    const open = target + ((kind === "hover" ? 0.21 : 1) - target) * smile;
    const lid = 0.8 + lids(open - 0.8, dt);
    const radius =
      19 +
      dilation(
        3 * attention + 2.5 * smile - 2 * wind * (action === "Glide" ? 1 : 0),
        dt,
      );
    // Both stations must draw exactly the same eyes at the handoff.
    const eye = (blink: number) =>
      lid * (kind === "hover" ? 1 : blink) * (1 - travel) + 0.86 * travel;
    return {
      ...response,
      leftEye: eye(response.leftEye),
      rightEye: eye(response.rightEye),
      pupilRadius: radius + (18 - radius) * travel,
    };
  };
}
