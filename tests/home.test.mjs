import test from "node:test";
import assert from "node:assert/strict";
const url = process.env.TEST_URL || "http://localhost:3000";
test("SSR renders real menu and location without scripts", async () => {
  const response = await fetch(url);
  assert.equal(response.status, 200);
  const raw = (await response.text()).replace(
    /<script[^>]*>[\s\S]*?<\/script>/g,
    "",
  );
  assert.equal(raw.match(/<h1[ >]/g)?.length, 1);
  for (const text of [
    "Creamy Butter",
    "Matcha Berry",
    "Loji",
    "Lime Bloom",
    "maps.app.goo.gl/SZQGbaHgNe3AUsZq5",
    "https://ig.me/m/awalan.coffee",
  ])
    assert.ok(raw.includes(text), text);
  for (const [, hash] of raw.matchAll(/href="#([^"]+)"/g))
    assert.ok(raw.includes(`id="${hash}"`), hash);
  assert.doesNotMatch(raw, /cdninstagram|fbcdn/);
  for (const header of [
    "content-security-policy",
    "x-frame-options",
    "x-content-type-options",
    "permissions-policy",
    "referrer-policy",
  ])
    assert.ok(response.headers.has(header), header);
  assert.ok(!response.headers.has("x-powered-by"));
});
test("unlisted path returns 404", async () =>
  assert.equal((await fetch(`${url}/no-page`)).status, 404));
