/** Every language the data files are prepared for. Publishing is controlled by ACTIVE_LANGS. */
export const LANGS = [
  "en", "sv", "de", "fr", "es", "pt", "it", "no", "da", "fi",
  "pl", "cs", "hu", "ru", "uk", "et", "lt", "lv", "sw", "zh", "hi"
];

/** Languages the generator publishes. Order is the language-switcher order. */
export const ACTIVE_LANGS = ["sv", "en"];

export const HTML_LANG = {
  en: "en", sv: "sv", de: "de", fr: "fr", es: "es", pt: "pt", it: "it",
  no: "nb", da: "da", fi: "fi", pl: "pl", cs: "cs", hu: "hu", ru: "ru",
  uk: "uk", et: "et", lt: "lt", lv: "lv", sw: "sw", zh: "zh-Hans", hi: "hi"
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
  if (!Array.isArray(values) || values.length !== LANGS.length) {
    throw new Error(`${label}: expected ${LANGS.length} values, got ${values && values.length}`);
  }
  return Object.fromEntries(LANGS.map((lang, index) => [lang, values[index]]));
}

export function slugs(value, label = "slug") {
  if (typeof value === "string") {
    return Object.fromEntries(LANGS.map((lang) => [lang, value]));
  }
  return L(value, label);
}
