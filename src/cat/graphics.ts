export function isSoftware(gl: WebGL2RenderingContext) {
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name = gl.getParameter(info?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER);
  return /swiftshader|llvmpipe|softpipe|software rasterizer|microsoft basic render|lavapipe|software renderer|warp rasterizer/i.test(
    name,
  );
}

// Measure display cadence from multiple fast frames, never a single short
// interval. Lower resolution quickly and recover slowly to avoid oscillation.
export function frameBudget() {
  const scales = [1, 0.84, 0.7, 0.58];
  let tier = 0,
    elapsed = 0,
    frames = 0,
    fast = 0,
    highRefresh = false,
    healthy = 0;
  function resetWindow() {
    elapsed = frames = fast = 0;
  }
  return {
    get scale() {
      return scales[tier];
    },
    reset() {
      resetWindow();
      healthy = 0;
    },
    sample(ms: number) {
      if (ms < 3 || !Number.isFinite(ms)) return;
      elapsed += Math.min(ms, 100);
      frames++;
      if (ms < 11) fast++;
      if (elapsed < 650 || frames < 10) return;
      if (fast >= 8) highRefresh = true;
      const average = elapsed / frames;
      resetWindow();
      const target = highRefresh ? 1000 / 120 : 1000 / 60;
      if (average > target * 1.28 && tier < scales.length - 1) {
        tier++;
        healthy = 0;
        return "resize";
      }
      if (average < target * 1.07 && tier > 0) {
        if (++healthy >= 6) {
          tier--;
          healthy = 0;
          return "resize";
        }
      } else healthy = 0;
    },
  };
}

export function takeContext() {
  const context = document.createElement("canvas").getContext("webgl2", {
    alpha: true,
    antialias: true,
  });
  if (!context) return;
  if (isSoftware(context)) {
    // Forced software 3D is substantially faster supersampled than with MSAA.
    const alternate = document.createElement("canvas").getContext("webgl2", {
      alpha: true,
      antialias: false,
    });
    if (!alternate) return context;
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return alternate;
  }
  return context;
}

// Keep one backing pixel per CSS pixel even on slow frames. Only spend
// additional samples on high-density displays, within the canvas budget.
export function renderDensity(
  w: number,
  h: number,
  dpr: number,
  quality: number,
  multisampled = true,
) {
  const limit = Math.sqrt(2200000 / Math.max(1, w * h));
  const native = Math.min(multisampled ? dpr : Math.max(1.5, dpr), 2, limit);
  return Math.max(1, native * Math.max(0.8, quality));
}
