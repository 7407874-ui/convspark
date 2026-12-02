import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import test from "node:test";
import { UI } from "../src/i18n.mjs";
import { ACTIVE_LANGS, LANGS } from "../src/meta.mjs";
import { SWITCH_LANGS } from "../src/switch-order.mjs";

const root = join(import.meta.dirname, "..");
const htmlFiles = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".git" || entry === "src") continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (entry.endsWith(".html")) htmlFiles.push(full);
  }
}
walk(root);

function rel(file) {
  return file.slice(root.length + 1).replaceAll("\\", "/");
}

test("only active languages are published", () => {
  for (const lang of LANGS) {
    const present = existsSync(join(root, lang, "index.html"));
    assert.equal(present, ACTIVE_LANGS.includes(lang), lang);
  }
  assert.equal(readFileSync(join(root, "CNAME"), "utf8"), "convspark.com\n");
});

test("internal links resolve and scripts stay local", () => {
  const missing = [];
  const externalScripts = [];
  for (const file of htmlFiles) {
    if (file.endsWith(`${join(root, "404.html")}`)) continue;
    const html = readFileSync(file, "utf8");
    if (/adsbygoogle|googlesyndication|google-analytics|gtag\(|cloudflareinsights|beacon\.min\.js/.test(html)) {
      externalScripts.push(rel(file));
    }
    for (const match of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const href = match[1];
      if (href.startsWith("mailto:") || href.startsWith("http://") || href.startsWith("https://") || href.startsWith("#") || href.startsWith("data:")) {
        if ((href.startsWith("http://") || href.startsWith("https://")) && /<script[^>]+src=/.test(match[0]) === false) {
          const script = new RegExp(`<script[^>]+src="${href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`);
          if (script.test(html)) externalScripts.push(`${rel(file)} ${href}`);
        }
        continue;
      }
      const clean = href.split("#")[0].split("?")[0];
      if (!clean) continue;
      const target = normalize(join(dirname(file), clean));
      const candidate = clean.endsWith("/") ? join(target, "index.html") : target;
      if (!existsSync(candidate)) missing.push(`${rel(file)} -> ${href}`);
    }
  }
  assert.deepEqual(externalScripts, []);
  assert.deepEqual(missing.slice(0, 20), [], `${missing.length} missing links`);
});

test("hreflang, canonical and sitemap stay consistent", () => {
  const sitemap = readFileSync(join(root, "sitemap.xml"), "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(locs.length, htmlFiles.filter((file) => !file.endsWith(`${join(root, "404.html")}`)).length);
  const config = readFileSync(join(root, "assets/config.js"), "utf8");
  assert.match(config, /ADS_ENABLED:\s*false/);
  const robots = readFileSync(join(root, "robots.txt"), "utf8");
  assert.match(robots, /Sitemap: https:\/\/convspark\.com\/sitemap\.xml/);
  assert.equal(robots.includes("github.io"), false);
  assert.equal(sitemap.includes("github.io/convspark"), false);
  assert.equal(sitemap.includes("https://convspark.com/convspark/"), false);
  const firstUrl = sitemap.slice(sitemap.indexOf("<url>"), sitemap.indexOf("</url>"));
  const sitemapOrder = [...firstUrl.matchAll(/hreflang="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(sitemapOrder, [...ACTIVE_LANGS.map((lang) => UI[lang].html), "x-default"]);
  for (const file of htmlFiles) {
    if (file.endsWith("404.html")) {
      assert.match(readFileSync(file, "utf8"), /noindex/);
      continue;
    }
    const html = readFileSync(file, "utf8");
    const alternates = [...html.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map((match) => match[1]);
    const expected = new Set([...ACTIVE_LANGS.map((lang) => UI[lang].html), "x-default"]);
    assert.equal(alternates.length, expected.size, rel(file));
    for (const code of expected) assert.ok(alternates.includes(code), `${rel(file)} ${code}`);
    assert.match(html, /rel="canonical" href="https:\/\/convspark\.com\//);
    assert.equal(html.includes("github.io/convspark"), false, rel(file));
    assert.equal(html.includes("https://convspark.com/convspark/"), false, rel(file));
  }
  assert.match(readFileSync(join(root, "en", "inches-to-cm", "index.html"), "utf8"), /2\.54/);
  assert.match(readFileSync(join(root, "sv", "tum-till-cm", "index.html"), "utf8"), /2,54/);
  assert.equal(existsSync(join(root, "en", "search.json")), true);
  assert.equal(existsSync(join(root, "sv", "search.json")), true);
  const enMenu = readFileSync(join(root, "en", "index.html"), "utf8");
  for (const lang of ACTIVE_LANGS) assert.match(enMenu, new RegExp(`data-lang="${lang}"`));
  const menuBlock = [...enMenu.matchAll(/id="lang-menu"[\s\S]*?<\/ul>/g)][0][0];
  const menuOrder = [...menuBlock.matchAll(/data-lang="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(menuOrder, SWITCH_LANGS);
  const head = enMenu.slice(0, enMenu.indexOf("</head>"));
  const alternateOrder = [...head.matchAll(/<link rel="alternate" hreflang="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(alternateOrder, [...ACTIVE_LANGS.map((lang) => UI[lang].html), "x-default"]);
  assert.match(readFileSync(join(root, "en-GB", "index.html"), "utf8"), /English \(UK\)/);
  const svPolicy = readFileSync(join(root, "sv", "integritet", "index.html"), "utf8");
  const enPolicy = readFileSync(join(root, "en", "privacy", "index.html"), "utf8");
  assert.match(svPolicy, /Fredrik Nilsson/);
  assert.match(enPolicy, /Fredrik Nilsson/);
  assert.match(svPolicy, /mailto:privacy@convspark.com/);
  assert.equal(svPolicy.includes("tredje part"), false);
  assert.equal(enPolicy.includes("third-party scripts"), false);
  assert.equal(existsSync(join(root, "de", "datenschutz", "index.html")), false);
  assert.match(readFileSync(join(root, "de", "index.html"), "utf8"), /href="\.\.\/en\/privacy\/"/);
  assert.equal(existsSync(join(root, "ads.txt")), false);
  assert.equal(svPolicy.includes("data-ad-slot"), false);
  assert.equal(enPolicy.includes("data-ad-slot"), false);
  assert.equal(readFileSync(join(root, "en", "cm-to-inches", "index.html"), "utf8").includes("ad-side"), false);
  assert.equal(readFileSync(join(root, "en", "cm-to-inches", "index.html"), "utf8").includes("ad-top"), false);
  assert.match(readFileSync(join(root, "en-GB", "litres-to-gallons", "index.html"), "utf8"), /litre/);
});
