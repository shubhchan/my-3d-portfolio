import { useId } from "react";
import { fur } from "./cat/palette";
import { extras, styles, type Extra, type Style } from "./cat/performance";
import { SlidersHorizontal } from "lucide-react";
import { createPortal } from "react-dom";
import { useCatJourney } from "./cat/useCatJourney";
import profile from "./profile.json";
import { steps, type Step } from "./cat/stride";
import type { Activity } from "./cat/actions";

import { useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { lazy, Suspense, useState, type ComponentType, type ReactNode } from "react";
import {
  ArrowDown,
  ChevronDown,
  ArrowUpRight,
  ArrowUp,
  Plus,
  AudioLines,
  VolumeX,
} from "lucide-react";
type TunnelProps = import("./components/Tunnel").Settings;
function MissingRenderer({ onUnavailable }: TunnelProps) {
  useEffect(onUnavailable, [onUnavailable]);
  return null;
}
const Tunnel = lazy<ComponentType<TunnelProps>>(() =>
  import("./components/Tunnel").catch(() => ({ default: MissingRenderer })),
);
const groups = {
  Featured: profile.projects.filter((p) => p.featured),
  Professional: profile.projects.filter((p) => p.company),
  Personal: profile.projects.filter((p) => !p.company),
};
function ControlPanel({
  heading,
  label,
  children,
}: {
  heading: ReactNode;
  label: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <div className="control-heading">
        {heading}
        <button
          type="button"
          className="control-toggle"
          aria-label={label}
          title={label}
          aria-controls={id}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <ChevronDown size={21} aria-hidden="true" />
        </button>
      </div>
      <div id={id} hidden={!open}>
        {children}
      </div>
    </>
  );
}

function Projects() {
  const [group, select] = useState<keyof typeof groups>("Featured");
  return (
    <div className="portfolio-list">
      <div className="filters" role="group" aria-label="Project category">
        {(Object.keys(groups) as (keyof typeof groups)[]).map((key) => (
          <button
            key={key}
            aria-pressed={group === key}
            onClick={() => select(key)}
          >
            {key} <span>{groups[key].length}</span>
          </button>
        ))}
      </div>
      {groups[group].map((p, i) => (
        <details key={group + p.id} id={p.id}>
          <summary>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {p.title}
            <Plus />
          </summary>
          <div className="project-body">
            <small>
              {p.company ?? "Personal project"} · {p.kind}
            </small>
            <p>{p.summary}</p>
            {p.metrics && <b>{p.metrics}</b>}
            <ul>
              {p.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {p.stack && <small>{p.stack}</small>}
            {p.id === "cat-wind-tunnel" && (
              <div className="demo-links">
                <a href="#hero">
                  Wind tunnel <ArrowUp size={15} />
                </a>
                <a href="?studio">
                  Motion studio <ArrowUpRight size={15} />
                </a>
              </div>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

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
  if (new URLSearchParams(location.search).has("studio"))
    return (
      <Suspense>
        <Studio />
      </Suspense>
    );
  return <Portfolio />;
}
const previewQuery = new URLSearchParams(location.search);
const previewClip = previewQuery.get("clip");
const previewFace =
  styles.find((s) => s === previewQuery.get("face")) ?? "Auto";
const previewStation =
  previewClip === "Delivery"
    ? "Delivery"
    : previewClip === "Reading"
      ? "Reading"
      : previewClip === "Glide"
        ? "Glide"
        : "Typing";
function Drawing({
  controls,
  unavailable,
  onUnavailable,
  motion,
  paused,
  speed,
  defaultStep,
  defaultExtra,
  defaultExpression,
}: {
  controls: HTMLDivElement | null;
  unavailable: boolean;
  onUnavailable: () => void;
  motion: Activity;
  paused: boolean;
  speed: number;
  defaultStep?: Step;
  defaultExtra?: Extra;
  defaultExpression?: Style;
}) {
  const preview = motion === previewStation;
  const [step, setStep] = useState<Step | undefined>(
    preview ? steps.find((x) => x === previewClip) : defaultStep,
  );
  const [extra, setExtra] = useState<Extra | undefined>(
    preview ? extras.find((x) => x === previewClip) : defaultExtra,
  );
  const [expression, setExpression] = useState<Style>(
    preview ? previewFace : (defaultExpression ?? "Auto"),
  );
  const selectStep = (s?: Step) => {
    setStep(s);
    setExtra(undefined);
  };
  return (
    <aside className="station">
      <button
        className="drawing"
        type="button"
        disabled={paused}
        aria-label={
          step
            ? "Make the cat raise its hands"
            : {
                Typing: "Make the cat point",
                Reading: "Make the cat wave",
                Delivery: "Make the cat toss the letter",
              }[motion]
        }
      >
        {!unavailable && (
          <Suspense>
            <Tunnel
              onUnavailable={onUnavailable}
              extra={extra}
              expression={expression}
              step={step}
              mode={motion}
              angle={0}
              speed={speed}
              paused={paused}
            />
          </Suspense>
        )}
        <svg
          className="construction"
          viewBox="0 0 460 460"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <circle
            cx="230"
            cy="230"
            r="190"
            strokeDasharray="1 8"
            strokeWidth="4"
          />
        </svg>
      </button>
      {controls && createPortal(
        <>
          <div className="steps" role="group" aria-label={motion + " cat motions"}>
            <button aria-pressed={!step && !extra} onClick={() => selectStep()}>
              {motion}
            </button>
            {steps.map((s) => (
              <button
                key={s}
                aria-pressed={s === step}
                onClick={() => selectStep(s)}
              >
                {s === "Walk" ? "Forward" : s}
              </button>
            ))}
          </div>
          <div className="cat-options">
            <select
              aria-label={motion + " gesture"}
              value={extra ?? ""}
              onChange={(e) => {
                setStep(undefined);
                setExtra((e.target.value as Extra) || undefined);
              }}
            >
              <option value="">Gestures</option>
              {extras.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
            <select
              aria-label={motion + " expression"}
              value={expression}
              onChange={(e) => setExpression(e.target.value as Style)}
            >
              {styles.map((x) => (
                <option value={x} key={x}>
                  {x === "Auto" ? "Auto face" : x}
                </option>
              ))}
            </select>
            <a
              href={`?studio&motion=${extra ?? step ?? motion}&face=${expression}`}
              aria-label="Open motion studio"
              title="Motion studio"
            >
              <SlidersHorizontal size={16} />
            </a>
          </div>
        </>,
        controls,
      )}
    </aside>
  );
}
function CatRoute() {
  return (
    <svg className="cat-route" aria-hidden="true">
      <path className="route-line" />
      <path className="route-progress" pathLength="1" strokeDasharray="1" />
    </svg>
  );
}
function Portfolio() {
  const [contactControls, setContactControls] = useState<HTMLDivElement | null>(null);
  const [aboutControls, setAboutControls] = useState<HTMLDivElement | null>(null);
  const [projectsControls, setProjectsControls] = useState<HTMLDivElement | null>(null);
  const [speed, change] = useState(24);
  const heroFace = previewStation === "Glide" ? previewFace : "Auto";
  useEffect(() => {
    if (!previewClip || previewStation === "Glide") return;
    const target =
      previewStation === "Typing"
        ? "projects"
        : previewStation === "Reading"
          ? "about"
          : "contact";
    const id = requestAnimationFrame(() =>
      document
        .getElementById(target)
        ?.scrollIntoView({ behavior: "instant", block: "start" }),
    );
    return () => cancelAnimationFrame(id);
  }, []);
  const [unavailable, setUnavailable] = useState(false);
  const onUnavailable = () => setUnavailable(true);
  const paused = false;
  useCatJourney(paused);
  const [angle, turn] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("seen");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0 },
    );
    document.querySelectorAll("section").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <div id="hero">
        <svg
          className="sky"
          viewBox="0 0 400 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {Array.from({ length: 104 }, (_, n) => (
            <path
              key={n}
              transform={`translate(${(n * 137) % 397} ${(n * 53) % 191})`}
              fill={n % 7 === 0 ? "var(--ice)" : "currentColor"}
              opacity={0.2 + (n % 5) * 0.12}
              d={
                n % 11
                  ? "M0 0h.65v.65H0Z"
                  : "M0 -1.6h.65v1.6h1.6v.65H.65v1.6H0V.65h-1.6V0H0Z"
              }
            />
          ))}
        </svg>
        <header>
          <a className="brand" href="#hero">
            <svg
              width="40"
              viewBox="0 0 20 18"
              shapeRendering="crispEdges"
              aria-hidden
            >
              <path fill={fur} d="M1 2h3v2h2v2h8V4h2V2h3v12h-2v2H3v-2H1Z" />
              <path
                fill="#281635"
                stroke="none"
                d="M5 8h2v4H5zm8 0h2v4h-2zm-4 4h2v2H9z"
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
            <a className="pill" href={`mailto:${profile.email}`}>
              Let’s talk <ArrowUpRight />
            </a>
          </div>
        </header>
        <main>
          <div className="intro">
            <ControlPanel heading={<strong>{profile.name}</strong>} label="Wind tunnel controls">
              <div className="wind-controls" role="group" aria-label="Wind tunnel controls">
                <label htmlFor="wind-speed">Wind</label>
                <input
                  id="wind-speed"
                  className="wind-slider"
                  type="range"
                  aria-label="Wind speed"
                  aria-valuetext={`${speed} m/s`}
                  title={`Wind speed · ${speed} m/s`}
                  min="5"
                  max="50"
                  value={speed}
                  onChange={(e) => change(+e.target.value)}
                />
                <output htmlFor="wind-speed">{speed} m/s</output>
              </div>
            </ControlPanel>
            <h1>
              Full Stack
              <br />
              <span>Developer.</span>
            </h1>
            <p>
              I build web and mobile apps, from tools for field teams to an
              Android launcher with 100,000+ downloads.
            </p>
            <div className="hero-links">
              <a className="pill" href="#projects">
                Explore work <ArrowDown />
              </a>
              <a href={profile.resume} target="_blank" rel="noreferrer">
                Résumé <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          {unavailable && (
            <div className="graphics-error" role="alert">
              3D unavailable. Check WebGL 2.
              <button onClick={() => setUnavailable(false)}>Retry 3D</button>
            </div>
          )}
          <figure aria-label="Interactive wind tunnel">
            {!unavailable && (
              <div className="tunnel">
                <Suspense>
                  <Tunnel
                    onUnavailable={onUnavailable}
                    expression={heroFace}
                    angle={angle}
                    speed={speed}
                    paused={paused}
                  />
                </Suspense>
              </div>
            )}
            <div
              className="rotate"
              title="Drag to rotate"
              role="slider"
              aria-label="Rotate cat"
              aria-description="Use the left and right arrow keys to rotate. Home resets the view."
              aria-valuenow={Math.round((angle * 180) / Math.PI)}
              aria-valuemin={-180}
              aria-valuemax={180}
              tabIndex={0}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                e.currentTarget.dataset.x = String(e.clientX);
              }}
              onPointerMove={(e) => {
                if (
                  !e.currentTarget.hasPointerCapture(e.pointerId) ||
                  !e.currentTarget.dataset.x
                )
                  return;
                const dx = e.clientX - Number(e.currentTarget.dataset.x);
                e.currentTarget.dataset.x = String(e.clientX);
                turn((v) =>
                  Math.atan2(
                    Math.sin(v + dx * 0.012),
                    Math.cos(v + dx * 0.012),
                  ),
                );
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                  e.preventDefault();
                  turn(
                    Math.min(
                      Math.PI,
                      Math.max(
                        -Math.PI,
                        angle + (e.key === "ArrowRight" ? 0.2 : -0.2),
                      ),
                    ),
                  );
                }
                if (e.key === "Home") turn(0);
              }}
              onDoubleClick={() => turn(0)}
            />
          </figure>
        </main>
      </div>
      <CatRoute />
      <section id="projects">
        <Drawing
          unavailable={unavailable}
          onUnavailable={onUnavailable}
          speed={speed}
          controls={projectsControls}
          motion="Typing"
          defaultExpression="Smile"
          paused={paused}
        />
        <div className="project-track">
          <ControlPanel heading={<h2>Selected work</h2>} label="Projects cat controls">
            <div className="motion-controls" ref={setProjectsControls} />
          </ControlPanel>
          <Projects />
        </div>
      </section>
      <CatRoute />
      <section id="about">
        <Drawing
          unavailable={unavailable}
          onUnavailable={onUnavailable}
          speed={speed}
          controls={aboutControls}
          motion="Reading"
          defaultExpression="Chirp"
          paused={paused}
        />
        <div>
          <ControlPanel heading={<h2>About me</h2>} label="About cat controls">
            <div className="motion-controls" ref={setAboutControls} />
          </ControlPanel>
          <p>
            I’m {profile.name}. I work across mobile apps, web interfaces, and
            APIs. For outdoor media inspections, I built a queue that saves
            field reports offline and submits them when the connection returns.
          </p>
          <h3>Behind the 3D</h3>
          <p>
            The cat’s body is a single deformed mesh in Three.js—walking
            animates vertices below the hips, waving bends the arm along a
            cubic curve, and the wind tunnel streams react live to airspeed.
          </p>
          <h3>Experience</h3>
          {profile.experience.map((job) => (
            <article key={job.company}>
              <h4>{job.company}</h4>
              <small>
                {job.role} · {job.period}
              </small>
              <p>{job.focus}</p>
            </article>
          ))}
          <details>
            <summary>
              Education
              <Plus />
            </summary>
            {profile.education.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </details>
        </div>
      </section>
      <CatRoute />
      <footer id="contact">
        <section>
          <Drawing
            unavailable={unavailable}
            onUnavailable={onUnavailable}
            speed={speed}
            controls={contactControls}
            motion="Delivery"
            defaultExtra="Hello"
            defaultExpression="Hello"
            paused={paused}
          />
          <div>
            <ControlPanel heading={<h2>Let’s work together</h2>} label="Contact cat controls">
              <div className="motion-controls" ref={setContactControls} />
            </ControlPanel>
            <a className="pill" href={`mailto:${profile.email}`}>
              {profile.email} <ArrowUpRight />
            </a>
            <div className="contacts">
              <a href={`tel:${profile.phone.split(" ").join("")}`}>
                {profile.phone}
              </a>
              <a href={profile.github}>
                GitHub <ArrowUpRight size={15} />
              </a>
              <a href={profile.linkedin}>
                LinkedIn <ArrowUpRight size={15} />
              </a>
              <a href={profile.website}>
                shubbyy.com <ArrowUpRight size={15} />
              </a>
            </div>
            <a href="#hero" aria-label="Back to top">
              <ArrowUp />
            </a>
          </div>
        </section>
      </footer>
    </>
  );
}
