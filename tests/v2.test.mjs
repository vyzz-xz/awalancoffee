import test from "node:test";
import assert from "node:assert/strict";
const url = process.env.TEST_URL || "http://localhost:3000";
test("all 45 prices in 10 groups are in the initial HTML", async () => {
  const raw = (await (await fetch(url)).text()).split("<script>")[0];
  const prices = Array.from(raw.matchAll(/data-price="(\d+)"/g), (m) =>
    Number(m[1]),
  );
  assert.equal(prices.length, 45);
  assert.equal(
    prices.reduce((a, b) => a + b),
    881000,
  );
  assert.equal((raw.match(/data-category="/g) || []).length, 10);
  for (const word of [
    "Cheescuit",
    "Nuget Geprek",
    "Goreng / Kukus",
    "Manggo Peach Black",
    "Ice / Hot",
    "https://www.tiktok.com/@awalan.coffee",
    "06.30",
    "23.00",
    "10.00",
    "00.00",
  ])
    assert.ok(raw.includes(word), word);
});
test("WIB boundaries include weekends and midnight", async () => {
  const { getHours } = await import("../app/hours.ts");
  for (const [date, expected] of [
    ["2026-12-25T06:29", false],
    ["2026-12-25T06:30", true],
    ["2026-12-25T23:00", false],
    ["2026-12-26T06:29", false],
    ["2026-12-26T06:30", true],
    ["2026-12-26T23:59", true],
    ["2026-12-27T00:00", false],
    ["2026-12-27T09:59", false],
    ["2026-12-27T10:00", true],
    ["2026-12-27T23:59", true],
    ["2026-12-28T00:00", false],
  ])
    assert.equal(getHours(new Date(`${date}:00+07:00`)).open, expected, date);
});
