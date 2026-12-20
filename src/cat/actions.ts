import { armReach } from "./proportions";
import type { Layer } from "./performance";
import { reading, clips, type Pose } from "./rig";
import type { stride } from "./stride";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export type Activity = "Typing" | "Reading" | "Delivery";
const ink = 0x14212f,
  ice = 0x85deff,
  paper = 0xfff3d7,
  orange = 0xff6427;

const ring = Array.from({ length: 11 }, (_, i) => {
  const angle = (-i * Math.PI) / 5;
  return { cos: Math.cos(angle), sin: Math.sin(angle) };
});

// Bend a reusable tube between shoulder and hand. The wrist follows the prop.
function limb(side: number, mat: T.Material) {
  const start = new T.Vector3(side * 0.312, 0.132, 0.04);
  const curve = new T.QuadraticBezierCurve3(
    start,
    new T.Vector3(),
    new T.Vector3(),
  );
  const tube = new T.TubeGeometry(
    new T.LineCurve3(start, new T.Vector3(side * 0.55, -0.4, 0.2)),
    24,
    0.031,
    10,
  );
  const mesh = new T.Mesh(tube, mat);
  const hand = new T.Mesh(new T.SphereGeometry(0.036, 16, 12), mat);
  mesh.add(hand);
  mesh.frustumCulled = false;
  const tangent = new T.Vector3(),
    point = new T.Vector3(),
    x = new T.Vector3(),
    y = new T.Vector3(),
    normal = new T.Vector3();
  const positions = tube.attributes.position,
    normals = tube.attributes.normal;
  const fromShoulder = new T.Vector3(),
    toWrist = new T.Vector3();
  for (const attribute of [positions, normals]) {
    if (attribute instanceof T.BufferAttribute)
      attribute.setUsage(T.DynamicDrawUsage);
  }
  function bend(elbow: T.Vector3, wrist: T.Vector3) {
    elbow.lerp(start, 1 - armReach);
    wrist.lerp(start, 1 - armReach);
    if (curve.v1.equals(elbow) && curve.v2.equals(wrist)) return;
    fromShoulder.subVectors(elbow, start);
    toWrist.subVectors(wrist, elbow);
    curve.v1.copy(elbow);
    curve.v2.copy(wrist);
    hand.position.copy(wrist);
    for (let i = 0; i <= 24; i++) {
      curve.getPoint(i / 24, point);
      // Exact quadratic derivative direction without temporary curve samples.
      tangent.lerpVectors(fromShoulder, toWrist, i / 24).normalize();
      if (!i) x.set(0, 1, 0);
      y.crossVectors(tangent, x).normalize();
      x.crossVectors(y, tangent).normalize();
      for (let j = 0; j <= 10; j++) {
        const k = i * 11 + j;
        normal
          .copy(x)
          .multiplyScalar(ring[j].cos)
          .addScaledVector(y, ring[j].sin);
        normals.setXYZ(k, normal.x, normal.y, normal.z);
        normal.multiplyScalar(0.031).add(point);
        positions.setXYZ(k, normal.x, normal.y, normal.z);
      }
    }
    positions.needsUpdate = normals.needsUpdate = true;
  }
  return { mesh, bend };
}

export function activity(
  cat: T.Group,
  mat: T.Material,
  mode: Activity,
  moveFeet: (pose: ReturnType<typeof stride>, amount: number) => void,
) {
  const prop = new T.Group();
  const gift = new T.Group();
  cat.add(gift);
  cat.add(prop);
  function box(
    w: number,
    h: number,
    d: number,
    color: number,
    x: number,
    y: number,
    z: number,
    angle = 0,
    parent = prop,
  ) {
    const mesh = new T.Mesh(
      new RoundedBoxGeometry(w, h, d, 3, Math.min(0.02, d * 0.4)),
      new T.MeshStandardMaterial({
        color,
        roughness: 0.48,
        metalness: color === ink ? 0.32 : 0.05,
      }),
    );
    mesh.position.set(x, y, z);
    mesh.rotation.z = angle;
    parent.add(mesh);
    return mesh;
  }
  const arms = [limb(-1, mat), limb(1, mat)];
  arms.forEach((a) => cat.add(a.mesh));
  if (mode === "Typing") {
    box(0.98, 0.055, 0.48, ink, 0, -0.185, -0.15);
    box(0.91, 0.455, 0.054, 0x526479, 0, 0.038, 0.046).rotation.x = 0.13;
    for (const s of [-1, 1]) {
      box(0.083, 0.018, 0.015, ice, s * 0.082, 0.064, 0.085, -s * 0.68);
      box(0.083, 0.018, 0.015, ice, s * 0.082, 0.015, 0.085, s * 0.68);
    }
    box(0.018, 0.151, 0.015, ice, 0, 0.04, 0.085, -0.27);
  } else if (mode === "Reading") {
    // Hinge the covers toward the reader, with the spine nearest the viewer.
    for (const s of [-1, 1]) {
      const cover = new T.Group();
      cover.position.z = 0.098;
      cover.rotation.y = s * 0.31;
      prop.add(cover);
      box(0.392, 0.402, 0.064, paper, s * 0.224, 0.018, -0.045, 0, cover);
      box(0.43, 0.424, 0.03, 0x187d86, s * 0.215, 0, 0, 0, cover);
      if (s === 1)
        box(
          0.074,
          0.074,
          0.008,
          0xffca4e,
          0.21,
          0.06,
          0.017,
          Math.PI / 4,
          cover,
        );
    }
    box(0.048, 0.424, 0.05, 0x104a56, 0, 0, 0.098);
  } else {
    box(0.68, 0.421, 0.056, paper, 0, 0, 0);
    for (const s of [-1, 1])
      box(0.395, 0.012, 0.009, 0xb59378, s * 0.164, 0.083, 0.03, s * 0.558);
    const seal = new T.Mesh(
      new T.CylinderGeometry(0.065, 0.065, 0.024, 32),
      new T.MeshStandardMaterial({ color: orange }),
    );
    seal.rotation.x = Math.PI / 2;
    seal.position.set(0, -0.026, 0.044);
    prop.add(seal);
  }
  box(0.64, 0.52, 0.36, paper, 0, 0, 0, 0, gift);
  box(0.08, 0.53, 0.38, orange, 0, 0, 0, 0, gift);
  box(0.65, 0.07, 0.39, orange, 0, 0.03, 0, 0, gift);
  for (const s of [-1, 1])
    box(0.23, 0.07, 0.1, orange, 0.09 * s, 0.3, 0, 0.5 * s, gift);
  const elbow = new T.Vector3(),
    wrist = new T.Vector3(),
    aim = new T.Vector3();
  return (
    time: number,
    progress: number,
    vertical: number,
    gait: ReturnType<typeof stride>,
    amount: number,
    layer?: Layer,
    editing?: Pose,
  ) => {
    const k = layer?.amount ?? 0;
    const pose = layer?.pose;
    const page =
      mode === "Reading" ? reading((time / clips.Reading.seconds) % 1) : null;
    if (editing) {
      gait.left.x = -editing.leftFoot / 210;
      gait.right.x = -editing.rightFoot / 210;
      gait.left.y = editing.leftLift / 280;
      gait.right.y = editing.rightLift / 280;
      gait.left.z = gait.right.z = 0;
    }
    moveFeet(gait, editing ? 1 : amount);
    cat.position.x = gait.x * amount;
    cat.position.y += amount * (gait.y - 0.07);
    cat.rotation.y = T.MathUtils.lerp(cat.rotation.y, gait.turn, amount * 0.9);
    cat.rotation.z += gait.roll * amount;
    const active = Math.sin(Math.PI * progress) ** 2;
    const send = mode === "Delivery";
    const flight = send ? T.MathUtils.smoothstep(progress, 0.19, 0.74) : 0;
    const returnScale = send ? T.MathUtils.smoothstep(progress, 0.76, 1) : 0;
    const reach = send && progress < 0.76 ? flight : 0;
    const scale = (1 - flight + returnScale) * (1 - amount) * (1 - k);
    gift.visible = !!pose && pose.prop === "gift" && k > 0;
    cat.scale.set(
      1 + ((pose?.width ?? 1) - 1) * k,
      1 + ((pose?.height ?? 1) - 1) * k,
      1,
    );
    if (pose) {
      cat.position.x = T.MathUtils.lerp(cat.position.x, pose.x / 385, k);
      cat.position.y = T.MathUtils.lerp(cat.position.y, -pose.y / 400, k);
      cat.rotation.z = T.MathUtils.lerp(
        cat.rotation.z,
        (-pose.tilt * Math.PI) / 180,
        k,
      );
      gift.scale.setScalar(k * pose.propScale);
      gift.position.set(0, -0.26 - pose.propY / 400, 0.57);
    }
    prop.visible = scale > 0;
    prop.scale.setScalar(scale);
    prop.position.set(
      reach * 0.96,
      (mode === "Typing" ? -0.359 : -0.264) +
        (page ? -page.lift / 400 : 0.024 * Math.sin(time * 2)) +
        reach * 1.06,
      0.596,
    );
    prop.rotation.z = send
      ? -0.25 * reach
      : page
        ? (-page.bank * Math.PI) / 180
        : 0.025 * Math.sin(time * 1.8);
    if (editing) {
      const item = editing.prop === "gift" ? gift : prop;
      prop.visible = item === prop && editing.prop !== "none";
      item.position.x = editing.propX / 400;
      item.position.y = (mode === "Typing" ? -0.359 : -0.264) - editing.propY / 400;
      item.rotation.z = -editing.propAngle * Math.PI / 180;
      item.scale.setScalar(editing.propScale);
    }
    prop.rotation.x = mode === "Reading" ? -0.15 : 0;
    arms.forEach((a, i) => {
      const s = i ? 1 : -1;
      elbow.set(s * 0.68, -0.34, 0.26);
      if (mode === "Typing") {
        wrist.set(
          s * 0.17,
          -0.088 + 0.089 * Math.sin(time * 11 + s * 1.57),
          0.45,
        );
        elbow.y += 0.095 * Math.sin(time * 11 + s * 1.57);
      } else {
        wrist.set(
          s * (send ? 0.316 : 0.397),
          prop.position.y - reach * 1.06,
          0.687,
        );
        elbow.y = -0.28;
      }
      if (page) {
        wrist.z = 0.627;
        wrist.y -= (s * page.bank) / 150;
        if (i) {
          wrist.x -= page.turn * 0.15;
          wrist.z += page.turn * 0.068;
          wrist.y += page.turn * 0.13;
        }
      }
      if (send) {
        wrist.lerp(aim.set(i ? 0.72 : -0.42, i ? 0.44 : 0.08, 0.39), active);
        elbow.x += active * (i ? 0.22 : -0.08);
      } else if (i === (mode === "Typing" ? 1 : 0)) {
        const wave = mode === "Reading";
        wrist.lerp(
          aim.set(
            s * (wave ? 0.59 + 0.12 * Math.sin(progress * 19) : 0.98),
            wave ? 0.62 : vertical * 0.52,
            0.26,
          ),
          T.MathUtils.smoothstep(active, 0, 0.78),
        );
        elbow.lerp(aim.set(s * 0.75, wave ? 0.05 : -0.12, 0.17), active);
      }
      if (amount) {
        const swing = gait.swing * s;
        const mix = (x: number, y: number) =>
          T.MathUtils.lerp(x, y, gait.spread);
        wrist.lerp(
          aim.set(
            mix(s * 0.53 + 0.1 * swing * gait.turn, s * 0.89),
            mix(-0.53 + 0.06 * gait.pass * s, 0.23 + 0.23 * s * gait.pass),
            mix(0.04 + 0.32 * swing, 0.13),
          ),
          amount,
        );
        elbow.lerp(
          aim.set(
            s * mix(0.56, 0.67),
            mix(-0.24, 0.1 - 0.28 * s * gait.pass),
            mix(0.09 + 0.16 * swing, 0.1),
          ),
          amount,
        );
        wrist.y += amount * active * 0.4;
      }
      if (pose && k) {
        const arm = i ? pose.right : pose.left;
        elbow.lerp(
          aim.set((arm[0] - 373) / 400, (493 - arm[1]) / 400, 0.18),
          k,
        );
        wrist.lerp(
          aim.set(
            (arm[2] - 373) / 400,
            (493 - arm[3]) / 400,
            gift.visible ? 0.81 : 0.28,
          ),
          k,
        );
      }
      a.bend(elbow, wrist);
    });
  };
}
