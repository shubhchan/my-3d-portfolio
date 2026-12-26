import {
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  CatmullRomCurve3,
  TubeGeometry,
  TorusGeometry,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  SRGBColorSpace,
  TextureLoader,
  Vector3,
  RingGeometry,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { studio, floorShadow } from './studio'
import { illustration } from './graphics'

const graphite = 0x465777,
  black = 0x141d32,
  stone = 0xe0e5eb,
  amber = 0xff6529
function finish(g: BufferGeometry, color: number, lit = false) {
  const count = g.getAttribute('position').count
  const rgb = new Float32Array(count * 3)
  const tone = new Color(color)
  for (let i = 0; i < count; i++) tone.toArray(rgb, 3 * i)
  const kind = lit
    ? 3
    : g.type === 'CylinderGeometry'
      ? 2
      : color === black || color === 0xffffff
        ? 0
        : 1
  g.setAttribute(
    'surface',
    new Float32BufferAttribute(new Float32Array(count).fill(kind), 1),
  )
  g.setAttribute('albedo', new Float32BufferAttribute(rgb, 3))
  return g
}
// A thin machined shell needs different radii on its silhouette and edge.
function enclosure(
  width: number,
  height: number,
  depth: number,
  rx: number,
  ry: number,
) {
  const bevel = Math.min(0.047, depth * 0.42)
  const g = new BufferGeometry(),
    points: number[] = [],
    normals: number[] = [],
    indices: number[] = []
  const count = 36
  const section = [-Math.PI / 2, -Math.PI / 4, 0, 0, Math.PI / 4, Math.PI / 2]
  section.forEach((angle, row) => {
    for (let i = 0; i < count; i++) {
      const quadrant = Math.floor(i / 9)
      const theta = ((quadrant + (i % 9) / 8) * Math.PI) / 2
      const x = Math.cos(theta),
        y = Math.sin(theta)
      const inset = bevel * (1 - Math.cos(angle))
      points.push(
        (quadrant === 0 || quadrant === 3 ? 1 : -1) * (width / 2 - rx) +
          x * (rx - inset),
        (quadrant < 2 ? 1 : -1) * (height / 2 - ry) + y * (ry - inset),
        (row < 3 ? -1 : 1) * (depth / 2 - bevel) + Math.sin(angle) * bevel,
      )
      const normal = new Vector3(x / rx, y / ry, 0)
        .normalize()
        .multiplyScalar(Math.cos(angle))
      normals.push(normal.x, normal.y, Math.sin(angle))
      const a = row * count + i,
        b = row * count + ((i + 1) % count)
      if (row > 0) indices.push(a - count, b - count, b, a - count, b, a)
      if (i > 0 && i < count - 1) {
        if (row === 0) indices.push(0, b, a)
        if (row === section.length - 1) indices.push(count * row, a, b)
      }
    }
  })
  g.setAttribute('position', new Float32BufferAttribute(points, 3))
  g.setAttribute('normal', new Float32BufferAttribute(normals, 3))
  g.setIndex(indices)
  return g
}

function module() {
  const parts: BufferGeometry[] = []
  function part(
    g: BufferGeometry,
    x: number,
    y: number,
    z: number,
    c: number,
    lit = false,
  ) {
    finish(g, c, lit)
    parts.push(g.translate(x, y, z))
  }
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
    r = 0.05,
  ) {
    part(
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new BoxGeometry(w, h, d),
      x,
      y,
      z,
      c,
    )
  }
  function assemble() {
    const g = new BufferGeometry()
    for (const attr of ['position', 'normal', 'surface', 'albedo']) {
      const values: number[] = []
      for (const geo of parts) {
        const a = geo.getAttribute(attr)
        for (let i = 0; i < (geo.index?.count ?? a.count); i++) {
          const j = geo.index?.getX(i) ?? i
          if (attr === 'surface') values.push(a.getX(j))
          else values.push(a.getX(j), a.getY(j), a.getZ(j))
        }
      }
      g.setAttribute(
        attr,
        new Float32BufferAttribute(values, attr === 'surface' ? 1 : 3),
      )
    }
    return new Mesh(g, studio())
  }
  return { part, box, assemble }
}
export async function workstation() {
  const screens = await Promise.all(
    [0, 1, 2, 3, 4, 5].map(async (i) => {
      const texture = await new TextureLoader().loadAsync(
        'data:image/svg+xml;charset=utf-8,' +
          encodeURIComponent(
            illustration(i).replace(
              /width="(\d+)" height="(\d+)"/,
              (_, w, h) =>
                'width="' + 2 * Number(w) + '" height="' + 2 * Number(h) + '"',
            ),
          ),
      )
      texture.colorSpace = SRGBColorSpace
      texture.anisotropy = 8
      return texture
    }),
  )
  const world = new Group(),
    desk = new Group(),
    db = new Group()
  const computer = module(),
    base = module(),
    frame = new Group()
  computer.part(
    enclosure(6.32, 4.01, 0.39, 0.53, 0.21),
    0,
    0.83,
    -0.76,
    0x9eb4d0,
  )
  computer.part(enclosure(6.22, 3.89, 0.12, 0.49, 0.19), 0, 0.87, -0.55, black)
  computer.part(
    enclosure(6.04, 3.69, 0.035, 0.39, 0.15),
    0,
    0.87,
    -0.495,
    0x344052,
  )
  computer.part(
    enclosure(5.97, 3.61, 0.022, 0.34, 0.135),
    0,
    0.87,
    -0.478,
    black,
  )
  computer.part(
    enclosure(0.23, 0.05, 0.02, 0.024, 0.024),
    0,
    2.733,
    -0.48,
    0x070c16,
  )
  computer.part(
    new CylinderGeometry(0.019, 0.019, 0.012, 18).rotateX(Math.PI / 2),
    0,
    2.733,
    -0.467,
    0x415780,
  )
  computer.box(-3.163, 1.41, -0.765, 0.044, 0.41, 0.118, 0x7d899e, 0.02)
  computer.box(-3.163, 0.87, -0.765, 0.044, 0.41, 0.118, 0x7d899e, 0.02)
  base.box(0, -1.45, -0.81, 0.89, 1.6, 0.34, 0x627d9f)
  base.box(0, -1.65, -0.63, 0.27, 0.42, 0.026, black, 0.012)
  base.box(0, -1.65, -0.61, 0.21, 0.36, 0.022, 0x2d3b59, 0.01)
  base.box(0, -2.08, -0.8, 1.03, 0.09, 0.47, 0x889bb4, 0.04)
  base.box(0, -2.19, -0.64, 2.48, 0.15, 1.41, 0x97abc7, 0.073)
  base.box(0, -2.28, -0.64, 2.4, 0.06, 1.32, black, 0.02)
  base.box(-0.13, -2.15, 1.45, 4.89, 0.23, 1.75, 0x314569, 0.095)
  base.box(-0.13, -2.04, 1.45, 4.68, 0.05, 1.56, black, 0.022)
  base.box(-0.13, -2.193, 2.324, 4.54, 0.019, 0.015, black, 0.003)
  base.box(1.82, -2.107, 2.33, 0.24, 0.045, 0.017, amber, 0.007)
  for (let i = 0; i < 3; i++)
    base.box(
      -2.21 + i * 0.1,
      -2.107,
      2.33,
      0.047,
      0.038,
      0.015,
      i === 0 ? amber : black,
      0.007,
    )
  const cable = new CatmullRomCurve3(
    [
      [-1.97, -2.14, 0.62],
      [-2.58, -2.2, 0.28],
      [-2.91, -2.21, -0.37],
      [-2.37, -2.22, -1.04],
      [-0.25, -2.19, -1.13],
    ].map(([x, y, z]) => new Vector3(x, y, z)),
  )
  base.part(new TubeGeometry(cable, 42, 0.046, 12), 0, 0, 0, 0x343e54)
  for (let i = 0; i < 10; i++)
    computer.part(
      new BoxGeometry(0.012, 0.173, 0.042),
      3.16,
      -0.74 + i * 0.287,
      -0.75,
      black,
    )
  computer.part(
    new BoxGeometry(0.19, 0.023, 0.016),
    0,
    -0.992,
    -0.479,
    amber,
    true,
  )
  const display = new Mesh(
    new PlaneGeometry(5.91, 3.55),
    new MeshBasicMaterial({ map: screens[0], transparent: true }),
  )

  // One continuous display surface, including the narrow phone chapters.
  const transition = {
    next: { value: screens[1] },
    progress: { value: 0 },
    panelAspect: { value: 5 / 3 },
    fromAspect: { value: 5 / 3 },
    toAspect: { value: 5 / 3 },
  }
  display.material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, transition)
    shader.fragmentShader =
      'uniform sampler2D next; uniform float progress, panelAspect, fromAspect, toAspect; vec2 fitArt(vec2 coord,float ratio){vec2 scale=min(vec2(1.),vec2(panelAspect/ratio,ratio/panelAspect));return (coord-.5)*scale+.5;}\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
    float reveal = smoothstep(-.16,.16,progress*1.32-.16-(1.-vMapUv.y));
    vec2 uv = vMapUv;
    vec4 current=texture2D(map,fitArt(uv,fromAspect));
    vec4 incoming=texture2D(next,fitArt(uv,toAspect));
    diffuseColor*=mix(current,incoming,reveal);
    // Glancing light reflected in the cover glass.
    float sheen=1.-smoothstep(.0,.33,abs(uv.x+.46*uv.y-.49-progress*.13));
    diffuseColor.rgb=diffuseColor.rgb*1.12+vec3(.025,.036,.05)*sheen*uv.y;
  `,
      )
  }
  const shell = computer.assemble()
  shell.position.set(0, -0.83, 0.76)
  display.position.set(0, 0.05, 0.3)
  frame.add(shell, display)
  desk.add(base.assemble())
  const keys = new InstancedMesh(
    new RoundedBoxGeometry(0.304, 0.194, 0.258, 2, 0.033),
    studio(true),
    65,
  )
  let count = 0
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 13; i++) {
      if (j === 4 && i > 3 && i < 10) continue
      const space = j === 4 && i === 3
      keys.setMatrixAt(
        count,
        new Matrix4()
          .makeScale(space ? 7.85 : 1, 1, 1)
          .setPosition(
            (space ? 0 : i - 6) * 0.347 - 0.13,
            -1.941,
            1.45 + (j - 2) * 0.29,
          ),
      )
      keys.setColorAt(
        count++,
        new Color(
          (j === 0 && i === 0) || (j === 2 && i === 12)
            ? amber
            : i === 0 || i === 12 || (j === 4 && !space)
              ? 0x3b5376
              : j === 0
                ? 0x90b2cf
                : 0xf7ead8,
        ),
      )
    }
  keys.count = count
  const caps = keys.geometry.getAttribute('position')
  for (let i = 0; i < caps.count; i++) {
    const taper = 1 - (0.08 * (caps.getY(i) + 0.097)) / 0.194
    caps.setXYZ(i, caps.getX(i) * taper, caps.getY(i), caps.getZ(i) * taper)
  }
  finish(keys.geometry, 0xffffff)

  desk.add(keys)
  const storage = module()
  for (let i = 0; i < 3; i++) {
    const y = i * 0.58
    for (let k = 0; k < 8; k++) {
      const angle = 0.4 + k * 0.057
      const slot = new BoxGeometry(0.018, 0.18, 0.018)
      slot.rotateY(angle)
      storage.part(
        slot,
        Math.sin(angle) * 0.87,
        y,
        Math.cos(angle) * 0.87,
        black,
      )
    }
    for (const offset of [-0.227, 0.225]) {
      const rim = new TorusGeometry(0.859, 0.023, 6, 56)
      rim.rotateX(Math.PI / 2)
      storage.part(rim, 0, y + offset, 0, 0x9eafc3)
    }
    storage.part(
      new CylinderGeometry(0.87, 0.87, 0.49, 64),
      0,
      y,
      0,
      i === 2 ? 0x647ba0 : 0x334569,
    )
    storage.part(
      new CylinderGeometry(0.84, 0.84, 0.06, 64),
      0,
      y - 0.269,
      0,
      amber,
      true,
    )
    storage.part(
      new CylinderGeometry(0.835, 0.835, 0.03, 64),
      0,
      y + 0.253,
      0,
      black,
    )
    storage.box(-0.03, y, 0.865, 0.39, 0.122, 0.031, black, 0.015)
    storage.part(
      new BoxGeometry(0.163, 0.04, 0.018),
      -0.076,
      y,
      0.887,
      amber,
      true,
    )
    storage.part(
      new BoxGeometry(0.038, 0.04, 0.018),
      0.074,
      y,
      0.887,
      0xffdb93,
      true,
    )
    for (let j = 0; j < 3; j++)
      storage.part(
        new BoxGeometry(0.055, 0.016, 0.025),
        -0.345,
        y - 0.047 * j,
        0.799,
        0xb5cde6,
      )
  }
  storage.part(
    new CylinderGeometry(0.775, 0.775, 0.027, 64),
    0,
    1.44,
    0,
    graphite,
  )
  for (const radius of [0.29, 0.35, 0.64, 0.715]) {
    const ring = new RingGeometry(radius, radius + 0.012, 80)
    ring.rotateX(-Math.PI / 2)
    storage.part(ring, 0, 1.46, 0, radius === 0.29 ? amber : 0x9dabb9)
  }
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4
    storage.part(
      new CylinderGeometry(0.035, 0.035, 0.014, 6),
      0.675 * Math.sin(angle),
      1.46,
      0.675 * Math.cos(angle),
      black,
    )
  }
  storage.part(
    new CylinderGeometry(0.225, 0.225, 0.025, 32),
    0,
    1.464,
    0,
    0x9caabc,
  )
  db.add(storage.assemble())
  db.position.set(3.04, -1.92, 1.1)
  const phone = new Group()
  {
    const device = module()
    device.part(enclosure(2.85, 5.61, 0.35, 0.35, 0.35), 0, 0, 0, stone)
    device.part(enclosure(2.76, 5.51, 0.12, 0.31, 0.31), 0, 0, 0.16, black)
    device.box(1.43, 0.88, 0, 0.06, 0.57, 0.1, graphite, 0.03)

    const panel = new Mesh(
      new PlaneGeometry(2.62, 5.24),
      new MeshBasicMaterial({ map: screens[3], transparent: true }),
    )
    panel.position.z = 0.224
    phone.add(device.assemble(), panel)
  }
  const floor = floorShadow()
  world.add(frame, desk, db, phone, floor)
  return { world, floor, frame, desk, db, phone, display, screens, transition }
}
