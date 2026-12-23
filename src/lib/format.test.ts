import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDate, harvestPassed, taka } from "./format";
import { CATEGORIES, DISTRICTS } from "./constants";

test("taka rounds and prefixes the symbol", () => {
  assert.equal(taka(350), "৳350");
  assert.equal(taka(1499.6), "৳1,500");
});

test("formatDate gives a short readable date", () => {
  assert.equal(formatDate("2027-01-20T12:00:00.000Z"), "20 Jan 2027");
});

test("harvestPassed tells past from future", () => {
  assert.equal(harvestPassed("2000-01-01"), true);
  assert.equal(harvestPassed("2999-01-01"), false);
});

test("all 64 districts are listed once", () => {
  assert.equal(DISTRICTS.length, 64);
  assert.equal(new Set(DISTRICTS).size, 64);
});

test("the six crop categories match the brief", () => {
  assert.deepEqual(CATEGORIES, ["Fruit", "Vegetable", "Rice & Grain", "Fish", "Honey & Dairy", "Spice"]);
});
