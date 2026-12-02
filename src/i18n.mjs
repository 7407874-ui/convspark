import { PACK_A } from "./i18n-a.mjs";
import { PACK_B } from "./i18n-b.mjs";
import { PACK_C } from "./i18n-c.mjs";
import { LANGS } from "./meta.mjs";
import { CATEGORIES } from "./units.mjs";

export const UI = { ...PACK_A, ...PACK_B, ...PACK_C };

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
