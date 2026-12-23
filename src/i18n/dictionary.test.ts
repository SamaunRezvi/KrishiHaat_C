import { test } from "node:test";
import assert from "node:assert/strict";
import { dictionary } from "./dictionary";

test("Bangla has every key that English has", () => {
  const missing = Object.keys(dictionary.en).filter((k) => !(k in dictionary.bn));
  assert.deepEqual(missing, []);
});

test("Bangla has no extra keys", () => {
  const extra = Object.keys(dictionary.bn).filter((k) => !(k in dictionary.en));
  assert.deepEqual(extra, []);
});

test("no translation is empty", () => {
  for (const lang of ["en", "bn"] as const) {
    for (const [key, value] of Object.entries(dictionary[lang])) {
      assert.ok(String(value).trim().length > 0, `${lang}:${key} is empty`);
    }
  }
});
