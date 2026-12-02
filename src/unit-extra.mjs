import { NAMES_1 } from "./names-1.mjs";
import { NAMES_2 } from "./names-2.mjs";
import { NAMES_3 } from "./names-3.mjs";

const IDS = "mm cm m km um nm in ft yd mi nmi kg g mg ug t lb oz st ton_us ton_uk C F K R m3 l ml cl dl cm3 gal_us gal_uk qt_us pt_us pt_uk cup_us floz_us tbsp_us tsp_us in3 ft3 tsp_m tbsp_m cup_m m2 km2 cm2 ha acre ft2 in2 yd2 mi2 mps kmh mph kn fps s mst min h d wk yr bit B kB MB GB TB KiB MiB GiB TiB Mbit Gbit J kJ MJ cal kcal Wh kWh BTU Pa kPa MPa bar mbar atm psi torr mmHg inHg W kW MW hp ps btuh deg rad grad turn Hz kHz MHz GHz rpm l100 mpgus mpguk kml N kN kgf lbf".split(" ");

export const EXTRA_NAMES = { ...NAMES_1, ...NAMES_2, ...NAMES_3 };

const SLUGS = {
  id: {
    in: "inci", ft: "kaki", yd: "yard", mi: "mil", nmi: "mil-laut", t: "ton", lb: "pon", oz: "ons",
    ton_us: "ton-as", ton_uk: "ton-inggris", l: "liter", gal_us: "galon", gal_uk: "galon-inggris",
    qt_us: "kuart", pt_us: "pint-as", pt_uk: "pint-inggris", cup_us: "cangkir", floz_us: "ons-cair",
    tbsp_us: "sendok-makan", tsp_us: "sendok-teh", in3: "inci-kubik", ft3: "kaki-kubik",
    tsp_m: "sendok-teh-metrik", tbsp_m: "sendok-makan-metrik", cup_m: "cangkir-metrik",
    ha: "hektar", mph: "mil-per-jam", kn: "knot", s: "detik", min: "menit", h: "jam", d: "hari",
    wk: "minggu", yr: "tahun", hp: "daya-kuda", ps: "daya-kuda-metrik", deg: "derajat", rad: "radian",
    grad: "gradian", turn: "putaran", l100: "liter-100km", kml: "km-liter", kgf: "kilogram-gaya", lbf: "pon-gaya"
  },
  vi: {
    in: "inch", ft: "foot", mi: "dam", nmi: "hai-ly", t: "tan", l: "lit", gal_us: "gallon-my",
    gal_uk: "gallon-anh", s: "giay", min: "phut", h: "gio", d: "ngay", wk: "tuan", yr: "nam",
    C: "do-c", F: "do-f", ha: "hec-ta", hp: "ma-luc", ps: "ma-luc-met", deg: "do", kn: "knot-hai-ly",
    mph: "dam-gio", m: "met", km: "kilomet"
  },
  pcm: {
    in: "inch", ft: "fut", mi: "mail", nmi: "mail-sea", l: "lita", gal_us: "galon-us", gal_uk: "galon-uk",
    s: "sekond", min: "minit", h: "awa", cm: "cm"
  },
  ha: {
    in: "inci", ft: "kafa", yd: "yadi", mi: "mil", nmi: "mil-teku", t: "tan", lb: "laba", oz: "awns",
    l: "lita", gal_us: "galan-amurka", gal_uk: "galan-biritaniya", s: "sakan", min: "minti", h: "awa",
    d: "rana", wk: "mako", yr: "shekara", m: "mita", km: "kilomita"
  },
  tr: {
    in: "inc", ft: "fit", yd: "yarda", mi: "mil", nmi: "deniz-mili", lb: "libre", oz: "ons", l: "litre",
    gal_us: "galon-abd", gal_uk: "galon-ing", s: "saniye", min: "dakika", h: "saat", d: "gun", wk: "hafta",
    yr: "yil", ha: "hektar", acre: "akre", hp: "beygir", ps: "metrik-beygir", deg: "derece", m: "metre",
    km: "kilometre", t: "ton"
  },
  tl: {
    in: "pulgada", ft: "talampakan", yd: "yarda", mi: "milya", nmi: "milya-dagat", t: "tonelada",
    lb: "libra", oz: "onsa", l: "litro", gal_us: "galon-us", gal_uk: "galon-uk", s: "segundo",
    min: "minuto", h: "oras", d: "araw", wk: "linggo", yr: "taon", hp: "kabayo", ps: "kabayo-metriko"
  }
};

for (const [lang, names] of Object.entries(EXTRA_NAMES)) {
  for (const id of IDS) {
    if (!names[id] || !String(names[id]).trim()) throw new Error(`${lang} missing unit name ${id}`);
  }
  for (const id of Object.keys(names)) {
    if (!IDS.includes(id)) throw new Error(`${lang} unknown unit ${id}`);
  }
}

export const EXTRA_UNITS = Object.fromEntries(IDS.map((id) => {
  const name = {};
  const slug = {};
  for (const [lang, names] of Object.entries(EXTRA_NAMES)) name[lang] = names[id];
  for (const [lang, slugs] of Object.entries(SLUGS)) {
    if (slugs[id]) slug[lang] = slugs[id];
  }
  return [id, { name, slug }];
}));
