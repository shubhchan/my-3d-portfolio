import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const url = process.argv[2] || 'http://localhost:4173/'
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ['--enable-unsafe-swiftshader'],
})
try {
  for (const viewport of [
    { width: 1280, height: 720 },
    { width: 360, height: 800 },
  ]) {
    const page = await browser.newPage({ viewport })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url())
    })
    await page.goto(url)
    await page.waitForSelector('.live canvas')
    await page.evaluate(() => document.fonts.ready)
    const result = await page.evaluate(async () => {
      const tick = () =>
        new Promise((resolve) => requestAnimationFrame(resolve))
      const ids = Array.from(document.querySelectorAll('section'), (s) => s.id)
      const end = document.getElementById('contact').offsetTop
      const steps = (ids.length - 1) * 6
      const seen = []
      let maxDrift = 0
      for (const direction of [1, -1]) {
        for (let j = 0; j <= steps; j++) {
          const position = (direction === 1 ? j : steps - j) / steps
          await tick()
          window.scrollTo(0, Math.round(end * position))
          await tick()
          const progress = Number(
            document.documentElement.style.getPropertyValue('--p'),
          )
          maxDrift = Math.max(
            maxDrift,
            Math.abs(progress * end - window.scrollY),
          )
          const active = document.querySelector('.reading').id
          if (active !== seen.at(-1)) seen.push(active)
        }
      }
      // Tiny reversals straddling the chapter boundary must not replay reveals.
      for (const delta of [-1, 1, -1, 1]) {
        window.scrollTo(0, (end / (ids.length - 1)) * 0.5 + delta)
        await tick()
        if (document.querySelector('.reading').id !== ids[0])
          throw Error('Chapter flickered at boundary')
      }
      return { seen, ids, maxDrift }
    })
    assert.deepEqual(result.seen, [
      ...result.ids,
      ...result.ids.slice(0, -1).reverse(),
    ])
    assert.ok(
      result.maxDrift <= 2,
      'Scroll progress drifted by ' + result.maxDrift + 'px',
    )
    await page.click('#toggle')
    await page.click('#menu a[href="#contact"]')
    await page.waitForFunction(
      () => document.documentElement.style.getPropertyValue('--p') === '1',
    )
    await page.click('nav .switch')
    await page.waitForURL('**/web/#contact')
    // Complete the cross-document transition before testing a direct reload.
    await page.evaluate(async () => {
      await new Promise(resolve => requestAnimationFrame(resolve))
      await document.activeViewTransition?.finished
    })
    await page.reload()
    assert.equal(await page.locator('canvas').count(), 0)
    assert.equal(await page.locator('.classic #contact').count(), 1)
    assert.deepEqual(errors, [])
    console.log(
      viewport.width + 'px',
      result.seen.join(' → '),
      'max drift',
      result.maxDrift,
      'px',
    )
    await page.close()
  }
} finally {
  await browser.close()
}
