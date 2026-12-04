/** Languages whose name and slug arrays live in the unit files. */
export const CORE_LANGS = [
  "en", "sv", "de", "fr", "es", "pt", "it", "no", "da", "fi",
  "pl", "cs", "hu", "ru", "uk", "et", "lt", "lv", "sw", "zh", "hi"
];

/** Hreflang and sitemap order. The language menu uses SWITCH_LANGS instead. */
export const LANG_ORDER = [
  "en", "en-GB", "de", "fr", "es", "no", "fi", "pt", "zh", "hi",
  "ru", "sv", "uk", "hu", "cs", "it", "sw", "pl", "et", "lt",
  "lv", "da", "ar", "bn", "id", "ur", "ja", "pcm", "mr", "vi",
  "te", "ha", "tr", "pnb", "tl", "ta", "fa", "ko", "th"
];

/**
 * Languages with complete unit names and UI packs.
 * en-GB is cloned from English. Later languages are merged from unit-extra and i18n-extra.
 */
export const LANGS = [
  ...CORE_LANGS,
  "en-GB",
  "ar", "bn", "id", "ur", "ja", "pcm", "mr", "vi",
  "te", "ha", "tr", "pnb", "tl", "ta", "fa", "ko", "th"
];

/** Right-to-left pages. Layout follows the dir attribute. */
export const RTL_LANGS = new Set(["ar", "ur", "fa", "pnb"]);

/**
 * Languages the generator publishes, in hreflang and sitemap order.
 * The visible menu order is SWITCH_LANGS.
 */
const READY = new Set([
  "en", "en-GB", "de", "fr", "es", "no", "fi", "pt", "zh", "hi",
  "ru", "sv", "uk", "hu", "cs", "it", "sw", "pl", "et", "lt", "lv", "da",
  "ar", "bn", "id", "ur", "ja", "pcm", "mr", "vi",
  "te", "ha", "tr", "pnb", "tl", "ta", "fa", "ko", "th"
]);

export const ACTIVE_LANGS = LANG_ORDER.filter((code) => READY.has(code));

/**
 * Languages search engines may index. Every ACTIVE_LANGS code is still
 * generated. The others get noindex,follow and stay out of sitemap.xml.
 * robots.txt stays Allow: / so crawlers can read the noindex tag.
 */
export const INDEXED_LANGS = ["sv", "en", "es", "zh", "hi", "no"];

export const HTML_LANG = {
  en: "en", "en-GB": "en-GB", sv: "sv", de: "de", fr: "fr", es: "es", pt: "pt", it: "it",
  no: "nb", da: "da", fi: "fi", pl: "pl", cs: "cs", hu: "hu", ru: "ru",
  uk: "uk", et: "et", lt: "lt", lv: "lv", sw: "sw", zh: "zh-Hans", hi: "hi",
  ar: "ar", bn: "bn", id: "id", ur: "ur", ja: "ja", pcm: "pcm", mr: "mr", vi: "vi",
  te: "te", ha: "ha", tr: "tr", pnb: "pnb", tl: "tl", ta: "ta", fa: "fa", ko: "ko", th: "th"
};

export const SITE = "https://convspark.com";
export const PREVIEW = "https://7407874-ui.github.io/convspark/";

export const INCH = 0.0254;
export const FOOT = 0.3048;
export const YARD = 0.9144;
export const MILE = 1609.344;
export const NAUTICAL_MILE = 1852;
export const POUND = 0.45359237;
export const OUNCE = POUND / 16;
export const STONE = POUND * 14;
export const TON_US = POUND * 2000;
export const TON_UK = POUND * 2240;
export const GAL_US_M3 = 0.003785411784;
export const GAL_UK_M3 = 0.00454609;
export const LITRE = 0.001;
export const LBF = 4.4482216152605;
export const PSI = LBF / (INCH * INCH);
export const ATM = 101325;
export const TORR = ATM / 760;
export const BAR = 100000;
export const BTU = 1055.05585262;
export const CAL = 4.184;
export const HP_MECH = 745.6998715822702;
export const HP_METRIC = 735.49875;
export const KGF = 9.80665;
export const MPG_US = (100 * (GAL_US_M3 / LITRE)) / (MILE / 1000);
export const MPG_UK = (100 * (GAL_UK_M3 / LITRE)) / (MILE / 1000);
export const ACRE = 4046.8564224;

export function L(values, label = "translation") {
  if (!Array.isArray(values) || values.length !== CORE_LANGS.length) {
    throw new Error(`${label}: expected ${CORE_LANGS.length} values, got ${values && values.length}`);
  }
  return Object.fromEntries(CORE_LANGS.map((lang, index) => [lang, values[index]]));
}

export function slugs(value, label = "slug") {
  if (typeof value === "string") {
    return Object.fromEntries(LANGS.map((lang) => [lang, value]));
  }
  return L(value, label);
}
