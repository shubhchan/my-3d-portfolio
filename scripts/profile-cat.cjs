const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
  try {
    for (const mode of ["3d", "2d"]) {
      const p = await b.newPage({ viewport: { width: 1006, height: 519 } });
      p.on("pageerror", console.error);
      p.on("console", (m) => {
        if (m.type() === "warning") console.log(m.text().slice(0, 110));
      });
      await p.addInitScript((m) => localStorage.setItem("cat-mode", m), mode);
      await p.goto("http://127.0.0.1:5173");
      await p.waitForSelector(mode === "3d" ? ".ready" : ".flat-flight", {
        timeout: 6000,
      });
      await p.waitForTimeout(1300);
      console.log(
        mode,
        "hero, down, contact, up. Columns: fps, p95 ms, max ms, long tasks, longest task ms",
        await p.evaluate(async () => {
          const out = [],
            max = document.documentElement.scrollHeight - innerHeight;
          let tasks = [];
          new PerformanceObserver((l) =>
            tasks.push(...l.getEntries().map((e) => Math.round(e.duration))),
          ).observe({ type: "longtask" });
          for (const [start, end, dur] of [
            [0, 0, 1600],
            [0, max, 4500],
            [max, max, 1600],
            [max, 0, 3000],
          ]) {
            tasks = [];
            let a = [],
              t = await new Promise(requestAnimationFrame),
              last = t;
            while (last - t < dur) {
              const now = await new Promise(requestAnimationFrame);
              a.push(now - last);
              last = now;
              if (end !== start)
                scrollTo({
                  top: start + (end - start) * Math.min(1, (now - t) / dur),
                  behavior: "instant",
                });
            }
            a.sort((a, b) => a - b);
            out.push([
              Math.round((1000 * a.length) / (last - t)),
              Math.round(a[Math.floor(a.length * 0.95)]),
              Math.round(a.at(-1)),
              tasks.length,
              Math.max(0, ...tasks),
            ]);
          }
          return out;
        }),
      );
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
