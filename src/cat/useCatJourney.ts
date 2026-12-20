import { setCatOwner } from "./visibility";
import { requestFrame, cancelFrame } from "./frames";
import { paceScrolling } from "./scrollPace";
import { journeys, journeyPose } from "./stride";
import { useLayoutEffect } from "react";

const smooth = (t: number) => {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Measure the stationary controls, never the moving artwork. Sticky positioning
// and expanded project rows then determine the route in either scroll direction.
export function useCatJourney(paused: boolean) {
  useLayoutEffect(() => {
    const stops = Array.from(
      document.querySelectorAll<HTMLElement>("#hero figure, .station .drawing"),
    );
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const routes = Array.from(
      document.querySelectorAll<SVGSVGElement>(".cat-route"),
      (trail, index) => ({
        trail,
        line: trail.querySelector<SVGPathElement>(".route-line")!,
        ink: trail.querySelector<SVGPathElement>(".route-progress")!,
        section: stops[index + 1].closest("section")!,
        height: 0,
        inset: 0,
        bottom: 0,
        landingY: 0,
        bridge: 0,
        offset: -1,
        length: 0,
        travelLength: 0,
      }),
    );
    let frame: FrameRequestCallback | undefined,
      progress = 0,
      backward = 0,
      last = 0;
    let speed = innerHeight;
    let layoutChanged = true;
    const release = paused
      ? undefined
      : paceScrolling(reduced, () => speed, schedule);
    function reset() {
      last = 0;
      for (const route of routes) {
        route.trail.setAttribute("data-paused", "");
        route.offset = -1;
        route.ink.style.strokeDashoffset = "1";
      }
      for (const stop of stops) {
        stop.style.removeProperty("--air-strength");
        journeys.delete(stop);
        delete stop.dataset.journey;
        setCatOwner(stop, true);
        for (const key of ["x", "y", "scale", "alpha", "bank"])
          stop.style.removeProperty("--travel-" + key);
      }
    }
    function update(now: number) {
      frame = undefined;
      if (paused || reduced.matches) return reset();
      const w = document.documentElement.clientWidth,
        h = innerHeight;
      const phone = w <= 920;
      const points = stops.map((stop, i) => {
        const r = stop.getBoundingClientRect();
        return {
          x: r.left + r.width / 2,
          y: r.top + r.height / 2,
          size: r.height,
          leave:
            i === 0
              ? Math.min(
                  h * (phone ? 0.67 : 0.44),
                  r.height / 2 + r.top + scrollY - 8,
                )
              : phone
                ? Math.min(h * 0.38, r.height / 2 + 56)
                : Math.min(
                    h * 0.44,
                    r.height / 2 + Math.min(110, h * 0.12) - 4,
                  ),
        };
      });
      // Short windows can reach the bottom before Contact reaches the usual landing line.
      const remaining = Math.max(
        0,
        document.documentElement.scrollHeight - h - scrollY,
      );
      const landing = (index: number) =>
        index === points.length - 1
          ? Math.max(h * 0.62, points[index].y - remaining)
          : h * 0.62;
      let i = 0;
      while (i < points.length - 1 && points[i + 1].y <= landing(i + 1)) i++;
      const distance = points[i].leave - points[i].y;
      const until = points[i + 1] ? points[i + 1].y - landing(i + 1) : 0;
      // Pace the open part of each path independently of long text on phones.
      speed = Math.min(1050, Math.max(640, h * 1.12));
      if (until > 0 && distance > -60)
        speed = Math.min(
          speed,
          Math.max(
            i < 2 ? 165 : 260,
            (until + Math.max(0, distance)) / [2.8, 3.2, 2.6][i % 3],
          ),
        );
      const moving = until > 0 && distance > 0;
      // On phones the project list and biography precede the open stage.
      // Reserve most of the performance for the space after that text.
      const run = distance + until;
      const approach =
        phone && i > 0 && moving
          ? Math.max(0, run - routes[i].height - h * 0.26)
          : 0;
      if (approach && distance >= approach)
        speed = Math.min(speed, (run - approach) / 2.3);
      const target = !moving
        ? i
        : approach > 0
          ? i +
            (distance < approach
              ? (0.18 * distance) / approach
              : 0.18 + (0.82 * (distance - approach)) / (run - approach))
          : i + distance / run;
      // A short exponential filter softens wheel ticks without detaching the cat from scroll.
      const dt = Math.min(0.06, (now - last) / 1000);
      const previous = progress;
      if (!last || Math.abs(target - progress) > 1) progress = target;
      else progress += (target - progress) * (1 - Math.exp(-dt * 10));
      if (Math.abs(target - progress) < 0.001) progress = target;
      else schedule();
      // Blend over route distance so stopping mid-step freezes both feet.
      backward = Math.max(
        0,
        Math.min(1, backward + (previous - progress) / 0.12),
      );
      last = now;
      i = Math.floor(progress);
      const a = points[i],
        b = points[i + 1];
      const t = progress - i;
      const traveling = t > 0;
      const seams = routes.map(
        (route) => route.trail.getBoundingClientRect().top,
      );
      let k = 0.35 * t + 0.65 * smooth(t);
      if (traveling && phone && i > 0) {
        const start = a.y - seams[i] + 0.37 * a.size;
        const span = b.y - a.y + 0.37 * (b.size - a.size);
        const split = Math.max(0, -start / span);
        k =
          t < 0.18
            ? (split * t) / 0.18
            : split + ((1 - split) * (t - 0.18)) / 0.82;
      }
      // Only rebuild curves after layout changes. Sample the cat before SVG
      // writes so getPointAtLength never flushes the current frame's paint edits.
      if (layoutChanged) {
        layoutChanged = false;
        const controls = stops.map((stop, j) =>
          j === 0 ? 0 : stop.parentElement!.offsetHeight - points[j].size,
        );
        routes.forEach((route, j) => {
          const start = points[j],
            end = points[j + 1];
          const sx = start.x,
            ex = end.x;
          // Sticky stations leave from their section's bottom and land at its top.
          const sy =
            phone || j === 0
              ? start.y - seams[j] + 0.37 * start.size
              : -routes[j - 1].bottom - controls[j] - 0.13 * start.size;
          const ey =
            phone || j === routes.length - 1
              ? end.y - seams[j] + 0.37 * end.size
              : route.height + route.inset + 0.87 * end.size;
          const right = w * 0.948;
          let d = `M${sx} ${sy} `;
          if (phone && j > 0) {
            const bend = route.height * 0.3;
            d += `C${right} ${sy} ${right} ${sy + 24} ${right} ${sy + 110} V-72`;
            d += `C${right} 0 ${ex} ${bend} ${ex} ${ey}`;
          } else {
            const dy = ey - sy;
            const c1y = sy + dy * 0.48;
            const c2y = sy + dy * 0.52;
            const offset = phone ? w * 0.32 : 0;
            const lead = phone ? 0 : (ex - sx) * 0.14;
            d += `C${sx + offset - lead} ${c1y} ${ex + offset + lead} ${c2y} ${ex} ${ey}`;
          }
          // Continue down the sticky column until the next curve starts.
          // The cat already travels this distance with CSS sticky positioning.
          const exitY = phone || j === routes.length - 1
            ? ey
            : seams[j + 1] - seams[j] - route.bottom - controls[j + 1] - 0.13 * end.size;
          const bridge = Math.max(0, exitY - ey);
          const path = bridge ? d + " V" + exitY : d;
          route.landingY = ey;
          route.bridge = bridge;
          route.line.setAttribute("d", path);
          route.ink.setAttribute("d", path);
          route.length = route.line.getTotalLength();
          route.travelLength = route.length - bridge;
        });
      }
      const route = routes[i];
      const at = traveling
        ? route.line.getPointAtLength(route.travelLength * k)
        : null;
      routes.forEach((route, j) => {
        const { bridge, landingY: ey } = route;
        const end = points[j + 1];
        const endY = end.y - seams[j];
        const pinned = Math.min(bridge, Math.max(0, endY + 0.37 * end.size - ey));
        const drawn = i < j ? 0 : i === j
          ? route.travelLength * k
          : route.travelLength + pinned;
        const offset = 1 - drawn / route.length;
        if (offset !== route.offset) {
          route.offset = offset;
          route.ink.style.strokeDashoffset = String(offset);
        }
      });
      const arc = 4 * k * (1 - k);
      // On long stretches park a small companion in the margin, clear of text.
      const edge =
        traveling && phone && i > 0
          ? smooth(t / 0.14) * (1 - smooth((t - 0.22) / 0.22))
          : 0;
      const size = mix(
        mix(a.size, b?.size ?? a.size, k) * (1 - 0.28 * arc),
        i === 1 ? Math.min(78, w * 0.16) : Math.min(132, w * 0.24),
        edge,
      );
      const x = at ? at.x : a.x;
      const y = at ? seams[i] + at.y - 0.37 * size : a.y;
      // Both stations sample the same pose before the midpoint handoff.
      const pose = traveling ? journeyPose(i, k, smooth(backward)) : undefined;
      const active = t < 0.5 ? i : i + 1;
      stops.forEach((stop, j) => {
        const paired =
          traveling && ((j === i && t < 0.56) || (j === i + 1 && t > 0.44));
        const status = paired ? "moving" : j === active ? "home" : "away";
        if (stop.dataset.journey !== status) stop.dataset.journey = status;
        setCatOwner(stop, j === active);
        if (!paired || !pose) {
          journeys.delete(stop);
          return;
        }
        journeys.set(stop, pose);
        const p = points[j];
        if (j === 0)
          stop.style.setProperty("--air-strength", String(1 - pose.weight));
        stop.style.setProperty("--travel-x", x - p.x + "px");
        stop.style.setProperty("--travel-y", y - p.y + "px");
        stop.style.setProperty("--travel-scale", String(size / p.size));
        stop.style.setProperty("--travel-alpha", j === active ? "1" : "0");
        stop.style.setProperty(
          "--travel-bank",
          Math.sign(b.x - a.x) * arc * (i === 2 ? 8 : 2) + "deg",
        );
      });
    }
    function schedule() {
      if (!frame) frame = requestFrame(update, "route");
    }
    function measure() {
      layoutChanged = true;
      for (const route of routes) {
        route.trail.toggleAttribute("data-paused", paused || reduced.matches);
        const style = getComputedStyle(route.section);
        route.height = route.trail.getBoundingClientRect().height;
        route.inset = route.section.clientTop + parseFloat(style.paddingTop);
        route.bottom = parseFloat(style.paddingBottom);
      }
      schedule();
    }
    const resize = new ResizeObserver(measure);
    document
      .querySelectorAll("#hero,section,.station,.drawing,.cat-route,#hero figure")
      .forEach((el) => resize.observe(el));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", measure);
    measure();
    return () => {
      release?.();
      cancelFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", measure);
      reset();
    };
  }, [paused]);
}
