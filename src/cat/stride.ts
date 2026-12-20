export const steps = ["Walk", "Backward", "Skip", "Dance"] as const;
export type Step = (typeof steps)[number];
export const duration = { Walk: 5.8, Backward: 6.4, Skip: 3, Dance: 1 };

// Distance drives the swing, so the feet slow down at the turn.
// One full cycle travels out and back. Units match the WebGL model.
export function stride(step: Step, phase: number) {
  const tau = Math.PI * 2;
  const dance = step === "Dance",
    skip = step === "Skip";
  const backward = step === "Backward";
  const route = Math.sin(tau * phase);
  const direction = dance ? 0 : Math.tanh(5 * Math.cos(tau * phase));
  const sweep = dance
    ? phase
    : Math.floor(2 * phase + 0.5) +
      (1 - Math.cos(Math.PI * (((phase + 0.25) * 2) % 1))) * 0.5;
  const angle = tau * (dance ? phase : (sweep - 0.5) * (skip ? 1.5 : 2));
  const swing = Math.cos(angle);
  const pass = Math.sin(angle);
  const bounce = pass * pass;
  const kick = skip || dance;
  const distance = dance ? 0.19 : direction * (skip ? 0.19 : backward ? 0.09 : 0.115);
  const rise = kick ? 0.145 : 0.038;
  const left = Math.max(0, -pass),
    right = Math.max(0, pass);
  return {
    x: route * (dance ? 0.063 : skip ? 0.34 : backward ? 0.32 : 0.41),
    y: rise * bounce,
    turn: direction * (backward ? -0.65 : 0.65),
    roll: (kick ? 0.095 : 0.045) * pass,
    left: {
      x: distance * swing,
      z: swing * (backward ? -0.1 : 0.13),
      y: left ** 2 * (kick ? 0.145 : backward ? 0.065 : 0.09),
    },
    right: {
      x: -distance * swing,
      z: -swing * (backward ? -0.1 : 0.13),
      y: right ** 2 * (kick ? 0.145 : backward ? 0.065 : 0.09),
    },
    swing,
    pass,
    spread: kick ? 1 : 0,
  };
}

// Crossfade from the actual displayed stride, including interrupted turns.
// The prop only returns when movement fades back to the station activity.
export function createStridePlayer(walkIn: boolean) {
  let phase = walkIn ? 0.75 : 0;
  let active: Step | undefined = walkIn ? "Walk" : undefined;
  let gait = stride("Walk", phase);
  let from = gait,
    amount = walkIn ? 1 : 0,
    initial = amount,
    blend = 1;
  let entering = walkIn;
  return (
    wanted: Step | undefined,
    time: number,
    dt: number,
    staticPose: boolean,
  ) => {
    if (staticPose) {
      entering = false;
      active = wanted;
      phase = 0.12;
      amount = active ? 1 : 0;
      blend = 1;
      gait = stride(active ?? "Walk", phase);
      return { gait, amount };
    }
    if (entering && (wanted || time >= duration.Walk / 4 + 0.15)) entering = false;
    const next = entering ? "Walk" : wanted;
    if (next !== active) {
      from = gait;
      initial = amount;
      active = next;
      blend = 0;
    }
    if (active) phase = (phase + dt / duration[active]) % 1;
    blend = Math.min(1, blend + dt / 0.4);
    const k = blend * blend * (3 - 2 * blend);
    amount = initial + (Number(!!active) - initial) * k;
    if (active) {
      const to = stride(active, phase);
      gait = blendGait(from, to, k);
    }
    return { gait, amount };
  };
}

type Gait = ReturnType<typeof stride>;
function blendGait(from: Gait, to: Gait, k: number): Gait {
  const mix = (a: number, b: number) => a + (b - a) * k;
  const foot = (a: Gait["left"], b: Gait["left"]) => ({
    x: mix(a.x, b.x),
    y: mix(a.y, b.y),
    z: mix(a.z, b.z),
  });
  return k === 1
    ? to
    : {
        x: mix(from.x, to.x),
        y: mix(from.y, to.y),
        turn: mix(from.turn, to.turn),
        roll: mix(from.roll, to.roll),
        swing: mix(from.swing, to.swing),
        pass: mix(from.pass, to.pass),
        spread: mix(from.spread, to.spread),
        left: foot(from.left, to.left),
        right: foot(from.right, to.right),
      };
}

// A single scroll sample drives both sides of the handoff, including in reverse.
export function journeyPose(leg: number, t: number, backward = 0) {
  const ease = (x: number) => {
    const u = Math.min(1, Math.max(0, x));
    return u * u * (3 - 2 * u);
  };
  const weight = ease(Math.min(t, 1 - t) / 0.23);
  const walking = leg < 6,
    spinning = leg % 2 === 1;
  const phase = t * (spinning ? 2.5 : 2);
  const gait = stride("Dance", phase);
  if (walking) {
    // The route supplies horizontal travel. Feet and shoulders face the destination.
    const direction = spinning ? 1 : -1;
    gait.x = 0;
    gait.turn = direction * 0.56;
    gait.spread = 0;
    // Reverse scroll already reverses foot phase. Keep the same planted
    // foot and soften the reach and bounce into a shorter backstep.
    gait.roll *= 0.52 - 0.16 * backward;
    gait.y *= 0.26 - 0.1 * backward;
    for (const foot of [gait.left, gait.right]) {
      foot.x *= direction * (0.83 - 0.18 * backward);
      foot.y *= 0.82 - 0.23 * backward;
      foot.z *= 1 - 0.25 * backward;
    }
  }
  if (leg === 0) {
    const hop = Math.sin(Math.PI * ease((t - 0.34) / 0.32)) ** 2;
    gait.y += 0.1 * hop;
    gait.spread = hop;
    gait.left.y += 0.08 * hop;
    gait.right.y += 0.08 * hop;
  }
  if (spinning) {
    const rise = Math.sin(Math.PI * ease((t - 0.31) / 0.38)) ** 2;
    gait.x = 0;
    gait.y += 0.1 * rise;
    gait.spread = rise;
    gait.roll = 0.14 * Math.sin(2 * Math.PI * t);
    gait.left.y += 0.08 * rise;
    gait.right.y += 0.12 * rise;
  } else if (!walking) {
    gait.roll *= 1.85;
    gait.x *= 1.5;
  }
  const spin = spinning ? 2 * Math.PI * ease((t - 0.22) / 0.56) : 0;
  return { gait, weight, spin, leg, t };
}
export const journeys = new WeakMap<Element, ReturnType<typeof journeyPose>>();
export function withJourney(
  base: { gait: Gait; amount: number },
  travel?: ReturnType<typeof journeyPose>,
) {
  if (!travel) return base;
  const amount = base.amount + (1 - base.amount) * travel.weight;
  return {
    amount,
    gait: amount
      ? blendGait(base.gait, travel.gait, travel.weight / amount)
      : base.gait,
  };
}
