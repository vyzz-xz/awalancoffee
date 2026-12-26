(async () => {
  const { chromium } = await import("playwright-core");
  const { default: assert } = await import("node:assert/strict");
  const b = await chromium.launch({ channel: "chrome" });
  try {
    for (const width of [390, 1440, 320]) {
      const p = await b.newPage({
        viewport: { width, height: 812 },
        hasTouch: true,
        reducedMotion: width === 320 ? "reduce" : "no-preference",
      });
      p.setDefaultTimeout(4500);
      let errors = [];
      p.on("console", (m) => {
        if (["warning", "error"].includes(m.type()))
          errors.push(m.text().slice(0, 160));
      });
      p.on("pageerror", (e) => errors.push(e.message));
      await p.goto(process.env.TEST_URL || "http://127.0.0.1:3000/");
      await p.waitForTimeout(820);
      const l = (s) => p.locator(s),
        click = (s) => l(s).click(),
        wait = (t) => p.waitForTimeout(t);
      const cdp = await p.context().newCDPSession(p);
      const swipe = async (s) => {
        let { x, y, width: w, height: h } = await l(s).boundingBox();
        for (let i = 0; i <= 7; i++) {
          await cdp.send("Input.dispatchTouchEvent", {
            type: i === 0 ? "touchStart" : i === 7 ? "touchEnd" : "touchMove",
            touchPoints:
              i === 7
                ? []
                : [{ x: x + w * (0.76 - i * 0.078), y: y + h * 0.5 }],
          });
          await wait(22);
        }
        await wait(280);
      };
      await swipe(".swipe");
      assert.match(await l(".flavour").innerText(), /Matcha Berry/);
      await click('[aria-label="Minuman sebelumnya"]');
      assert.match(await l(".flavour").innerText(), /Creamy Butter/);
      const trans = () =>
        l(".place.center").evaluate((e) => getComputedStyle(e).transform);
      const start = await trans();
      await p.evaluate(() =>
        window.scrollTo({ top: 260, behavior: "instant" }),
      );
      await wait(700);
      assert.equal(await l("header").getAttribute("data-dock"), "true");
      assert.equal(start === (await trans()), width === 320);
      console.log(width, "parallax, swipe, dock OK");
      if (width < 900) {
        await click(".toggle");
        await p.keyboard.press("Escape");
        assert.equal(await l(".toggle").getAttribute("aria-expanded"), "false");
        await click(".toggle");
      }
      await click('nav [href="#menu"]');
      await wait(980);
      assert.equal(await l("nav [aria-current]").innerText(), "Menu");
      await l("input").fill("dimsum");
      assert.equal(await l(".row").count(), 1);
      await click(".row");
      assert.match(await l(".order").innerText(), /15.000/);
      await p.keyboard.press("Escape");
      await wait(200);
      assert.ok(await l(".row").evaluate((e) => e === document.activeElement));
      await l("input").fill("zzzz");
      await click(".empty button");
      assert.equal(
        await l('#racik, [href="#racik"], .tools select').count(),
        0,
      );
      const picker = l('[aria-haspopup="listbox"]');
      await picker.click();
      assert.equal(await l("[role=option]").count(), 11);
      await p.keyboard.press("Escape");
      assert.equal(await picker.getAttribute("aria-expanded"), "false");
      await picker.click();
      await l("[role=option]").filter({ hasText: "Dessert" }).click();
      assert.equal(await l(".row").count(), 5);
      await picker.focus();
      await p.keyboard.press("ArrowDown");
      await p.keyboard.press("Home");
      await p.keyboard.press("Enter");
      assert.equal(await l(".row").count(), 45);
      const go = async (s) => {
        await l(s).evaluate((e) => e.scrollIntoView({ behavior: "instant" }));
        await wait(800);
      };
      console.log(width, "filter, keyboard, menu, modal OK");
      await go("#cerita");
      await swipe(".print:nth-child(2)");
      assert.match(await l(".albums-end").innerText(), /02/);
      await click(".print:nth-child(2) button");
      await p.keyboard.press("ArrowRight");
      await wait(450);
      assert.ok(
        await l(".lightbox img").evaluate((e) => e.naturalWidth >= 1200),
      );
      await p.keyboard.press("Escape");
      await go(".roast");
      const pose = () =>
        l(".photo").evaluate((e) => getComputedStyle(e).transform);
      const first = await pose();
      await p.evaluate(() => scrollBy({ top: 300, behavior: "instant" }));
      await wait(550);
      assert.equal(
        first === (await pose()),
        width === 320,
        "roastery scroll motion",
      );
      await go("#lokasi");
      const stripe = () =>
        l(".checker i").evaluate((e) => getComputedStyle(e).transform);
      const initial = await stripe();
      await wait(260);
      assert.equal(initial === (await stripe()), width === 320, "checker loop");
      await click(".motion-toggle");
      await wait(600);
      const paused = await stripe();
      await wait(300);
      assert.equal(
        paused === (await stripe()),
        width !== 320,
        "motion override",
      );
      await click(".motion-toggle");
      await p.evaluate(() =>
        scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
      );
      await wait(980);
      assert.equal(await l("nav [aria-current]").innerText(), "Lokasi");
      assert.equal(
        await l('[href*="tiktok"]').getAttribute("href"),
        "https://www.tiktok.com/@awalan.coffee",
      );
      assert.equal(
        await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
        0,
      );
      assert.deepEqual(errors, []);
      console.log(width, "album, footer OK");
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
