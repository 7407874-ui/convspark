import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { queryTokens, rankItems } from "../assets/search.js";

const root = join(import.meta.dirname, "..");

function index(lang) {
  return JSON.parse(readFileSync(join(root, lang, "search.json"), "utf8")).items;
}

function first(lang, query) {
  const hits = rankItems(index(lang), query, lang === "sv" ? "sv" : "en");
  assert.ok(hits.length > 0, `${lang}: no hits for ${query}`);
  return hits[0];
}

test("stop words are removed from the query", () => {
  assert.deepEqual(queryTokens("cm till tum", "sv"), ["cm", "tum"]);
  assert.deepEqual(queryTokens("cm to inches", "en"), ["cm", "inches"]);
});

test("Swedish queries find the conversion", () => {
  assert.equal(first("sv", "cm till tum").s, "cm-till-tum/");
  assert.equal(first("sv", "cm tum").s, "cm-till-tum/");
  assert.match(first("sv", "tum").s, /tum/);
  assert.equal(first("sv", "kg pund").s, "kg-till-pund/");
  assert.match(first("sv", "celsius").s, /celsius/);
});

test("English queries find the conversion", () => {
  assert.equal(first("en", "cm to inches").s, "cm-to-inches/");
  assert.equal(first("en", "cm inches").s, "cm-to-inches/");
  assert.match(first("en", "celsius").s, /celsius/);
  assert.equal(rankItems(index("en"), "zzzz-no-such-unit", "en").length, 0);
});
