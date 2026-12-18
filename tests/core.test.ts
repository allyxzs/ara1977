import { test } from "node:test";
import assert from "node:assert/strict";
import { buildMain, demoInput } from "../src/core.ts";

test("demo lemon marmalade in season", () => {
  const r = buildMain(demoInput());
  assert.equal(r.season_status, "in_season");
  assert.equal(r.juice_ml, 700);
  assert.equal(r.zest_g, 120);
  assert.equal(r.jars_250ml, 6);
  assert.equal(r.shelf_life_days, 365);
  assert.equal(r.fruits_estimate, 17);
  assert.ok(r.warnings.includes("marmalade_seal"));
});

test("out of season and methods", () => {
  const lime = buildMain({ variety: "lime", kg: 1, month: 1, method: "juice" });
  assert.equal(lime.season_status, "out_of_season");
  assert.ok(lime.warnings.includes("out_of_season"));
  assert.ok(lime.warnings.includes("juice_cubes"));
  assert.equal(lime.jars_250ml, 0);
  const saltOrange = buildMain({ variety: "orange", kg: 1, month: 2, method: "preserved_salt" });
  assert.ok(saltOrange.warnings.includes("salt_only"));
  const saltLemon = buildMain({ variety: "lemon", kg: 1, month: 2, method: "preserved_salt" });
  assert.ok(!saltLemon.warnings.includes("salt_only"));
  assert.ok(saltLemon.warnings.includes("salt_cure"));
});

test("yuzu zest-heavy, pomelo few fruits", () => {
  const yuzu = buildMain({ variety: "yuzu", kg: 1, month: 11, method: "zest_freeze" });
  assert.equal(yuzu.zest_g, 90);
  assert.equal(yuzu.juice_ml, 180);
  const pomelo = buildMain({ variety: "pomelo", kg: 1.8, month: 12, method: "freeze_slices" });
  assert.equal(pomelo.fruits_estimate, 2);
  assert.equal(pomelo.shelf_life_days, 90);
});

test("validation", () => {
  assert.throws(() => buildMain({ variety: "kumquat", kg: 1, month: 1, method: "juice" }));
  assert.throws(() => buildMain({ variety: "lemon", kg: 0, month: 1, method: "juice" }));
  assert.throws(() => buildMain({ variety: "lemon", kg: 1, month: 13, method: "juice" }));
  assert.throws(() => buildMain({ variety: "lemon", kg: 1, month: 1.5, method: "juice" }));
  assert.throws(() => buildMain({ variety: "lemon", kg: 1, month: 1, method: "dry" }));
});
