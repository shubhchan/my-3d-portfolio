import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Cat,
  ChevronLeft,
  ChevronRight,
  Download,
  Gift,
  Hand,
  Keyboard,
  Mail,
  Moon,
  Music2,
  Pause,
  PersonStanding,
  Play,
  RotateCcw,
  Smile,
  Wind,
  Footprints,
  MoveUp,
  FastForward,
  Repeat2,
} from "lucide-react";
import Tunnel from "../components/Tunnel";
import { clips, motions, type Motion, type Pose } from "./rig";
import { studioPose, transitionPose, styles, type Style } from "./performance";
import "./studio.css";

const icons = {
  Reading: BookOpen,
  Typing: Keyboard,
  Delivery: Mail,
  Present: Gift,
  Hello: Hand,
  Wink: Smile,
  Nap: Moon,
  Jump: MoveUp,
  Dance: Music2,
  Walk: Footprints,
  Backward: PersonStanding,
  Skip: FastForward,
  Glide: Wind,
};
const library: Motion[] = [
  "Reading",
  "Typing",
  "Delivery",
  "Present",
  "Hello",
  "Wink",
  "Nap",
  "Walk",
  "Backward",
  "Skip",
  "Jump",
  "Dance",
  "Glide",
];
const controls = {
  Face: {
    leftEye: [0, 1, 0.01],
    rightEye: [0, 1, 0.01],
    pupilRadius: [10, 24, 0.5],
    gazeX: [-12, 12, 1],
    gazeY: [-8, 8, 1],
    mouth: [0, 1, 0.01],
    mouthWidth: [0.5, 1.2, 0.01],
    faceAngle: [-20, 20, 1],
  },
  Body: {
    tilt: [-65, 65, 1],
    leftEar: [-25, 25, 1],
    rightEar: [-25, 25, 1],
    leftFoot: [-40, 40, 1],
    rightFoot: [-40, 40, 1],
    leftLift: [0, 50, 1],
    rightLift: [0, 50, 1],
  },
};
const query = new URLSearchParams(location.search);
const initial = motions.find((m) => m === query.get("motion")) ?? "Reading";
const initialFace = styles.find((s) => s === query.get("face")) ?? "Auto";
const fps = 60;
export default function Studio() {
  const [unavailable, setUnavailable] = useState(false);
  const [motion, choose] = useState<Motion>(initial);
  const [style, expression] = useState<Style>(initialFace);
  const [speed, rate] = useState(1);
  const [phase, seek] = useState(() =>
    matchMedia("(prefers-reduced-motion: reduce)").matches
      ? clips[initial].still
      : 0,
  );
  const [playing, play] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [loop, repeat] = useState(true);
  const [pose, edit] = useState<Partial<Pose>>({});
  const [tab, inspect] = useState<keyof typeof controls>("Face");
  const seconds = clips[motion].seconds;
  const [transition, setTransition] = useState<{ start: Pose; time: number }>();
  const target = { ...studioPose(motion, phase, style), ...pose };
  const frame =
    transition && playing
      ? transitionPose(transition.start, target, transition.time / 0.32)
      : target;
  function crossfade() {
    if (playing) setTransition({ start: frame, time: 0 });
  }
  const time = phase * seconds;
  function step(direction: number) {
    play(false);
    seek((t) => Math.min(1, Math.max(0, t + direction / (fps * seconds))));
  }
  function toggle() {
    if (!playing && phase >= 1) seek(0);
    play(!playing);
  }
  useEffect(() => {
    if (!playing) {
      setTransition(undefined);
      return;
    }
    let last = performance.now(),
      id = 0;
    function animate(now: number) {
      const dt = Math.max(0, Math.min(0.06, (now - last) / 1000));
      last = now;
      setTransition((prev) =>
        prev && prev.time + dt < 0.32
          ? { start: prev.start, time: prev.time + dt }
          : undefined,
      );
      seek((t) => {
        const n = t + (dt * speed) / seconds;
        return loop ? n % 1 : Math.min(1, n);
      });
      id = requestAnimationFrame(animate);
    }
    id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, [playing, loop, seconds, speed]);
  const ended = phase >= 1 && !loop;
  useEffect(() => {
    if (ended) play(false);
  }, [ended]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        (e.target as HTMLElement).closest("input,select,button,a")
      )
        return;
      if (e.code === "Space") toggle();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
      else return;
      e.preventDefault();
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  function save() {
    play(false);
    const link = document.createElement("a");
    link.download = motion + "-" + Math.round(phase * 1000) + ".json";
    link.href = URL.createObjectURL(
      new Blob(
        [
          JSON.stringify(
            { version: 1, motion, expression: style, phase, pose: frame },
            null,
            2,
          ),
        ],
        { type: "application/json" },
      ),
    );
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
  function pick(m: Motion) {
    crossfade();
    choose(m);
    seek(playing ? 0 : clips[m].still);
    edit({});
  }
  return (
    <main className="workbench">
      <div className="bench-head">
        <a href="./">
          <ArrowLeft size={16} />
          Portfolio
        </a>
        <h1>
          <Cat size={25} /> Motion studio
        </h1>
        <button className="save-pose" onClick={save}>
          <Download size={16} />
          Save pose
        </button>
      </div>
      <div className="bench-layout">
        <aside className="library">
          <h2>
            Clips <b>{library.length}</b>
          </h2>
          <div>
            {library.map((m) => {
              const Icon = icons[m];
              return (
                <button
                  key={m}
                  aria-pressed={motion === m}
                  onClick={() => pick(m)}
                >
                  <Icon size={16} />
                  {m}
                  <small>{clips[m].seconds.toFixed(2)}s</small>
                </button>
              );
            })}
          </div>
        </aside>
        <div className="preview">
          <div className="viewport">
            <div className="clip-title">
              {motion}
              <small>{style} face</small>
            </div>
            <div className="play-state">{playing ? "Playing" : "Paused"}</div>
            <div className="target-ring" />
            {unavailable ? (
              <button onClick={() => setUnavailable(false)}>Retry 3D</button>
            ) : (
              <Tunnel
                mode={motion === "Typing" || motion === "Delivery" ? motion : "Reading"}
                studioPose={frame}
                angle={0}
                speed={24}
                paused
                onUnavailable={() => setUnavailable(true)}
              />
            )}
            <a
              className="on-site"
              href={`?clip=${motion}&face=${style}`}
              title="Preview this clip and expression at normal speed without manual pose overrides"
            >
              Play on site <ArrowUpRight size={14} />
            </a>
            <div className="frame-index">
              Frame {String(Math.round(time * fps)).padStart(3, "0")}
            </div>
          </div>
          <div className="transport">
            <div className="time">
              <output>{time.toFixed(2)}s</output>
              <small>{seconds.toFixed(2)}s</small>
            </div>
            <input
              aria-label="Timeline"
              aria-valuetext={time.toFixed(2) + " seconds"}
              type="range"
              min={0}
              max={10000}
              value={Math.round(phase * 10000)}
              onChange={(e) => {
                play(false);
                seek(+e.target.value / 10000);
              }}
            />
            <div className="playback">
              <button
                aria-label="Loop"
                aria-pressed={loop}
                onClick={() => repeat(!loop)}
              >
                <Repeat2 size={19} />
              </button>
              <div>
                <button aria-label="Previous frame" onClick={() => step(-1)}>
                  <ChevronLeft />
                </button>
                <button
                  className="play-toggle"
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={toggle}
                >
                  {playing ? (
                    <Pause size={19} fill="currentColor" />
                  ) : (
                    <Play size={19} fill="currentColor" />
                  )}
                </button>
                <button aria-label="Next frame" onClick={() => step(1)}>
                  <ChevronRight />
                </button>
              </div>
              <select
                aria-label="Speed"
                value={speed}
                onChange={(e) => rate(+e.target.value)}
              >
                {[0.25, 0.5, 1, 1.5, 2].map((x) => (
                  <option key={x} value={x}>
                    {x}×
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <aside className="inspector">
          <h2>Expression</h2>
          <div className="face-styles">
            {styles.map((x) => (
              <button
                key={x}
                aria-pressed={style === x}
                onClick={() => {
                  crossfade();
                  expression(x);
                  edit((current) => {
                    const next = { ...current };
                    for (const k of Object.keys(controls.Face))
                      delete next[k as keyof Pose];
                    return next;
                  });
                }}
              >
                {x}
              </button>
            ))}
          </div>
          <div className="pose-tabs">
            {(["Face", "Body"] as const).map((x) => (
              <button
                key={x}
                aria-pressed={tab === x}
                onClick={() => inspect(x)}
              >
                {x}
              </button>
            ))}
            <button
              aria-label="Reset pose"
              onClick={() => {
                edit({});
                expression("Auto");
                seek(clips[motion].still);
                play(false);
              }}
            >
              <RotateCcw size={15} />
              Reset
            </button>
          </div>
          {Object.entries(controls[tab]).map(([name, [min, max, inc]]) => {
            const key = name as keyof Pose;
            const value = Number(frame[key]);
            return (
              <label key={name}>
                {name.replace(/[A-Z]/g, (v) => " " + v.toLowerCase())}
                <output>{+value.toFixed(2)}</output>
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={inc}
                  value={value}
                  onChange={(e) => {
                    play(false);
                    edit({ ...pose, [name]: +e.target.value });
                  }}
                />
              </label>
            );
          })}
        </aside>
      </div>
    </main>
  );
}
