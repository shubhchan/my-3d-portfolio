// One browser callback. Apply wheel input, then sample the route, then draw.
// Each subscriber is one-shot and can cancel an upcoming callback in this tick.
type Stage = "input" | "route" | "draw";
const queues = {
  input: new Set<FrameRequestCallback>(),
  route: new Set<FrameRequestCallback>(),
  draw: new Set<FrameRequestCallback>(),
};
let pending: number | undefined;
function tick(now: number) {
  try {
    for (const queue of [queues.input, queues.route, queues.draw]) {
      if (!queue.size) continue;
      for (const task of [...queue]) if (queue.delete(task)) task(now);
    }
  } finally {
    pending = undefined;
    if (queues.draw.size || queues.route.size || queues.input.size)
      pending = requestAnimationFrame(tick);
  }
}
export function requestFrame(
  task: FrameRequestCallback,
  stage: Stage = "draw",
) {
  queues[stage].add(task);
  pending ??= requestAnimationFrame(tick);
  return task;
}
export function cancelFrame(task: FrameRequestCallback | undefined) {
  if (!task) return;
  queues.input.delete(task);
  queues.route.delete(task);
  queues.draw.delete(task);
}
