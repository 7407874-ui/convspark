/** Client-side search. Whole phrases are not required to appear in order. */

const STOP = new Set([
  "till", "to", "para", "dao", "hadi", "ksi", "bol", "och", "and", "und",
  "til", "na", "uz", "se", "en", "a", "y", "the",
  "ke", "sa", "den", "be", "il", "te", "ki", "tu", "wa", "dan", "sang", "zuwa", "ila", "kara", "theke", "pen"
]);

export function normalize(text, locale = "en") {
  return String(text).toLocaleLowerCase(locale).normalize("NFD").replace(/\p{M}/gu, "");
}

export function words(text, locale = "en") {
  return normalize(text, locale).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

export function queryTokens(text, locale = "en") {
  return words(text, locale).filter((token) => !STOP.has(token));
}

export function wordMatches(token, word) {
  if (word === token) return true;
  if (token.length >= 2 && word.startsWith(token)) return true;
  if (token.length >= 3 && word.includes(token)) return true;
  if (token.startsWith(word) && word.length >= 3) {
    const rest = token.slice(word.length);
    if (rest === "s" || rest === "es" || rest === "er" || rest === "ar" || rest === "or") return true;
  }
  if (word.length >= 2 && token.length > word.length && token.includes(word)) return true;
  return false;
}

export function itemMatches(item, tokens, locale = "en") {
  if (!tokens.length) return false;
  const hay = words(`${item.t || ""} ${item.q || ""}`, locale);
  return tokens.every((token) => hay.some((word) => wordMatches(token, word)));
}

export function rankItems(items, query, locale = "en") {
  const tokens = queryTokens(query, locale);
  if (!tokens.length) return [];
  const ranked = [];
  for (const item of items) {
    if (!itemMatches(item, tokens, locale)) continue;
    const hay = words(`${item.t || ""} ${item.q || ""}`, locale);
    let score = item.k === "pair" ? 50 : item.k === "unit" ? 20 : 10;
    for (const token of tokens) {
      if (hay.includes(token)) score += 5;
      let covered = 0;
      for (const word of hay) {
        if (word.length >= 2 && token.includes(word) && word.length > covered) covered = word.length;
      }
      score += covered;
    }
    ranked.push({ item, score });
  }
  ranked.sort((left, right) => right.score - left.score);
  return ranked.map((row) => row.item);
}
