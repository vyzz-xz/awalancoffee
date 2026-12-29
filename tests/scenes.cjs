(async () => {
  const { chromium } = await import("playwright-core"),
    { default: assert } = await import("node:assert/strict");
  const b = await chromium.launch({ channel: "chrome" });
  try {
    await Promise.all(
      [
        [390, 844],
        [1440, 900],
        [1024, 768],
        [1536, 740],
      ].map(async ([width, height]) => {
        const p = await b.newPage({ viewport: { width, height } }),
          l = (s) => p.locator(s),
          wait = (n) => p.waitForTimeout(n);
        p.setDefaultTimeout(10000);
        await p.goto(process.env.TEST_URL || "http://127.0.0.1:3000/");
        await wait(1400);
        for (const [i, id] of [
          [0, "berry"],
          [1, "aren"],
          [2, "fruty"],
          [3, "bericano"],
          [4, "butter"],
          [1, "aren"],
          [0, "berry"],
        ]) {
          await p.evaluate(
            (i) =>
              scrollTo({
                top:
                  (i *
                    (document.querySelector(".hero").offsetHeight -
                      document.querySelector(".poster").offsetHeight)) /
                  4,
                behavior: "instant",
              }),
            i,
          );
          await wait(420);
          const notes = await p.evaluate(() => {
            const a = document
              .querySelector(".actions a")
              .getBoundingClientRect();
            return [...document.querySelectorAll("[data-note]")]
              .filter((e) => getComputedStyle(e).opacity > 0.8)
              .map((e) => {
                const r = e.getBoundingClientRect();
                return [e.dataset.note, r.right < a.left || r.top >= a.bottom];
              });
          });
          assert.deepEqual(
            notes,
            [[id, true]],
            width + " step " + i + JSON.stringify(notes),
          );
        }
        const move = async (s, y) => {
          await l(s).evaluate(
            (e, y) =>
              scrollBy({
                top: e.getBoundingClientRect().top - y,
                behavior: "instant",
              }),
            y,
          );
          await wait(560);
        };
        await move(".story", 0);
        const scale = () =>
          l(".print")
            .first()
            .evaluate((e) => {
              const m = new DOMMatrix(getComputedStyle(e).transform);
              return Math.hypot(m.a, m.b);
            });
        const start = await scale();
        await move(".story", -height * 0.65);
        assert(start > (await scale()));
        await move(".story", 0);
        await l(".print").first().click();
        await wait(450);
        await l('[aria-label="Foto berikutnya"]').click();
        assert.equal(
          await l(".lightbox img").getAttribute("src"),
          "/album/1.webp",
        );
        await l('[aria-label="Foto sebelumnya"]').click();
        assert.equal(
          await l(".lightbox img").getAttribute("src"),
          "/album/0.webp",
        );
        await p.keyboard.press("Escape");
        await move(".bean-journey", height * 0.94);
        const stroke = () =>
          l(".cup-steam").evaluate((e) =>
            parseFloat(getComputedStyle(e).strokeDashoffset),
          );
        assert((await stroke()) > 0.95);
        await move(".bean-journey", height * 0.15);
        assert((await stroke()) < 0.05);
        await move(".bean-journey", height * 0.94);
        assert((await stroke()) > 0.95);
        console.log(width, "hero, album, roast OK");
        await p.close();
      }),
    );
  } finally {
    await b.close();
  }
})();
