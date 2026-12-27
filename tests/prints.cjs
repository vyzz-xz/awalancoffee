(async () => {
  const { chromium } = await import("playwright-core");
  const { default: assert } = await import("node:assert/strict");
  const browser = await chromium.launch({ channel: "chrome" });
  const failures = [];
  try {
    for (const [width, height, reduce] of [
      [1440, 900, false],
      [390, 844, false],
      [320, 568, true],
    ]) {
      const page = await browser.newPage({
        viewport: { width, height },
        reducedMotion: reduce ? "reduce" : "no-preference",
      });
      page.on("pageerror", (e) => failures.push(e.message));
      const check = (ok, msg) => {
        if (!ok) failures.push(`${width}: ${msg}`);
      };
      const move = async (y) => {
        await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), y);
        await page.waitForTimeout(520);
      };
      await page.goto(process.env.TEST_URL || "http://127.0.0.1:3000/");
      await page.waitForTimeout(850);
      const coasters = await page
        .locator(".pick .coaster")
        .evaluateAll((els) =>
          els
            .filter(
              (e) =>
                e.clientWidth > 80 &&
                getComputedStyle(e).pointerEvents === "none" &&
                e.closest("[aria-hidden=true]"),
            )
            .map((e) => e.querySelector("pattern")?.innerHTML),
        );
      check(
        new Set(coasters).size === 5,
        "missing distinct non-interactive prints",
      );
      const [start, length] = await page
        .locator(".story")
        .evaluate((e) => [
          e.getBoundingClientRect().top + scrollY,
          e.offsetHeight - e.querySelector(".story-stage").offsetHeight,
        ]);
      const poses = [];
      for (const t of [0, 0.3, 0.6, 1, 0]) {
        await move(start + t * length);
        if (!reduce && t > 0) {
          const [dash, delta] = await page.evaluate(() => {
            const bean = document
              .querySelector(".film-bean")
              ?.getBoundingClientRect();
            const bar = document
              .querySelector(".film-line i")
              .getBoundingClientRect();
            return [
              parseFloat(
                getComputedStyle(document.querySelector(".jam .thread"))
                  .strokeDashoffset,
              ),
              bean
                ? Math.abs(bean.left + bean.width / 2 - bar.right)
                : Infinity,
            ];
          });
          check(
            Math.abs(dash - Math.max(0, 0.84 - t)) < 0.02,
            `steam jumps at ${t}`,
          );
          check(delta < 2, "bean not tracking album");
        }
        poses.push(
          await page.evaluate(() => {
            const art = document.querySelector(".story-garden");
            return art &&
              art.clientWidth > 0 &&
              getComputedStyle(art).pointerEvents === "none"
              ? Math.round(art.getBoundingClientRect().left)
              : null;
          }),
        );
      }
      check(
        poses[0] !== null &&
          poses[0] === poses[4] &&
          (reduce ? poses[0] === poses[1] : poses[0] !== poses[1]),
        "missing or irreversible story art",
      );
      const [end, foot] = await page.evaluate(() => [
        document.documentElement.scrollHeight - innerHeight,
        document.querySelector("footer").offsetHeight,
      ]);
      const lifts = [];
      for (const t of [0.25, 0.55, 1, 0.25, 1]) {
        await move(end - (1 - t) * foot);
        lifts.push(
          await page
            .locator(".footer-paper")
            .evaluate((e) =>
              Math.round(
                e.getBoundingClientRect().top -
                  e.parentElement.getBoundingClientRect().top -
                  parseFloat(getComputedStyle(e.parentElement).paddingTop),
              ),
            ),
        );
        check(
          await page.evaluate(
            (end) =>
              document.documentElement.scrollWidth === innerWidth &&
              Math.abs(
                document.documentElement.scrollHeight - innerHeight - end,
              ) < 2,
            end,
          ),
          "page size changed",
        );
      }
      check(
        Math.abs(lifts[2]) <= 1 &&
          Math.abs(lifts[0] - lifts[3]) <= 1 &&
          (reduce
            ? lifts.every((x) => Math.abs(x) <= 1)
            : lifts[0] > lifts[1] && lifts[1] > 1),
        "paper fails to rise or reset",
      );
      check(
        await page.locator("footer a").evaluateAll((nodes) =>
          nodes.every((e) => {
            const r = e.getBoundingClientRect();
            return e.contains(
              document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2),
            );
          }),
        ),
        "covered footer link",
      );
      console.log(width, "art x", poses, "paper y", lifts);
      await page.close();
    }
    assert.deepEqual(failures, []);
  } finally {
    await browser.close();
  }
})();
