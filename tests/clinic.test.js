// Stops the site going live with a missing translation or a bad phone number
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const clinic = JSON.parse(readFileSync(new URL("../src/data/clinic.json", import.meta.url), "utf8"));
const LANGS = ["en", "hi", "mr"];

test("every text has English, Hindi and Marathi", () => {
  const check = (value, path) => {
    if (!value || typeof value !== "object") return;
    if ("en" in value) {
      const filled = LANGS.filter((lang) => value[lang]?.length);
      assert.ok(filled.length === 0 || filled.length === 3, `${path} is missing a language`);
      if (path !== ".contact.timings") assert.equal(filled.length, 3, `${path} is empty`);
      return;
    }
    for (const [key, child] of Object.entries(value)) check(child, `${path}.${key}`);
  };
  check(clinic, "");
});

test("phone numbers have 10 digits", () => {
  assert.match(clinic.contact.phone, /^\d{10}$/);
  assert.match(clinic.contact.whatsapp, /^(\d{10})?$/);
});

test("the website address is empty or starts with https", () => {
  assert.match(clinic.website.url, /^(https:\/\/[^/]+)?$/);
});
