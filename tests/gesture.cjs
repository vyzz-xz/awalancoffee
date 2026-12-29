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
      assert.equal(
        await l(
          "header .today, header .motion-toggle, header .go, .hero button,.flavour",
        ).count(),
        0,
      );
      assert.equal(await l("header .wordmark").innerText(), "");
      assert.equal(
        await l("header .contact").getAttribute("href"),
        "https://www.instagram.com/awalan.coffee/",
      );
      assert.equal(await l("#menu .pick").count(), 5);
      assert.equal(await l(".row:visible").count(), 0);
      await p.mouse.wheel(0, 240);
      await wait(510);
      assert.equal(await l("header").getAttribute("data-dock"), "false");
      if (width < 900) {
        await click(".toggle");
        await p.keyboard.press("Escape");
        assert.equal(await l(".toggle").getAttribute("aria-expanded"), "false");
        await click(".toggle");
      }
      await click('header nav [href="#menu"]');
      await wait(980);
      assert.equal(await l("header").getAttribute("data-dock"), "true");
      assert.equal(await l("nav [aria-current]").innerText(), "Menu");
      await l(".pick").first().tap();
      assert.ok(await l(".order").isVisible());
      await p.keyboard.press("Escape");
      await click(".full-menu");
      if (width <= 760) {
        assert.ok(await l(".list-panel").isVisible());
        await click('[data-tab="0"]');
      }
      await l(".board img").evaluate((e) => e.decode());
      assert.equal(
        await l(".board img").getAttribute("src"),
        "/menu-minuman.png",
      );
      await click('[data-tab="1"]');
      await l(".board img").evaluate((e) => e.decode());
      assert.equal(
        await l(".board img").getAttribute("src"),
        "/menu-makanan.png",
      );
      await click(".board");
      assert.equal(await l(".board").getAttribute("aria-pressed"), "true");
      await click('[data-tab="2"]');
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
      // Let the list move under the stationary cursor before confirming.
      await p.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      assert.equal(
        await picker.getAttribute("aria-activedescendant"),
        "option-0",
      );
      await p.keyboard.press("Enter");
      assert.equal(await l(".row").count(), 45);
      await p.keyboard.press("Escape");
      await wait(300);
      assert.equal(await l("dialog[open]").count(), 0);
      console.log(width, "menu, keyboard, touch, nav OK");
      const go = async (s) => {
        await l(s).evaluate((e) => e.scrollIntoView({ behavior: "instant" }));
        await wait(680);
      };
      await go("#cerita");
      assert.equal(await l("#cerita a, .albums-end").count(), 0);
      await l(".print").first().click();
      await p.keyboard.press("ArrowRight");
      await l(".lightbox img").evaluate((e) => e.decode());
      assert.ok(
        await l(".lightbox img").evaluate((e) => e.naturalWidth >= 1200),
      );
      await p.keyboard.press("Escape");
      await go("#lokasi");
      assert.equal(await l("header nav [aria-current]").innerText(), "Lokasi");
      await go("footer");
      const targets = await l("footer nav a").evaluateAll((links) =>
        links.map((a) => {
          const r = a.getBoundingClientRect();
          return {
            ok: !!document.getElementById(a.hash.slice(1)),
            x: Math.round(r.left + r.width / 2),
            y: Math.round(r.top),
            h: r.height,
          };
        }),
      );
      assert.ok(targets.every((t) => t.ok && t.h >= 44));
      assert.equal(new Set(targets.map((t) => t.x)).size, 2);
      for (const y of new Set(targets.map((t) => t.y)))
        assert.equal(
          targets.filter((t) => t.y === y).length,
          2,
          "unpaired footer link",
        );
      await click('footer nav [href="#menu"]');
      await wait(1200);
      assert.equal(await l("header nav [aria-current]").innerText(), "Menu");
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
