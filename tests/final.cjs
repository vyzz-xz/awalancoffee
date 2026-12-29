(async () => {
  const { chromium } = await import("playwright-core");
  const { default: assert } = await import("node:assert/strict");
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    await Promise.all(
      [
        [390, 844],
        [320, 568],
        [667, 320],
        [1440, 900],
      ].map(async ([width, height]) => {
        const p = await browser.newPage({
          viewport: { width, height },
          hasTouch: true,
          reducedMotion: width === 320 ? "reduce" : "no-preference",
        });
        const l = (s) => p.locator(s),
          wait = (t) => p.waitForTimeout(t),
          errors = [];
        p.setDefaultTimeout(12000);
        p.on("pageerror", (e) => errors.push(e.message));
        await p.goto(process.env.TEST_URL || "http://127.0.0.1:3000/");
        await wait(1250);
        await l(".actions a").first().tap();
        await wait(1450);
        const button = l(".full-menu"),
          box = await button.boundingBox();
        console.log(width, "catalog bottom", Math.round(box.y + box.height));
        assert(
          box.y > 50 && box.y + box.height <= height,
          "catalog not reachable after hero CTA",
        );
        const scales = await l(".pick .coaster").evaluateAll((es) =>
          es
            .filter((e) => e.getBoundingClientRect().bottom <= innerHeight)
            .map((e) => {
              const m = new DOMMatrix(getComputedStyle(e).transform);
              return Math.hypot(m.a, m.b);
            }),
        );
        assert(scales.every((s) => s > 0.97));
        await button.tap();
        await wait(420);
        if (width <= 760) {
          assert(await l(".list-panel").isVisible());
          assert.equal(await l(".board").count(), 0);
          const row = await l(".row").first().boundingBox();
          assert(row.y + row.height <= height);
          await l("input").fill("dimsum");
          await l(".row").click();
          assert.match(await l(".order").innerText(), /15.000/);
          await p.keyboard.press("Escape");
          await wait(150);
          assert(await l(".row").evaluate((e) => e === document.activeElement));
        }
        await p.keyboard.press("Escape");
        await wait(320);
        assert(await button.evaluate((e) => document.activeElement === e));
        await l(".pick").first().tap();
        await wait(50);
        const active = await l(".order").evaluate((e) =>
          e.getAnimations().some((a) => a instanceof Animation),
        );
        assert.equal(active, width !== 320 && height >= 540);
        await p.keyboard.press("Escape");
        await wait(350);
        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth),
          width,
        );
        assert.deepEqual(errors, []);
        await p.close();
      }),
    );
  } finally {
    await browser.close();
  }
})();
