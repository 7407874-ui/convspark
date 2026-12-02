import { L, slugs } from "./meta.mjs";

export function n(id, list) {
  return L(list, `${id} name`);
}

export function s(id, list) {
  return slugs(list, `${id} slug`);
}

export function factor(id, factorValue, symbol, category, also, samples, names, slug) {
  return {
    id,
    type: "factor",
    factor: factorValue,
    symbol,
    category,
    also,
    samples,
    name: n(id, names),
    slug: s(id, slug)
  };
}

export function affine(id, scale, offset, symbol, category, samples, names, slug) {
  return {
    id,
    type: "affine",
    scale,
    offset,
    symbol,
    category,
    also: [],
    samples,
    name: n(id, names),
    slug: s(id, slug)
  };
}

export function reciprocal(id, k, symbol, category, samples, names, slug) {
  return {
    id,
    type: "reciprocal",
    k,
    symbol,
    category,
    also: [],
    samples,
    name: n(id, names),
    slug: s(id, slug)
  };
}
