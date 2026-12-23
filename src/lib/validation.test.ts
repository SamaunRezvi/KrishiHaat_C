import { test } from "node:test";
import assert from "node:assert/strict";
import { checkPassword, safeNext } from "./validation";

test("password needs six characters", () => {
  assert.equal(checkPassword("Ab1"), "Use at least 6 characters");
});

test("password needs an uppercase letter", () => {
  assert.equal(checkPassword("abcdef1"), "Add at least one uppercase letter");
});

test("password needs a lowercase letter", () => {
  assert.equal(checkPassword("ABCDEF1"), "Add at least one lowercase letter");
});

test("a valid password passes", () => {
  assert.equal(checkPassword("Karim@123"), "");
});

test("safeNext keeps same-site paths", () => {
  assert.equal(safeNext("/batches/abc"), "/batches/abc");
  assert.equal(safeNext("/dashboard/user?tab=1"), "/dashboard/user?tab=1");
});

test("safeNext drops other origins and empty values", () => {
  assert.equal(safeNext("https://evil.test"), "");
  assert.equal(safeNext("//evil.test/path"), "");
  assert.equal(safeNext("batches"), "");
  assert.equal(safeNext(null), "");
});
