import { FOOT, INCH, MILE, NAUTICAL_MILE, OUNCE, POUND, STONE, TON_UK, TON_US, YARD } from "./meta.mjs";
import { affine, factor } from "./unit-build.mjs";

export const UNITS_A = [
  factor("mm", 0.001, "mm", "length", [], [1, 5, 10, 25, 50, 100, 300], [
    "millimeter", "millimeter", "Millimeter", "millimètre", "milímetro", "milímetro", "millimetro", "millimeter", "millimeter", "millimetri", "milimetr", "milimetr", "milliméter", "миллиметр", "міліметр", "millimeeter", "milimetras", "milimetrs", "milimita", "毫米", "मिलीमीटर"
  ], "mm"),
  factor("cm", 0.01, "cm", "length", [], [1, 2.54, 10, 30, 50, 100, 150, 180], [
    "centimeter", "centimeter", "Zentimeter", "centimètre", "centímetro", "centímetro", "centimetro", "centimeter", "centimeter", "senttimetri", "centymetr", "centimetr", "centiméter", "сантиметр", "сантиметр", "sentimeeter", "centimetras", "centimetrs", "sentimita", "厘米", "सेंटीमीटर"
  ], "cm"),
  factor("m", 1, "m", "length", [], [1, 2, 5, 10, 25, 50, 100], [
    "meter", "meter", "Meter", "mètre", "metro", "metro", "metro", "meter", "meter", "metri", "metr", "metr", "méter", "метр", "метр", "meeter", "metras", "metrs", "mita", "米", "मीटर"
  ], "m"),
  factor("km", 1000, "km", "length", [], [1, 5, 10, 42.195, 50, 100], [
    "kilometer", "kilometer", "Kilometer", "kilomètre", "kilómetro", "quilómetro", "chilometro", "kilometer", "kilometer", "kilometri", "kilometr", "kilometr", "kilométer", "километр", "кілометр", "kilomeeter", "kilometras", "kilometrs", "kilomita", "千米", "किलोमीटर"
  ], "km"),
  factor("um", 1e-6, "µm", "length", [], [1, 10, 50, 100, 500, 1000], [
    "micrometer", "mikrometer", "Mikrometer", "micromètre", "micrómetro", "micrómetro", "micrometro", "mikrometer", "mikrometer", "mikrometri", "mikrometr", "mikrometr", "mikrométer", "микрометр", "мікрометр", "mikromeeter", "mikrometras", "mikrometrs", "mikromita", "微米", "माइक्रोमीटर"
  ], "um"),
  factor("nm", 1e-9, "nm", "length", [], [1, 10, 100, 400, 550, 700], [
    "nanometer", "nanometer", "Nanometer", "nanomètre", "nanómetro", "nanómetro", "nanometro", "nanometer", "nanometer", "nanometri", "nanometr", "nanometr", "nanométer", "нанометр", "нанометр", "nanomeeter", "nanometras", "nanometrs", "nanomita", "纳米", "नैनोमीटर"
  ], "nm"),
  factor("in", INCH, "in", "length", [], [1, 6, 12, 24, 36, 48], [
    "inch", "tum", "Zoll", "pouce", "pulgada", "polegada", "pollice", "tomme", "tomme", "tuuma", "cal", "palec", "hüvelyk", "дюйм", "дюйм", "toll", "colis", "colla", "inchi", "英寸", "इंच"
  ], ["inches", "tum", "zoll", "pouces", "pulgadas", "polegadas", "pollici", "tommer", "tommer", "tuumaa", "cale", "palce", "huvelyk", "dyuymy", "dyuymy", "tollid", "coliai", "collas", "inchi", "yingcun", "inch"]),
  factor("ft", FOOT, "ft", "length", [], [1, 3, 6, 10, 50, 100], [
    "foot", "fot", "Fuß", "pied", "pie", "pé", "piede", "fot", "fod", "jalka", "stopa", "stopa", "láb", "фут", "фут", "jalg", "pėda", "pēda", "futi", "英尺", "फ़ुट"
  ], ["feet", "fot", "fuss", "pieds", "pies", "pes", "piedi", "fot", "fod", "jalkaa", "stopy", "stopy", "lab", "futy", "futy", "jalad", "pedos", "pedas", "futi", "yingchi", "feet"]),
  factor("yd", YARD, "yd", "length", [], [1, 2, 5, 10, 50, 100], [
    "yard", "yard", "Yard", "yard", "yarda", "jarda", "iarda", "yard", "yard", "jaardi", "jard", "yard", "yard", "ярд", "ярд", "jard", "jardas", "jards", "yadi", "码", "गज"
  ], ["yards", "yard", "yard", "yards", "yardas", "jardas", "iarde", "yard", "yard", "jaardia", "jardy", "yardy", "yard", "yardy", "yardy", "jardid", "jardai", "jardi", "yadi", "ma", "gaz"]),
  factor("mi", MILE, "mi", "length", [], [1, 3, 5, 10, 26.2, 50], [
    "mile", "engelsk mil", "Meile", "mille", "milla", "milha", "miglio", "engelsk mil", "engelsk mil", "maili", "mila", "míle", "mérföld", "миля", "миля", "miil", "mylia", "jūdze", "maili", "英里", "मील"
  ], ["miles", "engelska-mil", "meilen", "milles", "millas", "milhas", "miglia", "engelske-mil", "engelske-mil", "maileja", "mile", "mile", "merfold", "mili", "myli", "miilid", "mylios", "judzes", "maili", "yingli", "meel"]),
  factor("nmi", NAUTICAL_MILE, "nmi", "length", [], [1, 2, 5, 10, 20, 60], [
    "nautical mile", "nautisk mil", "Seemeile", "mille marin", "milla náutica", "milha náutica", "miglio nautico", "nautisk mil", "sømil", "meripeninkulma", "mila morska", "námořní míle", "tengeri mérföld", "морская миля", "морська миля", "meremiil", "jūrmylė", "jūras jūdze", "maili ya baharini", "海里", "समुद्री मील"
  ], ["nautical-miles", "nautiska-mil", "seemeilen", "milles-marins", "millas-nauticas", "milhas-nauticas", "miglia-nautici", "nautiske-mil", "somil", "meripeninkulmat", "mile-morskie", "namorni-mile", "tengeri-merfold", "morskie-mili", "morski-myli", "meremiilid", "jurmylios", "juras-judzes", "maili-baharini", "haili", "samudri-meel"]),

  factor("kg", 1, "kg", "mass", [], [1, 2, 5, 10, 50, 70, 100], [
    "kilogram", "kilogram", "Kilogramm", "kilogramme", "kilogramo", "quilograma", "chilogrammo", "kilogram", "kilogram", "kilogramma", "kilogram", "kilogram", "kilogramm", "килограмм", "кілограм", "kilogramm", "kilogramas", "kilograms", "kilogramu", "千克", "किलोग्राम"
  ], "kg"),
  factor("g", 0.001, "g", "mass", [], [1, 10, 50, 100, 250, 500, 1000], [
    "gram", "gram", "Gramm", "gramme", "gramo", "grama", "grammo", "gram", "gram", "gramma", "gram", "gram", "gramm", "грамм", "грам", "gramm", "gramas", "grams", "gramu", "克", "ग्राम"
  ], "g"),
  factor("mg", 1e-6, "mg", "mass", [], [1, 5, 10, 50, 100, 500, 1000], [
    "milligram", "milligram", "Milligramm", "milligramme", "miligramo", "miligrama", "milligrammo", "milligram", "milligram", "milligramma", "miligram", "miligram", "milligramm", "миллиграмм", "міліграм", "milligramm", "miligramas", "miligrams", "miligramu", "毫克", "मिलीग्राम"
  ], "mg"),
  factor("ug", 1e-9, "µg", "mass", [], [1, 10, 50, 100, 250, 500, 1000], [
    "microgram", "mikrogram", "Mikrogramm", "microgramme", "microgramo", "micrograma", "microgrammo", "mikrogram", "mikrogram", "mikrogramma", "mikrogram", "mikrogram", "mikrogramm", "микрограмм", "мікрограм", "mikrogramm", "mikrogramas", "mikrogramas", "mikrogramu", "微克", "माइक्रोग्राम"
  ], "ug"),
  factor("t", 1000, "t", "mass", [], [1, 2, 5, 10, 20, 50], [
    "tonne", "ton", "Tonne", "tonne", "tonelada", "tonelada", "tonnellata", "tonn", "ton", "tonni", "tona", "tuna", "tonna", "тонна", "тонна", "tonn", "tona", "tonna", "tani", "吨", "टन"
  ], ["tonnes", "ton", "tonnen", "tonnes", "toneladas", "toneladas", "tonnellate", "tonn", "ton", "tonnia", "tony", "tuny", "tonna", "tonny", "tony", "tonnid", "tonos", "tonnas", "tani", "dun", "tan"]),
  factor("lb", POUND, "lb", "mass", [], [1, 2, 5, 10, 50, 100, 150, 200], [
    "pound", "pund", "Pfund", "livre", "libra", "libra", "libbra", "pund", "pund", "pauna", "funt", "libra", "font", "фунт", "фунт", "nael", "svaras", "mārciņa", "pauni", "磅", "पाउंड"
  ], ["pounds", "pund", "pfund", "livres", "libras", "libras", "libbre", "pund", "pund", "paunaa", "funty", "libry", "font", "funty", "funty", "naelad", "svarai", "marcinas", "pauni", "bang", "paund"]),
  factor("oz", OUNCE, "oz", "mass", [], [1, 2, 4, 8, 12, 16], [
    "ounce", "uns", "Unze", "once", "onza", "onça", "oncia", "unse", "unse", "unssi", "uncja", "unce", "uncia", "унция", "унція", "unts", "uncija", "unce", "aunsi", "盎司", "औंस"
  ], ["ounces", "uns", "unzen", "onces", "onzas", "oncas", "once", "unser", "unser", "unssit", "uncje", "unce", "uncia", "untsii", "untsii", "untsid", "uncijos", "unces", "aunsi", "angsi", "auns"]),
  factor("st", STONE, "st", "mass", [], [1, 2, 5, 8, 10, 12, 15], [
    "stone", "stone", "Stone", "stone", "stone", "stone", "stone", "stone", "stone", "stone", "stone", "stone", "stone", "стоун", "стоун", "stone", "stone", "stouns", "stone", "英石", "स्टोन"
  ], ["stone", "stone", "stone", "stone", "stone", "stone", "stone", "stone", "stone", "stone", "stone", "stone", "stone", "stoun", "stoun", "stone", "stone", "stouns", "stone", "yingshi", "stone"]),
  factor("ton_us", TON_US, "sh tn", "mass", [], [1, 2, 5, 10], [
    "US ton", "amerikansk ton", "amerikanische Tonne", "tonne américaine", "tonelada corta", "tonelada curta", "tonnellata corta", "amerikansk tonn", "amerikansk ton", "lyhyt tonni", "tona krótka", "krátká tuna", "amerikai tonna", "короткая тонна", "коротка тонна", "USA tonn", "trumpa tona", "īsā tonna", "tani ya Marekani", "美吨", "अमेरिकी टन"
  ], ["us-tons", "us-ton", "us-tonnen", "tonnes-us", "toneladas-us", "toneladas-us", "tonnellate-us", "us-tonn", "us-ton", "us-tonnia", "tony-us", "tuny-us", "us-tonna", "tonny-us", "tony-us", "usa-tonnid", "us-tonos", "us-tonnas", "tani-us", "mei-dun", "us-tan"]),
  factor("ton_uk", TON_UK, "long tn", "mass", [], [1, 2, 5, 10], [
    "UK ton", "brittisk ton", "britische Tonne", "tonne britannique", "tonelada larga", "tonelada longa", "tonnellata lunga", "britisk tonn", "britisk ton", "pitkä tonni", "tona długa", "dlouhá tuna", "brit tonna", "длинная тонна", "довга тонна", "Briti tonn", "ilga tona", "garā tonna", "tani ya Uingereza", "英吨", "ब्रिटिश टन"
  ], ["uk-tons", "uk-ton", "uk-tonnen", "tonnes-uk", "toneladas-uk", "toneladas-uk", "tonnellate-uk", "uk-tonn", "uk-ton", "uk-tonnia", "tony-uk", "tuny-uk", "uk-tonna", "tonny-uk", "tony-uk", "uk-tonnid", "uk-tonos", "uk-tonnas", "tani-uk", "ying-dun", "uk-tan"]),

  affine("C", 1, 273.15, "°C", "temperature", [-40, -17.78, 0, 10, 20, 25, 37, 100], [
    "degree Celsius", "grader Celsius", "Grad Celsius", "degré Celsius", "grado Celsius", "grau Celsius", "grado Celsius", "grad Celsius", "grader Celsius", "celsiusaste", "stopień Celsjusza", "stupeň Celsia", "Celsius-fok", "градус Цельсия", "градус Цельсія", "Celsiuse kraad", "Celsijaus laipsnis", "Celsija grāds", "selsiasi", "摄氏度", "सेल्सियस"
  ], ["celsius", "celsius", "celsius", "celsius", "celsius", "celsius", "celsius", "celsius", "celsius", "celsius", "celsjusz", "celsia", "celsius", "tselsiy", "tselsiy", "celsius", "celsijus", "celsijs", "selsiasi", "sheshi", "celsius"]),
  affine("F", 5 / 9, 273.15 - 32 * (5 / 9), "°F", "temperature", [-40, 0, 32, 50, 68, 98.6, 212], [
    "degree Fahrenheit", "grader Fahrenheit", "Grad Fahrenheit", "degré Fahrenheit", "grado Fahrenheit", "grau Fahrenheit", "grado Fahrenheit", "grad Fahrenheit", "grader Fahrenheit", "fahrenheitaste", "stopień Fahrenheita", "stupeň Fahrenheita", "Fahrenheit-fok", "градус Фаренгейта", "градус Фаренгейта", "Fahrenheiti kraad", "Farenheito laipsnis", "Fārenheita grāds", "fahrenheiti", "华氏度", "फ़ारेनहाइट"
  ], ["fahrenheit", "fahrenheit", "fahrenheit", "fahrenheit", "fahrenheit", "fahrenheit", "fahrenheit", "fahrenheit", "fahrenheit", "fahrenheit", "fahrenheit", "fahrenheita", "fahrenheit", "farengeyt", "farenheit", "fahrenheit", "farenheitas", "farenheits", "fahrenheiti", "huashi", "fahrenheit"]),
  affine("K", 1, 0, "K", "temperature", [0, 255.372, 273.15, 293.15, 310.15, 373.15], [
    "kelvin", "kelvin", "Kelvin", "kelvin", "kelvin", "kelvin", "kelvin", "kelvin", "kelvin", "kelvin", "kelwin", "kelvin", "kelvin", "кельвин", "кельвін", "kelvin", "kelvinas", "kelvins", "kelvini", "开尔文", "केल्विन"
  ], ["kelvin", "kelvin", "kelvin", "kelvin", "kelvin", "kelvin", "kelvin", "kelvin", "kelvin", "kelvin", "kelwin", "kelvin", "kelvin", "kelvin", "kelvin", "kelvin", "kelvinas", "kelvins", "kelvini", "kaierwen", "kelvin"]),
  affine("R", 5 / 9, 0, "°R", "temperature", [0, 491.67, 527.67, 671.67], [
    "degree Rankine", "grader Rankine", "Grad Rankine", "degré Rankine", "grado Rankine", "grau Rankine", "grado Rankine", "grad Rankine", "grader Rankine", "rankineaste", "stopień Rankine’a", "stupeň Rankina", "Rankine-fok", "градус Ранкина", "градус Ранкіна", "Rankine'i kraad", "Rankino laipsnis", "Rankina grāds", "rankini", "兰氏度", "रैंकिन"
  ], ["rankine", "rankine", "rankine", "rankine", "rankine", "rankine", "rankine", "rankine", "rankine", "rankine", "rankine", "rankine", "rankine", "rankin", "rankin", "rankine", "rankinas", "rankins", "rankini", "lanshi", "rankine"])
];
