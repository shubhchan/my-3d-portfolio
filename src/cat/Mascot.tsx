import { frameBudget } from "./graphics";
import { requestFrame, cancelFrame } from "./frames";
import {
  blendPose,
  createPerformance,
  travelFace,
  styleFace,
  type Choice,
} from "./performance";
import { watchCat } from "./visibility";
import { gestureAim, flightYaw } from "./interaction";
import { paintAir, flightTilt } from "./airflow";
import {
  eyePath,
  gazeAxis,
  mouthPaths,
  createExpressionPlayer,
  pupilY,
} from "./expression";
import { useId, useLayoutEffect, useEffect, useRef, useState } from "react";
import { createStridePlayer, journeys, withJourney, type Step } from "./stride";
import {
  animateGlide,
  animateStation,
  turnPortrait,
  clips,
  sample,
  type Motion,
  type Pose,
} from "./rig";
const fur = "#f4c453";
const outline = "#16171b";

const shoulders = [
  [237, 421],
  [505, 411],
] as const;
function armPath(arm: Pose["left"], i: number) {
  return "M" + shoulders[i].join(" ") + " Q" + arm.join(" ");
}
function Arms() {
  return (
    <g fill="none">
      {[0, 1].map((i) => {
        return (
          <g key={i} data-part={i ? "rightArm" : "leftArm"}>
            <path data-bind={i ? "right" : "left"} strokeWidth="23" />
            <path
              data-bind={i ? "right" : "left"}
              stroke={fur}
              strokeWidth="12"
            />
          </g>
        );
      })}
    </g>
  );
}
function ObjectInHands({ p, overlay = false }: { p: Pose; overlay?: boolean }) {
  return (
    <g data-part={p.prop} data-bind={overlay ? "present" : "prop"}>
      {p.prop === "laptop" && (
        <>
          <path d="M172 540H574L542 706H204Z" fill="#b0bfff" />
          <path d="M162 707h422" strokeWidth="18" />
          <path
            d="M344 606l-20 16 20 16m58-32 20 16-20 16m-20-44-18 56"
            fill="none"
            strokeWidth="9"
          />
        </>
      )}
      {p.prop === "book" && (
        <>
          <path
            d="M210 491V470Q296 455 373 490Q450 455 536 470V491L373 518Z"
            fill="#fff6e3"
          />
          <path
            d="M202 481L373 502L544 481V637L373 663L202 637Z"
            fill="#28878a"
          />
          <path d="M365 501H381V663H365Z" fill="#104a56" strokeWidth="3" />
          <path d="M458 511l19 19-19 19-19-19Z" fill="#ffca4e" stroke="none" />
        </>
      )}
      {p.prop === "letter" && (
        <>
          <rect
            x="240"
            y="480"
            width="266"
            height="170"
            rx="16"
            fill="#fff6e3"
          />
          <path d="M248 492l125 94 125-94" fill="none" />
          <circle cx="373" cy="579" r="22" fill="#ff8665" />
        </>
      )}
      {p.prop === "gift" && (
        <>
          <rect
            x="243"
            y="450"
            width="260"
            height="230"
            rx="8"
            fill="#fff9ee"
          />
          <path
            fill="#f17262"
            d="M356 450v230h34V450ZM243 545h260v34H243ZM373 450C245 443 311 332 373 450C434 332 500 443 373 450Z"
          />
        </>
      )}
    </g>
  );
}
// Move the tips within one continuous contour to avoid seams on the ears and legs.
function tip(x: number, y: number, length: number, angle: number) {
  const a = (angle * Math.PI) / 180;
  return [x - length * Math.sin(a), y + length * Math.cos(a)];
}
function attributes(p: Pose, gift?: Pose, strength = 0) {
  const [l, a] = tip(335, 200, -78, p.leftEar),
    [r, b] = tip(416, 200, -86, p.rightEar);
  const [f, c] = tip(340, 754, 115 - p.leftLift, p.leftFoot),
    [g, d] = tip(428, 754, 110 - p.rightLift, p.rightFoot);

  const { jaw, tongue } = mouthPaths(p.mouth, p.mouthWidth);
  const legs = `Q${(467 + g) / 2} 828 ${g + 5} ${d - 4} q-5 9 -10 0 Q408 820 396 774 L374 775 Q364 832 ${f + 5} ${c - 4} q-5 9 -10 0 Q${(301 + f) / 2} 822 301 745`;
  return {
    present: {
      transform: `translate(373 ${565 + (gift?.propY ?? 0)}) scale(${(gift?.propScale ?? 0) * strength}) translate(-373 -565)`,
    },
    shadow: { cx: 373 + p.x, rx: Math.max(60, 144 + p.y * 0.55) },
    prop: {
      transform: `translate(${373 + p.propX} ${565 + p.propY}) rotate(${p.propAngle}) scale(${p.propScale}) translate(-373 -565)`,
      opacity: p.opacity,
    },
    root: {
      transform: `translate(${373 + p.x} ${493 + p.y}) rotate(${p.tilt}) scale(${p.width} ${p.height}) translate(-373 -493)`,
    },
    face: {
      transform: `translate(${p.faceX} ${p.faceY}) rotate(${p.faceAngle} 370 315) translate(370 0) scale(${p.faceScale} 1) translate(-370 0)`,
    },
    body: {
      d: `M230 420 Q266 224 ${l - 6} ${a + 8} q6 -11 12 0 Q363 162 369 196 H384 Q404 153 ${r - 6} ${b + 8} q6 -11 13 0 Q482 232 511 384 C544 530 533 666 467 744 ${legs} C228 675 214 544 230 420Z`,
    },
    shade: {
      d: `M525 507 C529 623 507 691 467 744 ${legs} Q284 722 264 684 C380 803 517 691 525 507Z`,
    },
    legs: { d: `M467 744 ${legs}` },
    left: { d: armPath(p.left, 0) },
    right: { d: armPath(p.right, 1) },
    leftEye: { d: eyePath(p.leftEye) },
    rightEye: { d: eyePath(p.rightEye) },
    leftPupil: {
      cx: p.gazeX,
      cy: pupilY(p.gazeY, p.leftEye),
      rx: p.pupilRadius,
    },
    rightPupil: {
      cx: p.gazeX,
      cy: pupilY(p.gazeY, p.rightEye),
      rx: p.pupilRadius,
    },
    jaw: { d: jaw },
    tongue: { d: tongue },
  };
}

// Bind once per SVG structure. Clip paths and outlines share the same curves.
function bindPortrait(svg: SVGSVGElement) {
  type Frame = ReturnType<typeof attributes>;
  const nodes = Array.from(
    svg.querySelectorAll<SVGElement>("[data-bind]"),
    (node) => ({
      node,
      key: node.dataset.bind as keyof Frame,
    }),
  );
  return (pose: Pose, gift?: Pose, strength = 0) => {
    const frame = attributes(pose, gift, strength);
    for (const { node, key } of nodes) {
      const attrs: Record<string, string | number> = frame[key];
      for (const name in attrs) {
        const value = String(attrs[name]);
        if (node.getAttribute(name) !== value) node.setAttribute(name, value);
      }
    }
  };
}
function Character({ pose: p }: { pose: Pose }) {
  const id = useId();
  return (
    <>
      <ellipse
        data-bind="shadow"
        cy="910"

        ry="13"
        fill="currentColor"
        opacity=".12"
        stroke="none"
      />
      <g data-bind="root">
        {!p.front && <Arms />}
        <g data-part="body">
          <path id={id + "-body"} data-bind="body" />
          <path fill="#d89a46" stroke="none" data-bind="shade" />
          <path fill="none" data-bind="legs" />
        </g>
        <g data-part="face" data-bind="face">
          {[0, 1].map((i) => {
            const eye = i ? "rightEye" : "leftEye";
            const clip = id + "-eye-" + i;
            return (
              <g key={i} transform={`translate(${i ? 423 : 317} 295)`}>
                <clipPath id={clip}>
                  <path data-bind={eye} />
                </clipPath>
                <path data-bind={eye} fill="white" stroke="none" />
                <g clipPath={`url(#${clip})`} stroke="none">
                  <ellipse
                    data-bind={i ? "rightPupil" : "leftPupil"}
                    ry="22"
                    fill={outline}
                  />
                </g>
                <path data-bind={eye} fill="none" strokeWidth="4" />
              </g>
            );
          })}
          <clipPath id={id + "-jaw"}>
            <path data-bind="jaw" />
          </clipPath>
          <path data-bind="jaw" fill="#bd545c" stroke="none" />
          <path
            data-bind="tongue"
            clipPath={`url(#${id}-jaw)`}
            fill="#ffaaa2"
            stroke="none"
          />
          <path data-bind="jaw" fill="none" strokeWidth="4" />
        </g>
        {p.front && p.prop !== "book" && <Arms />}
        <ObjectInHands p={p} />
        {p.prop !== "gift" && (
          <ObjectInHands p={{ ...p, prop: "gift" }} overlay />
        )}
        {p.front && p.prop === "book" && <Arms />}
        {/* Repaint only the two overlapping fills, keeping the outer silhouette. */}
        <clipPath id={id + "-shoulders"}>
          {shoulders.map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={26} />
          ))}
        </clipPath>
        <g clipPath={`url(#${id}-shoulders)`} pointerEvents="none">
          <use
            transform="translate(373 0) scale(.979 1) translate(-373 0)"
            href={`#${id}-body`}
            stroke="none"
            fill={fur}
          />
          {[0, 1].map((i) => (
            <path
              key={i}
              data-bind={i ? "right" : "left"}
              fill="none"
              stroke={fur}
              strokeWidth="12"
            />
          ))}
        </g>
      </g>
    </>
  );
}
function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  return reduced;
}
type Props = Choice & {
  motion: Motion;
  paused?: boolean;
  phase?: number;
  speed?: number;
  step?: Step;
  angle?: number;
  offsets?: Partial<Pose>;
};
export default function Mascot({
  motion,
  paused,
  phase,
  speed = 1,
  step,
  angle = 0,
  offsets,
  extra,
  expression,
}: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const preview = phase !== undefined;
  const reduced = useReducedMotion();
  const draw = useRef<ReturnType<typeof bindPortrait> | null>(null);
  const controls = useRef({ speed, step, angle, extra, expression });
  useEffect(() => {
    controls.current = { speed, step, angle, extra, expression };
  }, [speed, step, angle, extra, expression]);
  const [perform] = useState(createPerformance);
  const [express] = useState(createExpressionPlayer);
  const [playStride] = useState(() => createStridePlayer(motion === "Typing"));
  const hero = motion === "Glide";
  const clock = useRef({
    trigger: motion === "Typing" ? 1.9 : hero ? -10 : 0.45,
    aim: 0,
    targetAim: 0,
    scroll: 0,
    rotation: angle,
    wind: speed / 50,
    elapsed: 0,
    flowTime: 0,
    phase: 0,
    start: motion === "Typing" ? 2.04 : hero ? 0.48 : 0.72,
    kind: "welcome",
    x: 0,
    y: 0,
  });
  const air = useRef<ReturnType<typeof paintAir> | null>(null);
  useEffect(() => {
    const canvas = ref.current
      ?.closest("figure")
      ?.querySelector<HTMLCanvasElement>(".air");
    if (!hero || !canvas) return;
    const painter = paintAir(canvas);
    air.current = painter;
    return () => {
      painter.dispose();
      air.current = null;
    };
  }, [hero]);
  useEffect(() => {
    if (!hero || (!reduced && !paused)) return;
    const state = clock.current;
    const tilt = reduced
      ? flightTilt(speed / 50, 0, 0)
      : flightTilt(state.wind, state.scroll, state.flowTime);
    air.current?.render(tilt, 0, 0, state.wind, state.flowTime);
  }, [hero, reduced, paused, angle, speed]);
  useEffect(() => {
    if (preview || paused || reduced) return;
    const svg = ref.current!;
    const events = new AbortController();
    const options = { signal: events.signal };
    const state = clock.current;
    const region = svg.closest("section,figure")!;
    const surface = region.querySelector<HTMLElement>(
      hero ? ".rotate" : ".drawing",
    )!;
    const stop = hero ? region : surface;
    const body = svg.querySelector<SVGPathElement>('[data-part="body"] path')!;
    const duration = motion === "Delivery" ? 1.8 : 1.45;
    function gesture(event: Event) {
      const aim = gestureAim(event, surface, hero);
      if (aim === undefined) return;
      if (
        state.elapsed < state.trigger ||
        state.elapsed - state.trigger >= duration
      )
        state.trigger = state.elapsed;
      state.targetAim = aim;
    }
    for (const name of ["click", "focusin", "pointerover"])
      region.addEventListener(name, gesture, options);
    const trackX = gazeAxis(),
      trackY = gazeAxis();
    let attention = 0;
    let frame: FrameRequestCallback | undefined,
      last = 0,
      hover = false,
      x = 0,
      y = 0;
    function clear() {
      hover = false;
      x = y = 0;
    }
    function follow(e: PointerEvent | MouseEvent) {
      if ("pointerType" in e && e.pointerType === "touch" && e.type !== "click")
        return;
      const matrix = body.getScreenCTM();
      if (!matrix) return;
      const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(
        matrix.inverse(),
      );
      if (
        !(e.type === "click" && e.detail === 0) &&
        !body.isPointInFill(point)
      ) {
        clear();
        return;
      }
      x = Math.max(-12, Math.min(12, (point.x - 370) * 0.12));
      y = Math.max(-7, Math.min(7, (point.y - 295) * 0.055));
      const t = state.elapsed - state.start;
      if ((!hover || e.type === "click") && (t < 0 || t >= 0.95)) {
        state.kind = e.type === "click" ? "tap" : "hover";
        state.start = state.elapsed;
      }
      hover = true;
    }
    const budget = frameBudget();
    function animate(now: number) {
      if (hero) budget.sample(now - last);
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;

      state.elapsed += dt;
      const input = controls.current;
      const damping = 1 - Math.exp(-12 * dt);
      state.wind += (input.speed / 50 - state.wind) * damping;
      state.flowTime += dt * (0.25 + (state.wind * 50) / 22);
      state.phase = (state.phase + dt / clips[motion].seconds) % 1;
      state.x = trackX(x, dt);
      state.y = trackY(y, dt);

      const progress = Math.max(
        0,
        Math.min(1, (state.elapsed - state.trigger) / duration),
      );
      const pose = sample(
        motion,
        motion === "Delivery" ? 0 : state.phase,
        true,
      );
      const travel = journeys.get(stop);
      const face = express(
        input.step ?? motion,
        state.wind,
        progress,
        travel?.weight ?? 0,
        state.kind,
        state.elapsed - state.start,
        dt,
      );
      const layer = perform(input, face, dt, travel?.weight ?? 0, false);
      travelFace(face, travel);
      attention += (Number(hover) - attention) * damping;
      let focus = 0;
      if (hero) {
        const delta = input.angle - state.rotation;
        state.rotation +=
          Math.atan2(Math.sin(delta), Math.cos(delta)) * damping;
        state.scroll +=
          (Math.min(1, window.scrollY / innerHeight) - state.scroll) * damping;
        animateGlide(
          pose,
          state.flowTime,
          progress,
          state.wind,
          flightTilt(state.wind, state.scroll, state.flowTime),
        );
        const yaw = flightYaw(state.rotation, state.scroll, state.flowTime);
        turnPortrait(pose, yaw * (1 - (travel?.weight ?? 0)));
        if (travel) {
          const { weight, gait } = travel;

          pose.tilt *= 1 - weight;
          animateStation(pose, motion, state.elapsed, 0, 0, gait, weight);
        }
      } else {
        const { gait, amount } = withJourney(
          playStride(input.step, state.elapsed, dt, false),
          travel,
        );
        if (travel) turnPortrait(pose, travel.spin);
        focus =
          (1 - attention) *
          (1 - amount) *
          (1 - (layer?.amount ?? 0)) *
          (1 - Math.sin(Math.PI * progress) ** 2);
        if (motion === "Reading")
          pose.faceAngle =
            pose.faceAngle * focus +
            (travel ? 3 * Math.sin(travel.spin) : 0) * (1 - focus);
        pose.tilt -= 2.3 * Math.sin(state.elapsed);
        state.aim += (state.targetAim - state.aim) * damping;
        animateStation(
          pose,
          motion,
          state.elapsed,
          progress + (1 - progress) * (travel?.weight ?? 0),
          state.aim,
          gait,
          amount,
        );
      }
      if (layer) blendPose(pose, layer);
      const gift = layer?.pose.prop === "gift" ? layer.pose : undefined;
      // Align the illustrated soles with the mesh's ground plane during travel.
      if (travel) pose.y += 26 * travel.weight;
      pose.tilt += state.x * 0.23;
      pose.faceX += state.x * 0.6;
      pose.faceY += state.y * 0.55;
      if (hero && travel?.weight !== 1)
        air.current?.render(
          (-pose.tilt * Math.PI) / 180,
          pose.x / 415,
          -pose.y / 415,
          state.wind,
          state.flowTime,
          budget.scale,
        );
      draw.current?.(
        {
          ...pose,
          ...face,
          gazeX: state.x + pose.gazeX * focus,
          gazeY: state.y + pose.gazeY * focus,
        },
        gift,
        layer?.amount,
      );
      frame = requestFrame(animate, "draw");
    }
    surface.addEventListener("pointermove", follow, options);
    surface.addEventListener("click", follow, options);
    surface.addEventListener("pointerleave", clear, options);
    surface.addEventListener("pointercancel", clear, options);
    window.addEventListener("blur", clear, options);
    window.addEventListener("scroll", clear, options);
    const release = watchCat(svg, stop, (visible) => {
      cancelFrame(frame);
      if (visible) {
        budget.reset();
        last = performance.now();
        frame = requestFrame(animate, "draw");
      }
    });
    return () => {
      events.abort();
      release();
    };
  }, [paused, reduced, motion, hero, playStride, express, perform, preview]);
  const pose = preview
    ? sample(motion, phase)
    : reduced
      ? sample(
          extra ?? step ?? motion,
          clips[extra ?? step ?? motion].still,
          true,
        )
      : sample(motion, 0);
  if (reduced && !preview) styleFace(pose, expression ?? "Auto", 0.45);
  if (reduced && hero && !preview) {
    animateGlide(pose, 0, 0, speed / 50, flightTilt(speed / 50, 0, 0));
    pose.x = pose.y = 0;
    turnPortrait(pose, angle - 0.28);
  }
  const initial = { ...pose, ...offsets };
  useLayoutEffect(() => {
    draw.current = bindPortrait(ref.current!);
    return () => {
      draw.current = null;
    };
  }, [initial.prop, initial.front]);
  useLayoutEffect(() => {
    if (
      preview ||
      reduced ||
      !ref.current?.querySelector('[data-bind="body"]')?.hasAttribute("d")
    )
      draw.current?.(initial);
  });
  return (
    <svg
      ref={ref}
      className="mascot"
      viewBox="-120 30 980 940"
      role="img"
      aria-label={"Chiyo’s Father — " + motion}
      stroke={outline}
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill={fur}
    >
      <Character pose={initial} />
    </svg>
  );
}
