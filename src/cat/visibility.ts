// Notify the drawing stage before the current animation frame reaches paint.
export function setCatOwner(stop: HTMLElement, enabled: boolean) {
  if (stop.hasAttribute("data-cat-hidden") === enabled) {
    stop.toggleAttribute("data-cat-hidden", !enabled);
    stop.dispatchEvent(new Event("catownership"));
  }
}
// A station can intersect the viewport while another station owns the cat.
export function watchCat(
  surface: Element,
  stop: Element,
  change: (active: boolean) => void,
) {
  let visible = false,
    active = false;
  function sync() {
    const next =
      (visible || stop.getAttribute("data-journey") === "moving") &&
      !document.hidden &&
      !stop.hasAttribute("data-cat-hidden");
    if (active === next) return;
    active = next;
    change(active);
  }
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  stop.addEventListener("catownership", sync);
  intersection.observe(surface);
  document.addEventListener("visibilitychange", sync);
  return () => {
    document.removeEventListener("visibilitychange", sync);
    intersection.disconnect();
    stop.removeEventListener("catownership", sync);
    change(false);
  };
}
