import { PACK_A } from "./i18n-a.mjs";
import { PACK_B } from "./i18n-b.mjs";
import { PACK_C } from "./i18n-c.mjs";
import { PACK_D } from "./i18n-d.mjs";
import { PACK_E } from "./i18n-e.mjs";
import { PACK_F } from "./i18n-f.mjs";
import { LANGS } from "./meta.mjs";
import { CATEGORIES } from "./units.mjs";

export const UI = { ...PACK_A, ...PACK_B, ...PACK_C, ...PACK_D, ...PACK_E, ...PACK_F };

function british(text) {
  return text
    .replaceAll("meter", "metre")
    .replaceAll("liter", "litre")
    .replaceAll("Meter", "Metre")
    .replaceAll("Liter", "Litre");
}

function deepBritish(value) {
  if (typeof value === "string") return british(value);
  if (Array.isArray(value)) return value.map(deepBritish);
  if (value && typeof value === "object") {
    const out = {};
    for (const key of Object.keys(value)) out[key] = deepBritish(value[key]);
    return out;
  }
  return value;
}

if (!UI["en-GB"]) {
  UI["en-GB"] = deepBritish(structuredClone(UI.en));
  UI["en-GB"].name = "English (UK)";
  UI["en-GB"].html = "en-GB";
  UI["en-GB"].og = "en_GB";
  UI["en-GB"].suggest = {
    text: "It looks like you're in the United Kingdom. Use British English or keep American English?",
    yes: "English (UK)",
    no: "English (US)"
  };
}

const REQUIRED = [
  "name", "html", "og", "toWord", "connector", "tagline", "homeH1", "homeTitle", "homeDescription",
  "searchLabel", "searchPlaceholder", "noResults", "categoriesHeading", "popularHeading",
  "fromLabel", "toLabel", "amountLabel", "resultLabel", "swapLabel",
  "decimalsLabel", "significantLabel", "digitsLabel", "copyLabel", "copiedLabel", "copyFail",
  "tableHeading", "formulaHeading", "relatedHeading", "aboutName", "aboutSlug", "privacyName", "privacySlug",
  "cookieSettings", "footerNote", "reportLink", "reportSubject", "reportPrompt", "adLabel", "homeName", "langLabel",
  "consentTitle", "consentText", "consentAccept", "consentNecessary", "consentSettings", "consentSave",
  "consentNecessaryLabel", "consentNecessaryHelp", "consentAdsLabel", "consentAdsHelp",
  "consentAnalyticsLabel", "consentAnalyticsHelp", "notFoundTitle", "notFoundBody",
  "aboutTitle", "privacyTitle", "faqHowMany", "faqHowManyAnswer", "faqHow", "faqHowAnswer",
  "intro", "metaPair", "metaCategory", "noscript", "invalidNumber", "precisionLegend",
  "skip", "breadcrumbLabel", "resultLine", "searchStatus"
];

for (const lang of LANGS) {
  const pack = UI[lang];
  if (!pack) throw new Error(`missing language pack ${lang}`);
  for (const key of REQUIRED) {
    if (typeof pack[key] !== "string" || !pack[key]) throw new Error(`${lang} missing ${key}`);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(pack.connector)) throw new Error(`${lang} bad connector`);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(pack.aboutSlug)) throw new Error(`${lang} bad about slug`);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(pack.privacySlug)) throw new Error(`${lang} bad privacy slug`);
  if (!Array.isArray(pack.aboutParas) || pack.aboutParas.length < 2) throw new Error(`${lang} about`);
  if (!Array.isArray(pack.privacyParas) || pack.privacyParas.length < 2) throw new Error(`${lang} privacy`);
  if (!pack.suggest || !pack.suggest.text || !pack.suggest.yes || !pack.suggest.no) {
    throw new Error(`${lang} suggest`);
  }
  for (const category of CATEGORIES) {
    const row = pack.categories[category.id];
    if (!row || !row.name || !row.blurb) throw new Error(`${lang} category ${category.id}`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.slug)) {
      throw new Error(`${lang} bad category slug ${category.id}: ${row.slug}`);
    }
  }
}
