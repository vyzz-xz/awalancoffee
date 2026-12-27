(async () => {
  const { chromium } = await import("playwright-core");
  const assert = await import("node:assert/strict");
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({ reducedMotion: "no-preference" });
    const failures = [];
    const check = (ok, msg) => {
      if (!ok) failures.push(msg);
    };
    const button = p.locator("header .toggle");
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [375, 320],
      [667, 320],
      [760, 740],
      [761, 740],
      [1024, 768],
      [1536, 740],
      [1920, 1080],
    ]) {
      await p.setViewportSize({ width, height });
      await p.goto(process.env.TEST_URL || "http://127.0.0.1:3000/");
      await p.waitForSelector("header[data-dock]");
      await p.evaluate(() => document.fonts.ready);
      const mobile = await button.isVisible();
      const logo = await p.locator(".wordmark img").boundingBox();
      check(logo.width <= (mobile ? 32 : 38), `${width}: logo ${logo.width}`);
      check(
        await p
          .locator(".contact")
          .evaluate(
            (e) => getComputedStyle(e).backgroundColor === "rgb(255, 241, 219)",
          ),
        `${width}: cream fill`,
      );
      check(
        !(await p.locator("#lokasi img").count()),
        `${width}: photo still in visit`,
      );
      check(
        await p
          .locator("header")
          .evaluate(
            (el) =>
              el.getBoundingClientRect().bottom + 8 <
              document.querySelector("h1").getBoundingClientRect().top,
          ),
        `${width}: heading clearance`,
      );
      const mast = p.locator("header");
      const contactLink = mast.locator(".contact");
      const transparent = () =>
        mast.evaluate((el) => {
          const style = getComputedStyle(el);
          return (
            style.backgroundColor === "rgba(0, 0, 0, 0)" &&
            style.boxShadow === "none"
          );
        });
      check(await transparent(), `${width}: hero backdrop`);
      check(
        (await contactLink.isVisible()) === !mobile,
        `${width}: contact visibility`,
      );
      if (mobile) await button.click();
      await p.waitForTimeout(450);
      if (mobile) {
        check(
          await p.locator("header nav a").evaluateAll((els) =>
            els.every((el) => {
              const row = el.getBoundingClientRect();
              const label = el.querySelector("span").getBoundingClientRect();
              return (
                label.left - row.left < 16 &&
                label.height >= 22 &&
                row.height >= 48
              );
            }),
          ),
          `${width}: mobile labels too small or misaligned`,
        );
      }
      if (mobile) {
        const last = await mast.locator('[href="#lokasi"]').boundingBox();
        const a = await contactLink.boundingBox();
        check(
          a && a.y >= last.y + last.height + 8,
          `${width}: contact not below location`,
        );
      }
      const issues = await p.evaluate(() => {
        const nodes = [
          ...document.querySelectorAll("header a,header button"),
        ].filter((e) => e.offsetWidth);
        const r = nodes.map((e) => e.getBoundingClientRect());
        return nodes
          .filter((e, i) => {
            const a = r[i];
            return (
              a.width < 44 ||
              a.height < 44 ||
              a.left < 0 ||
              a.right > innerWidth ||
              r.some(
                (b, j) =>
                  j !== i &&
                  a.left < b.right &&
                  b.left < a.right &&
                  a.top < b.bottom &&
                  b.top < a.bottom,
              )
            );
          })
          .map((e) => e.outerHTML.slice(0, 65));
      });
      check(!issues.length, `${width}: ${issues}`);
      if (mobile) {
        if (width === 667)
          check(
            await contactLink.evaluate(
              (el) => el.getBoundingClientRect().bottom <= innerHeight,
            ),
            "landscape CTA clipped",
          );
        await contactLink.focus();
        await p.waitForTimeout(300);
        check(
          await contactLink.evaluate((e) => {
            const r = e.getBoundingClientRect();
            return (
              r.bottom <= innerHeight &&
              e.contains(
                document.elementFromPoint(
                  r.left + r.width / 2,
                  r.top + r.height / 2,
                ),
              )
            );
          }),
          `${width}: unreachable contact`,
        );
        await mast.locator("nav a").first().focus();
        await p.waitForTimeout(300);
        await p.keyboard.press("Escape");
      }
      const scroll = async (top) => {
        await p.evaluate(
          (top) => window.scrollTo({ top, behavior: "instant" }),
          top,
        );
        await p.waitForTimeout(520);
      };
      const travel = await p
        .locator(".hero")
        .evaluate(
          (e) => e.offsetHeight - e.querySelector(".poster").offsetHeight,
        );
      await scroll(travel);
      check(await transparent(), `${width}: premature backdrop at last drink`);
      await scroll(travel + height * 0.43);
      check(await transparent(), `${width}: navbar filled during exit`);
      check(
        await p
          .locator(".hero")
          .evaluate((el) => getComputedStyle(el, "::before").opacity === "1"),
        `${width}: unguarded text over cups`,
      );
      await p
        .locator("#menu")
        .evaluate((e) => e.scrollIntoView({ behavior: "instant" }));
      await p.waitForTimeout(520);
      check(!(await transparent()), `${width}: missing menu backdrop`);
      if (!mobile) {
        const box = await mast.boundingBox(),
          cta = await contactLink.boundingBox();
        const top = cta.y - box.y,
          bottom = box.y + box.height - cta.y - cta.height;
        check(
          Math.min(top, bottom) >= 11 && Math.abs(top - bottom) < 1,
          `${width}: contact gaps ${top},${bottom}`,
        );
      }
      await scroll(0);
      check(await transparent(), `${width}: backdrop on return`);
      if (mobile) {
        await button.click();
        await p.locator('header [href="#lokasi"]').focus();
        await p.keyboard.press("Escape");
        check(
          await button.evaluate((el) => el === document.activeElement),
          `${width}: escape focus`,
        );
        await button.click();
        await p.setViewportSize({ width: 1152, height: 820 });
        await p.waitForTimeout(150);
        check(
          (await button.getAttribute("aria-expanded")) === "false",
          `${width}: menu survives resize`,
        );
      }
    }
    const contact = p.locator(".contact");
    await contact.hover();
    await p.waitForTimeout(450);
    check(
      await contact
        .locator("svg")
        .evaluate((el) => getComputedStyle(el).transform !== "none"),
      "contact arrow motion",
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForTimeout(300);
    check(
      await contact
        .locator("svg")
        .evaluate((el) => getComputedStyle(el).transform === "none"),
      "reduced hover",
    );
    await p.setViewportSize({ width: 390, height: 844 });
    await p.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
    await p.mouse.move(0, 0);
    for (const state of ["closed", "open"]) {
      if (state === "open") await button.click();
      const image = await button.screenshot();
      const ink = await p.evaluate(async (data) => {
        const img = new Image();
        img.src = `data:image/png;base64,${data}`;
        await img.decode();
        const ctx = document.createElement("canvas").getContext("2d");
        ctx.drawImage(img, 0, 0);
        const pixels = ctx.getImageData(10, 10, 24, 24).data;
        return pixels.filter(
          (v, i) => i % 4 === 0 && Math.abs(v - pixels[0]) > 80,
        ).length;
      }, image.toString("base64"));
      check(ink >= 24, `forced colors: ${state} icon missing`);
    }
    assert.deepEqual(failures, []);
    console.log("Header geometry, resize, focus, CTA hover and visit OK");
  } finally {
    await b.close();
  }
})();
