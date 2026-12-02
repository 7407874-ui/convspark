import assert from "node:assert/strict";
import test from "node:test";
import { convert } from "../assets/convert.js";
import { ACTIVE_LANGS, LANG_ORDER, LANGS } from "../src/meta.mjs";
import { UI } from "../src/i18n.mjs";
import { PAIRS } from "../src/pairs.mjs";
import { UNIT_BY_ID } from "../src/units.mjs";

const u = (id) => UNIT_BY_ID[id];

function close(actual, expected, eps = 1e-9) {
  assert.ok(Math.abs(actual - expected) <= eps, `${actual} !~ ${expected}`);
}

test("1 inch is 2.54 cm", () => {
  close(convert(1, u("in"), u("cm")), 2.54, 1e-12);
});

test("0 C is 32 F and 100 C is 212 F", () => {
  close(convert(0, u("C"), u("F")), 32, 1e-9);
  close(convert(100, u("C"), u("F")), 212, 1e-9);
  close(convert(-40, u("C"), u("F")), -40, 1e-9);
  close(convert(32, u("F"), u("C")), 0, 1e-9);
});

test("1 mile is 1.609344 km", () => {
  close(convert(1, u("mi"), u("km")), 1.609344, 1e-12);
});

test("1 pound is 0.45359237 kg", () => {
  close(convert(1, u("lb"), u("kg")), 0.45359237, 1e-12);
});

test("1 US gallon is 3.785411784 L", () => {
  close(convert(1, u("gal_us"), u("l")), 3.785411784, 1e-12);
});

test("1 kWh is 3.6 MJ and 1 m/s is 3.6 km/h", () => {
  close(convert(1, u("kWh"), u("MJ")), 3.6, 1e-12);
  close(convert(1, u("mps"), u("kmh")), 3.6, 1e-12);
});

test("metric horsepower and MiB", () => {
  close(convert(1, u("ps"), u("kW")), 0.73549875, 1e-12);
  close(convert(1, u("MiB"), u("MB")), 1.048576, 1e-12);
});

test("US mpg constant", () => {
  close(convert(1, u("l100"), u("mpgus")), (100 * 3.785411784) / 1.609344, 1e-9);
  assert.equal(Number.isFinite(convert(0, u("l100"), u("mpgus"))), false);
});

test("round trip", () => {
  for (const [from, to] of [["cm", "in"], ["kg", "lb"], ["C", "F"], ["l", "gal_us"], ["m2", "ft2"], ["bar", "psi"]]) {
    close(convert(convert(12.5, u(from), u(to)), u(to), u(from)), 12.5, 1e-6);
  }
});

test("published languages are a subset of prepared languages", () => {
  assert.deepEqual(ACTIVE_LANGS, LANG_ORDER.filter((code) => ACTIVE_LANGS.includes(code)));
  assert.ok(ACTIVE_LANGS.includes("sv") && ACTIVE_LANGS.includes("en") && ACTIVE_LANGS.includes("en-GB"));
  for (const lang of ACTIVE_LANGS) assert.ok(LANGS.includes(lang));
  for (const lang of LANGS) assert.ok(UI[lang], lang);
  assert.equal(UI["en-GB"].html, "en-GB");
  assert.match(UI["en-GB"].categories.volume.blurb, /litre/i);
});

test("at least 40 conversion pairs", () => {
  assert.ok(PAIRS.length >= 40, String(PAIRS.length));
});
