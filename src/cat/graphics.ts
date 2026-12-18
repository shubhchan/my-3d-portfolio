export type Preference = "auto" | "2d" | "3d";
export type Fallback = "software" | "unavailable" | "slow" | "lost";

export function preference(): Preference {
  try {
    const stored = localStorage.getItem("cat-mode");
    if (stored === "2d" || stored === "3d") return stored;
  } catch {
    /* Storage is optional. */
  }
  return "auto";
}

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
    healthy = 0,
    slow = 0;
  function resetWindow() {
    elapsed = frames = fast = 0;
  }
  return {
    get scale() {
      return scales[tier];
    },
    reset() {
      resetWindow();
      healthy = slow = 0;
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
        healthy = slow = 0;
        return "resize";
      }
      if (average > 42 && tier === scales.length - 1) {
        if (++slow >= 3) return "fallback";
      } else slow = 0;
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

// Probe only when Auto is actually requested. The first live renderer takes
// ownership of this context, avoiding a second GPU allocation during startup.
let reserved: WebGL2RenderingContext | undefined;
function openContext(automatic: boolean) {
  const context = document.createElement("canvas").getContext("webgl2", {
    alpha: true,
    antialias: true,
    failIfMajorPerformanceCaveat: automatic,
  });
  if (!context) return;
  if (isSoftware(context)) {
    // Forced software 3D is substantially faster supersampled than with MSAA.
    if (!automatic) {
      const alternate = document.createElement("canvas").getContext("webgl2", {
        alpha: true,
        antialias: false,
      });
      if (!alternate) return context;
      context.getExtension("WEBGL_lose_context")?.loseContext();
      return alternate;
    }
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return;
  }
  return context;
}
export function prepareAuto() {
  reserved ??= openContext(true);
  return !!reserved;
}
export function takeContext(automatic: boolean) {
  const context = reserved;
  reserved = undefined;
  if (context && !context.isContextLost()) return context;
  return openContext(automatic);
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
