// Screen coordinates are positive downward. The WebGL rig flips the result.
export function gestureAim(event: Event, surface: Element, hero: boolean) {
  const hit = (event.target as Element).closest(
    'summary,.drawing,.demo-links a,a[href^="mailto:"],.rotate',
  );
  if (!hit || (hero && event.type !== "click")) return;
  if (
    event.type === "pointerover" &&
    hit.contains((event as PointerEvent).relatedTarget as Node | null)
  )
    return;
  const r = hit.getBoundingClientRect(),
    area = surface.getBoundingClientRect();
  return Math.max(
    -1,
    Math.min(
      1,
      ((r.top + r.height / 2 - area.top - area.height / 2) * 2.35) /
        area.height,
    ),
  );
}
export function flightYaw(angle: number, scroll: number, clock: number) {
  return -0.28 + angle - scroll * 2 + 0.065 * Math.sin(clock * 0.91);
}
export function armSwing(side: number, wind: number, clock: number) {
  return (side ? 1 : -1) * (0.07 * Math.sin(clock * 2 + side) - wind * 0.14);
}
