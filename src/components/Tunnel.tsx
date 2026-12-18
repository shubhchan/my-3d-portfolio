import { createPerformance, type Choice } from "../cat/performance";
import { clips, reading } from "../cat/rig";
import { watchCat } from "../cat/visibility";
import { armSwing, gestureAim, flightYaw } from "../cat/interaction";
import { airField, flightTilt } from "../cat/airflow";
import {
  eyePath,
  gazeAxis,
  createExpressionPlayer,
  pupilY,
  mouthPaths,
  neutralFace,
} from "../cat/expression";
import {
  createStridePlayer,
  stride,
  journeys,
  withJourney,
  type Step,
} from "../cat/stride";
import { activity, feet, type Activity } from "../cat/actions";
import { useEffect, useRef } from "react";
import * as T from "three";

// Only the station that owns the journey animates. Move one live canvas
// between stations so they share the context and compiled shader programs.
let shared: T.WebGLRenderer | undefined;
let users = 0;
function acquireRenderer(antialias: boolean) {
  shared ??= new T.WebGLRenderer({ antialias, alpha: true });
  users++;
  return shared;
}
function releaseRenderer(renderer: T.WebGLRenderer) {
  if (--users) return;
  renderer.dispose();
  renderer.forceContextLoss();
  renderer.domElement.remove();
  shared = undefined;
}

function faceTexture(scale: number) {
  const canvas = document.createElement("canvas");
  // Upload only the facial region, at the display density.
  canvas.width = 224 * scale;
  canvas.height = 160 * scale;
  const c = canvas.getContext("2d", { willReadFrequently: true })!;
  c.scale(scale, scale);
  c.translate(-261, -250);
  c.lineJoin = "round";
  c.lineCap = "round";
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.repeat.set(746 / 224, 746 / 160);
  texture.offset.set(-261 / 224, -(746 - 410) / 160);
  texture.generateMipmaps = false;
  texture.minFilter = T.LinearFilter;
  let previous = "";
  function paint(
    dx: number,
    dy: number,
    face: ReturnType<ReturnType<typeof createExpressionPlayer>>,
  ) {
    const { mouth, mouthWidth, leftEye, rightEye } = face;
    // Cache only identical-looking frames. Draw using the unrounded values.
    const key = [
      dx,
      dy,
      face.pupilRadius,
      leftEye * 36,
      rightEye * 36,
      mouth * 42,
      mouthWidth * 23,
    ]
      .map((v) => Math.round(v * 4))
      .join("/");
    if (previous === key) return;
    previous = key;
    // Opaque fur at the clamped UV edges lets the face and body share one draw.
    c.fillStyle = "#ffb735";
    c.fillRect(261, 250, 224, 160);
    c.strokeStyle = "#160f0c";
    c.lineWidth = 4;
    for (const [x, lid] of [
      [317, leftEye],
      [423, rightEye],
    ]) {
      c.save();
      c.translate(x, 295);
      const eye = new Path2D(eyePath(lid));
      c.fillStyle = "#fffffe";
      c.fill(eye);
      c.save();
      c.clip(eye);
      c.beginPath();
      c.ellipse(dx, pupilY(dy, lid), face.pupilRadius, 22, 0, 0, Math.PI * 2);
      c.fillStyle = "#120d11";
      c.fill();
      c.restore();
      c.stroke(eye);
      c.restore();
    }
    const { jaw, tongue } = mouthPaths(mouth, mouthWidth);
    const shape = new Path2D(jaw);
    c.fillStyle = "#bd545c";
    c.fill(shape);
    c.save();
    c.clip(shape);
    c.fillStyle = "#ffaaa2";
    c.fill(new Path2D(tongue));
    c.restore();
    c.stroke(shape);
    texture.needsUpdate = true;
  }
  return { texture, paint };
}
// Cache only the two pristine CPU meshes. Each station deforms its own
// copy, so a walking pose can never leak into the next station.
const templates = new Map<boolean, T.BufferGeometry>();
async function bodyGeometry(signal: AbortSignal, compact: boolean) {
  const cached = templates.get(compact);
  if (cached) return cached.clone();
  const bytes = await (
    await fetch(compact ? "/flight-cat-lite.bin" : "/flight-cat.bin", {
      signal,
    })
  ).arrayBuffer();
  signal.throwIfAborted();
  const loaded = templates.get(compact);
  if (loaded) return loaded.clone();
  const length = new Uint32Array(bytes, 0, 1)[0];
  const pos = new Float32Array(bytes, 4, length);
  const geom = new T.BufferGeometry();
  geom.setIndex(
    new T.BufferAttribute(new Uint16Array(bytes, 4 + length * 4), 1),
  );
  geom.setAttribute("position", new T.BufferAttribute(pos, 3));
  geom.computeVertexNormals();
  const uv = [];
  for (let i = 0; i < pos.length; i += 3)
    uv.push(
      pos[i + 2] > 0 ? 0.5 + pos[i] * 0.65 : 0,
      0.5 + (pos[i + 1] - 0.36) * 0.65,
    );
  geom.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geom.computeBoundingSphere();
  templates.set(compact, geom);
  return geom.clone();
}

function tracers(compact: boolean) {
  const dots = new T.BufferGeometry();
  const points: number[] = [];
  for (let k = 1; k <= (compact ? 200 : 420); k++)
    points.push(
      (((k * 0.61803398875) % 1) - 0.5) * 6.4,
      (((k * 0.41421356237) % 1) - 0.5) * 2.8,
      -1.15,
    );
  dots.setAttribute(
    "position",
    new T.Float32BufferAttribute(points, 3).setUsage(T.DynamicDrawUsage),
  );
  const particleMat = new T.PointsMaterial({
    size: 1.6,
    transparent: true,
    opacity: 0.5,
    color: 0x93dfff,
  });
  const particles = new T.Points(dots, particleMat);
  return { dots, points, particleMat, particles };
}
function streamlines(compact: boolean) {
  const segments = compact ? 96 : 160;
  const xyz: number[] = [],
    indices: number[] = [];
  const rows = compact ? 36 : 52;
  for (let row = 0; row < rows; row++) {
    const level =
      (row % 2 ? 1 : -1) * (0.032 + (Math.floor(row / 2) * 2.55) / rows);
    for (let i = 0; i <= segments; i++) {
      const v = xyz.length / 3;
      xyz.push((12 * i) / segments - 6, level, Math.sin(row * 51.74));
      if (i) indices.push(v - 1, v);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  const displaced = new T.BufferAttribute(
    new Float32Array(xyz.length / 3),
    1,
  ).setUsage(T.DynamicDrawUsage);
  geo.setAttribute("streamY", displaced);
  geo.setIndex(indices);
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      clock: { value: 0 },
      day: { value: 0 },
      opacity: { value: 1 },
      nose: { value: 0 },
      pressure: { value: 0 },
    },
    vertexShader: `
 attribute float streamY;
 varying vec3 coord;
 void main(){
   coord=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,streamY,-1.1,1.);
 }`,
    fragmentShader: `
 uniform float clock,day,opacity,nose,pressure;
 varying vec3 coord;
 void main(){
 float x=coord.x,z=coord.z;
 float d=x-nose;
 float density=exp(-9.*d*d-6.*coord.y*coord.y);
 float hit=density*pressure;
 float arrival=x+.24*atan(d*6.)*exp(-4.*coord.y*coord.y);
 float t=fract((arrival-clock*(1.2+.27*z))*.47+z*9.);
 float trail=smoothstep(.72,.991,t)*(1.-smoothstep(.99,1.,t));
 float grain=.5+.5*sin(z*421.);
 float fade=(1.-smoothstep(.8,2.,abs(coord.y)))*smoothstep(-2.9,-.48,x);
 float alpha=(.04+.23*grain+trail*.8)*fade*(1.-smoothstep(1.02,1.38,abs(coord.y)));
 vec3 color=mix(vec3(.14,.62,.88),vec3(.73,.95,1.),grain*.62+trail*.38);
 if(day>.5)color=vec3(.04,.36,.55);
 color=mix(color,day>.5?vec3(.73,.26,.03):vec3(1.,.85,.48),min(1.,hit*2.6));
 gl_FragColor=vec4(color,min(1.,alpha+hit*(.65+.35*trail))*opacity);
 }`,
  });
  return {
    ...tracers(compact),
    lines: new T.LineSegments(geo, mat),
    update(
      field: ReturnType<typeof airField>,
      clock: number,
      day: boolean,
      opacity: number,
    ) {
      mat.uniforms.nose.value = field.nose;
      mat.uniforms.pressure.value = field.pressure;
      mat.uniforms.clock.value = clock;
      mat.uniforms.day.value = Number(day);
      mat.uniforms.opacity.value = opacity;
      for (let n = 0; n < displaced.count; n++)
        displaced.array[n] = field(xyz[n * 3], xyz[n * 3 + 1]);
      displaced.needsUpdate = true;
    },
  };
}
export type Settings = Choice & {
  speed: number;
  paused: boolean;
  angle: number;
  onUnavailable: () => void;
  mode?: Activity;
  step?: Step;
};
export default function Tunnel(settings: Settings) {
  const { mode } = settings;
  const el = useRef<HTMLDivElement>(null);
  const state = useRef(settings);
  const invalidate = useRef<() => void>(() => {});
  useEffect(() => {
    state.current = settings;
    invalidate.current();
  }, [settings]);
  useEffect(() => {
    const target = el.current!;
    const abort = new AbortController();
    let dispose = () => {};
    async function start() {
      const compact =
        target.clientWidth < 800 || matchMedia("(pointer: coarse)").matches;
      const geo = await bodyGeometry(abort.signal, compact);
      if (abort.signal.aborted) {
        geo.dispose();
        return;
      }
      const renderer = acquireRenderer(!compact);
      const canvas = renderer.domElement;
      canvas.style.cssText = "width:100%;height:100%";
      // Reduced motion and Pause can display several stations simultaneously.
      const snapshot = document.createElement("canvas");
      snapshot.style.cssText = canvas.style.cssText;
      let width = 0,
        height = 0,
        density = 1;
      const scene = new T.Scene();
      const camera = new T.OrthographicCamera(-2, 2, 2, -2, 0.01, 30);
      camera.position.z = 6;
      const flow = mode ? null : streamlines(compact);
      if (flow) scene.add(flow.particles, flow.lines);

      const cat = new T.Group();
      scene.add(cat);
      const gold = new T.MeshStandardMaterial({
        color: 0xffb735,
        roughness: 0.52,
        metalness: 0.09,
      });
      const { texture: face, paint } = faceTexture(compact ? 1 : 2);
      const body = new T.Mesh(
        geo,
        new T.MeshStandardMaterial({
          map: face,
          roughness: gold.roughness,
          metalness: gold.metalness,
        }),
      );
      cat.add(body);
      const shadow = mode
        ? new T.Mesh(
            new T.CircleGeometry(1, 64),
            new T.MeshBasicMaterial({
              color: 0x83dcff,
              transparent: true,
              depthWrite: false,
              opacity: 0,
            }),
          )
        : null;
      if (shadow) scene.add(shadow);
      const act = mode ? activity(cat, gold, mode, geo) : null;
      const arms = mode
        ? []
        : [-1, 1].map((s) => {
            const curve = new T.CubicBezierCurve3(
              new T.Vector3(0.31 * s, 0.13, 0),
              new T.Vector3(0.5 * s, -0.028, 0.04),
              new T.Vector3(0.56 * s, -0.32, 0.08),
              new T.Vector3(0.54 * s, -0.59, 0.08),
            );
            const tube = new T.Mesh(
              new T.TubeGeometry(curve, 36, 0.027, 12, false),
              gold,
            );
            const end = new T.Mesh(new T.SphereGeometry(0.027, 16, 12), gold);
            tube.geometry.translate(-curve.v0.x, -curve.v0.y, 0);
            tube.position.copy(curve.v0);
            end.position.copy(curve.v3).sub(curve.v0);
            tube.add(end);
            cat.add(tube);
            return tube;
          });
      scene.add(new T.HemisphereLight(0xfff7db, 0x965036, 1.4));
      for (const [x, y, z, color, power] of [
        [-4, 6, 4, 0xfff4df, 2.45],
        [3, 1, -3, 0x75dfff, 3.8],
        [-3, -2, -2, 0xff7b21, 3],
        [0, 0, 4, 0xffe1ba, 0.55],
      ]) {
        const light = new T.DirectionalLight(color, power);
        light.position.set(x, y, z);
        scene.add(light);
      }
      let frame = 0,
        clock = 0,
        last = 0,
        rotation = 0;
      const media = matchMedia("(prefers-reduced-motion: reduce)");
      let previous = "";
      let active = false;
      function schedule() {
        if (active && !frame) frame = requestAnimationFrame(render);
      }
      invalidate.current = schedule;
      let drawn = false;
      let quality = 1,
        samples = 0,
        frameTime = 0;

      function resize() {
        const w = target.clientWidth,
          h = target.clientHeight;
        const scale = mode
          ? Math.min(h, w) / 2.48
          : Math.min(h / 2.76, w / 2.52);
        camera.left = -w / scale / 2;
        camera.right = -camera.left;
        camera.top = h / scale / 2;
        camera.bottom = -camera.top;
        camera.updateProjectionMatrix();
        // Limit fill cost on dense screens and ultrawide displays.
        const ratio = Math.min(
          devicePixelRatio,
          compact ? 1.25 : 1.5,
          Math.sqrt(1800000 / Math.max(1, w * h)),
        );
        width = w;
        height = h;
        density = ratio * quality;
        previous = "";
        schedule();
      }
      const ro = new ResizeObserver(resize);
      ro.observe(target);
      resize();
      const origin = new T.Vector2(),
        pointer = new T.Vector2(),
        look = new T.Vector2(),
        trackX = gazeAxis(),
        trackY = gazeAxis(),
        eyes = new T.Vector3();
      let client: T.Vector2 | undefined,
        trigger = mode === "Typing" ? 1.9 : mode ? 0.45 : -10,
        aim = 0;
      const region = target.closest("section") || target.closest("figure")!;
      const events = { signal: abort.signal };
      // A single welcome runs on the visible timeline. Further reactions require input.
      // Section gestures and scrolling have independent timing.
      const surface = mode
        ? target.closest<HTMLButtonElement>(".drawing")!
        : region.querySelector<HTMLElement>(".rotate")!;
      const stop = mode ? surface : region;
      const restFeet = stride("Walk", 0);
      const heroFeet = mode ? null : feet(geo);
      const ray = new T.Raycaster();
      let reactionStart = mode === "Typing" ? 2.04 : mode ? 0.72 : 0.48;
      let reaction: "welcome" | "hover" | "tap" = "welcome";
      function respond(kind: "hover" | "tap") {
        if (elapsed >= reactionStart && elapsed - reactionStart < 0.95) return;
        reactionStart = elapsed;
        reaction = kind;
      }
      function clearFace() {
        client = undefined;
      }
      function onBody(x: number, y: number) {
        const r = target.getBoundingClientRect();
        ray.setFromCamera(
          new T.Vector2(
            (2 * (x - r.left)) / r.width - 1,
            1 - (2 * (y - r.top)) / r.height,
          ),
          camera,
        );
        return ray.intersectObject(body, false).length > 0;
      }
      function follow(event: Event) {
        const e = event as PointerEvent;
        if (media.matches || state.current.paused || e.pointerType === "touch")
          return;
        if (!onBody(e.clientX, e.clientY)) {
          clearFace();
          return;
        }
        if (!client) respond("hover");
        client = new T.Vector2(e.clientX, e.clientY);
      }
      surface.addEventListener("pointermove", follow, events);
      surface.addEventListener(
        "pointerleave",
        (e) => {
          if ((e as PointerEvent).pointerType !== "touch") clearFace();
        },
        events,
      );
      surface.addEventListener("pointercancel", clearFace, events);
      surface.addEventListener(
        "click",
        (event) => {
          const e = event as MouseEvent;
          if (media.matches || state.current.paused) return;
          if (e.detail === 0 || onBody(e.clientX, e.clientY)) respond("tap");
        },
        events,
      );
      window.addEventListener("blur", clearFace, events);
      window.addEventListener("scroll", clearFace, events);
      let elapsed = 0,
        smoothAim = 0,
        scroll = 0,
        wind = state.current.speed / 50;
      const perform = createPerformance();
      let attention = 0;
      const express = createExpressionPlayer();
      const stridePlayer = createStridePlayer(mode === "Typing");
      const gestureDuration = mode === "Delivery" ? 1.8 : 1.45;
      function react(e: Event) {
        if (state.current.paused || media.matches) return;
        const targetAim = gestureAim(e, surface, !mode);
        if (targetAim === undefined) return;
        if (elapsed < trigger || elapsed - trigger >= gestureDuration)
          trigger = elapsed;
        aim = -targetAim;
      }
      for (const name of ["click", "focusin", "pointerover"])
        region.addEventListener(name, react, events);
      function render(now: number) {
        frame = 0;
        const { speed, paused, angle, step } = state.current;
        const still = media.matches || paused;
        const day = document.documentElement.dataset.theme === "light";
        if (still) {
          const key = [
            speed,
            angle,
            day,
            step,
            state.current.extra,
            state.current.expression,
            media.matches,
          ].join("/");
          if (previous === key) return;
          previous = key;
        } else {
          previous = "";
          schedule();
        }
        const dt = still
          ? 0
          : Math.max(0, Math.min(0.05, (now - last) * 0.001));
        last = now;

        // Sample sustained frame time, excluding startup and tab switches.
        // Lower pixel cost once on slower devices, without resizing every frame.
        if (!still && drawn && quality === 1 && dt > 0) {
          samples++;
          frameTime += dt;
          if (samples === 10) {
            if (frameTime > 0.29) {
              quality = 0.74;
              resize();
            }
            samples = frameTime = 0;
          }
        }
        if (!still) elapsed += dt;
        wind = still ? speed / 50 : T.MathUtils.damp(wind, speed / 50, 12, dt);
        clock += dt * (0.25 + (wind * 50) / 22);
        smoothAim = T.MathUtils.damp(smoothAim, aim, 13, dt);
        const gesture = T.MathUtils.clamp(
          (elapsed - trigger) / gestureDuration,
          0,
          1,
        );
        if (still || (client && !onBody(client.x, client.y))) clearFace();
        if (client) {
          const r = target.getBoundingClientRect();
          const size = Math.min(r.width, r.height);
          eyes.set(0, 0.52, 0.22).applyMatrix4(cat.matrixWorld).project(camera);
          pointer.set(
            (client.x - r.left - ((eyes.x + 1) * r.width) / 2) / size,
            (client.y - r.top - ((1 - eyes.y) * r.height) / 2) / size,
          );
          pointer.multiplyScalar(1 / Math.hypot(0.19, pointer.x, pointer.y));
        } else pointer.set(0, 0);
        look.set(trackX(pointer.x, dt), trackY(pointer.y, dt));
        const gaze = look.rotateAround(origin, cat.rotation.z);
        const travel = still ? undefined : journeys.get(stop);
        const weight = travel?.weight ?? 0;
        const face = media.matches
          ? { ...neutralFace }
          : express(
              step ?? mode ?? "Glide",
              wind,
              gesture,
              weight,
              reaction,
              elapsed - reactionStart,
              dt,
            );
        const layer = perform(state.current, face, dt, weight, media.matches);
        const station = mode
          ? withJourney(stridePlayer(step, elapsed, dt, media.matches), travel)
          : null;
        const page =
          mode === "Reading"
            ? reading((elapsed / clips.Reading.seconds) % 1)
            : null;
        attention = T.MathUtils.damp(attention, client ? 1 : 0, 12, dt);
        const focus =
          (1 - attention) *
          (1 - (station?.amount ?? 1)) *
          (1 - (layer?.amount ?? 0)) *
          (1 - Math.sin(Math.PI * gesture) ** 2);
        const scanX =
          page?.x ?? (mode === "Typing" ? 6 * Math.sin(Math.PI * elapsed) : 0);
        const scanY = page?.y ?? (mode === "Typing" ? 5 : 0);
        paint(gaze.x * 14 + scanX * focus, gaze.y * 9 + scanY * focus, face);
        rotation = still
          ? angle
          : rotation +
            Math.atan2(Math.sin(angle - rotation), Math.cos(angle - rotation)) *
              (1 - Math.exp(-dt * 12));
        scroll = media.matches
          ? 0
          : T.MathUtils.damp(
              scroll,
              Math.min(1, window.scrollY / innerHeight),
              13,
              dt,
            );
        cat.rotation.order = "ZXY";
        cat.rotation.set(
          0.08,
          flightYaw(rotation, scroll, clock),
          flightTilt(wind, scroll, clock),
        );
        cat.position.y = 0.038 * Math.sin(clock * 1.65);
        arms.forEach((arm, i) => (arm.rotation.z = armSwing(i, wind, clock)));
        if (act && shadow && station) {
          cat.rotation.set(
            0.09 + look.y * 0.14,
            0.27 * look.x + 0.06 * Math.sin(elapsed * 1.54),
            -0.055 * look.x +
              0.04 * Math.sin(elapsed) -
              ((page?.angle ?? 0) * focus * Math.PI) / 180,
          );
          cat.position.y = 0.035 * Math.sin(elapsed * 2);
          const { gait, amount } = station;
          act(
            elapsed,
            gesture + (1 - gesture) * weight,
            smoothAim,
            gait,
            amount,
            layer,
          );
          cat.rotation.y += travel?.spin ?? 0;
          const height = T.MathUtils.clamp(
            (cat.position.y + 0.07) / 0.17,
            0,
            1,
          );
          shadow.position.set(cat.position.x, -0.995, -0.48);
          shadow.scale.set(0.32 - 0.1 * height, 0.025, 1);
          shadow.material.color.set(day ? 0x0c4664 : 0x83dcff);
          shadow.material.opacity =
            (1 - weight) * amount * (0.4 - 0.22 * height);
        } else {
          cat.rotation.y += look.x * 0.13;
          cat.rotation.x += look.y * 0.09;
          arms[0].rotation.z -= Math.sin(Math.PI * gesture) ** 2 * 1.23;
        }
        if (heroFeet) {
          cat.scale.setScalar(1 + weight * (2.76 / 2.48 - 1));
          const gait = travel?.gait;
          heroFeet(gait ?? restFeet, weight);
          if (gait) {
            cat.rotation.y = T.MathUtils.lerp(
              cat.rotation.y,
              gait.turn * 0.9,
              weight,
            );
            cat.rotation.z = T.MathUtils.lerp(
              cat.rotation.z,
              gait.roll,
              weight,
            );
            cat.position.y = T.MathUtils.lerp(
              cat.position.y,
              gait.y - 0.07,
              weight,
            );
            arms.forEach((arm, i) => {
              arm.rotation.z = T.MathUtils.lerp(
                arm.rotation.z,
                (i ? 1 : -1) * 0.14 + 0.32 * gait.swing,
                weight,
              );
            });
          }
        }
        if (flow) {
          flow.lines.visible = flow.particles.visible = weight < 1;
        }
        if (flow && weight < 1) {
          const { dots, points, particleMat } = flow;
          const field = airField(
            cat.rotation.z,
            cat.position.x,
            cat.position.y,
            wind,
            clock,
          );
          flow.update(field, clock, day, 1 - weight);
          particleMat.color.set(day ? 0x175986 : 0x93dfff);
          particleMat.opacity = 0.46 * (1 - weight);
          const att = dots.getAttribute("position");
          for (let i = 0; i < att.count; i++) {
            const x =
              ((points[i * 3] + 3.2 + clock * (0.6 + (i % 6) / 9)) % 6.4) - 3.2;
            const level = points[i * 3 + 1];
            const px = field.tracer(x, level);
            att.setXY(i, px, field(px, level));
          }
          att.needsUpdate = true;
        }
        if (!width || !height) return;
        if (
          canvas.width !== Math.floor(width * density) ||
          canvas.height !== Math.floor(height * density)
        )
          renderer.setDrawingBufferSize(width, height, density);
        if (!still && canvas.parentElement !== target)
          target.replaceChildren(canvas);
        renderer.render(scene, camera);
        if (still) {
          snapshot.width = canvas.width;
          snapshot.height = canvas.height;
          snapshot.getContext("2d")!.drawImage(canvas, 0, 0);
          target.replaceChildren(snapshot);
        }
        if (!drawn) {
          target.classList.add("ready");
          drawn = true;
        }
      }

      // Paused and reduced-motion scenes only redraw when an input changes.
      media.addEventListener("change", schedule, events);
      const theme = new MutationObserver(schedule);
      theme.observe(document.documentElement, {
        attributeFilter: ["data-theme"],
      });
      const release = watchCat(target, stop, (visible) => {
        active = visible;
        cancelAnimationFrame(frame);
        frame = 0;
        previous = "";
        last = performance.now();
        schedule();
      });
      dispose = () => {
        invalidate.current = () => {};
        release();
        theme.disconnect();
        ro.disconnect();
        scene.traverse((o) => {
          if (o instanceof T.Mesh || o instanceof T.LineSegments) {
            o.geometry.dispose();
            o.material.dispose();
          }
        });
        flow?.dots.dispose();
        flow?.particleMat.dispose();
        face.dispose();

        if (canvas.parentElement === target) canvas.remove();
        snapshot.remove();
        releaseRenderer(renderer);
        target.classList.remove("ready");
      };
    }
    const lazy = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || abort.signal.aborted) return;
        lazy.disconnect();
        start().catch((e) => {
          if (!abort.signal.aborted) {
            console.warn("Using animated SVG cat", e);
            state.current.onUnavailable();
          }
        });
      },
      { rootMargin: "100px" },
    );
    lazy.observe(target);
    return () => {
      lazy.disconnect();
      abort.abort();
      dispose();
    };
  }, [mode]);
  return <div className="webgl" ref={el} aria-hidden="true" />;
}
