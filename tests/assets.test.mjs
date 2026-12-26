import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
test("local product WebPs are available", () => {
  for (const name of ["butter", "aren", "berry", "bericano", "fruty"]) {
    const file = `public/${name}.webp`;
    assert.ok(existsSync(file), file);
    assert.equal(readFileSync(file).toString("ascii", 8, 12), "WEBP");
  }
});
