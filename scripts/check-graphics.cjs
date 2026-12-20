// Run with Playwright available and Vite serving the portfolio.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = process.env.CAT_URL || "http://localhost:5173/";
async function verify(disabled) {
  const browser = await chromium.launch({
    channel: process.env.CAT_BROWSER,
    args: disabled ? ["--disable-webgl"] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    page.setDefaultTimeout(60000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (msg) => {
      if (msg.text().includes("3D shader error")) errors.push(msg.text());
    });
    await page.addInitScript(() => localStorage.setItem("cat-mode", "2d"));
    await page.goto(url);
    const retry = page.getByRole("button", { name: "Retry 3D" });
    const mesh = page.locator(".tunnel .ready canvas");
    if (disabled) {
      await retry.waitFor();
      assert.equal(await mesh.count(), 0);
    } else {
      await mesh.waitFor();
      console.log("3D loaded with legacy preference");
      await mesh.evaluate((canvas) =>
        canvas.getContext("webgl2").getExtension("WEBGL_lose_context").loseContext(),
      );
      await retry.click();
      await mesh.waitFor();
      console.log("3D restored");
      await page.evaluate(() => document.getElementById("about")
        .scrollIntoView({ behavior: "instant" }));
      await page.waitForSelector("#about .ready canvas");
      await page.getByRole("button", {name: "About cat controls"}).click();
      await page.getByLabel("Reading gesture").selectOption("Present");
      await page.getByLabel("Reading expression").selectOption("Smile");
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await mesh.waitFor();
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.waitForFunction(() => document.querySelector(".tunnel .ready canvas")?.getContext("2d"));
      console.log("Handoff and reduced motion passed");
      await page.goto(url + "?studio");
      await page.waitForSelector(".viewport .ready canvas");
      assert.ok(await page.locator(".viewport canvas").evaluate((c) => !!c.getContext("webgl2")));
    }
    assert.equal(await page.locator(".mascot, .flat-flight, .cat-mode").count(), 0);
    assert.deepEqual(errors, []);
    console.log(disabled ? "Blocked WebGL handled" : "3D studio passed");
  } finally {
    await browser.close();
  }
}
verify(true).then(() => verify(false)).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
