import { LANGS } from "./meta.mjs";
import { EXTRA_UNITS } from "./unit-extra.mjs";
import { UNITS_A } from "./units-a.mjs";
import { UNITS_B } from "./units-b.mjs";
import { UNITS_C } from "./units-c.mjs";

export const UNITS = [...UNITS_A, ...UNITS_B, ...UNITS_C];

function british(text) {
  return String(text)
    .replaceAll("meter", "metre")
    .replaceAll("liter", "litre")
    .replaceAll("Meter", "Metre")
    .replaceAll("Liter", "Litre");
}

for (const unit of UNITS) {
  const extra = EXTRA_UNITS[unit.id] || {};
  if (extra.name) Object.assign(unit.name, extra.name);
  if (extra.slug) Object.assign(unit.slug, extra.slug);
  for (const lang of LANGS) {
    if (!unit.name[lang]) unit.name[lang] = unit.name.en;
    if (!unit.slug[lang]) unit.slug[lang] = unit.slug.en;
  }
  if (!extra.name || !extra.name["en-GB"]) unit.name["en-GB"] = british(unit.name.en);
  if (!extra.slug || !extra.slug["en-GB"]) {
    unit.slug["en-GB"] = unit.slug.en === "liters" ? "litres" : unit.slug.en;
  }
}

export const UNIT_BY_ID = Object.fromEntries(UNITS.map((unit) => [unit.id, unit]));

export const CATEGORIES = [
  { id: "length", units: ["mm", "cm", "m", "km", "um", "nm", "in", "ft", "yd", "mi", "nmi"] },
  { id: "mass", units: ["mg", "g", "kg", "t", "ug", "lb", "oz", "st", "ton_us", "ton_uk"] },
  { id: "temperature", units: ["C", "F", "K", "R"] },
  { id: "volume", units: ["ml", "cl", "dl", "l", "m3", "cm3", "tsp_m", "tbsp_m", "cup_m", "tsp_us", "tbsp_us", "cup_us", "floz_us", "pt_us", "pt_uk", "qt_us", "gal_us", "gal_uk", "in3", "ft3"] },
  { id: "area", units: ["cm2", "m2", "km2", "ha", "acre", "in2", "ft2", "yd2", "mi2"] },
  { id: "speed", units: ["mps", "kmh", "mph", "kn", "fps"] },
  { id: "time", units: ["mst", "s", "min", "h", "d", "wk", "yr"] },
  { id: "data", units: ["bit", "B", "kB", "MB", "GB", "TB", "KiB", "MiB", "GiB", "TiB", "Mbit", "Gbit"] },
  { id: "energy", units: ["J", "kJ", "MJ", "cal", "kcal", "Wh", "kWh", "BTU"] },
  { id: "pressure", units: ["Pa", "kPa", "MPa", "bar", "mbar", "atm", "psi", "torr", "mmHg", "inHg"] },
  { id: "power", units: ["W", "kW", "MW", "ps", "hp", "btuh"] },
  { id: "angle", units: ["deg", "rad", "grad", "turn"] },
  { id: "frequency", units: ["Hz", "kHz", "MHz", "GHz", "rpm"] },
  { id: "fuel", units: ["l100", "kml", "mpgus", "mpguk"] },
  { id: "force", units: ["N", "kN", "kgf", "lbf"] },
  { id: "cooking", units: ["ml", "cl", "dl", "l", "tsp_m", "tbsp_m", "cup_m", "tsp_us", "tbsp_us", "cup_us", "floz_us", "pt_us"] }
];

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((category) => [category.id, category]));

const slugSeen = new Map();
for (const unit of UNITS) {
  if (UNIT_BY_ID[unit.id] !== unit) throw new Error(`duplicate unit id ${unit.id}`);
  for (const lang of LANGS) {
    const slug = unit.slug[lang];
    const name = unit.name[lang];
    if (!name || !String(name).trim()) throw new Error(`missing name ${unit.id} ${lang}`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      throw new Error(`bad slug ${unit.id} ${lang}: ${slug}`);
    }
    const key = `${lang}:${slug}`;
    if (slugSeen.has(key)) {
      throw new Error(`slug collision ${key}: ${slugSeen.get(key)} and ${unit.id}`);
    }
    slugSeen.set(key, unit.id);
  }
}

const listed = new Map();
for (const category of CATEGORIES) {
  for (const id of category.units) {
    if (!UNIT_BY_ID[id]) throw new Error(`unknown unit ${id} in ${category.id}`);
    if (!listed.has(id)) listed.set(id, new Set());
    listed.get(id).add(category.id);
  }
}

for (const unit of UNITS) {
  const got = listed.get(unit.id) || new Set();
  if (!got.has(unit.category)) {
    throw new Error(`${unit.id} missing from category ${unit.category}`);
  }
  for (const extra of unit.also) {
    if (!got.has(extra)) throw new Error(`${unit.id} missing from extra category ${extra}`);
  }
  for (const id of got) {
    if (id !== unit.category && !unit.also.includes(id)) {
      throw new Error(`${unit.id} listed in ${id} without also/category`);
    }
  }
}

export function unitsIn(categoryId) {
  return CATEGORY_BY_ID[categoryId].units.map((id) => UNIT_BY_ID[id]);
}
