/**
 * Checks Swedish and English converter copy, and the guides when they exist.
 * Reports shared paragraphs, shared 6-word shingles, and arithmetic that
 * disagrees with the converter's own factors.
 */
import { ARTICLES } from "../src/articles.mjs";
import { PAIRS } from "../src/pairs.mjs";
import { UNIT_BY_ID } from "../src/units.mjs";
import { convert } from "../assets/convert.js";

let guides = [];
try {
  ({ GUIDES: guides } = await import("../src/guides.mjs"));
} catch {
  guides = [];
}

function words(text) {
  return text.toLowerCase().replace(/[^\p{L}\p{N},.]+/gu, " ").trim().split(/\s+/).filter(Boolean);
}

function shingles(text, size = 6) {
  const list = words(text);
  const out = [];
  for (let i = 0; i <= list.length - size; i += 1) out.push(list.slice(i, i + size).join(" "));
  return out;
}

function articleTexts(lang) {
  const pages = [];
  for (const pair of PAIRS) {
    const key = `${lang}:${pair.from}:${pair.to}`;
    const article = ARTICLES[key];
    if (!article) {
      pages.push({ id: key, missing: true, paras: [] });
      continue;
    }
    const paras = [article.lead, ...article.body, ...article.faqs.flatMap((item) => [item.q, item.a])];
    pages.push({ id: key, paras });
  }
  return pages;
}

function guideTexts() {
  const pages = [];
  for (const guide of guides) {
    for (const lang of ["sv", "en"]) {
      const doc = guide[lang];
      const paras = [];
      for (const block of doc.blocks) {
        if (block.type === "p" || block.type === "h2") paras.push(block.text);
        if (block.type === "ul") paras.push(...block.items);
        if (block.type === "table") {
          paras.push(block.caption, ...block.headers, ...block.rows.flat());
        }
      }
      if (doc.faqs) {
        for (const item of doc.faqs) paras.push(item.q, item.a);
      }
      pages.push({ id: `${lang}:guide:${guide.id}`, paras, words: words(paras.join(" ")).length });
    }
  }
  return pages;
}

function sharedParagraphs(pages) {
  const seen = new Map();
  const hits = [];
  for (const page of pages) {
    for (const para of page.paras) {
      const key = para.replace(/\s+/g, " ").trim();
      if (key.length < 40) continue;
      if (seen.has(key) && seen.get(key) !== page.id) hits.push([seen.get(key), page.id, key.slice(0, 80)]);
      else seen.set(key, page.id);
    }
  }
  return hits;
}

function sentences(text) {
  return text.split(/(?<=[.!?])\s+/).map((part) => part.replace(/\s+/g, " ").trim()).filter((part) => part.length >= 60);
}

function sharedSentences(pages) {
  const seen = new Map();
  const hits = [];
  for (const page of pages) {
    for (const para of page.paras) {
      for (const sentence of sentences(para)) {
        if (seen.has(sentence) && seen.get(sentence) !== page.id) hits.push([seen.get(sentence), page.id, sentence.slice(0, 90)]);
        else seen.set(sentence, page.id);
      }
    }
  }
  return hits;
}

function parseNumber(raw, lang) {
  let text = raw.replace(/\s/g, "");
  if (String(lang).startsWith("en")) text = text.replace(/,(?=\d{3}(?:\D|$))/g, "");
  else text = text.replace(",", ".");
  const value = Number(text);
  return Number.isFinite(value) ? value : null;
}

function checkArithmetic(pages) {
  const bad = [];
  const pattern = /(?<![×x*])(\d[\d\s]*(?:[.,]\d+)?)\s*([×x*÷])\s*(\d[\d\s]*(?:[.,]\d+)?)\s*=\s*(\d[\d\s]*(?:[.,]\d+)?)/g;
  for (const page of pages) {
    for (const para of page.paras) {
      for (const match of para.matchAll(pattern)) {
        const lang = page.id.startsWith("en") ? "en" : "sv";
        const left = parseNumber(match[1], lang);
        const right = parseNumber(match[3], lang);
        const result = parseNumber(match[4], lang);
        if (left == null || right == null || result == null || right === 0) continue;
        const expected = match[2] === "÷" ? left / right : left * right;
        const tolerance = Math.max(0.05, Math.abs(expected) * 0.006);
        if (Math.abs(expected - result) > tolerance) {
          bad.push({ page: page.id, text: match[0], expected });
        }
      }
    }
  }
  return bad;
}

function numberForms(value) {
  const forms = new Set();
  if (!Number.isFinite(value) || Math.abs(value) < 1e-12) return [];
  for (const digits of [0, 1, 2, 3, 4, 5, 6]) {
    const fixed = value.toFixed(digits);
    forms.add(fixed);
    forms.add(fixed.replace(".", ","));
  }
  const precise = Number(value.toPrecision(6)).toString();
  forms.add(precise);
  forms.add(precise.replace(".", ","));
  for (const form of [...forms]) {
    if (form.endsWith(".0")) forms.add(form.slice(0, -2));
    if (form.endsWith(",0")) forms.add(form.slice(0, -2));
  }
  return [...forms].filter((form) => form !== "0" && form !== "1" && form !== "-0");
}

function textHas(text, value) {
  const flat = text.replace(/(\d)[ ,](?=\d{3}\b)/g, "$1").replace(/\s/g, "");
  return numberForms(value).some((form) => form.length >= 2 && flat.includes(form));
}

function factorMention(lang) {
  const missing = [];
  for (const pair of PAIRS) {
    const article = ARTICLES[`${lang}:${pair.from}:${pair.to}`];
    if (!article) continue;
    const text = [article.lead, ...article.body, ...article.faqs.map((item) => `${item.q} ${item.a}`)].join("\n");
    const from = UNIT_BY_ID[pair.from];
    const to = UNIT_BY_ID[pair.to];
    const samples = [1, 2, 10, 12, 32, 100, ...(from.samples || [])];
    const ok = samples.some((sample) => textHas(text, convert(sample, from, to)));
    if (!ok) missing.push({ pair: `${pair.from}->${pair.to}`, one: convert(1, from, to) });
  }
  return missing;
}

function report(label, pages) {
  const missing = pages.filter((page) => page.missing);
  const paras = sharedParagraphs(pages);
  const shared = sharedSentences(pages);
  const math = checkArithmetic(pages);
  console.log(`\n${label}`);
  console.log(`pages ${pages.length}, missing ${missing.length}, shared paragraphs ${paras.length}, shared sentences ${shared.length}, bad arithmetic ${math.length}`);
  for (const hit of paras.slice(0, 8)) console.log("  para", hit[0], "<>", hit[1], ":", hit[2]);
  for (const hit of shared.slice(0, 12)) console.log("  sentence", hit[0], "<>", hit[1], ":", hit[2]);
  for (const hit of math.slice(0, 12)) console.log("  math", hit.page, hit.text, "expected", hit.expected);
  return paras.length + shared.length + math.length + missing.length;
}

let problems = 0;
for (const lang of ["sv", "en"]) {
  const pages = articleTexts(lang);
  problems += report(`${lang} converter pages`, pages);
  const factors = factorMention(lang);
  console.log(`${lang} pages whose factor is not visible: ${factors.length}`);
  for (const row of factors.slice(0, 15)) console.log("  ", row.pair, row.one);
  problems += factors.length;
}

if (guides.length) {
  const pages = guideTexts();
  problems += report("guides", pages);
  const short = pages.filter((page) => page.words < 600);
  console.log(`guides under 600 words: ${short.length}`);
  for (const page of pages) console.log(`  ${page.id} ${page.words}`);
  problems += short.length;
  const guideMath = checkArithmetic(pages);
  if (guideMath.length) problems += guideMath.length;
}

console.log(problems === 0 ? "\nOK" : `\nPROBLEMS ${problems}`);
process.exitCode = problems === 0 ? 0 : 1;
