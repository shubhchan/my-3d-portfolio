// Coordinates use the wind tunnel camera's world units, positive y up.
// Split the incoming sheet around the projected body. A longer downstream
// recovery and a travelling ripple model the wake without crossing the cat.
export function airField(
  tilt: number,
  centerX: number,
  centerY: number,
  wind: number,
  time: number,
) {
  const sin = Math.sin(tilt),
    cos = Math.cos(tilt);
  const radius = Math.hypot(0.98 * cos, 0.49 * sin);
  const span = Math.hypot(0.46 * cos, 0.87 * sin);
  const skew = (0.63 * sin * cos) / radius;
  const nose = centerX - Math.hypot(0.405 * cos, 0.755 * sin);
  const pressure = 0.3 + 0.7 * wind * wind;
  const sample = (x: number, h: number) => {
    const side = h < 0 ? -1 : 1;
    const offset = x - centerX + side * skew;
    const level = Math.abs(h);
    // Match the two branches at the upstream shoulder. The narrow inner
    // streamlines turn sharply, while the outer layers deflect more gently.
    const upstream = Math.max(0.42, span - side * skew);
    const width =
      offset < 0
        ? 0.56 * upstream + 0.18 * level
        : span * (1.03 + 0.22 * level);
    const influence = Math.exp(-0.5 * (offset / width) ** 2);
    // Let the innermost filaments approach the windward surface before
    // bending. The outer sheet passes clear of the ears and paws.
    const impact = Math.exp(-12 * (x - nose) ** 2 - 62 * level * level);
    const gap = radius * influence * (1 - 0.82 * impact);
    const downstream = Math.max(0, x - centerX - span);
    const wake =
      downstream *
      (0.025 + 0.075 * wind) *
      Math.exp(1 - downstream - 1.8 * level) *
      Math.sin(6 * downstream - 4 * time);
    return side * Math.sqrt(h * h + gap * gap) + centerY * influence + wake;
  };
  // Compress tracer spacing just before impact and stretch it past the flanks.
  function tracer(x: number, h: number) {
    const d = x - nose;
    return x - 0.73 * d * Math.exp(-6 * d * d - 4 * h * h);
  }
  return Object.assign(sample, {
    nose,
    pressure,
    tracer,
    radius,
    span,
    skew,
    wind,
    centerX,
    centerY,
  });
}

export function flightTilt(wind: number, scroll: number, clock: number) {
  return 0.22 + scroll * 0.54 + wind * 0.46 + 0.045 * Math.sin(clock * 1.45);
}

export function paintAir(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  let unit = 1,
    quality = 1;
  const resize = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    const ratio = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    unit = Math.min(canvas.height / 2.76, canvas.width / 2.52);
    draw();
  });
  resize.observe(canvas);
  let tilt = 0,
    cx = 0,
    cy = 0,
    wind = 0,
    time = 0;
  function draw() {
    const w = canvas.width,
      h = canvas.height;
    if (!unit || !w || !h) return;
    const flow = airField(tilt, cx, cy, wind, time);
    const day = document.documentElement.dataset.theme === "light";
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.setTransform(unit, 0, 0, -unit, w / 2, h / 2);
    ctx.lineWidth = Math.max(1, unit / 190) / unit;
    const color = day ? "#0b638f" : "#83dcff";
    const pressure = ctx.createLinearGradient(
      flow.nose - 0.52,
      0,
      flow.nose + 0.38,
      0,
    );
    pressure.addColorStop(0, color);
    pressure.addColorStop(0.56, day ? "#bb4808" : "#ffdc85");
    pressure.addColorStop(1, color);
    const limit = Math.min(6, w / (2 * unit));
    // Thin out paired streamlines on slower CPUs, keeping their seeds and
    // positions stable. The character itself always updates at display cadence.
    const segments = 2 * Math.round(48 * quality);
    for (let i = 0; i < 52; i++) {
      const pair = Math.floor(i / 2);
      if (
        pair &&
        Math.floor(pair * quality) === Math.floor((pair - 1) * quality)
      )
        continue;
      const level = (i % 2 ? 1 : -1) * (0.032 + Math.floor(i / 2) * 0.049);
      const seed = (i * 0.618034) % 1;
      const hit = Math.exp(-level * level * 6) * flow.pressure;
      ctx.strokeStyle = Math.abs(level) < 0.33 ? pressure : color;
      ctx.beginPath();
      for (let j = 0; j <= segments; j++) {
        const x = limit * ((2 * j) / segments - 1);
        ctx.lineTo(x, flow(x, level));
      }

      ctx.globalAlpha = 0.08 + 0.13 * seed + 0.36 * hit;
      ctx.stroke();
      const pitch = 1.9 + seed * 0.65;
      const phase = (time * (1 + seed * 0.5) + seed * 8) % pitch;
      ctx.globalAlpha = Math.min(1, 0.32 + 0.29 * seed + 0.36 * hit);
      ctx.lineWidth = (1.1 + hit) * Math.max(1 / unit, 1 / 190);
      ctx.beginPath();
      for (
        let x = phase - Math.ceil(limit / pitch) * pitch;
        x < limit;
        x += pitch
      ) {
        for (let j = 0; j <= 6; j++) {
          const px = flow.tracer(x + j * (0.024 + seed * 0.034), level);
          const py = flow(px, level);
          if (j) ctx.lineTo(px, py);
          else ctx.moveTo(px, py);
        }
      }
      ctx.stroke();
      ctx.lineWidth = Math.max(1 / unit, 1 / 190);
    }
  }
  return {
    render(
      angle: number,
      x: number,
      y: number,
      speed: number,
      clock: number,
      scale = quality,
    ) {
      quality = scale;
      tilt = angle;
      cx = x;
      cy = y;
      wind = speed;
      time = clock;
      draw();
    },
    dispose: () => resize.disconnect(),
  };
}
