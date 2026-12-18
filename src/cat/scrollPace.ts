import { requestFrame, cancelFrame } from "./frames";
// Bound the outstanding distance as well as speed. A long flick shouldn't keep
// moving the page after the user stops, reverses direction or selects a link.
export function paceScrolling(reduced: MediaQueryList, speed: () => number) {
  let frame: FrameRequestCallback | undefined,
    last = 0,
    goal = 0,
    position = 0,
    touch: Touch | undefined;
  function cancel() {
    cancelFrame(frame);
    frame = undefined;
    touch = undefined;
  }
  function advance(now: number) {
    frame = undefined;
    if (reduced.matches) return;
    const dt = Math.min(0.04, Math.max(0, (now - last) / 1000));
    last = now;
    const gap = goal - position;
    const delta =
      Math.sign(gap) *
      Math.min(speed() * dt, Math.abs(gap) * (1 - Math.exp(-19 * dt)));
    if (Math.abs(gap) < 2) {
      window.scrollTo({ top: goal, behavior: "instant" });
      return;
    }
    position += delta;
    window.scrollTo({ top: position, behavior: "instant" });
    if (
      (gap > 0 &&
        scrollY + innerHeight >= document.documentElement.scrollHeight - 1) ||
      (gap < 0 && scrollY <= 0)
    )
      return;
    frame = requestFrame(advance, "input");
  }
  function move(dy: number) {
    if (!frame || (goal - scrollY) * dy < 0) position = goal = scrollY;
    const buffer = Math.min(innerHeight * 0.46, speed() * 0.52);
    goal = Math.min(scrollY + buffer, Math.max(scrollY - buffer, goal + dy));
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
  function start(e: TouchEvent) {
    cancel();
    if (
      e.touches.length === 1 &&
      !(e.target as Element).closest("input,textarea,select")
    )
      touch = e.touches[0];
  }
  function drag(e: TouchEvent) {
    if (
      !touch ||
      reduced.matches ||
      e.touches.length !== 1 ||
      !e.cancelable ||
      e.defaultPrevented
    )
      return;
    const next = e.touches[0];
    const dy = touch.clientY - next.clientY;
    const dx = touch.clientX - next.clientX;
    touch = next;
    if (Math.abs(dx) >= Math.abs(dy)) return;
    e.preventDefault();
    move(dy);
  }
  const events = new AbortController();
  const signal = events.signal;
  window.addEventListener("wheel", wheel, { passive: false, signal });
  window.addEventListener("touchstart", start, { passive: true, signal });
  window.addEventListener("touchmove", drag, { passive: false, signal });
  for (const name of ["keydown", "pointerdown", "touchcancel", "blur"])
    window.addEventListener(name, cancel, { signal });
  return () => {
    events.abort();
    cancel();
  };
}
