import { requestFrame, cancelFrame } from "./frames";
// Bound the outstanding distance as well as speed. A long flick shouldn't keep
// moving the page after the user stops, reverses direction or selects a link.
export function paceScrolling(
  reduced: MediaQueryList,
  speed: () => number,
  schedule: () => void,
) {
  let frame: FrameRequestCallback | undefined,
    last = 0,
    goal = 0,
    position = 0,
    velocity = 0;
  function cancel() {
    cancelFrame(frame);
    frame = undefined;
    velocity = 0;
  }
  function advance(now: number) {
    frame = undefined;
    if (reduced.matches) return;
    // Ease into speed changes and limit catch-up after a late frame.
    const dt = Math.min(0.025, Math.max(0, (now - last) / 1000));
    last = now;
    const gap = goal - position;
    const target = Math.sign(gap) * Math.min(speed(), Math.abs(gap) * 13);
    velocity += (target - velocity) * (1 - Math.exp(-36 * dt));
    const step = velocity * dt;
    const done = Math.abs(gap) < 0.65 || Math.abs(step) >= Math.abs(gap);
    position = done ? goal : position + step;
    window.scrollTo({ top: position, behavior: "instant" });
    schedule();
    if (done) {
      velocity = 0;
      return;
    }
    frame = requestFrame(advance, "input");
  }
  function move(dy: number) {
    if (!frame || (goal - position) * dy < 0) {
      position = goal = scrollY;
      velocity = 0;
    }
    const buffer = Math.min(innerHeight * 0.46, speed() * 0.52);
    const limit = document.documentElement.scrollHeight - innerHeight;
    goal = Math.max(
      0,
      Math.min(limit, scrollY + buffer, Math.max(scrollY - buffer, goal + dy)),
    );
    if (!frame) {
      last = performance.now();
      frame = requestFrame(advance, "input");
    }
  }
  function wheel(e: WheelEvent) {
    if (
      reduced.matches ||
      !e.cancelable ||
      e.defaultPrevented ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      Math.abs(e.deltaX) >= Math.abs(e.deltaY)
    )
      return;
    const units = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
    e.preventDefault();
    move(e.deltaY * units);
  }
  const events = new AbortController();
  const signal = events.signal;
  window.addEventListener("wheel", wheel, { passive: false, signal });
  // Leave touch scrolling and momentum to the browser compositor.
  window.addEventListener("touchstart", cancel, { passive: true, signal });
  for (const name of ["keydown", "pointerdown", "touchcancel", "blur"])
    window.addEventListener(name, cancel, { signal });
  return () => {
    events.abort();
    cancel();
  };
}
