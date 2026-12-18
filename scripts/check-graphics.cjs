// Run with Playwright available and Vite serving the portfolio.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = "http://127.0.0.1:5173/";
async function verify(disabled) {
  const browser = await chromium.launch({
    args: [disabled ? "--disable-webgl" : "--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
    });
    const errors = [];
    page.setDefaultTimeout(9000);
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.text().includes("Switching to SVG")) errors.push(msg.text());
    });
    await page.goto(url);
    const style = (name) => page.getByRole("button", { name, exact: true });
    const flat = page.locator(".flat-flight [data-bind=body][d]");
    const mesh = page.locator(".tunnel .ready canvas");
    await page.waitForSelector(
      ".flat-flight [data-bind=body][d],.tunnel .ready canvas",
    );
    assert.equal(await style("Auto").getAttribute("aria-pressed"), "true");
    if (disabled) {
      await flat.waitFor();
      const loaded = await page.evaluate(() =>
        performance
          .getEntriesByType("resource")
          .some(
            (r) =>
              r.name.includes("Tunnel.tsx") ||
              r.name.includes("flight-cat") ||
              r.name.includes("/three.js"),
          ),
      );
      assert.equal(loaded, false, "2D loaded WebGL assets");
    }
    console.log(
      "Auto",
      disabled ? "no WebGL" : "WebGL permitted",
      await page.locator(".render-status").innerText(),
    );
    await style("3D").click();
    if (disabled) {
      await page.getByText("WebGL unavailable", { exact: true }).waitFor();
      await flat.waitFor();
    } else {
      await mesh.waitFor();
      await mesh.evaluate((el) =>
        el
          .getContext("webgl2")
          .getExtension("WEBGL_lose_context")
          .loseContext(),
      );
      await flat.waitFor();
      assert.match(
        await page.locator(".render-status").innerText(),
        /Retry 3D/i,
      );
      await style("3D").click();
      await mesh.waitFor();
      await page.waitForTimeout(1700);
      assert.ok(
        await mesh.evaluate(
          (canvas) =>
            canvas.width >= canvas.clientWidth &&
            canvas.height >= canvas.clientHeight,
        ),
        "The hero was upscaled from a smaller drawing buffer",
      );
      await page.evaluate(() =>
        document
          .getElementById("about")
          .scrollIntoView({ behavior: "instant" }),
      );
      await page.waitForSelector("#about .ready canvas");
      await page.getByLabel("Reading gesture").selectOption("Present");
      await page.getByLabel("Reading expression").selectOption("Smile");
      await page.waitForTimeout(600);
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await mesh.waitFor();
    }
    await style("2D").click();
    await flat.waitFor();
    await page.reload();
    await flat.waitFor();
    assert.equal(await style("2D").getAttribute("aria-pressed"), "true");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForTimeout(500);
    const pose = () =>
      page.locator(".flat-flight [data-bind=root]").getAttribute("transform");
    const still = await pose();
    await page.waitForTimeout(350);
    assert.equal(await pose(), still);
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      390,
    );
    assert.deepEqual(errors, []);
    console.log(
      "passed",
      disabled ? "WebGL disabled" : "3D context loss, retry and handoff",
    );
  } finally {
    await browser.close();
  }
}
verify(true)
  .then(() => verify(false))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
