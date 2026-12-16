import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { convert, describeConversion, formatNumber } from "../assets/convert.js";
import { ICONS, LOGO } from "../src/icons.mjs";
import { UI } from "../src/i18n.mjs";
import { ACTIVE_LANGS, INDEXED_LANGS, LANGS as ALL_LANGS, RTL_LANGS, SITE } from "../src/meta.mjs";
import { ARTICLES } from "../src/articles.mjs";
import { PAGE_COPY } from "../src/pages.mjs";
import { PRIVACY, PRIVACY_LANGS } from "../src/privacy.mjs";
import { CONTACT, CONTACT_LABEL, CONTACT_LANGS } from "../src/contact.mjs";
import { GUIDES } from "../src/guides.mjs";
import { SOURCES } from "../src/sources.mjs";
import { SWITCH_LANGS } from "../src/switch-order.mjs";

const LANGS = ACTIVE_LANGS;
for (const lang of LANGS) {
  if (!ALL_LANGS.includes(lang)) throw new Error(`ACTIVE_LANGS contains unknown language ${lang}`);
}
for (const lang of INDEXED_LANGS) {
  if (!LANGS.includes(lang)) throw new Error(`INDEXED_LANGS contains unpublished language ${lang}`);
}
const INDEXED = new Set(INDEXED_LANGS);
import { PAIRS } from "../src/pairs.mjs";
import { CATEGORIES, CATEGORY_BY_ID, UNIT_BY_ID } from "../src/units.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pages = [];

function abs(path) {
  return path ? `${SITE}/${path}` : `${SITE}/`;
}
function depthOf(path) {
  return path ? path.split("/").filter(Boolean).length : 0;
}
function rel(from, target) {
  const prefix = "../".repeat(depthOf(from));
  return prefix + target;
}
function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}
function fill(template, map) {
  return template.replace(/\{(\w+)\}/g, (_, key) => map[key] ?? "");
}
function write(file, contents) {
  const target = join(root, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, contents);
}
function pairSlug(pair, lang) {
  return `${UNIT_BY_ID[pair.from].slug[lang]}-${UI[lang].connector}-${UNIT_BY_ID[pair.to].slug[lang]}`;
}
function pairTitle(pair, lang) {
  const ui = UI[lang];
  return `${UNIT_BY_ID[pair.from].name[lang]} ${ui.toWord} ${UNIT_BY_ID[pair.to].name[lang]}`;
}
function unitPayload(unit, lang) {
  return {
    id: unit.id,
    symbol: unit.symbol,
    name: unit.name[lang],
    type: unit.type,
    factor: unit.factor,
    scale: unit.scale,
    offset: unit.offset,
    k: unit.k,
    samples: unit.samples || [1, 2, 5, 10, 20, 50, 100]
  };
}
function cluster(entries, xDefaultHref) {
  const links = entries.map((entry) => ({ hreflang: entry.hreflang, href: abs(entry.path) }));
  links.push({ hreflang: "x-default", href: xDefaultHref });
  return links;
}
function alternateTags(links) {
  return links.map((link) => `<link rel="alternate" hreflang="${esc(link.hreflang)}" href="${esc(link.href)}">`).join("\n");
}
function seoLinks(links, lang) {
  if (!INDEXED.has(lang)) return [];
  const allowed = new Set(INDEXED_LANGS.map((code) => UI[code].html));
  return links.filter((link) => link.hreflang === "x-default" || allowed.has(link.hreflang));
}
function jsonScript(data) {
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

const homeEntries = LANGS.map((lang) => ({ hreflang: UI[lang].html, path: `${lang}/`, lang }));
const homeLinks = cluster(homeEntries, abs(""));

const reserved = new Map();
function claim(lang, slug, owner) {
  const key = `${lang}:${slug}`;
  if (reserved.has(key)) throw new Error(`URL collision ${key}: ${reserved.get(key)} and ${owner}`);
  reserved.set(key, owner);
}

for (const lang of LANGS) {
  claim(lang, UI[lang].aboutSlug, "about");
  claim(lang, UI[lang].privacySlug, "privacy");
  if (CONTACT_LANGS.includes(lang)) claim(lang, CONTACT[lang].slug, "contact");
  if (lang === "sv" || lang === "en") {
    claim(lang, guideFolder(lang), "guides");
    for (const guide of GUIDES) claim(lang, `${guideFolder(lang)}/${guide[lang].slug}`, `guide:${guide.id}`);
  }
  for (const category of CATEGORIES) claim(lang, UI[lang].categories[category.id].slug, `category:${category.id}`);
}
for (const pair of PAIRS) {
  const ids = CATEGORY_BY_ID[pair.category].units;
  if (!ids.includes(pair.from) || !ids.includes(pair.to)) {
    throw new Error(`pair ${pair.from}->${pair.to} is outside ${pair.category}`);
  }
  for (const lang of LANGS) claim(lang, pairSlug(pair, lang), `${pair.from}-${pair.to}`);
}

let version = "0";
function asset(from, file) {
  return rel(from, `assets/${file}?v=${version}`);
}
function ad(label, slot, className) {
  return `<aside class="ad-slot ${className}" data-ad-slot="${slot}" hidden><p class="ad-label">${esc(label)}</p><div class="ad-frame" data-ad-frame="${slot}"></div></aside>`;
}
function crumbs(path, ui, items) {
  const html = items.map((item, index) => {
    if (index === items.length - 1) return `<li aria-current="page">${esc(item.label)}</li>`;
    return `<li><a href="${esc(rel(path, item.path))}">${esc(item.label)}</a></li>`;
  }).join("");
  return `<nav class="crumbs" aria-label="${esc(ui.breadcrumbLabel)}"><ol>${html}</ol></nav>`;
}
function langLinks(path, links, current) {
  return SWITCH_LANGS.map((lang) => {
    const entry = links.find((link) => link.hreflang === UI[lang].html);
    const href = entry ? rel(path, entry.href.replace(`${SITE}/`, "")) : rel(path, `${lang}/`);
    const currentAttr = lang === current ? ' aria-current="page"' : "";
    return `<li><a href="${esc(href)}" hreflang="${esc(UI[lang].html)}" lang="${esc(UI[lang].html)}" data-lang="${lang}"${currentAttr}><img class="flag" src="${esc(rel(path, `assets/flags/${lang}.svg?v=${version}`))}" alt="" width="20" height="14">${esc(UI[lang].name)}</a></li>`;
  }).join("");
}
const themeBoot = `<meta id="theme-color" name="theme-color" content="#f3efe6">
<meta id="color-scheme" name="color-scheme" content="light dark">
<script>
(function () {
  var mode = "auto";
  try {
    var stored = localStorage.getItem("convspark.theme");
    if (stored === "light" || stored === "dark" || stored === "auto") mode = stored;
  } catch (e) {}
  var root = document.documentElement;
  root.setAttribute("data-theme", mode);
  var dark = mode === "dark" || (mode !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  root.style.colorScheme = dark ? "dark" : "light";
  var theme = document.getElementById("theme-color");
  if (theme) theme.setAttribute("content", dark ? "#141311" : "#f3efe6");
  var scheme = document.getElementById("color-scheme");
  if (scheme) scheme.setAttribute("content", mode === "auto" ? "light dark" : (dark ? "dark" : "light"));
})();
</script>`;

function themeControl(ui) {
  const icon = (cls, body) => `<svg class="theme-icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
  const group = ui.themeGroup || UI.en.themeGroup;
  const auto = ui.themeAuto || UI.en.themeAuto;
  const light = ui.themeLight || UI.en.themeLight;
  const dark = ui.themeDark || UI.en.themeDark;
  return `<div class="theme">
        <button type="button" class="theme-btn" id="theme-button" aria-haspopup="menu" aria-expanded="false" aria-controls="theme-menu" aria-label="${esc(group)}: ${esc(auto)}" data-label-group="${esc(group)}" data-label-auto="${esc(auto)}" data-label-light="${esc(light)}" data-label-dark="${esc(dark)}">
          ${icon("theme-icon-auto", '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor" stroke="none"/>')}
          ${icon("theme-icon-light", '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>')}
          ${icon("theme-icon-dark", '<path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5z"/>')}
        </button>
        <ul id="theme-menu" class="menu" role="menu" hidden>
          <li role="none"><button type="button" role="menuitemradio" data-theme-choice="auto" aria-checked="true">${esc(auto)}</button></li>
          <li role="none"><button type="button" role="menuitemradio" data-theme-choice="light" aria-checked="false">${esc(light)}</button></li>
          <li role="none"><button type="button" role="menuitemradio" data-theme-choice="dark" aria-checked="false">${esc(dark)}</button></li>
        </ul>
      </div>`;
}

function header(path, ui, links, current, withSearch) {
  const home = rel(path, `${current}/`);
  const search = withSearch ? `<form class="search" role="search" action="${esc(home)}" method="get">
        <label class="sr-only" for="q">${esc(ui.searchLabel)}</label>
        <input id="q" name="q" type="search" autocomplete="off" placeholder="${esc(ui.searchPlaceholder)}" aria-autocomplete="list" aria-controls="search-results" aria-expanded="false" data-empty="${esc(ui.noResults)}">
        <ul id="search-results" class="search-results" role="listbox" hidden></ul>
      </form>` : "";
  return `<header class="top">
      <a class="brand" href="${esc(home)}">${LOGO}<span>ConvSpark</span></a>
      ${search}
      ${themeControl(ui)}
      <nav class="lang" aria-label="${esc(ui.langLabel)}">
        <button type="button" class="lang-btn" data-lang-button aria-expanded="false" aria-controls="lang-menu">
          <img class="flag" src="${esc(rel(path, `assets/flags/${current}.svg?v=${version}`))}" alt="" width="20" height="14">
          <span>${esc(ui.name)}</span>
        </button>
        <ul id="lang-menu" class="menu" hidden>${langLinks(path, links, current)}</ul>
      </nav>
      <nav class="site-nav" aria-label="ConvSpark">${siteLinks(path, current)}</nav>
    </header>`;
}
function privacyTarget(lang) {
  if (PRIVACY_LANGS.includes(lang)) return `${lang}/${UI[lang].privacySlug}/`;
  return `en/${UI.en.privacySlug}/`;
}
function contactTarget(lang) {
  if (CONTACT_LANGS.includes(lang)) return `${lang}/${CONTACT[lang].slug}/`;
  return `en/${CONTACT.en.slug}/`;
}
function contactLabel(lang) {
  if (CONTACT[lang]) return CONTACT[lang].name;
  return CONTACT_LABEL[lang] || CONTACT.en.name;
}
function guideFolder(lang) {
  return lang === "sv" ? "guider" : "guides";
}
function guidePath(lang, guide) {
  return `${lang}/${guideFolder(lang)}/${guide[lang].slug}/`;
}
function guideListPath(lang) {
  return `${lang}/${guideFolder(lang)}/`;
}
function siteLinks(path, lang) {
  const ui = UI[lang];
  const items = lang === "sv" || lang === "en"
    ? [
      { href: `${lang}/`, label: lang === "sv" ? "Omvandlare" : "Converter" },
      { href: guideListPath(lang), label: lang === "sv" ? "Guider" : "Guides", prefix: guideListPath(lang) },
      { href: `${lang}/${ui.aboutSlug}/`, label: ui.aboutName },
      { href: contactTarget(lang), label: contactLabel(lang) },
      { href: privacyTarget(lang), label: ui.privacyName }
    ]
    : [
      { href: `${lang}/${ui.aboutSlug}/`, label: ui.aboutName },
      { href: contactTarget(lang), label: contactLabel(lang) },
      { href: privacyTarget(lang), label: ui.privacyName }
    ];
  return items.map((item) => {
    const current = item.prefix ? path.startsWith(item.prefix) : item.href === path;
    return `<a href="${esc(rel(path, item.href))}"${current ? ' aria-current="page"' : ""}>${esc(item.label)}</a>`;
  }).join("");
}
function guideForPair(lang, from, to) {
  if (lang !== "sv" && lang !== "en") return null;
  return GUIDES.find((guide) => guide.links.some((link) => link.from === from && link.to === to)) || null;
}
function guideLinkHtml(path, lang, from, to) {
  const guide = guideForPair(lang, from, to);
  if (!guide) return "";
  const label = lang === "sv" ? "Längre guide" : "Longer guide";
  return `<p><a href="${esc(rel(path, guidePath(lang, guide)))}">${esc(label)}: ${esc(guide[lang].title)}</a></p>`;
}
function answerParts(fromId, toId, lang) {
  const ui = UI[lang];
  const from = UNIT_BY_ID[fromId];
  const to = UNIT_BY_ID[toId];
  const anchors = { C: [0, 100], F: [32, 212], K: [0, 273.15] };
  const fmt = (value) => formatNumber(value, ui.html, "sig", 8);
  if (from.type === "affine" && anchors[from.id]) {
    return anchors[from.id].map((sample) => `${fmt(sample)} ${from.name[lang]} = ${fmt(convert(sample, from, to))} ${to.name[lang]}`);
  }
  return [`1 ${from.name[lang]} = ${fmt(convert(1, from, to))} ${to.name[lang]}`];
}
function answerHtml(fromId, toId, lang, { endPeriod = true } = {}) {
  const from = UNIT_BY_ID[fromId];
  const to = UNIT_BY_ID[toId];
  const parts = answerParts(fromId, toId, lang);
  const breakCelsius = (lang === "sv" || lang === "en") && from.id === "C" && to.id === "F" && parts.length > 1;
  const body = parts.map((part) => esc(part)).join(breakCelsius ? ".<br>" : ". ");
  return endPeriod ? `${body}.` : body;
}
function directAnswerHtml(fromId, toId, lang) {
  if (lang !== "sv" && lang !== "en") return "";
  const formula = describeConversion(UNIT_BY_ID[fromId], UNIT_BY_ID[toId], UI[lang].html);
  return `<p class="direct-answer"><strong>${answerHtml(fromId, toId, lang)}</strong><span class="answer-formula">${esc(formula)}</span></p>`;
}
function liveFormula(formula, lang) {
  if (lang === "sv" || lang === "en") return "";
  return `<p id="formula" class="formula">${esc(formula)}</p>`;
}
function sourceLinksHtml(lang) {
  const bipm = "https://www.bipm.org/en/publications/si-brochure";
  const nist = "https://www.nist.gov/pml/special-publication-811";
  const brochure = lang === "sv" ? "SI-broschyren (BIPM)" : "SI Brochure (BIPM)";
  return `<a href="${bipm}">${esc(brochure)}</a>. <a href="${nist}">NIST SP 811</a>.`;
}
function sourcesHtml(categoryId, lang) {
  if (lang !== "sv" && lang !== "en") return "";
  const text = SOURCES[lang]?.[categoryId];
  if (!text) return "";
  const label = lang === "sv" ? "Källor" : "Sources";
  return `<p class="sources"><strong>${esc(label)}.</strong> ${esc(text)} ${sourceLinksHtml(lang)}</p>`;
}
function updatedHtml(lang) {
  if (lang !== "sv" && lang !== "en") return "";
  const label = lang === "sv" ? "Senast uppdaterad" : "Last updated";
  const shown = lang === "sv" ? "16 december 2026" : "16 December 2026";
  return `<p class="updated"><time datetime="2026-12-16">${esc(label)} ${esc(shown)}</time></p>`;
}
function optional(html) {
  return html ? `\n        ${html}` : "";
}
function homeFacts(lang, fromPath) {
  if (lang !== "sv" && lang !== "en") return "";
  const picks = [["in", "cm"], ["lb", "kg"], ["C", "F"]];
  const bits = picks.map(([from, to]) => {
    const pair = PAIRS.find((item) => item.from === from && item.to === to);
    const text = from === "lb" && to === "kg"
      ? esc(`1 ${UNIT_BY_ID.lb.name[lang]} = ${formatNumber(convert(1, UNIT_BY_ID.lb, UNIT_BY_ID.g), UI[lang].html, "sig", 8)} ${lang === "sv" ? "gram" : "grams"}`)
      : answerHtml(from, to, lang, { endPeriod: false });
    return `<a href="${esc(rel(fromPath, `${lang}/${pairSlug(pair, lang)}/`))}">${text}</a>`;
  }).join("");
  return `<p class="direct-answer direct-answer-links">${bits}</p>`;
}
function webPageLd(path, lang) {
  return {
    "@type": "WebPage",
    "@id": abs(path),
    url: abs(path),
    inLanguage: UI[lang].html,
    dateModified: "2026-12-16",
    isPartOf: { "@type": "WebSite", name: "ConvSpark", url: `${SITE}/` }
  };
}
function faqLd(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a }
    }))
  };
}
function reviewed(lang, nodes, path) {
  if (lang === "sv" || lang === "en") nodes.push(webPageLd(path, lang));
  return nodes;
}
function blockHtml(block) {
  if (block.type === "h2") return `<h2>${esc(block.text)}</h2>`;
  if (block.type === "p") return `<p>${esc(block.text)}</p>`;
  if (block.type === "ul") return `<ul>${block.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
  const head = block.headers.map((cell) => `<th>${esc(cell)}</th>`).join("");
  const rows = block.rows.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("");
  return `<div class="table-wrap"><table><caption>${esc(block.caption)}</caption><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}
function footer(path, lang) {
  const ui = UI[lang];
  return `<footer class="footer">
      <nav aria-label="ConvSpark">
        ${siteLinks(path, lang)}
        <a href="mailto:privacy@convspark.com">privacy@convspark.com</a>
        <a id="report-problem" href="mailto:error@convspark.com" data-subject="${esc(ui.reportSubject)}" data-prompt="${esc(ui.reportPrompt)}">${esc(ui.reportLink)}</a>
        <button type="button" class="text-link" id="cookie-settings">${esc(ui.cookieSettings)}</button>
      </nav>
      <p>${esc(ui.footerNote)}</p>
    </footer>`;
}
function copyHtml(lang, id) {
  const block = PAGE_COPY[`${lang}:${id}`];
  if (!block) return "";
  return block.map((para) => `<p>${esc(para)}</p>`).join("");
}
function policyHtml(doc) {
  const linked = (text) => esc(text)
    .replaceAll("error@convspark.com", `<a href="mailto:error@convspark.com">error@convspark.com</a>`)
    .replaceAll("privacy@convspark.com", `<a href="mailto:privacy@convspark.com">privacy@convspark.com</a>`)
    .replaceAll("https://policies.google.com/technologies/partner-sites", `<a href="https://policies.google.com/technologies/partner-sites">https://policies.google.com/technologies/partner-sites</a>`)
    .replaceAll("https://adssettings.google.com", `<a href="https://adssettings.google.com">https://adssettings.google.com</a>`)
    .replaceAll("imy.se", `<a href="https://www.imy.se/">imy.se</a>`);
  const updated = doc.updated ? `<p>${esc(doc.updatedLabel)} ${esc(doc.updated)}</p>` : "";
  return updated + doc.sections.map((section) => {
    const paras = (section.paras || []).map((para) => `<p>${linked(para)}</p>`).join("");
    const list = section.list ? `<ul>${section.list.map((item) => `<li>${linked(item)}</li>`).join("")}</ul>` : "";
    return `<h2>${esc(section.h)}</h2>${paras}${list}`;
  }).join("");
}
function notices(ui) {
  return `<aside id="suggest" class="banner" hidden>
      <p id="suggest-text"></p>
      <div class="banner-actions">
        <button type="button" class="btn primary" id="suggest-yes"></button>
        <button type="button" class="btn ghost" id="suggest-no"></button>
      </div>
    </aside>
    <section id="consent" class="banner" aria-labelledby="consent-title">
      <h2 id="consent-title">${esc(ui.consentTitle)}</h2>
      <p>${esc(ui.consentText)}</p>
      <div class="banner-actions">
        <button type="button" class="btn primary" id="consent-accept">${esc(ui.consentAccept)}</button>
        <button type="button" class="btn ghost" id="consent-necessary">${esc(ui.consentNecessary)}</button>
        <button type="button" class="btn ghost" id="consent-settings" aria-expanded="false" aria-controls="consent-panel">${esc(ui.consentSettings)}</button>
      </div>
      <div id="consent-panel" hidden>
        <div class="checks">
          <label><input type="checkbox" checked disabled> <span><strong>${esc(ui.consentNecessaryLabel)}</strong><br><span class="hint">${esc(ui.consentNecessaryHelp)}</span></span></label>
          <label><input type="checkbox" id="consent-ads"> <span><strong>${esc(ui.consentAdsLabel)}</strong><br><span class="hint">${esc(ui.consentAdsHelp)}</span></span></label>
          <label><input type="checkbox" id="consent-analytics"> <span><strong>${esc(ui.consentAnalyticsLabel)}</strong><br><span class="hint">${esc(ui.consentAnalyticsHelp)}</span></span></label>
        </div>
        <p><button type="button" class="btn primary" id="consent-save">${esc(ui.consentSave)}</button></p>
      </div>
    </section>`;
}
function documentHtml({ path, lang, title, description, links, jsonld, main, search }) {
  const ui = UI[lang];
  const depth = depthOf(path);
  const robots = INDEXED.has(lang) ? "index,follow" : "noindex,follow";
  const alternates = seoLinks(links, lang);
  const dataRoot = depth >= 2 ? "../" : "";
  const dataSearch = search ? (depth >= 2 ? "../search.json" : "search.json") : "";
  const dir = RTL_LANGS.has(lang) ? "rtl" : "ltr";
  const adsense = (lang === "sv" || lang === "en") && path !== "sv/integritet/" && path !== "en/privacy/"
    ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5635643956039757" crossorigin="anonymous"></script>`
    : "";
  return `<!DOCTYPE html>
<html lang="${esc(ui.html)}" dir="${dir}" data-lang="${esc(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${themeBoot}
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${esc(abs(path))}">
${alternateTags(alternates)}
<meta property="og:type" content="website">
<meta property="og:site_name" content="ConvSpark">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(abs(path))}">
<meta property="og:locale" content="${esc(ui.og)}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<link rel="icon" href="${esc(asset(path, "favicon.svg"))}" type="image/svg+xml">
<link rel="manifest" href="${esc(rel(path, "manifest.webmanifest"))}">
<link rel="stylesheet" href="${esc(asset(path, "style.css"))}">
${adsense}
<script>try{if(localStorage.getItem("convspark.consent"))document.documentElement.classList.add("consent-known");}catch(e){}</script>
${jsonScript(jsonld)}
</head>
<body data-lang="${esc(lang)}" data-root="${esc(dataRoot)}"${dataSearch ? ` data-search="${esc(dataSearch)}"` : ""}>
<a class="skip" href="#content">${esc(ui.skip)}</a>
<div class="wrap">
${notices(ui)}
${header(path, ui, links, lang, search)}
<main id="content">
${main}
</main>
${footer(path, lang)}
</div>
<script src="${esc(asset(path, "config.js"))}"></script>
<script src="${esc(asset(path, "consent.js"))}"></script>
<script src="${esc(asset(path, "suggest.js"))}"></script>
<script type="module" src="${esc(asset(path, "app.js"))}"></script>
</body>
</html>
`;
}
function breadcrumbLd(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: abs(item.path)
    }))
  };
}
function websiteLd(path, lang) {
  const ui = UI[lang];
  return {
    "@type": "WebSite",
    name: "ConvSpark",
    url: abs(path),
    inLanguage: ui.html,
    potentialAction: {
      "@type": "SearchAction",
      target: `${abs(path)}?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };
}
function appLd(path, lang) {
  return {
    "@type": "WebApplication",
    name: "ConvSpark",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    url: abs(path),
    inLanguage: UI[lang].html,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
  };
}
function graph(nodes) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

function tableHtml(fromId, toId, lang, ui) {
  const from = UNIT_BY_ID[fromId];
  const to = UNIT_BY_ID[toId];
  const samples = from.samples || [1, 2, 5, 10, 20, 50, 100];
  const rows = samples.map((sample) => {
    const value = convert(sample, from, to);
    const right = Number.isFinite(value) ? formatNumber(value, ui.html, "sig", 10) : "—";
    return `<tr><td>${esc(formatNumber(sample, ui.html, "sig", 10))}</td><td>${esc(right)}</td></tr>`;
  }).join("");
  return `<div class="table-wrap"><table>
      <caption>${esc(ui.tableHeading)}</caption>
      <thead><tr><th id="table-from" scope="col">${esc(from.name[lang])}</th><th id="table-to" scope="col">${esc(to.name[lang])}</th></tr></thead>
      <tbody id="value-body">${rows}</tbody>
    </table></div>`;
}
function converterHtml(categoryId, fromId, toId, lang) {
  const ui = UI[lang];
  const units = CATEGORY_BY_ID[categoryId].units.map((id) => unitPayload(UNIT_BY_ID[id], lang));
  const options = (selected) => units.map((unit) => `<option value="${esc(unit.id)}"${unit.id === selected ? " selected" : ""}>${esc(unit.name)} (${esc(unit.symbol)})</option>`).join("");
  const payload = JSON.stringify({ units, from: fromId, to: toId }).replace(/</g, "\\u003c");
  return `<form id="converter" class="panel" action="#content" data-line="${esc(ui.resultLine)}" data-invalid="${esc(ui.invalidNumber)}" data-copied="${esc(ui.copiedLabel)}" data-copyfail="${esc(ui.copyFail)}">
      <div class="field"><label for="amount">${esc(ui.amountLabel)}</label><input id="amount" name="amount" type="text" inputmode="decimal" autocomplete="off" value="1"></div>
      <div class="unit-row">
        <div class="field"><label for="from">${esc(ui.fromLabel)}</label><select id="from">${options(fromId)}</select></div>
        <button type="button" class="btn ghost swap" id="swap">${esc(ui.swapLabel)}</button>
        <div class="field"><label for="to">${esc(ui.toLabel)}</label><select id="to">${options(toId)}</select></div>
      </div>
      <p id="result" class="result" aria-live="polite"></p>
      <fieldset class="precision"><legend>${esc(ui.precisionLegend)}</legend>
        <label><input type="radio" name="precision" value="sig" checked> ${esc(ui.significantLabel)}</label>
        <label><input type="radio" name="precision" value="dec"> ${esc(ui.decimalsLabel)}</label>
        <label for="digits">${esc(ui.digitsLabel)}</label>
        <input id="digits" type="number" min="1" max="12" value="10">
      </fieldset>
      <div class="actions"><button type="button" class="btn primary" id="copy">${esc(ui.copyLabel)}</button></div>
      <p id="copy-status" class="sr-only" aria-live="polite"></p>
    </form>
    <script type="application/json" id="conv-data">${payload}</script>`;
}
function relatedHtml(categoryId, lang, skipSlug) {
  const ui = UI[lang];
  const links = PAIRS.filter((pair) => pair.category === categoryId && pairSlug(pair, lang) !== skipSlug)
    .slice(0, 8)
    .map((pair) => `<a href="${esc(`../${pairSlug(pair, lang)}/`)}">${esc(pairTitle(pair, lang))}</a>`)
    .join("");
  if (!links) return "";
  return `<section class="sidebar-block"><h2>${esc(ui.relatedHeading)}</h2><div class="pills">${links}</div></section>`;
}

function renderPage(spec) {
  pages.push(spec);
}

for (const lang of ALL_LANGS) rmSync(join(root, lang), { recursive: true, force: true });

const suggest = {};
for (const lang of LANGS) {
  suggest[lang] = { text: UI[lang].suggest.text, yes: UI[lang].suggest.yes, no: UI[lang].suggest.no };
}
write("assets/suggest.js", `window.CONVSPARK_SUGGEST = ${JSON.stringify(suggest)};\n`);
const sourceApp = readFileSync(join(root, "src/client/app.js"), "utf8");
if (!sourceApp.includes("__V__") || !sourceApp.includes("__ACTIVE_LANGS__")) {
  throw new Error("app.js is missing __V__ or __ACTIVE_LANGS__");
}
const hash = createHash("sha256");
for (const file of ["assets/style.css", "assets/convert.js", "assets/search.js", "assets/consent.js", "assets/config.js", "assets/suggest.js", "assets/flags/en.svg", "_headers", "_redirects"]) {
  hash.update(readFileSync(join(root, file)));
}
hash.update(JSON.stringify(LANGS));
hash.update(JSON.stringify(INDEXED_LANGS));
hash.update(JSON.stringify(SWITCH_LANGS));
hash.update(JSON.stringify(PRIVACY));
hash.update(JSON.stringify(ARTICLES));
hash.update(JSON.stringify(PAGE_COPY));
hash.update(JSON.stringify(CONTACT));
hash.update(JSON.stringify(GUIDES));
hash.update(JSON.stringify(SOURCES));
hash.update(sourceApp);
version = hash.digest("hex").slice(0, 10);
write("assets/app.js", sourceApp.replaceAll("__V__", version).replaceAll("__ACTIVE_LANGS__", JSON.stringify(LANGS)));

renderPage({
  file: "index.html",
  path: "",
  lang: "en",
  title: "ConvSpark — choose a language",
  description: "Choose a language for the ConvSpark unit converter.",
  links: homeLinks,
  search: false,
  jsonld: graph([websiteLd("", "en")]),
  main: `<h1>ConvSpark</h1>
    <p class="lead">Choose a language. If JavaScript is available, this page opens your language, or asks when your browser is set to Swedish.</p>
    <ul class="lang-list">${SWITCH_LANGS.map((lang) => `<li><a href="${lang}/" hreflang="${esc(UI[lang].html)}" lang="${esc(UI[lang].html)}" data-lang="${lang}"><img class="flag" alt="" width="20" height="14" src="assets/flags/${lang}.svg?v=${version}">${esc(UI[lang].name)}</a></li>`).join("")}</ul>
    <script>
    (function () {
      var langs = ${JSON.stringify(LANGS)};
      function map(tag) {
        if (!tag) return null;
        var value = String(tag).toLowerCase();
        if (value === "en-gb" || value.indexOf("en-gb") === 0) return langs.indexOf("en-GB") >= 0 ? "en-GB" : (langs.indexOf("en") >= 0 ? "en" : null);
        var code = value.split("-")[0];
        if (value.indexOf("zh") === 0) code = "zh";
        if (value === "nb" || value === "nn" || value.indexOf("no") === 0) code = "no";
        return langs.indexOf(code) >= 0 ? code : null;
      }
      var choice = null;
      try { choice = JSON.parse(localStorage.getItem("convspark.langChoice") || "null"); } catch (e) {}
      if (choice && langs.indexOf(choice.lang) >= 0) { location.replace(choice.lang + "/"); return; }
      var list = navigator.languages || [navigator.language || ""];
      var detected = null;
      for (var i = 0; i < list.length; i++) { var mapped = map(list[i]); if (mapped) { detected = mapped; break; } }
      if (detected && detected !== "sv") location.replace(detected + "/");
      else if (!detected) location.replace("en/");
    })();
    </script>`
});

for (const lang of LANGS) {
  const ui = UI[lang];
  const path = `${lang}/`;
  const cards = CATEGORIES.map((category) => {
    const row = ui.categories[category.id];
    return `<a class="card" href="${esc(row.slug)}/"><span class="icon">${ICONS[category.id]}</span><strong>${esc(row.name)}</strong><span>${esc(row.blurb)}</span></a>`;
  }).join("");
  const popular = PAIRS.filter((pair) => pair.home).map((pair) => `<a href="${esc(pairSlug(pair, lang))}/">${esc(pairTitle(pair, lang))}</a>`).join("");
  const main = `<h1>${esc(ui.homeH1)}</h1><p class="lead">${esc(ui.tagline)}</p>${optional(homeFacts(lang, path))}
    <div class="layout"><div class="primary">
      ${ad(ui.adLabel, "mid", "ad-mid")}
      <section class="home-categories"><h2>${esc(ui.categoriesHeading)}</h2><div class="cards">${cards}</div></section>
      <section class="home-popular"><h2>${esc(ui.popularHeading)}</h2><div class="pills">${popular}</div></section>
      ${copyHtml(lang, "home")}${optional(updatedHtml(lang))}
      ${ad(ui.adLabel, "bottom", "ad-bottom")}
    </div></div>`;
  renderPage({
    file: `${lang}/index.html`,
    path,
    lang,
    title: ui.homeTitle,
    description: ui.homeDescription,
    links: homeLinks,
    search: true,
    jsonld: graph(reviewed(lang, [websiteLd(path, lang), appLd(path, lang)], path)),
    main
  });

  const aboutPath = `${lang}/${ui.aboutSlug}/`;
  const aboutLinks = cluster(LANGS.map((code) => ({ hreflang: UI[code].html, path: `${code}/${UI[code].aboutSlug}/` })), abs(`en/${UI.en.aboutSlug}/`));
  renderPage({
    file: `${lang}/${ui.aboutSlug}/index.html`,
    path: aboutPath,
    lang,
    title: `${ui.aboutTitle} – ConvSpark`,
    description: ui.aboutParas[0],
    links: aboutLinks,
    search: true,
    jsonld: graph(reviewed(lang, [breadcrumbLd([
      { label: ui.homeName, path },
      { label: ui.aboutName, path: aboutPath }
    ])], aboutPath)),
    main: `${crumbs(aboutPath, ui, [{ label: ui.homeName, path }, { label: ui.aboutName, path: aboutPath }])}
      <h1>${esc(ui.aboutTitle)}</h1>
      ${copyHtml(lang, "about") || ui.aboutParas.map((para) => `<p>${esc(para)}</p>`).join("")}${lang === "sv" || lang === "en" ? optional(`<p class="sources">${sourceLinksHtml(lang)}</p><p class="pills"><a href="${esc(rel(aboutPath, guideListPath(lang)))}">${lang === "sv" ? "Guider" : "Guides"}</a><a href="${esc(rel(aboutPath, `${lang}/${pairSlug(PAIRS.find((item) => item.from === "in" && item.to === "cm"), lang)}/`))}">${esc(pairTitle(PAIRS.find((item) => item.from === "in" && item.to === "cm"), lang))}</a></p>${updatedHtml(lang)}`) : ""}`
  });

  if (CONTACT_LANGS.includes(lang)) {
    const doc = CONTACT[lang];
    const contactPath = contactTarget(lang);
    const contactLinks = cluster(LANGS.map((code) => ({
      hreflang: UI[code].html,
      path: contactTarget(code)
    })), abs(contactTarget("en")));
    const paras = doc.paras.map((para) => `<p>${esc(para)
      .replaceAll("error@convspark.com", `<a href="mailto:error@convspark.com">error@convspark.com</a>`)
      .replaceAll("privacy@convspark.com", `<a href="mailto:privacy@convspark.com">privacy@convspark.com</a>`)}</p>`).join("");
    renderPage({
      file: `${contactPath}index.html`,
      path: contactPath,
      lang,
      title: `${doc.title} – ConvSpark`,
      description: doc.description,
      links: contactLinks,
      search: true,
      jsonld: graph([breadcrumbLd([
        { label: ui.homeName, path },
        { label: doc.name, path: contactPath }
      ])]),
      main: `${crumbs(contactPath, ui, [{ label: ui.homeName, path }, { label: doc.name, path: contactPath }])}
      <article class="policy"><h1>${esc(doc.title)}</h1>${paras}</article>`
    });
  }

  if (PRIVACY_LANGS.includes(lang)) {
    const doc = PRIVACY[lang];
    const privacyPath = privacyTarget(lang);
    const privacyLinks = cluster(LANGS.map((code) => ({
      hreflang: UI[code].html,
      path: privacyTarget(code)
    })), abs(privacyTarget("en")));
    renderPage({
      file: `${privacyPath}index.html`,
      path: privacyPath,
      lang,
      title: `${doc.title} – ConvSpark`,
      description: doc.description,
      links: privacyLinks,
      search: true,
      jsonld: graph([breadcrumbLd([
        { label: ui.homeName, path },
        { label: doc.title, path: privacyPath }
      ])]),
      main: `${crumbs(privacyPath, ui, [{ label: ui.homeName, path }, { label: doc.title, path: privacyPath }])}
      <article class="policy"><h1>${esc(doc.title)}</h1>${policyHtml(doc)}</article>`
    });
  }

  if (lang === "sv" || lang === "en") {
    const listPath = guideListPath(lang);
    const listLabel = lang === "sv" ? "Guider" : "Guides";
    const listTitle = lang === "sv" ? "Guider till vanliga omvandlingar" : "Guides to common conversions";
    const listDescription = lang === "sv"
      ? "Längre förklaringar av de omvandlingar som söks oftast, med exakta faktorer, tabeller och vanliga fel."
      : "Longer explanations of the conversions people look up most, with exact factors, tables and common mistakes.";
    const listLinks = cluster([
      { hreflang: "en", path: guideListPath("en") },
      { hreflang: "sv", path: guideListPath("sv") }
    ], abs(guideListPath("en")));
    const cards = GUIDES.map((guide) => `<a class="card" href="${esc(guide[lang].slug)}/"><strong>${esc(guide[lang].title)}</strong><span>${esc(guide[lang].description)}</span></a>`).join("");
    const intro = lang === "sv"
      ? "Varje guide räknar med samma faktorer som omvandlaren. En amerikansk cup är inte en metrisk kopp, en gallon är inte alltid samma gallon, och en tum är exakt 2,54 cm."
      : "Each guide uses the same factors as the converter. A US cup is not a metric cup, a gallon is not always the same gallon, and an inch is exactly 2.54 cm.";
    renderPage({
      file: `${listPath}index.html`,
      path: listPath,
      lang,
      title: `${listTitle} – ConvSpark`,
      description: listDescription,
      links: listLinks,
      search: true,
      jsonld: graph(reviewed(lang, [breadcrumbLd([
        { label: ui.homeName, path },
        { label: listLabel, path: listPath }
      ])], listPath)),
      main: `${crumbs(listPath, ui, [{ label: ui.homeName, path }, { label: listLabel, path: listPath }])}
        <h1>${esc(listTitle)}</h1>
        ${homeFacts(lang, listPath)}
        <p>${esc(intro)}</p>
        <div class="cards">${cards}</div>
        ${updatedHtml(lang)}`
    });
    for (const guide of GUIDES) {
      const gPath = guidePath(lang, guide);
      const gLinks = cluster([
        { hreflang: "en", path: guidePath("en", guide) },
        { hreflang: "sv", path: guidePath("sv", guide) }
      ], abs(guidePath("en", guide)));
      const related = guide.links.map((link) => {
        const pairPath = `${lang}/${pairSlug(link, lang)}/`;
        return `<a href="${esc(rel(gPath, pairPath))}">${esc(pairTitle(link, lang))}</a>`;
      }).join("");
      const relatedLabel = lang === "sv" ? "Räkna om på ConvSpark" : "Convert it on ConvSpark";
      const lines = guide.links.slice(0, 3).map((link) => `<strong>${answerHtml(link.from, link.to, lang)}</strong>`).join("");
      const faqs = guide[lang].faqs || [];
      const faqTitle = lang === "sv" ? "Vanliga frågor" : "Common questions";
      const faqHtml = faqs.map((item) => `<article><h3>${esc(item.q)}</h3><p>${esc(item.a)}</p></article>`).join("");
      const guidePair = PAIRS.find((item) => item.from === guide.links[0].from && item.to === guide.links[0].to);
      const guideNodes = [breadcrumbLd([
        { label: ui.homeName, path },
        { label: listLabel, path: listPath },
        { label: guide[lang].title, path: gPath }
      ])];
      if (faqs.length) guideNodes.push(faqLd(faqs));
      renderPage({
        file: `${gPath}index.html`,
        path: gPath,
        lang,
        title: `${guide[lang].title} – ConvSpark`,
        description: guide[lang].description,
        links: gLinks,
        search: true,
        jsonld: graph(reviewed(lang, guideNodes, gPath)),
        main: `${crumbs(gPath, ui, [
          { label: ui.homeName, path },
          { label: listLabel, path: listPath },
          { label: guide[lang].title, path: gPath }
        ])}
          <article class="guide"><h1>${esc(guide[lang].title)}</h1>
          <p class="direct-answer">${lines}</p>
          <p class="pills">${related}</p>
          ${guide[lang].blocks.map(blockHtml).join("")}
          ${sourcesHtml(guidePair?.category, lang)}
          ${updatedHtml(lang)}
          <section class="faq" aria-labelledby="guide-faq-title"><h2 id="guide-faq-title">${esc(faqTitle)}</h2>${faqHtml}</section>
          <h2>${esc(relatedLabel)}</h2>
          <p class="pills">${related}</p>
          </article>`
      });
    }
  }

  for (const category of CATEGORIES) {
    const row = ui.categories[category.id];
    const catPath = `${lang}/${row.slug}/`;
    const catLinks = cluster(LANGS.map((code) => ({
      hreflang: UI[code].html,
      path: `${code}/${UI[code].categories[category.id].slug}/`
    })), abs(`en/${UI.en.categories[category.id].slug}/`));
    const fallback = PAIRS.find((pair) => pair.category === category.id && pair.home) || PAIRS.find((pair) => pair.category === category.id);
    const main = `${crumbs(catPath, ui, [{ label: ui.homeName, path }, { label: row.name, path: catPath }])}
      <div class="layout"><div class="primary">
        <h1>${esc(row.name)}</h1>${optional(directAnswerHtml(fallback.from, fallback.to, lang))}
        <p class="lead">${esc(row.blurb)}</p>
        <noscript><p>${esc(ui.noscript)}</p></noscript>
        ${converterHtml(category.id, fallback.from, fallback.to, lang)}
        ${liveFormula(describeConversion(UNIT_BY_ID[fallback.from], UNIT_BY_ID[fallback.to], ui.html), lang)}
        ${ad(ui.adLabel, "mid", "ad-mid")}
        ${copyHtml(lang, category.id)}
        ${tableHtml(fallback.from, fallback.to, lang, ui)}${optional(sourcesHtml(category.id, lang))}${optional(updatedHtml(lang))}
        ${ad(ui.adLabel, "bottom", "ad-bottom")}
      </div><aside class="sidebar">${relatedHtml(category.id, lang, "")}</aside></div>`;
    renderPage({
      file: `${lang}/${row.slug}/index.html`,
      path: catPath,
      lang,
      title: `${row.name} – ConvSpark`,
      description: fill(ui.metaCategory, { name: row.name }),
      links: catLinks,
      search: true,
      jsonld: graph(reviewed(lang, [
        breadcrumbLd([{ label: ui.homeName, path }, { label: row.name, path: catPath }]),
        appLd(catPath, lang)
      ], catPath)),
      main
    });
  }
}

for (const pair of PAIRS) {
  const links = cluster(LANGS.map((lang) => ({
    hreflang: UI[lang].html,
    path: `${lang}/${pairSlug(pair, lang)}/`
  })), abs(`en/${pairSlug(pair, "en")}/`));
  for (const lang of LANGS) {
    const ui = UI[lang];
    const slug = pairSlug(pair, lang);
    const path = `${lang}/${slug}/`;
    const home = `${lang}/`;
    const category = ui.categories[pair.category];
    const catPath = `${lang}/${category.slug}/`;
    const title = pairTitle(pair, lang);
    const value = formatNumber(convert(1, UNIT_BY_ID[pair.from], UNIT_BY_ID[pair.to]), ui.html, "sig", 10);
    const map = {
      from: UNIT_BY_ID[pair.from].name[lang],
      to: UNIT_BY_ID[pair.to].name[lang],
      value,
      formula: describeConversion(UNIT_BY_ID[pair.from], UNIT_BY_ID[pair.to], ui.html)
    };
    const article = ARTICLES[`${lang}:${pair.from}:${pair.to}`];
    const faqs = article?.faqs || [
      { q: fill(ui.faqHowMany, map), a: fill(ui.faqHowManyAnswer, map) },
      { q: fill(ui.faqHow, map), a: fill(ui.faqHowAnswer, map) }
    ];
    const lead = article?.lead || fill(ui.intro, map);
    const story = article ? article.body.map((para) => `<p>${esc(para)}</p>`).join("") : "";
    const faqHtml = faqs.map((item) => `<article><h3>${esc(item.q)}</h3><p>${esc(item.a)}</p></article>`).join("");
    const main = `${crumbs(path, ui, [{ label: ui.homeName, path: home }, { label: category.name, path: catPath }, { label: title, path }])}
      <div class="layout"><div class="primary">
        <h1>${esc(title)}</h1>${optional(directAnswerHtml(pair.from, pair.to, lang))}${optional(guideLinkHtml(path, lang, pair.from, pair.to))}
        <p>${esc(lead)}</p>
        <noscript><p>${esc(ui.noscript)}</p></noscript>
        ${converterHtml(pair.category, pair.from, pair.to, lang)}
        ${liveFormula(map.formula, lang)}
        ${ad(ui.adLabel, "mid", "ad-mid")}
        ${story}
        ${tableHtml(pair.from, pair.to, lang, ui)}${optional(sourcesHtml(pair.category, lang))}${optional(updatedHtml(lang))}
        <section class="faq" aria-labelledby="faq-title"><h2 id="faq-title">${esc(ui.formulaHeading)}</h2>
          ${faqHtml}
        </section>
        ${lang === "sv" || lang === "en" ? "" : guideLinkHtml(path, lang, pair.from, pair.to)}
        ${ad(ui.adLabel, "bottom", "ad-bottom")}
      </div><aside class="sidebar">${relatedHtml(pair.category, lang, slug)}</aside></div>`;
    renderPage({
      file: `${lang}/${slug}/index.html`,
      path,
      lang,
      title: `${title} – ConvSpark`,
      description: fill(ui.metaPair, map),
      links,
      search: true,
      jsonld: graph(reviewed(lang, [
        breadcrumbLd([
          { label: ui.homeName, path: home },
          { label: category.name, path: catPath },
          { label: title, path }
        ]),
        faqLd(faqs)
      ], path)),
      main
    });
  }
}

for (const spec of pages) {
  write(spec.file, documentHtml(spec));
}

for (const lang of LANGS) {
  const ui = UI[lang];
  const items = [];
  for (const category of CATEGORIES) {
    const row = ui.categories[category.id];
    items.push({
      t: row.name,
      q: `${row.name} ${row.blurb} ${row.slug}`,
      s: `${row.slug}/`,
      k: "category"
    });
  }
  for (const pair of PAIRS) {
    const from = UNIT_BY_ID[pair.from];
    const to = UNIT_BY_ID[pair.to];
    const title = pairTitle(pair, lang);
    items.push({
      t: title,
      q: [title, from.symbol, to.symbol, from.name[lang], to.name[lang], from.slug[lang], to.slug[lang], pairSlug(pair, lang)].join(" "),
      s: `${pairSlug(pair, lang)}/`,
      k: "pair"
    });
  }
  if (lang === "sv" || lang === "en") {
    for (const guide of GUIDES) {
      items.push({
        t: guide[lang].title,
        q: `${guide[lang].title} ${guide[lang].description} ${guide[lang].slug}`,
        s: `${guideFolder(lang)}/${guide[lang].slug}/`,
        k: "guide"
      });
    }
  }
  for (const category of CATEGORIES) {
    for (const id of category.units) {
      const unit = UNIT_BY_ID[id];
      if (unit.category !== category.id) continue;
      items.push({
        t: `${unit.name[lang]} (${unit.symbol})`,
        q: `${unit.name[lang]} ${unit.symbol} ${unit.slug[lang]}`,
        s: `${ui.categories[category.id].slug}/?from=${unit.id}`,
        k: "unit"
      });
    }
  }
  write(`${lang}/search.json`, JSON.stringify({ items }));
}

const sitemap = [`<?xml version="1.0" encoding="UTF-8"?>`, `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`];
for (const spec of pages) {
  if (!INDEXED.has(spec.lang)) continue;
  const links = seoLinks(spec.links, spec.lang).map((link) => `    <xhtml:link rel="alternate" hreflang="${esc(link.hreflang)}" href="${esc(link.href)}"/>`).join("\n");
  sitemap.push(`  <url>\n    <loc>${esc(abs(spec.path))}</loc>\n${links}\n  </url>`);
}
sitemap.push(`</urlset>\n`);
write("sitemap.xml", sitemap.join("\n"));
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
write("manifest.webmanifest", JSON.stringify({
  name: "ConvSpark",
  short_name: "ConvSpark",
  lang: "en",
  start_url: "./",
  scope: "./",
  display: "browser",
  background_color: "#f3efe6",
  theme_color: "#0f5f5c",
  icons: [{ src: "assets/favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }]
}, null, 2));

const langList = SWITCH_LANGS.map((lang) => ({ id: lang, name: UI[lang].name }));
write("404.html", `<!DOCTYPE html>
<html lang="en" data-lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(UI.en.notFoundTitle)} – ConvSpark</title>
<meta name="robots" content="noindex">
${themeBoot}
<script>
(function () {
  var path = location.pathname;
  var marker = "/convspark/";
  var index = path.indexOf(marker);
  var root = index !== -1 ? path.slice(0, index + marker.length) : "/";
  document.write('<link rel="icon" href="' + root + 'assets/favicon.svg">');
  document.write('<link rel="stylesheet" href="' + root + 'assets/style.css?v=${version}">');
  window.__ROOT = root;
})();
</script>
</head>
<body>
<main class="wrap" id="content">
  <h1>${esc(UI.en.notFoundTitle)}</h1>
  <p>${esc(UI.en.notFoundBody)}</p>
  <ul class="lang-list" id="missing-langs"></ul>
  <footer class="footer">
    <nav aria-label="ConvSpark">
      <a href="${SITE}/en/${UI.en.aboutSlug}/">${esc(UI.en.aboutName)}</a>
      <a href="${SITE}/en/${CONTACT.en.slug}/">${esc(CONTACT.en.name)}</a>
      <a href="${SITE}/en/${UI.en.privacySlug}/">${esc(UI.en.privacyName)}</a>
      <a id="report-problem" href="mailto:error@convspark.com" data-subject="Problem report convspark: " data-prompt="Please describe the problem. What happened, and what did you expect?">Report a problem</a>
    </nav>
  </footer>
  <script>
  (function () {
    var link = document.getElementById("report-problem");
    if (!link) return;
    var subject = (link.getAttribute("data-subject") || "") + document.title;
    var body = (link.getAttribute("data-prompt") || "") + "\\n\\nURL: " + location.href + "\\nLang: " + (document.documentElement.getAttribute("data-lang") || "") + "\\nUser-Agent: " + navigator.userAgent;
    link.href = "mailto:error@convspark.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  })();
  </script>
  <noscript>
    <p><a href="${SITE}/">convspark.com</a></p>
  </noscript>
</main>
<script>
(function () {
  var root = window.__ROOT || "/";
  var langs = ${JSON.stringify(langList)};
  var list = document.getElementById("missing-langs");
  langs.forEach(function (lang) {
    var item = document.createElement("li");
    var link = document.createElement("a");
    link.href = root + lang.id + "/";
    link.textContent = lang.name;
    item.appendChild(link);
    list.appendChild(item);
  });
})();
</script>
</body>
</html>
`);

console.log(`Generated ${pages.length} HTML pages, ${PAIRS.length} pairs, ${LANGS.length} languages, asset v=${version}`);
