import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import test from "node:test";
import { UI } from "../src/i18n.mjs";
import { ACTIVE_LANGS, INDEXED_LANGS, LANGS } from "../src/meta.mjs";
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
  assert.equal(existsSync(join(root, "CNAME")), false);
});

test("internal links resolve and scripts stay local", () => {
  const missing = [];
  const externalScripts = [];
  for (const file of htmlFiles) {
    if (file.endsWith(`${join(root, "404.html")}`)) continue;
    const html = readFileSync(file, "utf8");
    const path = rel(file);
    const adsense = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5635643956039757";
    const pageLang = path === "index.html" ? "en" : path.split("/")[0];
    const privacy = path === "sv/integritet/index.html" || path === "en/privacy/index.html";
    const wantAdsense = (pageLang === "sv" || pageLang === "en") && !privacy;
    if (html.includes("adsbygoogle") !== wantAdsense) externalScripts.push(`${path} adsense`);
    if (wantAdsense && !html.includes(`<script async src="${adsense}" crossorigin="anonymous"></script>`)) {
      externalScripts.push(`${path} adsense markup`);
    }
    if (/google-analytics|gtag\(|cloudflareinsights|beacon\.min\.js/.test(html)) {
      externalScripts.push(path);
    }
    for (const match of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const href = match[1];
      if (href.startsWith("mailto:") || href.startsWith("http://") || href.startsWith("https://") || href.startsWith("#") || href.startsWith("data:")) {
        if ((href.startsWith("http://") || href.startsWith("https://")) && /<script[^>]+src=/.test(match[0]) === false) {
          if (href.startsWith("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js")) continue;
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
  const indexedCodes = ACTIVE_LANGS.filter((lang) => INDEXED_LANGS.includes(lang));
  const indexedHreflang = [...indexedCodes.map((lang) => UI[lang].html), "x-default"];
  function pageLang(file) {
    const path = rel(file);
    if (path === "index.html") return "en";
    return path.split("/")[0];
  }
  const indexableFiles = htmlFiles.filter((file) => !file.endsWith("404.html") && INDEXED_LANGS.includes(pageLang(file)));
  assert.equal(locs.length, indexableFiles.length);
  for (const loc of locs) {
    const path = loc.replace("https://convspark.com/", "");
    const lang = path === "" ? "en" : path.split("/")[0];
    assert.ok(INDEXED_LANGS.includes(lang), loc);
  }
  const config = readFileSync(join(root, "assets/config.js"), "utf8");
  assert.match(config, /ADS_ENABLED:\s*false/);
  const robots = readFileSync(join(root, "robots.txt"), "utf8");
  assert.match(robots, /Sitemap: https:\/\/convspark\.com\/sitemap\.xml/);
  assert.match(robots, /Allow: \//);
  assert.equal(robots.includes("Disallow"), false);
  assert.equal(robots.includes("github.io"), false);
  assert.equal(sitemap.includes("github.io/convspark"), false);
  assert.equal(sitemap.includes("https://convspark.com/convspark/"), false);
  const firstUrl = sitemap.slice(sitemap.indexOf("<url>"), sitemap.indexOf("</url>"));
  const sitemapOrder = [...firstUrl.matchAll(/hreflang="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(sitemapOrder, indexedHreflang);
  for (const file of htmlFiles) {
    if (file.endsWith("404.html")) {
      assert.match(readFileSync(file, "utf8"), /noindex/);
      continue;
    }
    const html = readFileSync(file, "utf8");
    const head = html.slice(0, html.indexOf("</head>"));
    const alternates = [...head.matchAll(/<link rel="alternate" hreflang="([^"]+)"/g)].map((match) => match[1]);
    const lang = pageLang(file);
    if (INDEXED_LANGS.includes(lang)) {
      assert.match(html, /<meta name="robots" content="index,follow">/, rel(file));
      const guideOnly = rel(file).includes("/guides/") || rel(file).includes("/guider/");
      assert.deepEqual(alternates, guideOnly ? ["en", "sv", "x-default"] : indexedHreflang, rel(file));
    } else {
      assert.match(html, /<meta name="robots" content="noindex,follow">/, rel(file));
      assert.deepEqual(alternates, [], rel(file));
    }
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
  assert.deepEqual(alternateOrder, [...ACTIVE_LANGS.filter((lang) => INDEXED_LANGS.includes(lang)).map((lang) => UI[lang].html), "x-default"]);
  const deMenu = readFileSync(join(root, "de", "index.html"), "utf8");
  for (const lang of ACTIVE_LANGS) assert.match(deMenu, new RegExp(`data-lang="${lang}"`));
  assert.match(readFileSync(join(root, "en-GB", "index.html"), "utf8"), /English \(UK\)/);
  const svPolicy = readFileSync(join(root, "sv", "integritet", "index.html"), "utf8");
  const enPolicy = readFileSync(join(root, "en", "privacy", "index.html"), "utf8");
  assert.match(svPolicy, /Fredrik Nilsson/);
  assert.match(enPolicy, /Fredrik Nilsson/);
  assert.match(svPolicy, /mailto:privacy@convspark.com/);
  assert.equal(svPolicy.includes("tredje part"), false);
  assert.equal(enPolicy.includes("third-party scripts"), false);
  assert.equal(svPolicy.includes("adsbygoogle"), false);
  assert.equal(enPolicy.includes("adsbygoogle"), false);
  for (const file of [
    "sv/integritet/index.html",
    "en/privacy/index.html",
    "es/privacidad/index.html",
    "zh/yinsi/index.html",
    "hi/gopniyata/index.html"
  ]) {
    const policy = readFileSync(join(root, file), "utf8");
    assert.match(policy, /2026-12-02/, file);
    assert.match(policy, /href="https:\/\/policies\.google\.com\/technologies\/partner-sites"/, file);
    assert.match(policy, /href="https:\/\/adssettings\.google\.com"/, file);
    assert.equal(policy.includes("adsbygoogle"), false, file);
  }
  const noPolicy = readFileSync(join(root, "no", "personvern", "index.html"), "utf8");
  assert.match(noPolicy, /2026-12-04/);
  assert.match(noPolicy, /href="https:\/\/policies\.google\.com\/technologies\/partner-sites"/);
  assert.match(noPolicy, /href="https:\/\/adssettings\.google\.com"/);
  assert.equal(noPolicy.includes("adsbygoogle"), false);
  assert.match(noPolicy, /index,follow/);
  assert.equal(existsSync(join(root, "de", "datenschutz", "index.html")), false);
  assert.match(readFileSync(join(root, "de", "index.html"), "utf8"), /href="\.\.\/en\/privacy\/"/);
  assert.match(readFileSync(join(root, "de", "index.html"), "utf8"), /href="\.\.\/en\/contact\/"/);
  assert.equal(existsSync(join(root, "de", "contact", "index.html")), false);
  assert.equal(existsSync(join(root, "en", "contact", "index.html")), true);
  assert.equal(existsSync(join(root, "sv", "kontakt", "index.html")), true);
  const enContact = readFileSync(join(root, "en", "contact", "index.html"), "utf8");
  assert.match(enContact, /mailto:error@convspark.com/);
  assert.match(enPolicy, /mailto:error@convspark.com/);
  assert.match(enPolicy, /mailto:privacy@convspark.com/);
  assert.equal(enContact.includes("Fredrik"), false);
  assert.equal(readFileSync(join(root, "en", "about", "index.html"), "utf8").includes("Fredrik"), false);
  const svHome = readFileSync(join(root, "sv", "index.html"), "utf8");
  assert.match(svHome, /class="site-nav"/);
  assert.match(svHome, /href="\.\.\/sv\/"/);
  assert.match(svHome, /href="\.\.\/sv\/guider\/"/);
  assert.match(svHome, /href="\.\.\/sv\/om\/"/);
  assert.match(svHome, /href="\.\.\/sv\/kontakt\/"/);
  assert.match(svHome, /href="\.\.\/sv\/integritet\/"/);
  assert.match(svHome, /Omvandlare/);
  assert.equal(readFileSync(join(root, "ads.txt"), "utf8"), "google.com, pub-5635643956039757, DIRECT, f08c47fec0942fa0\n");
  assert.equal(readFileSync(join(root, "es", "index.html"), "utf8").includes("adsbygoogle"), false);
  assert.equal(readFileSync(join(root, "zh", "index.html"), "utf8").includes("adsbygoogle"), false);
  assert.equal(readFileSync(join(root, "hi", "index.html"), "utf8").includes("adsbygoogle"), false);
  assert.equal(readFileSync(join(root, "no", "index.html"), "utf8").includes("adsbygoogle"), false);
  assert.equal(svPolicy.includes("data-ad-slot"), false);
  assert.equal(enPolicy.includes("data-ad-slot"), false);
  assert.equal(readFileSync(join(root, "en", "cm-to-inches", "index.html"), "utf8").includes("ad-side"), false);
  assert.equal(readFileSync(join(root, "en", "cm-to-inches", "index.html"), "utf8").includes("ad-top"), false);
  assert.match(readFileSync(join(root, "en-GB", "litres-to-gallons", "index.html"), "utf8"), /litre/);
  const svInch = readFileSync(join(root, "sv", "tum-till-cm", "index.html"), "utf8");
  const enInch = readFileSync(join(root, "en", "inches-to-cm", "index.html"), "utf8");
  const deInch = readFileSync(join(root, "de", "zoll-in-cm", "index.html"), "utf8");
  assert.match(svInch, /class="direct-answer"><strong>1 tum = 2,54 centimeter\.<\/strong><span class="answer-formula">/);
  assert.match(enInch, /class="direct-answer"><strong>1 inch = 2\.54 centimeters?\.<\/strong><span class="answer-formula">/);
  assert.equal(svInch.includes("Direktsvar"), false);
  assert.equal(enInch.includes("Direct answer"), false);
  assert.equal(svInch.includes('id="formula"'), false);
  assert.equal(enInch.includes('id="formula"'), false);
  assert.match(deInch, /id="formula" class="formula"/);
  assert.equal(deInch.includes("direct-answer"), false);
  const svGuide = readFileSync(join(root, "sv", "guider", "tum-till-centimeter", "index.html"), "utf8");
  assert.match(svGuide, /<p class="direct-answer"><strong>/);
  assert.equal(svGuide.includes("Direktsvar"), false);
  assert.equal(svGuide.includes("answer-formula"), false);
  const svList = readFileSync(join(root, "sv", "guider", "index.html"), "utf8");
  const listBox = svList.match(/<p class="direct-answer direct-answer-links">[\s\S]*?<\/p>/)[0];
  assert.equal(listBox.includes("·"), false);
  assert.equal(listBox.includes("Direktsvar"), false);
  assert.equal((listBox.match(/<a /g) || []).length, 3);
  assert.match(svInch, /datetime="2026-12-16"/);
  assert.match(svInch, /bipm\.org\/en\/publications\/si-brochure/);
  assert.match(enInch, /nist\.gov\/pml\/special-publication-811/);
  assert.equal(deInch.includes("2026-12-16"), false);
  for (const file of ["sv/tum-till-cm/index.html", "en/inches-to-cm/index.html", "sv/guider/tum-till-centimeter/index.html", "en/guides/inch-to-cm/index.html", "sv/guider/millimeter-till-tum/index.html"]) {
    const html = readFileSync(join(root, file), "utf8");
    const raw = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1];
    const data = JSON.parse(raw);
    const types = data["@graph"].map((node) => node["@type"]);
    assert.ok(types.includes("BreadcrumbList"), file);
    assert.ok(types.includes("FAQPage"), file);
    assert.ok(types.includes("WebPage"), file);
    const page = data["@graph"].find((node) => node["@type"] === "WebPage");
    assert.equal(page.dateModified, "2026-12-16", file);
    const faq = data["@graph"].find((node) => node["@type"] === "FAQPage");
    for (const question of faq.mainEntity) {
      assert.equal(html.includes(question.name), true, `${file} ${question.name}`);
      assert.equal(html.includes(question.acceptedAnswer.text), true, `${file} ${question.acceptedAnswer.text}`);
    }
    assert.equal(html.includes("HowTo"), false, file);
  }
  assert.match(readFileSync(join(root, "sv", "om", "index.html"), "utf8"), /BIPM/);
  assert.equal(readFileSync(join(root, "sv", "om", "index.html"), "utf8").includes("Fredrik"), false);
  assert.match(readFileSync(join(root, "sv", "search.json"), "utf8"), /millimeter-till-tum/);
  assert.equal(readFileSync(join(root, "de", "search.json"), "utf8").includes("\"k\":\"guide\""), false);
});
