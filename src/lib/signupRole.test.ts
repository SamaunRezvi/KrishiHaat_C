import { test } from "node:test";
import assert from "node:assert/strict";
import { pickSignupRole } from "./signupRole";

test("email sign up uses the role from the form", () => {
  assert.equal(pickSignupRole("operator", "/sign-up/email", null), "operator");
  assert.equal(pickSignupRole("user", "/sign-up/email", "kh_signup_role=operator"), "user");
});

test("admin can never be picked at sign up", () => {
  assert.equal(pickSignupRole("admin", "/sign-up/email", null), "user");
  assert.equal(pickSignupRole("user", "/callback/:id", "kh_signup_role=admin"), "user");
});

test("Google sign up reads the role saved before the redirect", () => {
  assert.equal(pickSignupRole("user", "/callback/:id", "theme=dark; kh_signup_role=operator; lang=bn"), "operator");
  assert.equal(pickSignupRole("user", "/callback/google", "kh_signup_role=user"), "user");
});

test("Google sign up without a saved choice makes a buyer", () => {
  assert.equal(pickSignupRole(undefined, "/callback/:id", "theme=dark"), "user");
  assert.equal(pickSignupRole(undefined, "/callback/:id", null), "user");
});
