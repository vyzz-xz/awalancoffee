(async () => {
  const { chromium } = await import("playwright-core");
  const { default: assert } = await import("node:assert/strict");
  const b = await chromium.launch({ channel: "chrome" });
  const failures = [];
  try {
    for (const [width, height, reduce] of [
      [1440, 900, false],
      [390, 844, false],
      [320, 568, true],
      [667, 320, false],
    ]) {
      const p = await b.newPage({
        viewport: { width, height },
        hasTouch: width < 761,
        reducedMotion: reduce ? "reduce" : "no-preference",
      });
      p.setDefaultTimeout(4000);
      p.on("pageerror", (e) => failures.push(e.message));
      const check = (condition, label) => {
        if (!condition) failures.push(`${width} ${label}`);
      };
      await p.goto(process.env.TEST_URL || "http://127.0.0.1:3000/");
      await p.waitForTimeout(1350);
      const initial = await p.evaluate(() =>
        [
          ...performance.getEntriesByType("resource"),
          ...performance.getEntriesByType("navigation"),
        ].reduce((s, r) => s + r.transferSize, 0),
      );
      check(initial < 585 * 1024, "cold start exceeds budget");
      check(
        await p.evaluate(
          () =>
            !performance
              .getEntriesByType("resource")
              .some((e) => /\/album\/|\/menu-.*png/.test(e.name)),
        ),
        "premature gallery or menu board request",
      );
      const scroll = async (target, top) => {
        await p.locator(target).evaluate(
          (e, t) =>
            scrollBy({
              top: e.getBoundingClientRect().top - t,
              behavior: "instant",
            }),
          top,
        );
        await p.waitForTimeout(550);
      };
      if (!reduce && height >= 540) {
        const positions = [];
        for (const f of [0.5, 0.08, 0.5, 0.34, 0.26]) {
          await scroll("#menu", height * f);
          check(
            await p.evaluate(() => {
              const h = document.querySelector("#menu h2"),
                hr = h.getBoundingClientRect();
              const labels = [...document.querySelectorAll(".pick strong")].map(
                (el) => el.getBoundingClientRect(),
              );
              const images = [...document.querySelectorAll(".pick img")].map(
                (el) => el.getBoundingClientRect(),
              );
              return images.every(
                (r) =>
                  (parseFloat(getComputedStyle(h).opacity) < 0.05 ||
                    r.top >= hr.bottom - 3) &&
                  labels.every(
                    (l) =>
                      r.right <= l.left ||
                      r.left >= l.right ||
                      r.bottom <= l.top ||
                      r.top >= l.bottom,
                  ),
              );
            }),
            `cup overlaps heading or product label at ${f}`,
          );
          positions.push(
            await p.evaluate(() => {
              const i = document.querySelector(".pick img"),
                r = i.getBoundingClientRect(),
                s = i.closest(".swatch").getBoundingClientRect();
              return Math.round(s.top - r.top);
            }),
          );
        }
        check(
          positions[0] > 25 &&
            Math.abs(positions[1]) < 20 &&
            Math.abs(positions[2] - positions[0]) < 3,
          "cup not travelling to coaster and back " + positions,
        );
      }
      await scroll(".picks", height * 0.31);
      const choice = p.locator(".pick").nth(1);
      await choice.focus();
      await p.keyboard.press("Enter");
      await p.waitForSelector(".order[open]");
      check(
        await p.locator('.order img[src*="berry"]').isVisible(),
        "missing tasting artwork",
      );
      check(
        await p
          .locator(".order")
          .evaluate((e) => e.scrollWidth <= e.clientWidth + 1),
        "detail overflow",
      );
      await p.keyboard.press("Escape");
      check(
        await choice.evaluate((e) => document.activeElement === e),
        "lost product focus",
      );
      await scroll(".album", height * 0.33);
      await p.waitForFunction(
        () => document.querySelector(".shot img").naturalWidth > 300,
      );
      for (const [section, art] of [
        [".roast", ".bean-journey"],
        ["#booth", ".envelope"],
        ["#lokasi", ".loji-map"],
      ]) {
        await scroll(section, 80);
        check(
          await p.locator(art).isVisible(),
          `missing ${section} illustration`,
        );
        check(
          await p.evaluate(
            () => document.documentElement.scrollWidth === innerWidth,
          ),
          "page overflow",
        );
      }
      console.log(width, Math.round(initial / 1024), "KiB");
      await p.close();
    }
    assert.deepEqual(failures, []);
  } finally {
    await b.close();
  }
})();
