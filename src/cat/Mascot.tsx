import { useEffect, useRef, useState } from "react";
import { clips, sample, type Motion, type Pose } from "./rig";
const fur = "#f4c453";
const outline = "#16171b";

function Arms({ p }: { p: Pose }) {
  return (
    <g fill="none">
      {[p.left, p.right].map((arm, i) => {
        const d = (i ? "M505 411" : "M237 421") + " Q" + arm.join(" ");
        return (
          <g key={i} data-part={i ? "rightArm" : "leftArm"}>
            <path d={d} strokeWidth="23" />
            <path d={d} stroke={fur} strokeWidth="12" />
          </g>
        );
      })}
    </g>
  );
}
function ObjectInHands({ p }: { p: Pose }) {
  return (
    <g
      data-part={p.prop}
      transform={`translate(${373 + p.propX} ${565 + p.propY}) rotate(${p.propAngle}) scale(${p.propScale}) translate(-373 -565)`}
      opacity={p.opacity}
    >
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
            d="M202 480q111-14 171 29 77-43 171-29v158q-92-9-171 32-72-39-171-32Z"
            fill="#82caba"
          />
          <path
            d="M373 509V670M219 457q86-10 154 32 74-42 154-32"
            fill="none"
          />
          <path d="M188 554l43-4m327 4-43-4" strokeWidth="23" />
          <path d="M188 554l43-4m327 4-43-4" stroke={fur} strokeWidth="12" />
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
export function Character({ pose: p }: { pose: Pose }) {
  const [l, a] = tip(335, 200, -78, p.leftEar),
    [r, b] = tip(416, 200, -86, p.rightEar);
  const [f, c] = tip(340, 754, 115, p.leftFoot),
    [g, d] = tip(428, 754, 110, p.rightFoot);
  const legs = `Q${(467 + g) / 2} 828 ${g + 5} ${d - 4} q-5 9 -10 0 Q408 820 396 774 L374 775 Q364 832 ${f + 5} ${c - 4} q-5 9 -10 0 Q${(301 + f) / 2} 822 301 745`;
  return (
    <>
      <ellipse
        cx="373"
        cy="940"
        rx={Math.max(60, 144 + p.y * 0.55)}
        ry="13"
        fill="currentColor"
        opacity=".12"
        stroke="none"
      />
      <g
        transform={`translate(${373 + p.x} ${493 + p.y}) rotate(${p.tilt}) scale(${p.width} ${p.height}) translate(-373 -493)`}
      >
        {!p.front && <Arms p={p} />}
        <g data-part="body">
          <path
            d={`M230 420 Q266 224 ${l - 6} ${a + 8} q6 -11 12 0 Q363 162 369 196 H384 Q404 153 ${r - 6} ${b + 8} q6 -11 13 0 Q482 232 511 384 C544 530 533 666 467 744 ${legs} C228 675 214 544 230 420Z`}
          />
          <path
            fill="#d89a46"
            stroke="none"
            d={`M525 507 C529 623 507 691 467 744 ${legs} Q284 722 264 684 C380 803 517 691 525 507Z`}
          />
          <path fill="none" d={`M467 744 ${legs}`} />
        </g>
        <g
          data-part="face"
          transform={`translate(${p.faceX} ${p.faceY}) rotate(${p.faceAngle} 370 315)`}
        >
          {[p.leftEye, p.rightEye].map((v, i) =>
            v < 0.12 ? (
              <path
                key={i}
                transform={`translate(${i ? 423 : 317} 295)`}
                d="M-29 0Q0 16 29 0"
                fill="none"
              />
            ) : (
              <g
                key={i}
                transform={`translate(${i ? 423 : 317} 295) scale(1 ${v})`}
              >
                <path
                  d="M-36 3Q-3-55 36 1Q5 46-36 3Z"
                  fill="white"
                  strokeWidth="4"
                />
                <ellipse
                  cx={p.gazeX}
                  cy={p.gazeY}
                  rx="16"
                  ry="23"
                  fill={outline}
                  stroke="none"
                />
              </g>
            ),
          )}
          <path
            transform={`translate(0 ${346 * (1 - p.mouth)}) scale(1 ${p.mouth})`}
            d="M348 346Q351 387 369 385Q386 385 389 346"
            fill="#f19ca5"
            strokeWidth="4"
          />
          <path d="M344 338Q348 356 367 343Q388 356 393 337" strokeWidth="4" />
        </g>
        {p.front && <Arms p={p} />}
        <ObjectInHands p={p} />
      </g>
    </>
  );
}
type Props = {
  motion: Motion;
  paused?: boolean;
  phase?: number;
  speed?: number;
  offsets?: Partial<Pose>;
};
export default function Mascot({
  motion,
  paused,
  phase,
  speed = 1,
  offsets,
}: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const [time, setTime] = useState(0);
  const [reduced, setReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    if (paused || reduced || phase !== undefined) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting)
        timer = window.setInterval(
          () => setTime((v) => (v + speed / (30 * clips[motion].seconds)) % 1),
          1000 / 30,
        );
    });
    observer.observe(ref.current!);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [paused, reduced, motion, speed, phase]);
  const pose = sample(motion, phase ?? (reduced ? clips[motion].still : time));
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
      <Character pose={{ ...pose, ...offsets }} />
    </svg>
  );
}
