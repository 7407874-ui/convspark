import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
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

test("each published language finds centimetres to inches", () => {
  const cases = {
    sv: ["cm till tum", "cm-till-tum/"],
    en: ["cm to inches", "cm-to-inches/"],
    "en-GB": ["cm to inches", "cm-to-inches/"],
    de: ["cm in zoll", "cm-in-zoll/"],
    fr: ["cm en pouces", "cm-en-pouces/"],
    es: ["cm a pulgadas", "cm-a-pulgadas/"],
    no: ["cm til tommer", "cm-til-tommer/"],
    fi: ["cm tuumaa", "cm-ksi-tuumaa/"],
    pt: ["cm para polegadas", "cm-para-polegadas/"],
    zh: ["厘米 到 英寸", "cm-dao-yingcun/"],
    hi: ["cm से इंच", "cm-se-inch/"],
    ru: ["cm в дюйм", "cm-v-dyuymy/"],
    uk: ["cm у дюйм", "cm-v-dyuymy/"],
    hu: ["cm hüvelyk", "cm-bol-huvelyk/"],
    cs: ["cm na palec", "cm-na-palce/"],
    it: ["cm in pollici", "cm-in-pollici/"],
    sw: ["cm hadi inchi", "cm-hadi-inchi/"],
    pl: ["cm na cal", "cm-na-cale/"],
    et: ["cm toll", "cm-st-tollid/"],
    lt: ["cm colis", "cm-i-coliai/"],
    lv: ["cm colla", "cm-uz-collas/"],
    da: ["cm til tommer", "cm-til-tommer/"],
    ar: ["cm إلى بوصة", "cm-ila-inches/"],
    bn: ["cm থেকে ইঞ্চি", "cm-theke-inches/"],
    id: ["cm ke inci", "cm-ke-inci/"],
    ur: ["cm سے انچ", "cm-se-inches/"],
    ja: ["cm から インチ", "cm-kara-inches/"],
    pcm: ["cm to inch", "cm-to-inch/"],
    mr: ["cm पासून इंच", "cm-pasun-inches/"],
    vi: ["cm sang inch", "cm-sang-inch/"],
    te: ["cm నుండి అంగుళం", "cm-nundi-inches/"],
    ha: ["cm zuwa inci", "cm-zuwa-inci/"],
    tr: ["cm den inç", "cm-den-inc/"],
    pnb: ["cm توں انچ", "cm-ton-inches/"],
    tl: ["cm sa pulgada", "cm-sa-pulgada/"],
    ta: ["cm இருந்து அங்குலம்", "cm-irunthu-inches/"],
    fa: ["cm به اینچ", "cm-be-inches/"],
    ko: ["cm 에서 인치", "cm-eseo-inches/"],
    th: ["cm เป็น นิ้ว", "cm-pen-inches/"]
  };
  for (const [lang, [query, path]] of Object.entries(cases)) {
    const file = join(root, lang, "search.json");
    if (!existsSync(file)) continue;
    const hits = rankItems(JSON.parse(readFileSync(file, "utf8")).items, query, lang);
    assert.ok(hits.length > 0, `${lang}: no hits for ${query}`);
    assert.equal(hits[0].s, path, `${lang} ${query} -> ${hits[0].s}`);
  }
});
