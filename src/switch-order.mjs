import { UI } from "./i18n.mjs";
import { ACTIVE_LANGS } from "./meta.mjs";

/** Shown first in the language menu. The rest follow by displayed name. */
export const PINNED_LANGS = ["en", "en-GB", "es", "zh", "sv", "no", "da"];

/**
 * Menu order. After the pinned languages, names are sorted with
 * Intl.Collator("en", { sensitivity: "variant" }) on UI[lang].name,
 * the string shown next to the flag. Equal names fall back to the language code.
 */
const collator = new Intl.Collator("en", { sensitivity: "variant", usage: "sort" });

export const SWITCH_LANGS = [
  ...PINNED_LANGS,
  ...ACTIVE_LANGS.filter((lang) => !PINNED_LANGS.includes(lang)).sort((left, right) => {
    const byName = collator.compare(UI[left].name, UI[right].name);
    return byName !== 0 ? byName : left.localeCompare(right);
  })
];

if (SWITCH_LANGS.length !== ACTIVE_LANGS.length || new Set(SWITCH_LANGS).size !== ACTIVE_LANGS.length) {
  throw new Error("language switcher is missing a published language");
}
for (const lang of PINNED_LANGS) {
  if (!ACTIVE_LANGS.includes(lang)) throw new Error(`pinned language ${lang} is not published`);
}
