import { useEffect, useState } from "react";
import Mascot from "./Mascot";
import { clips, motions, sample, type Motion, type Pose } from "./rig";

const controls = {
  tilt: 60,
  leftEar: 25,
  rightEar: 25,
  leftFoot: 35,
  rightFoot: 35,
  faceAngle: 20,
  gazeX: 10,
  gazeY: 5,
};
export default function Studio() {
  const [motion, choose] = useState<Motion>("Hello");
  const [speed, rate] = useState(1);
  const [phase, seek] = useState(clips.Hello.still);
  const [playing, play] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [pose, edit] = useState<Partial<Pose>>({});
  const frame = { ...sample(motion, phase), ...pose };
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(
      () => seek((t) => (t + speed / (30 * clips[motion].seconds)) % 1),
      1000 / 30,
    );
    return () => clearInterval(timer);
  }, [motion, playing, speed]);
  function save() {
    play(false);
    const link = document.createElement("a");
    link.download = motion + "-" + Math.round(phase * 1000) + ".json";
    link.href = URL.createObjectURL(
      new Blob(
        [JSON.stringify({ version: 1, motion, phase, pose: frame }, null, 2)],
        { type: "application/json" },
      ),
    );
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
  return (
    <main className="studio">
      <div>
        <a href="./">← Portfolio</a>
        <h2>Motion studio</h2>
        <label>
          Motion
          <select
            value={motion}
            onChange={(e) => {
              const m = e.target.value as Motion;
              choose(m);
              seek(playing ? 0 : clips[m].still);
              edit({});
            }}
          >
            {motions.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>
        <label>
          Speed
          <select value={speed} onChange={(e) => rate(Number(e.target.value))}>
            {[0.25, 0.5, 1, 1.5, 2].map((n) => (
              <option value={n} key={n}>
                {n}×
              </option>
            ))}
          </select>
        </label>
        <label>
          Time {(phase * clips[motion].seconds).toFixed(2)}s
          <input
            aria-label="Timeline"
            type="range"
            min={0}
            max={1000}
            value={1000 * phase}
            onChange={(e) => {
              play(false);
              seek(Number(e.target.value) / 1000);
            }}
          />
        </label>
        <div className="tools">
          <button className="pill" onClick={() => play(!playing)}>
            {playing ? "Pause" : "Play"}
          </button>
          <button
            onClick={() => {
              edit({});
              seek(clips[motion].still);
              play(false);
            }}
          >
            Reset
          </button>
          <button onClick={save}>Save pose</button>
        </div>
        <details>
          <summary>Pose overrides</summary>
          {Object.entries(controls).map(([key, max]) => (
            <label key={key}>
              {key.replace(/[A-Z]/g, (v) => " " + v.toLowerCase())}
              <input
                type="range"
                min={-max}
                max={max}
                value={Number(frame[key as keyof Pose])}
                onChange={(e) =>
                  edit({ ...pose, [key]: Number(e.target.value) })
                }
              />
            </label>
          ))}
        </details>
      </div>
      <Mascot motion={motion} phase={phase} offsets={pose} />
    </main>
  );
}
