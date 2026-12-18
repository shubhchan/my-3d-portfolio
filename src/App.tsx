import Mascot from "./cat/Mascot";
import { motions } from "./cat/rig";
import {
  Sun,
  Moon,
  Pause,
  Play,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { lazy, Suspense, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Plus,
  AudioLines,
  VolumeX,
} from "lucide-react";
const Scene = lazy(() => import("./components/PortfolioScene"));
const PROJECTS = [
  {
    title: "Neko Studio 3D",
    description:
      "An interactive WebGL customizer for previewing materials on 3D models.",
    tags: ["React Three Fiber", "GLSL", "GSAP"],
  },
  {
    title: "Kaze Motion UI",
    description:
      "A collection of reusable button interactions and scroll animations for React.",
    tags: ["TypeScript", "GSAP", "Tailwind"],
  },
  {
    title: "Sora Spatial Docs",
    description:
      "Lightweight 3D technical documentation viewer with live camera bookmarks and annotations.",
    tags: ["Three.js", "Drei", "Vite"],
  },
];

const SKILLS = [
  "React Three Fiber",
  "Three.js / WebGL",
  "GSAP ScrollTrigger",
  "TypeScript & React",
  "GLTF / Draco Pipeline",
  "Tailwind CSS",
];

function Sound() {
  const [sound, set] = useState<AudioContext | null>(null);
  function toggle() {
    if (sound) {
      void sound.close();
      set(null);
      return;
    }
    const ctx = new AudioContext();
    set(ctx);
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 8, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    const notes = [
      220, 330, 415.3, 493.88, 277.18, 329.63, 246.94, 369.99, 185, 277.18,
      329.63, 415.3, 164.81, 246.94, 311.13, 369.99,
    ];
    notes.forEach((hz, i) => {
      for (let j = 0; j < ctx.sampleRate * 3; j++) {
        const t = j / ctx.sampleRate;
        data[((i * ctx.sampleRate) / 2 + j) % data.length] +=
          0.065 *
          Math.sin(t * hz * 2 * Math.PI) *
          Math.sin((Math.PI * t) / 3) ** 2;
      }
    });
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(ctx.destination);
    src.start();
  }
  return (
    <button
      onClick={toggle}
      aria-pressed={!!sound}
      aria-label="Ambient music"
      title="Ambient music"
    >
      {sound ? <AudioLines /> : <VolumeX />}
    </button>
  );
}

function Theme() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);
  return (
    <button
      aria-label="Toggle light and dark mode"
      onClick={() => {
        const dark =
          theme === "dark" ||
          (theme === "auto" &&
            matchMedia("(prefers-color-scheme:dark)").matches);
        const next = dark ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        localStorage.setItem("theme", next);
        setTheme(next);
      }}
    >
      <Moon className="moon" />
      <Sun className="sun" />
    </button>
  );
}
const Studio = lazy(() => import("./cat/Studio"));
export default function App() {
  const [index, select] = useState(0);
  const [paused, pause] = useState(false);
  if (new URLSearchParams(location.search).has("studio"))
    return (
      <Suspense>
        <Studio />
      </Suspense>
    );
  return (
    <Portfolio index={index} select={select} paused={paused} pause={pause} />
  );
}
function Portfolio({
  index,
  select,
  paused,
  pause,
}: {
  index: number;
  select: (n: number) => void;
  paused: boolean;
  pause: (p: boolean) => void;
}) {
  const motion = motions[index];

  const [show, setShow] = useState(false);
  return (
    <>
      <div id="hero">
        <header>
          <a className="brand" href="#hero">
            <svg width="37" viewBox="0 0 40 38" aria-hidden>
              <path
                fill="currentColor"
                d="M3 17L4 4Q5 0 15 9Q20 8 25 9Q36 0 36 4L37 17C44 42 -4 42 3 17"
              />
              <path
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                d="M13 19v3m14-3v3"
              />
            </svg>
            shubbyy<span>.</span>
          </a>
          <nav>
            <a href="#projects">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="tools">
            <Sound />
            <Theme />
            <a className="pill" href="mailto:hello@shubbyy.com">
              Let’s talk <ArrowUpRight />
            </a>
          </div>
        </header>
        <main>
          <div className="intro">
            <strong>
              <i />
              Available for work
            </strong>
            <h1>
              Creative
              <br />
              <span>
                Developer
                <svg viewBox="0 0 320 20" aria-hidden>
                  <path
                    d="M4 16Q127 -4 315 10Q204 6 75 17"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="5"
                  />
                </svg>
              </span>
            </h1>
            <p>
              I’m Shubham. I build interactive websites with expressive motion,
              3D graphics, and React.
            </p>
            <a className="pill" href="#projects">
              View work <ArrowDown />
            </a>
          </div>
          <figure>
            <svg className="orbit" viewBox="0 0 560 510" aria-hidden="true">
              <g
                fill="none"
                stroke="currentColor"
                transform="rotate(-23 280 249)"
              >
                <ellipse
                  cx="280"
                  cy="249"
                  rx="288"
                  ry="103"
                  strokeWidth="1.6"
                />
                <ellipse
                  cx="280"
                  cy="249"
                  rx="270"
                  ry="128"
                  strokeDasharray="3 7"
                />
                <circle cx="52" cy="186" r="7" fill="currentColor" />
                <circle cx="519" cy="306" r="5" fill="currentColor" />
              </g>
              <path
                fill="currentColor"
                d="M417 30Q419 66 454 68Q419 70 417 106Q414 70 380 68Q414 66 417 30M93 93Q95 114 115 116Q95 118 93 139Q91 118 71 116Q91 114 93 93M449 346Q452 371 474 373Q452 375 449 400Q446 375 424 373Q446 371 449 346"
              />
            </svg>
            <Mascot key={motion} motion={motion} paused={paused} />
          </figure>
        </main>
        <div className="baseline">
          <a className="scroll" href="#projects">
            <ArrowDown /> Scroll to explore
          </a>
          <div className="player">
            <button
              aria-label="Previous motion"
              onClick={() =>
                select((index + motions.length - 1) % motions.length)
              }
            >
              <ChevronLeft />
            </button>
            <output>
              <b>{String(index + 1).padStart(2, "0")}</b> {motion}
            </output>
            <button
              aria-label="Next motion"
              onClick={() => select((index + 1) % motions.length)}
            >
              <ChevronRight />
            </button>
            <button
              className="play"
              aria-label={paused ? "Play animations" : "Pause animations"}
              onClick={() => pause(!paused)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
          </div>
        </div>
      </div>
      <section id="projects">
        <Mascot motion="Typing" paused={paused} />
        <div>
          <h2>Selected work</h2>
          {PROJECTS.map((p, i) => (
            <details key={p.title}>
              <summary>
                <span>0{i + 1}</span>
                {p.title}
                <Plus />
              </summary>
              <p>{p.description}</p>
              <small>{p.tags.join(" · ")}</small>
              {!i && (
                <>
                  <button className="pill" onClick={() => setShow(!show)}>
                    {show ? "Close model" : "Explore the 3D cat"}
                  </button>
                  {show && (
                    <Suspense fallback="Loading model…">
                      <Scene />
                    </Suspense>
                  )}
                </>
              )}
            </details>
          ))}
        </div>
      </section>
      <section id="about">
        <Mascot motion="Reading" paused={paused} />
        <div>
          <h2>About me</h2>
          <p>
            I’m Shubham, also known as shubbyy. I work where front-end
            development meets 3D illustration. I like giving small interactions
            a sense of weight, from the way a button lifts to how a character
            turns.
          </p>
          <ul>
            {SKILLS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>
      <footer id="contact">
        <section>
          <Mascot motion="Delivery" paused={paused} />
          <div>
            <h2>Let’s work together</h2>
            <a className="pill" href="mailto:hello@shubbyy.com">
              hello@shubbyy.com <ArrowUpRight />
            </a>
            <a href="#hero" aria-label="Back to top">
              <ArrowUp />
            </a>
          </div>
        </section>
      </footer>
    </>
  );
}
