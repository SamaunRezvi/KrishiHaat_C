import { test } from "node:test";
import assert from "node:assert/strict";
import { localize } from "./localize";
import { DISTRICTS_BN, CATEGORIES_BN } from "./bnData";
import { CATEGORIES, DISTRICTS } from "../lib/constants";

test("every district has a Bangla name", () => {
  assert.deepEqual(DISTRICTS.filter((d) => !DISTRICTS_BN[d]), []);
});

test("every category has a Bangla name", () => {
  assert.deepEqual(CATEGORIES.filter((c) => !CATEGORIES_BN[c]), []);
});

test("Bangla numbers, money and dates", () => {
  const L = localize("bn");
  assert.equal(L.num(1460), "১,৪৬০");
  assert.equal(L.money(95), "৳৯৫");
  assert.equal(L.date("2027-01-02T12:00:00.000Z"), "২ জানুয়ারি ২০২৭");
  assert.equal(L.season("May to July"), "মে থেকে জুলাই");
});

test("Bangla title falls back to English when missing", () => {
  const L = localize("bn");
  assert.equal(L.title({ title: "Jashore long brinjal", titleBn: "যশোরের লম্বা বেগুন" }), "যশোরের লম্বা বেগুন");
  assert.equal(L.title({ title: "New batch", titleBn: "" }), "New batch");
});

test("English stays unchanged", () => {
  const L = localize("en");
  assert.equal(L.crop("Brinjal"), "Brinjal");
  assert.equal(L.money(1500), "৳1,500");
  assert.equal(L.date("2027-01-02T12:00:00.000Z"), "2 Jan 2027");
});
