async function check(browser, width, reducedMotion) {
  const { default: assert } = await import("node:assert/strict");
  const page = await browser.newPage({
    viewport: { width, height: 812 },
    reducedMotion,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  try {
    await page.goto(process.env.TEST_URL || "http://127.0.0.1:3000/");
    await page.waitForTimeout(950);
    const sample = async (selector, child, f) => {
      await page.locator(selector).evaluate(
        (e, [c, p]) =>
          scrollBy({
            top:
              e.getBoundingClientRect().top +
              (e.offsetHeight - e.querySelector(c).offsetHeight) * p,
            behavior: "instant",
          }),
        [child, f],
      );
      await page.waitForTimeout(520);
      const stage = await page
        .locator(child)
        .evaluate((el) => ({
          position: getComputedStyle(el).position,
          top: el.getBoundingClientRect().top,
          height: el.offsetHeight,
          screen: innerHeight,
        }));
      if (reducedMotion === "reduce") assert.notEqual(stage.position, "sticky");
      else {
        assert.equal(stage.position, "sticky", child + " must stay pinned");
        assert.ok(
          Math.abs(stage.top) < 2 && stage.height <= stage.screen + 1,
          child + " visible at " + f + ": " + JSON.stringify(stage),
        );
      }
    };
    const poses = [];
    const rail = [];
    for (const fraction of [0, 0.25, 0.5, 0.75, 1, 0]) {
      await sample("#beranda", ".poster", fraction);
      poses.push(
        await page
          .locator(".cup-slot")
          .evaluateAll(
            (els) =>
              els.sort(
                (a, b) =>
                  b.getBoundingClientRect().height -
                  a.getBoundingClientRect().height,
              )[0].dataset.flavor,
          ),
      );
      await sample("#cerita", ".story-stage", fraction);
      rail.push(await page.locator(".album").evaluate((e) => e.scrollLeft));
    }
    console.log(width, poses, rail);
    assert.equal(poses[0], poses[5]);
    assert.equal(new Set(poses).size, reducedMotion === "reduce" ? 1 : 5);
    if (reducedMotion === "reduce") assert.ok(rail.every((x) => x === 0));
    else
      assert.ok(rail.slice(1, 5).every((x, i) => x > rail[i]) && rail[5] < 2);
    const steps = [];
    for (const fraction of [0.12, 0.4, 0.5, 0.78, 0.9, 0.5, 0.12]) {
      await page.locator(".brew").evaluate((el, f) => {
        const r = el.getBoundingClientRect();
        scrollBy({
          top: r.top - innerHeight + (r.height + innerHeight) * f,
          behavior: "instant",
        });
      }, fraction);
      await page.waitForTimeout(530);
      steps.push(
        await page.evaluate(() => {
          const style = (s) => getComputedStyle(document.querySelector(s));
          const m = new DOMMatrixReadOnly(
            style(".photo").transform === "none"
              ? undefined
              : style(".photo").transform,
          );
          return {
            overflow: document.documentElement.scrollWidth - innerWidth,
            angle: Math.round((Math.atan2(m.b, m.a) * 180) / Math.PI),
            scale: +Math.hypot(m.a, m.b).toFixed(2),
            copy: Number(style(".prose p").opacity),
            heading:
              style(".prose h2").opacity * style(".prose h2 > span").opacity,
          };
        }),
      );
    }
    console.log(
      width,
      reducedMotion,
      "max overflow:",
      Math.max(...steps.map((s) => s.overflow)),
      "min text opacity:",
      Math.min(...steps.map((s) => Math.min(s.copy, s.heading))),
      "angles:",
      steps.map((s) => s.angle).join(","),
    );
    assert.ok(
      steps.every((s) => s.overflow === 0),
      "roastery must fit",
    );
    assert.ok(
      steps.every((s) => s.copy >= 0.8 && s.heading >= 0.7),
      "text contrast during scrub",
    );
    if (reducedMotion === "reduce")
      assert.ok(steps.every((s) => s.angle === 0 && s.scale === 1));
    else {
      assert.ok(
        steps[0].angle < -5 && steps[2].angle === 0 && steps[4].angle > 5,
        "enter, center, leave",
      );
      assert.equal(steps[2].scale, 1);
      assert.equal(
        steps[0].angle,
        steps.at(-1).angle,
        "reverse after filtering",
      );
    }
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
}
(async () => {
  const { chromium } = await import("playwright-core");
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const results = await Promise.allSettled(
      [
        [320, "reduce"],
        [320, "no-preference"],
        [390, "no-preference"],
        [1440, "no-preference"],
      ].map(([w, m]) => check(browser, w, m)),
    );
    for (const result of results)
      if (result.status === "rejected") {
        console.error(result.reason);
        process.exitCode = 1;
      }
  } finally {
    await browser.close();
  }
})();
