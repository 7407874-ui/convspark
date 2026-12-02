import {
  ACRE, FOOT, GAL_UK_M3, GAL_US_M3, INCH, MILE, NAUTICAL_MILE, YARD
} from "./meta.mjs";
import { factor } from "./unit-build.mjs";

const cook = ["cooking"];

export const UNITS_B = [
  factor("m3", 1, "m³", "volume", [], [1, 2, 5, 10], [
    "cubic meter", "kubikmeter", "Kubikmeter", "mètre cube", "metro cúbico", "metro cúbico", "metro cubo", "kubikkmeter", "kubikmeter", "kuutiometri", "metr sześcienny", "metr krychlový", "köbméter", "кубический метр", "кубічний метр", "kuupmeeter", "kubinis metras", "kubikmetrs", "mita ya ujazo", "立方米", "घन मीटर"
  ], "m3"),
  factor("l", 0.001, "l", "volume", cook, [1, 2, 5, 10, 20, 50], [
    "liter", "liter", "Liter", "litre", "litro", "litro", "litro", "liter", "liter", "litra", "litr", "litr", "liter", "литр", "літр", "liiter", "litras", "litrs", "lita", "升", "लीटर"
  ], ["liters", "liter", "liter", "litres", "litros", "litros", "litri", "liter", "liter", "litraa", "litry", "litry", "liter", "litry", "litry", "liitrid", "litrai", "litri", "lita", "sheng", "liter"]),
  factor("ml", 1e-6, "ml", "volume", cook, [1, 5, 15, 50, 100, 250, 500, 750], [
    "milliliter", "milliliter", "Milliliter", "millilitre", "mililitro", "mililitro", "millilitro", "milliliter", "milliliter", "millilitra", "mililitr", "mililitr", "milliliter", "миллилитр", "мілілітр", "milliliiter", "mililitras", "mililitrs", "mililita", "毫升", "मिलीलीटर"
  ], "ml"),
  factor("cl", 1e-5, "cl", "volume", cook, [1, 2, 5, 10, 25, 50, 75], [
    "centiliter", "centiliter", "Zentiliter", "centilitre", "centilitro", "centilitro", "centilitro", "centiliter", "centiliter", "senttilitra", "centylitr", "centilitr", "centiliter", "сантилитр", "сантилітр", "sentiliiter", "centilitras", "centilitrs", "sentilita", "厘升", "सेंटीलीटर"
  ], "cl"),
  factor("dl", 1e-4, "dl", "volume", cook, [1, 2, 3, 5, 7.5, 10], [
    "deciliter", "deciliter", "Deziliter", "décilitre", "decilitro", "decilitro", "decilitro", "desiliter", "deciliter", "desilitra", "decylitr", "decilitr", "deciliter", "децилитр", "децилітр", "detsiliiter", "decilitras", "decilitrs", "desilita", "分升", "डेसीलीटर"
  ], "dl"),
  factor("cm3", 1e-6, "cm³", "volume", [], [1, 10, 50, 100, 250, 500, 1000], [
    "cubic centimeter", "kubikcentimeter", "Kubikzentimeter", "centimètre cube", "centímetro cúbico", "centímetro cúbico", "centimetro cubo", "kubikkcentimeter", "kubikcentimeter", "kuutiosenttimetri", "centymetr sześcienny", "centimetr krychlový", "köbcentiméter", "кубический сантиметр", "кубічний сантиметр", "kuupsentimeeter", "kubinis centimetras", "kubikcentimetrs", "sentimita ya ujazo", "立方厘米", "घन सेंटीमीटर"
  ], "cm3"),
  factor("gal_us", GAL_US_M3, "gal", "volume", [], [1, 2, 5, 10, 20], [
    "US gallon", "gallon (US)", "Gallone (US)", "gallon US", "galón de EE. UU.", "galão americano", "gallone USA", "gallon (US)", "gallon (US)", "gallona (US)", "galon amerykański", "americký galon", "amerikai gallon", "галлон США", "галон США", "USA gallon", "JAV galonas", "ASV galons", "galoni ya Marekani", "美制加仑", "अमेरिकी गैलन"
  ], ["gallons", "gallon", "gallonen", "gallons", "galones", "galoes", "galloni", "gallon", "gallon", "gallonaa", "galony", "galony", "gallon", "gallony", "halony", "gallonid", "galonai", "galoni", "galoni", "jialun", "gailan"]),
  factor("gal_uk", GAL_UK_M3, "gal UK", "volume", [], [1, 2, 5, 10], [
    "UK gallon", "gallon (UK)", "Gallone (UK)", "gallon UK", "galón imperial", "galão imperial", "gallone imperiale", "gallon (UK)", "gallon (UK)", "gallona (UK)", "galon brytyjski", "britský galon", "birodalmi gallon", "имперский галлон", "імперський галон", "Briti gallon", "imperinis galonas", "imperiālais galons", "galoni ya Uingereza", "英制加仑", "ब्रिटिश गैलन"
  ], ["uk-gallons", "uk-gallon", "uk-gallonen", "gallons-uk", "galones-uk", "galoes-uk", "galloni-uk", "uk-gallon", "uk-gallon", "uk-gallonaa", "galony-uk", "galony-uk", "uk-gallon", "gallony-uk", "halony-uk", "uk-gallonid", "uk-galonai", "uk-galoni", "galoni-uk", "ying-jialun", "uk-gailan"]),
  factor("qt_us", GAL_US_M3 / 4, "qt", "volume", [], [1, 2, 4, 8], [
    "US quart", "quart (US)", "Quart (US)", "quart US", "cuarto de EE. UU.", "quarto americano", "quarto USA", "quart (US)", "quart (US)", "kvartti (US)", "kwarta amerykańska", "americký kvart", "amerikai kvart", "кварта США", "кварта США", "USA kvart", "JAV kvorta", "ASV kvarts", "robo la Marekani", "美制夸脱", "अमेरिकी क्वार्ट"
  ], ["quarts", "quart", "quart", "quarts", "cuartos", "quartos", "quarti", "quart", "quart", "kvartit", "kwarty", "kvart", "kvart", "kvarty", "kvarty", "kvardid", "kvortos", "kvarti", "robo", "kuatuo", "kvart"]),
  factor("pt_us", GAL_US_M3 / 8, "pt", "volume", cook, [1, 2, 4, 8], [
    "US pint", "pint (US)", "Pint (US)", "pinte US", "pinta de EE. UU.", "pinta americana", "pinta USA", "pint (US)", "pint (US)", "pintti (US)", "pinta amerykańska", "americká pinta", "amerikai pint", "пинта США", "пінта США", "USA pint", "JAV pinta", "ASV pinta", "painti ya Marekani", "美制品脱", "अमेरिकी पिंट"
  ], ["pints", "pint", "pint", "pintes", "pintas", "pints", "pinte", "pint", "pint", "pintit", "pinty", "pinty", "pint", "pinty", "pinty", "pindid", "pintos", "pintas", "painti", "pintuo", "pint"]),
  factor("pt_uk", GAL_UK_M3 / 8, "pt UK", "volume", [], [1, 2, 4, 8], [
    "UK pint", "pint (UK)", "Pint (UK)", "pinte UK", "pinta imperial", "pinta imperial", "pinta imperiale", "pint (UK)", "pint (UK)", "pintti (UK)", "pinta brytyjska", "britská pinta", "birodalmi pint", "имперская пинта", "імперська пінта", "Briti pint", "imperinė pinta", "imperiālā pinta", "painti ya Uingereza", "英制品脱", "ब्रिटिश पिंट"
  ], ["uk-pints", "uk-pint", "uk-pint", "pintes-uk", "pintas-uk", "pints-uk", "pinte-uk", "uk-pint", "uk-pint", "uk-pintit", "pinty-uk", "pinty-uk", "uk-pint", "pinty-uk", "pinty-uk", "uk-pindid", "uk-pintos", "uk-pintas", "painti-uk", "ying-pintuo", "uk-pint"]),
  factor("cup_us", GAL_US_M3 / 16, "cup", "volume", cook, [0.25, 0.33, 0.5, 1, 2, 3, 4], [
    "US cup", "cup (US)", "Cup (US)", "tasse US", "taza de EE. UU.", "xícara americana", "tazza USA", "kopp (US)", "kop (US)", "kuppi (US)", "filiżanka amerykańska", "americký šálek", "amerikai csésze", "чашка США", "чашка США", "USA tass", "JAV puodelis", "ASV krūze", "kikombe cha Marekani", "美制杯", "अमेरिकी कप"
  ], ["cups", "cup", "cups", "tasses", "tazas", "xicaras", "tazze", "kopper", "kopper", "kupit", "filizanki", "salky", "csesze", "chashki", "chashky", "tassid", "puodeliai", "kruzes", "vikombe", "bei", "kap"]),
  factor("floz_us", GAL_US_M3 / 128, "fl oz", "volume", cook, [1, 2, 4, 8, 12, 16], [
    "US fluid ounce", "fluid ounce (US)", "Flüssigunze (US)", "once liquide US", "onza fluida de EE. UU.", "onça fluida americana", "oncia fluida USA", "væskeunse (US)", "væskeunse (US)", "nesteunssi (US)", "uncja płynu (US)", "americká objemová unce", "amerikai folyékony uncia", "жидкая унция США", "рідка унція США", "USA vedelikuunts", "JAV skysčio uncija", "ASV šķidrā unce", "aunsi ya majimaji", "美制液量盎司", "अमेरिकी द्रव औंस"
  ], ["fluid-ounces", "floz", "fluessigunzen", "onces-liquides", "onzas-fluidas", "oncas-fluidas", "once-fluide", "vaeskeunser", "vaeskeunser", "nesteunssit", "uncje-plynne", "tekute-unce", "folyekony-uncia", "zhidkie-untsii", "ridki-untsii", "vedelikuuntsid", "skystos-uncijos", "skidras-unces", "aunsi-majimaji", "ye-angsi", "drav-auns"]),
  factor("tbsp_us", GAL_US_M3 / 256, "tbsp", "volume", cook, [1, 2, 3, 4, 8, 16], [
    "US tablespoon", "matsked (US)", "Esslöffel (US)", "cuillère à soupe US", "cucharada de EE. UU.", "colher de sopa americana", "cucchiaio USA", "spiseskje (US)", "spiseske (US)", "ruokalusikka (US)", "łyżka stołowa (US)", "americká polévková lžíce", "amerikai evőkanál", "столовая ложка США", "столова ложка США", "USA supilusikas", "JAV valgomasis šaukštas", "ASV ēdamkarote", "kijiko cha mezani", "美制汤匙", "अमेरिकी बड़ा चम्मच"
  ], ["tablespoons", "matsked", "essloeffel", "cuilleres-soupe", "cucharadas", "colheres-sopa", "cucchiai", "spiseskjeer", "spiseskeer", "ruokalusikat", "lyzki", "lzice", "evokanal", "st-lozhki", "st-lozhky", "supilusikad", "valgomieji", "edamkarotes", "kijiko-meza", "tangchi", "bada-chammach"]),
  factor("tsp_us", GAL_US_M3 / 768, "tsp", "volume", cook, [1, 2, 3, 4, 6, 8], [
    "US teaspoon", "tesked (US)", "Teelöffel (US)", "cuillère à café US", "cucharadita de EE. UU.", "colher de chá americana", "cucchiaino USA", "teskje (US)", "teske (US)", "teelusikka (US)", "łyżeczka (US)", "americká čajová lžička", "amerikai teáskanál", "чайная ложка США", "чайна ложка США", "USA teelusikas", "JAV arbatinis šaukštelis", "ASV tējkarote", "kijiko cha chai", "美制茶匙", "अमेरिकी छोटा चम्मच"
  ], ["teaspoons", "tesked", "teeloeffel", "cuilleres-cafe", "cucharaditas", "colheres-cha", "cucchiaini", "teskjeer", "teskeer", "teelusikat", "lyzyczki", "lzicky", "teaskanal", "ch-lozhki", "ch-lozhky", "teelusikad", "arbatiniai", "tejkarotes", "kijiko-chai", "chachi", "chammach"]),
  factor("in3", INCH ** 3, "in³", "volume", [], [1, 2, 5, 10, 12, 100], [
    "cubic inch", "kubiktum", "Kubikzoll", "pouce cube", "pulgada cúbica", "polegada cúbica", "pollice cubo", "kubikktomme", "kubiktomme", "kuutiotuuma", "cal sześcienny", "palec krychlový", "köbhüvelyk", "кубический дюйм", "кубічний дюйм", "kuuptoll", "kubinis colis", "kubikcolla", "inchi ya ujazo", "立方英寸", "घन इंच"
  ], ["cubic-inches", "kubiktum", "kubikzoll", "pouces-cubes", "pulgadas-cubicas", "polegadas-cubicas", "pollici-cubi", "kubikktommer", "kubiktommer", "kuutiotuumaa", "cale-szescienne", "palce-krychlove", "kobhuvelyk", "kub-dyuymy", "kub-dyuymy", "kuuptollid", "kubiniai-coliai", "kubcollas", "inchi-ujazo", "lifang-yingcun", "ghan-inch"]),
  factor("ft3", FOOT ** 3, "ft³", "volume", [], [1, 2, 5, 10, 27], [
    "cubic foot", "kubikfot", "Kubikfuß", "pied cube", "pie cúbico", "pé cúbico", "piede cubo", "kubikkfot", "kubikfod", "kuutiojalka", "stopa sześcienna", "stopa krychlová", "köbláb", "кубический фут", "кубічний фут", "kuupjalg", "kubinė pėda", "kubikpēda", "futi ya ujazo", "立方英尺", "घन फ़ुट"
  ], ["cubic-feet", "kubikfot", "kubikfuss", "pieds-cubes", "pies-cubicos", "pes-cubicos", "piedi-cubi", "kubikkfot", "kubikfod", "kuutiojalkaa", "stopy-szescienne", "stopy-krychlove", "koblab", "kub-futy", "kub-futy", "kuupjalad", "kubines-pedos", "kubpedas", "futi-ujazo", "lifang-yingchi", "ghan-feet"]),
  factor("tsp_m", 5e-6, "tsp", "cooking", ["volume"], [1, 2, 3, 4, 5], [
    "metric teaspoon", "tesked (5 ml)", "Teelöffel (5 ml)", "cuillère à café (5 ml)", "cucharadita métrica", "colher de chá métrica", "cucchiaino metrico", "teskje (5 ml)", "teske (5 ml)", "teelusikka (5 ml)", "łyżeczka (5 ml)", "čajová lžička (5 ml)", "teáskanál (5 ml)", "чайная ложка (5 мл)", "чайна ложка (5 мл)", "teelusikas (5 ml)", "arbatinis šaukštelis (5 ml)", "tējkarote (5 ml)", "kijiko cha chai (5 ml)", "公制茶匙", "मीट्रिक छोटा चम्मच"
  ], ["metric-teaspoons", "tesked-5", "teeloeffel-5", "cuilleres-5", "cucharaditas-m", "colheres-cha-m", "cucchiaini-m", "teskje-5", "teske-5", "teelusikka-5", "lyzyczki-5", "lzicky-5", "teaskanal-5", "ch-lozhka-5", "ch-lozhka-5", "teelusikas-5", "arbatinis-5", "tejkarote-5", "kijiko-chai-5", "chachi-5", "chammach-5"]),
  factor("tbsp_m", 1.5e-5, "tbsp", "cooking", ["volume"], [1, 2, 3, 4, 8], [
    "metric tablespoon", "matsked (15 ml)", "Esslöffel (15 ml)", "cuillère à soupe (15 ml)", "cucharada métrica", "colher de sopa métrica", "cucchiaio metrico", "spiseskje (15 ml)", "spiseske (15 ml)", "ruokalusikka (15 ml)", "łyżka (15 ml)", "polévková lžíce (15 ml)", "evőkanál (15 ml)", "столовая ложка (15 мл)", "столова ложка (15 мл)", "supilusikas (15 ml)", "valgomasis šaukštas (15 ml)", "ēdamkarote (15 ml)", "kijiko cha mezani (15 ml)", "公制汤匙", "मीट्रिक बड़ा चम्मच"
  ], ["metric-tablespoons", "matsked-15", "essloeffel-15", "cuilleres-soupe-15", "cucharadas-m", "colheres-sopa-m", "cucchiai-m", "spiseskje-15", "spiseske-15", "ruokalusikka-15", "lyzki-15", "lzice-15", "evokanal-15", "st-lozhka-15", "st-lozhka-15", "supilusikas-15", "valgomasis-15", "edamkarote-15", "kijiko-meza-15", "tangchi-15", "bada-chammach-15"]),
  factor("cup_m", 0.00025, "cup", "cooking", ["volume"], [0.25, 0.5, 1, 2, 3], [
    "metric cup", "kopp (250 ml)", "Tasse (250 ml)", "tasse métrique", "taza métrica", "xícara métrica", "tazza metrica", "kopp (250 ml)", "kop (250 ml)", "kuppi (250 ml)", "filiżanka (250 ml)", "šálek (250 ml)", "csésze (250 ml)", "чашка (250 мл)", "чашка (250 мл)", "tass (250 ml)", "puodelis (250 ml)", "krūze (250 ml)", "kikombe (250 ml)", "公制杯", "मीट्रिक कप"
  ], ["metric-cups", "kopp-250", "tasse-250", "tasse-250", "taza-250", "xicara-250", "tazza-250", "kopp-250", "kop-250", "kuppi-250", "filizanka-250", "salek-250", "csesze-250", "chashka-250", "chashka-250", "tass-250", "puodelis-250", "kruze-250", "kikombe-250", "bei-250", "kap-250"]),

  factor("m2", 1, "m²", "area", [], [1, 2, 5, 10, 20, 50, 100], [
    "square meter", "kvadratmeter", "Quadratmeter", "mètre carré", "metro cuadrado", "metro quadrado", "metro quadrato", "kvadratmeter", "kvadratmeter", "neliömetri", "metr kwadratowy", "metr čtvereční", "négyzetméter", "квадратный метр", "квадратний метр", "ruutmeeter", "kvadratinis metras", "kvadrātmetrs", "mita ya mraba", "平方米", "वर्ग मीटर"
  ], "m2"),
  factor("km2", 1e6, "km²", "area", [], [1, 2, 5, 10, 100], [
    "square kilometer", "kvadratkilometer", "Quadratkilometer", "kilomètre carré", "kilómetro cuadrado", "quilómetro quadrado", "chilometro quadrato", "kvadratkilometer", "kvadratkilometer", "neliökilometri", "kilometr kwadratowy", "kilometr čtvereční", "négyzetkilométer", "квадратный километр", "квадратний кілометр", "ruutkilomeeter", "kvadratinis kilometras", "kvadrātkilometrs", "kilomita ya mraba", "平方千米", "वर्ग किलोमीटर"
  ], "km2"),
  factor("cm2", 1e-4, "cm²", "area", [], [1, 10, 50, 100, 500, 1000], [
    "square centimeter", "kvadratcentimeter", "Quadratzentimeter", "centimètre carré", "centímetro cuadrado", "centímetro quadrado", "centimetro quadrato", "kvadratcentimeter", "kvadratcentimeter", "neliösenttimetri", "centymetr kwadratowy", "centimetr čtvereční", "négyzetcentiméter", "квадратный сантиметр", "квадратний сантиметр", "ruutsentimeeter", "kvadratinis centimetras", "kvadrātcentimetrs", "sentimita ya mraba", "平方厘米", "वर्ग सेंटीमीटर"
  ], "cm2"),
  factor("ha", 10000, "ha", "area", [], [1, 2, 5, 10, 50, 100], [
    "hectare", "hektar", "Hektar", "hectare", "hectárea", "hectare", "ettaro", "hektar", "hektar", "hehtaari", "hektar", "hektar", "hektár", "гектар", "гектар", "hektar", "hektaras", "hektārs", "hekta", "公顷", "हेक्टेयर"
  ], ["hectares", "hektar", "hektar", "hectares", "hectareas", "hectares", "ettari", "hektar", "hektar", "hehtaaria", "hektary", "hektary", "hektar", "gektary", "hektary", "hektarid", "hektarai", "hektari", "hekta", "gongqing", "hektayar"]),
  factor("acre", ACRE, "acre", "area", [], [1, 2, 5, 10, 40, 100], [
    "acre", "acre", "Acre", "acre", "acre", "acre", "acro", "acre", "acre", "eekkeri", "akr", "akr", "acre", "акр", "акр", "aaker", "akras", "akrs", "ekari", "英亩", "एकड़"
  ], ["acres", "acre", "acre", "acres", "acres", "acres", "acri", "acre", "acre", "eekkeria", "akry", "akry", "acre", "akry", "akry", "aakrid", "akrai", "akri", "ekari", "yingmu", "ekad"]),
  factor("ft2", FOOT ** 2, "ft²", "area", [], [1, 10, 50, 100, 200, 1000], [
    "square foot", "kvadratfot", "Quadratfuß", "pied carré", "pie cuadrado", "pé quadrado", "piede quadrato", "kvadratfot", "kvadratfod", "neliöjalka", "stopa kwadratowa", "stopa čtvereční", "négyzetláb", "квадратный фут", "квадратний фут", "ruutjalg", "kvadratinė pėda", "kvadrātpēda", "futi ya mraba", "平方英尺", "वर्ग फ़ुट"
  ], "ft2"),
  factor("in2", INCH ** 2, "in²", "area", [], [1, 10, 12, 50, 100, 144], [
    "square inch", "kvadrattum", "Quadratzoll", "pouce carré", "pulgada cuadrada", "polegada quadrada", "pollice quadrato", "kvadrattomme", "kvadrattomme", "neliötuuma", "cal kwadratowy", "palec čtvereční", "négyzethüvelyk", "квадратный дюйм", "квадратний дюйм", "ruuttoll", "kvadratinis colis", "kvadrātcolla", "inchi ya mraba", "平方英寸", "वर्ग इंच"
  ], "in2"),
  factor("yd2", YARD ** 2, "yd²", "area", [], [1, 2, 5, 10, 50, 100], [
    "square yard", "kvadratyard", "Quadratyard", "yard carré", "yarda cuadrada", "jarda quadrada", "iarda quadrata", "kvadratyard", "kvadratyard", "neliöjaardi", "jard kwadratowy", "yard čtvereční", "négyzetyard", "квадратный ярд", "квадратний ярд", "ruutjard", "kvadratinis jardas", "kvadrātjards", "yadi ya mraba", "平方码", "वर्ग गज"
  ], "yd2"),
  factor("mi2", MILE ** 2, "mi²", "area", [], [1, 2, 5, 10], [
    "square mile", "kvadratmil", "Quadratmeile", "mille carré", "milla cuadrada", "milha quadrada", "miglio quadrato", "kvadratmil", "kvadratmil", "neliömaili", "mila kwadratowa", "čtvereční míle", "négyzetmérföld", "квадратная миля", "квадратна миля", "ruutmiil", "kvadratinė mylia", "kvadrātjūdze", "maili ya mraba", "平方英里", "वर्ग मील"
  ], "mi2"),

  factor("mps", 1, "m/s", "speed", [], [1, 2, 5, 10, 20, 30], [
    "meter per second", "meter per sekund", "Meter pro Sekunde", "mètre par seconde", "metro por segundo", "metro por segundo", "metro al secondo", "meter per sekund", "meter i sekundet", "metri sekunnissa", "metr na sekundę", "metr za sekundu", "méter per másodperc", "метр в секунду", "метр за секунду", "meeter sekundis", "metras per sekundę", "metrs sekundē", "mita kwa sekunde", "米每秒", "मीटर प्रति सेकंड"
  ], "mps"),
  factor("kmh", 1000 / 3600, "km/h", "speed", [], [1, 10, 30, 50, 80, 100, 120, 130], [
    "kilometer per hour", "kilometer i timmen", "Kilometer pro Stunde", "kilomètre par heure", "kilómetro por hora", "quilómetro por hora", "chilometro all'ora", "kilometer i timen", "kilometer i timen", "kilometri tunnissa", "kilometr na godzinę", "kilometr za hodinu", "kilométer per óra", "километр в час", "кілометр за годину", "kilomeeter tunnis", "kilometras per valandą", "kilometrs stundā", "kilomita kwa saa", "千米每小时", "किलोमीटर प्रति घंटा"
  ], "kmh"),
  factor("mph", MILE / 3600, "mph", "speed", [], [1, 5, 10, 30, 50, 60, 70, 100], [
    "mile per hour", "engelsk mil i timmen", "Meile pro Stunde", "mille par heure", "milla por hora", "milha por hora", "miglio all'ora", "engelsk mil i timen", "engelsk mil i timen", "maili tunnissa", "mila na godzinę", "míle za hodinu", "mérföld per óra", "миля в час", "миля за годину", "miil tunnis", "mylia per valandą", "jūdze stundā", "maili kwa saa", "英里每小时", "मील प्रति घंटा"
  ], "mph"),
  factor("kn", NAUTICAL_MILE / 3600, "kn", "speed", [], [1, 2, 5, 10, 20, 30], [
    "knot", "knop", "Knoten", "nœud", "nudo", "nó", "nodo", "knop", "knob", "solmu", "węzeł", "uzel", "csomó", "узел", "вузол", "sõlm", "mazgas", "mezgls", "noti", "节", "नॉट"
  ], ["knots", "knop", "knoten", "noeuds", "nudos", "nos", "nodi", "knop", "knob", "solmua", "wezly", "uzly", "csomo", "uzly", "vuzly", "solmed", "mazgai", "mezgli", "noti", "jie", "not"]),
  factor("fps", FOOT, "ft/s", "speed", [], [1, 2, 5, 10, 20, 50], [
    "foot per second", "fot per sekund", "Fuß pro Sekunde", "pied par seconde", "pie por segundo", "pé por segundo", "piede al secondo", "fot per sekund", "fod i sekundet", "jalka sekunnissa", "stopa na sekundę", "stopa za sekundu", "láb per másodperc", "фут в секунду", "фут за секунду", "jalg sekundis", "pėda per sekundę", "pēda sekundē", "futi kwa sekunde", "英尺每秒", "फ़ुट प्रति सेकंड"
  ], "fps"),

  factor("s", 1, "s", "time", [], [1, 5, 10, 15, 30, 45, 60], [
    "second", "sekund", "Sekunde", "seconde", "segundo", "segundo", "secondo", "sekund", "sekund", "sekunti", "sekunda", "sekunda", "másodperc", "секунда", "секунда", "sekund", "sekundė", "sekunde", "sekunde", "秒", "सेकंड"
  ], ["seconds", "sekunder", "sekunden", "secondes", "segundos", "segundos", "secondi", "sekunder", "sekunder", "sekuntia", "sekundy", "sekundy", "masodperc", "sekundy", "sekundy", "sekundid", "sekundes", "sekundes", "sekunde", "miao", "second"]),
  factor("mst", 0.001, "ms", "time", [], [1, 10, 50, 100, 250, 500, 1000], [
    "millisecond", "millisekund", "Millisekunde", "milliseconde", "milisegundo", "milissegundo", "millisecondo", "millisekund", "millisekund", "millisekunti", "milisekunda", "milisekunda", "ezredmásodperc", "миллисекунда", "мілісекунда", "millisekund", "milisekundė", "milisekunde", "milisekunde", "毫秒", "मिलीसेकंड"
  ], "ms"),
  factor("min", 60, "min", "time", [], [1, 2, 5, 10, 15, 30, 45, 60, 90], [
    "minute", "minut", "Minute", "minute", "minuto", "minuto", "minuto", "minutt", "minut", "minuutti", "minuta", "minuta", "perc", "минута", "хвилина", "minut", "minutė", "minūte", "dakika", "分钟", "मिनट"
  ], ["minutes", "minuter", "minuten", "minutes", "minutos", "minutos", "minuti", "minutter", "minutter", "minuutteja", "minuty", "minuty", "perc", "minuty", "khvylyny", "minutid", "minutes", "minutes", "dakika", "fenzhong", "minut"]),
  factor("h", 3600, "h", "time", [], [1, 2, 4, 8, 12, 24, 48], [
    "hour", "timme", "Stunde", "heure", "hora", "hora", "ora", "time", "time", "tunti", "godzina", "hodina", "óra", "час", "година", "tund", "valanda", "stunda", "saa", "小时", "घंटा"
  ], ["hours", "timmar", "stunden", "heures", "horas", "horas", "ore", "timer", "timer", "tunteja", "godziny", "hodiny", "ora", "chasy", "godyny", "tunnid", "valandos", "stundas", "masaa", "xiaoshi", "ghante"]),
  factor("d", 86400, "d", "time", [], [1, 2, 5, 7, 14, 30, 365], [
    "day", "dygn", "Tag", "jour", "día", "dia", "giorno", "døgn", "døgn", "päivä", "doba", "den", "nap", "день", "день", "päev", "diena", "diena", "siku", "天", "दिन"
  ], ["days", "dygn", "tage", "jours", "dias", "dias", "giorni", "dogn", "doegn", "paivia", "doby", "dny", "nap", "dni", "dni", "paevad", "dienos", "dienas", "siku", "tian", "din"]),
  factor("wk", 604800, "wk", "time", [], [1, 2, 4, 8, 12, 52], [
    "week", "vecka", "Woche", "semaine", "semana", "semana", "settimana", "uke", "uge", "viikko", "tydzień", "týden", "hét", "неделя", "тиждень", "nädal", "savaitė", "nedēļa", "wiki", "周", "सप्ताह"
  ], ["weeks", "veckor", "wochen", "semaines", "semanas", "semanas", "settimane", "uker", "uger", "viikkoa", "tygodnie", "tydny", "het", "nedeli", "tyzhni", "nadalad", "savaites", "nedelas", "wiki", "zhou", "saptah"]),
  factor("yr", 31557600, "yr", "time", [], [1, 2, 5, 10, 20, 50], [
    "year (365.25 days)", "år (365,25 dygn)", "Jahr (365,25 Tage)", "année (365,25 jours)", "año (365,25 días)", "ano (365,25 dias)", "anno (365,25 giorni)", "år (365,25 døgn)", "år (365,25 døgn)", "vuosi (365,25 päivää)", "rok (365,25 doby)", "rok (365,25 dne)", "év (365,25 nap)", "год (365,25 суток)", "рік (365,25 доби)", "aasta (365,25 päeva)", "metai (365,25 paros)", "gads (365,25 dienas)", "mwaka (siku 365,25)", "年（365.25天）", "वर्ष (365.25 दिन)"
  ], ["years", "ar", "jahre", "ans", "anos", "anos", "anni", "ar", "ar", "vuotta", "lata", "roky", "ev", "gody", "roky", "aastad", "metai", "gadi", "miaka", "nian", "varsh"])
];
