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
      visible && !document.hidden && !stop.hasAttribute("data-cat-hidden");
    if (active === next) return;
    active = next;
    change(active);
  }
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const ownership = new MutationObserver(sync);
  ownership.observe(stop, {
    attributes: true,
    attributeFilter: ["data-cat-hidden"],
  });
  intersection.observe(surface);
  document.addEventListener("visibilitychange", sync);
  return () => {
    document.removeEventListener("visibilitychange", sync);
    intersection.disconnect();
    ownership.disconnect();
    change(false);
  };
}
