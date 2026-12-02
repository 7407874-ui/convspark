import {
  ATM, BAR, BTU, CAL, HP_MECH, HP_METRIC, KGF, LBF, MPG_UK, MPG_US, PSI, TORR
} from "./meta.mjs";
import { factor, reciprocal } from "./unit-build.mjs";

const KIB = 1024;

export const UNITS_C = [
  factor("bit", 1 / 8, "bit", "data", [], [1, 8, 16, 32, 64, 128, 256], [
    "bit", "bit", "Bit", "bit", "bit", "bit", "bit", "bit", "bit", "bitti", "bit", "bit", "bit", "бит", "біт", "bitt", "bitas", "bits", "biti", "比特", "बिट"
  ], "bit"),
  factor("B", 1, "B", "data", [], [1, 8, 16, 64, 256, 512, 1000, 1024], [
    "byte", "byte", "Byte", "octet", "byte", "byte", "byte", "byte", "byte", "tavu", "bajt", "bajt", "bájt", "байт", "байт", "bait", "baitas", "baits", "baiti", "字节", "बाइट"
  ], ["bytes", "byte", "byte", "octets", "bytes", "bytes", "byte", "byte", "byte", "tavua", "bajty", "bajty", "bajt", "bajty", "bajty", "baidid", "baitai", "baiti", "baiti", "zijie", "byte"]),
  factor("kB", 1000, "kB", "data", [], [1, 2, 5, 10, 100, 500, 1000], [
    "kilobyte", "kilobyte", "Kilobyte", "kilooctet", "kilobyte", "quilobyte", "kilobyte", "kilobyte", "kilobyte", "kilotavu", "kilobajt", "kilobajt", "kilobájt", "килобайт", "кілобайт", "kilobait", "kilobaitas", "kilobaits", "kilobaiti", "千字节", "किलोबाइट"
  ], "kb"),
  factor("MB", 1e6, "MB", "data", [], [1, 10, 100, 250, 500, 1000, 1024], [
    "megabyte", "megabyte", "Megabyte", "mégaoctet", "megabyte", "megabyte", "megabyte", "megabyte", "megabyte", "megatavu", "megabajt", "megabajt", "megabájt", "мегабайт", "мегабайт", "megabait", "megabaitas", "megabaits", "megabaiti", "兆字节", "मेगाबाइट"
  ], "mb"),
  factor("GB", 1e9, "GB", "data", [], [1, 2, 4, 8, 16, 32, 64, 128, 256, 1000], [
    "gigabyte", "gigabyte", "Gigabyte", "gigaoctet", "gigabyte", "gigabyte", "gigabyte", "gigabyte", "gigabyte", "gigatavu", "gigabajt", "gigabajt", "gigabájt", "гигабайт", "гігабайт", "gigabait", "gigabaitas", "gigabaits", "gigabaiti", "吉字节", "गीगाबाइट"
  ], "gb"),
  factor("TB", 1e12, "TB", "data", [], [1, 2, 4, 8, 16], [
    "terabyte", "terabyte", "Terabyte", "téraoctet", "terabyte", "terabyte", "terabyte", "terabyte", "terabyte", "teratavu", "terabajt", "terabajt", "terabájt", "терабайт", "терабайт", "terabait", "terabaitas", "terabaits", "terabaiti", "太字节", "टेराबाइट"
  ], "tb"),
  factor("KiB", KIB, "KiB", "data", [], [1, 2, 4, 8, 16, 64, 256, 1024], [
    "kibibyte", "kibibyte", "Kibibyte", "kibioctet", "kibibyte", "kibibyte", "kibibyte", "kibibyte", "kibibyte", "kibitavu", "kibibajt", "kibibajt", "kibibájt", "кибибайт", "кібібайт", "kibibait", "kibibaitas", "kibibaits", "kibibaiti", "吉比字节", "किबिबाइट"
  ], "kib"),
  factor("MiB", KIB ** 2, "MiB", "data", [], [1, 2, 10, 50, 100, 256, 512, 1024], [
    "mebibyte", "mebibyte", "Mebibyte", "mébioctet", "mebibyte", "mebibyte", "mebibyte", "mebibyte", "mebibyte", "mebitavu", "mebibajt", "mebibajt", "mebibájt", "мебибайт", "мебібайт", "mebibait", "mebibaitas", "mebibaits", "mebibaiti", "兆比字节", "मेबिबाइट"
  ], "mib"),
  factor("GiB", KIB ** 3, "GiB", "data", [], [1, 2, 4, 8, 16, 32, 64], [
    "gibibyte", "gibibyte", "Gibibyte", "gibioctet", "gibibyte", "gibibyte", "gibibyte", "gibibyte", "gibibyte", "gibitavu", "gibibajt", "gibibajt", "gibibájt", "гибибайт", "гібібайт", "gibibait", "gibibaitas", "gibibaits", "gibibaiti", "吉比字节", "गिबिबाइट"
  ], "gib"),
  factor("TiB", KIB ** 4, "TiB", "data", [], [1, 2, 4, 8], [
    "tebibyte", "tebibyte", "Tebibyte", "tébioctet", "tebibyte", "tebibyte", "tebibyte", "tebibyte", "tebibyte", "tebitavu", "tebibajt", "tebibajt", "tebibájt", "тебибайт", "тебібайт", "tebibait", "tebibaitas", "tebibaits", "tebibaiti", "太比字节", "टेबिबाइट"
  ], "tib"),
  factor("Mbit", 1e6 / 8, "Mbit", "data", [], [1, 2, 8, 10, 50, 100, 1000], [
    "megabit", "megabit", "Megabit", "mégabit", "megabit", "megabit", "megabit", "megabit", "megabit", "megabitti", "megabit", "megabit", "megabit", "мегабит", "мегабіт", "megabitt", "megabitas", "megabits", "megabiti", "兆比特", "मेगाबिट"
  ], "mbit"),
  factor("Gbit", 1e9 / 8, "Gbit", "data", [], [1, 2, 8, 10, 100], [
    "gigabit", "gigabit", "Gigabit", "gigabit", "gigabit", "gigabit", "gigabit", "gigabit", "gigabit", "gigabitti", "gigabit", "gigabit", "gigabit", "гигабит", "гігабіт", "gigabitt", "gigabitas", "gigabits", "gigabiti", "吉比特", "गीगाबिट"
  ], "gbit"),

  factor("J", 1, "J", "energy", [], [1, 10, 100, 500, 1000, 4184], [
    "joule", "joule", "Joule", "joule", "julio", "joule", "joule", "joule", "joule", "joule", "dżul", "joule", "joule", "джоуль", "джоуль", "džaul", "džaulis", "džouls", "juli", "焦耳", "जूल"
  ], "j"),
  factor("kJ", 1000, "kJ", "energy", [], [1, 2, 4.184, 10, 50, 100, 500], [
    "kilojoule", "kilojoule", "Kilojoule", "kilojoule", "kilojulio", "quilojoule", "kilojoule", "kilojoule", "kilojoule", "kilojoule", "kilodżul", "kilojoule", "kilojoule", "килоджоуль", "кілоджоуль", "kilodžaul", "kilodžaulis", "kilodžouls", "kilojuli", "千焦", "किलोजूल"
  ], "kj"),
  factor("MJ", 1e6, "MJ", "energy", [], [1, 2, 3.6, 5, 10, 50, 100], [
    "megajoule", "megajoule", "Megajoule", "mégajoule", "megajulio", "megajoule", "megajoule", "megajoule", "megajoule", "megajoule", "megadżul", "megajoule", "megajoule", "мегаджоуль", "мегаджоуль", "megadžaul", "megadžaulis", "megadžouls", "megajuli", "兆焦", "मेगाजूल"
  ], "mj"),
  factor("cal", CAL, "cal", "energy", [], [1, 10, 50, 100, 250, 500, 1000], [
    "calorie", "kalori", "Kalorie", "calorie", "caloría", "caloria", "caloria", "kalori", "kalorie", "kalori", "kaloria", "kalorie", "kalória", "калория", "калорія", "kalori", "kalorija", "kalorija", "kalori", "卡路里", "कैलोरी"
  ], "cal"),
  factor("kcal", CAL * 1000, "kcal", "energy", [], [1, 2, 5, 10, 50, 100, 250, 500, 2000], [
    "kilocalorie", "kilokalori", "Kilokalorie", "kilocalorie", "kilocaloría", "quilocaloria", "chilocaloria", "kilokalori", "kilokalorie", "kilokalori", "kilokaloria", "kilokalorie", "kilokalória", "килокалория", "кілокалорія", "kilokalori", "kilokalorija", "kilokalorija", "kilokalori", "千卡", "किलोकैलोरी"
  ], "kcal"),
  factor("Wh", 3600, "Wh", "energy", [], [1, 2, 5, 10, 50, 100, 1000], [
    "watt-hour", "wattimme", "Wattstunde", "watt-heure", "vatio-hora", "watt-hora", "wattora", "wattime", "watt-time", "wattitunti", "watogodzina", "watthodina", "wattóra", "ватт-час", "ват-година", "vatt-tund", "vatvalandė", "vatstunda", "wati-saa", "瓦时", "वाट-घंटा"
  ], "wh"),
  factor("kWh", 3.6e6, "kWh", "energy", [], [1, 2, 5, 10, 50, 100, 1000], [
    "kilowatt-hour", "kilowattimme", "Kilowattstunde", "kilowatt-heure", "kilovatio-hora", "quilowatt-hora", "chilowattora", "kilowattime", "kilowatt-time", "kilowattitunti", "kilowatogodzina", "kilowatthodina", "kilowattóra", "киловатт-час", "кіловат-година", "kilovatt-tund", "kilovatvalandė", "kilovatstunda", "kilowati-saa", "千瓦时", "किलोवाट-घंटा"
  ], "kwh"),
  factor("BTU", BTU, "BTU", "energy", [], [1, 10, 100, 1000, 3412.14], [
    "British thermal unit", "brittisk termisk enhet", "British thermal unit", "British thermal unit", "unidad térmica británica", "unidade térmica britânica", "unità termica britannica", "britisk termisk enhet", "britisk termisk enhed", "brittiläinen lämpöyksikkö", "brytyjska jednostka ciepła", "britská tepelná jednotka", "brit hőegység", "британская тепловая единица", "британська теплова одиниця", "Briti soojusühik", "britų šilumos vienetas", "britu siltuma vienība", "kipimo cha joto cha Uingereza", "英热单位", "ब्रिटिश ऊष्मा इकाई"
  ], "btu"),

  factor("Pa", 1, "Pa", "pressure", [], [1, 10, 100, 1000, 10000, 101325], [
    "pascal", "pascal", "Pascal", "pascal", "pascal", "pascal", "pascal", "pascal", "pascal", "pascal", "paskal", "pascal", "pascal", "паскаль", "паскаль", "paskal", "paskalis", "paskāls", "paskali", "帕斯卡", "पास्कल"
  ], "pa"),
  factor("kPa", 1000, "kPa", "pressure", [], [1, 10, 50, 100, 101.325, 200], [
    "kilopascal", "kilopascal", "Kilopascal", "kilopascal", "kilopascal", "quilopascal", "kilopascal", "kilopascal", "kilopascal", "kilopascal", "kilopaskal", "kilopascal", "kilopascal", "килопаскаль", "кілопаскаль", "kilopaskal", "kilopaskalis", "kilopaskāls", "kilopaskali", "千帕", "किलोपास्कल"
  ], "kpa"),
  factor("MPa", 1e6, "MPa", "pressure", [], [1, 2, 5, 10, 20], [
    "megapascal", "megapascal", "Megapascal", "mégapascal", "megapascal", "megapascal", "megapascal", "megapascal", "megapascal", "megapascal", "megapaskal", "megapascal", "megapascal", "мегапаскаль", "мегапаскаль", "megapaskal", "megapaskalis", "megapaskāls", "megapaskali", "兆帕", "मेगापास्कल"
  ], "mpa"),
  factor("bar", BAR, "bar", "pressure", [], [1, 1.01325, 2, 5, 10], [
    "bar", "bar", "Bar", "bar", "bar", "bar", "bar", "bar", "bar", "baari", "bar", "bar", "bar", "бар", "бар", "baar", "baras", "bārs", "ba", "巴", "बार"
  ], "bar"),
  factor("mbar", 100, "mbar", "pressure", [], [1, 10, 100, 500, 1000, 1013.25], [
    "millibar", "millibar", "Millibar", "millibar", "milibar", "milibar", "millibar", "millibar", "millibar", "millibaari", "milibar", "milibar", "millibar", "миллибар", "мілібар", "millibaar", "milibaras", "milibārs", "miliba", "毫巴", "मिलीबार"
  ], "mbar"),
  factor("atm", ATM, "atm", "pressure", [], [1, 2, 5, 10], [
    "atmosphere", "atmosfär", "Atmosphäre", "atmosphère", "atmósfera", "atmosfera", "atmosfera", "atmosfære", "atmosfære", "ilmakehä", "atmosfera", "atmosféra", "atmoszféra", "атмосфера", "атмосфера", "atmosfäär", "atmosfera", "atmosfēra", "angahewa", "标准大气压", "वायुमंडल"
  ], ["atmospheres", "atmosfar", "atmosphaere", "atmospheres", "atmosferas", "atmosferas", "atmosfere", "atmosfaere", "atmosfaere", "ilmakehat", "atmosfery", "atmosfery", "atmoszfera", "atmosfery", "atmosfery", "atmosfaarid", "atmosferos", "atmosferas", "angahewa", "daqiya", "vayumandal"]),
  factor("psi", PSI, "psi", "pressure", [], [1, 14.5038, 15, 30, 50, 100], [
    "pound per square inch", "pund per kvadrattum", "Pfund pro Quadratzoll", "livre par pouce carré", "libra por pulgada cuadrada", "libra por polegada quadrada", "libbra per pollice quadrato", "pund per kvadrattomme", "pund per kvadrattomme", "pauna neliötuumaa kohti", "funt na cal kwadratowy", "libra na čtvereční palec", "font négyzethüvelykenként", "фунт на квадратный дюйм", "фунт на квадратний дюйм", "nael ruuttolli kohta", "svaras kvadratiniam coliui", "mārciņa uz kvadrātcollu", "pauni kwa inchi ya mraba", "磅每平方英寸", "पाउंड प्रति वर्ग इंच"
  ], "psi"),
  factor("torr", TORR, "Torr", "pressure", [], [1, 10, 100, 760], [
    "torr", "torr", "Torr", "torr", "torr", "torr", "torr", "torr", "torr", "torr", "torr", "torr", "torr", "торр", "торр", "torr", "toras", "tors", "torr", "托", "टॉर"
  ], "torr"),
  factor("mmHg", TORR, "mmHg", "pressure", [], [1, 10, 40, 80, 120, 760], [
    "millimeter of mercury", "millimeter kvicksilver", "Millimeter Quecksilbersäule", "millimètre de mercure", "milímetro de mercurio", "milímetro de mercúrio", "millimetro di mercurio", "millimeter kvikksølv", "millimeter kviksølv", "elohopeamillimetri", "milimetr słupa rtęci", "milimetr rtuti", "higanymilliméter", "миллиметр ртутного столба", "міліметр ртутного стовпа", "millimeeter elavhõbedat", "gyvsidabrio milimetras", "dzīvsudraba milimetrs", "milimita ya zebaki", "毫米汞柱", "पारा का मिलीमीटर"
  ], "mmhg"),
  factor("inHg", TORR * 25.4, "inHg", "pressure", [], [1, 2, 15, 29.92, 30], [
    "inch of mercury", "tum kvicksilver", "Zoll Quecksilbersäule", "pouce de mercure", "pulgada de mercurio", "polegada de mercúrio", "pollice di mercurio", "tomme kvikksølv", "tomme kviksølv", "elohopeatuuma", "cal słupa rtęci", "palec rtuti", "higanyhüvelyk", "дюйм ртутного столба", "дюйм ртутного стовпа", "toll elavhõbedat", "gyvsidabrio colis", "dzīvsudraba colla", "inchi ya zebaki", "英寸汞柱", "पारा का इंच"
  ], "inhg"),

  factor("W", 1, "W", "power", [], [1, 5, 10, 40, 60, 100, 500, 1000], [
    "watt", "watt", "Watt", "watt", "vatio", "watt", "watt", "watt", "watt", "watti", "wat", "watt", "watt", "ватт", "ват", "vatt", "vatas", "vats", "wati", "瓦特", "वाट"
  ], "w"),
  factor("kW", 1000, "kW", "power", [], [1, 2, 5, 10, 50, 100], [
    "kilowatt", "kilowatt", "Kilowatt", "kilowatt", "kilovatio", "quilowatt", "chilowatt", "kilowatt", "kilowatt", "kilowatti", "kilowat", "kilowatt", "kilowatt", "киловатт", "кіловат", "kilovatt", "kilovatas", "kilovats", "kilowati", "千瓦", "किलोवाट"
  ], "kw"),
  factor("MW", 1e6, "MW", "power", [], [1, 2, 5, 10, 50, 100], [
    "megawatt", "megawatt", "Megawatt", "mégawatt", "megavatio", "megawatt", "megawatt", "megawatt", "megawatt", "megawatti", "megawat", "megawatt", "megawatt", "мегаватт", "мегават", "megavatt", "megavatas", "megavats", "megawati", "兆瓦", "मेगावाट"
  ], "mw"),
  factor("hp", HP_MECH, "hp", "power", [], [1, 2, 5, 10, 50, 100, 200], [
    "mechanical horsepower", "mekanisk hästkraft", "mechanische Pferdestärke", "cheval mécanique", "caballo mecánico", "cavalo mecânico", "cavallo meccanico", "mekanisk hestekraft", "mekanisk hestekraft", "mekaaninen hevosvoima", "koń mechaniczny (hp)", "mechanická koňská síla", "mechanikus lóerő", "механическая лошадиная сила", "механічна кінська сила", "mehaaniline hobujõud", "mechaninė arklio galia", "mehāniskā zirgspēks", "farasi wa kimekanika", "机械马力", "यांत्रिक अश्वशक्ति"
  ], ["hp", "mekanisk-hk", "hp", "hp", "hp", "hp", "hp", "mekanisk-hk", "mekanisk-hk", "mekaaninen-hv", "hp", "hp", "mechanikus-loero", "hp", "hp", "mehaaniline-hj", "mechanine-ag", "mehaniskais-zs", "hp-mekaniki", "yingzhima", "hp"]),
  factor("ps", HP_METRIC, "PS", "power", [], [1, 2, 5, 10, 50, 75, 100, 150], [
    "metric horsepower", "hästkraft", "Pferdestärke", "cheval-vapeur", "caballo de vapor", "cavalo-vapor", "cavallo vapore", "hestekraft", "hestekraft", "hevosvoima", "koń mechaniczny", "koňská síla", "lóerő", "метрическая лошадиная сила", "метрична кінська сила", "hobujõud", "arklio galia", "zirgspēks", "farasi wa metrik", "公制马力", "मीट्रिक अश्वशक्ति"
  ], ["metric-hp", "hk", "ps", "ch", "cv", "cv", "cv", "hk", "hk", "hv", "km-mech", "konska", "loero", "ls", "ks", "hobujoud", "arklio-galia", "zirgspeks", "hp-metrik", "mali", "metric-hp"]),
  factor("btuh", BTU / 3600, "BTU/h", "power", [], [1, 10, 100, 1000, 3412], [
    "BTU per hour", "BTU per timme", "BTU pro Stunde", "BTU par heure", "BTU por hora", "BTU por hora", "BTU all'ora", "BTU per time", "BTU i timen", "BTU tunnissa", "BTU na godzinę", "BTU za hodinu", "BTU óránként", "BTU в час", "BTU за годину", "BTU tunnis", "BTU per valandą", "BTU stundā", "BTU kwa saa", "英热单位每小时", "BTU प्रति घंटा"
  ], "btu-h"),

  factor("deg", Math.PI / 180, "°", "angle", [], [0, 30, 45, 60, 90, 180, 270, 360], [
    "degree", "grad", "Grad", "degré", "grado", "grau", "grado", "grad", "grad", "aste", "stopień", "stupeň", "fok", "градус", "градус", "kraad", "laipsnis", "grāds", "digrii", "度", "डिग्री"
  ], ["degrees", "grader", "grad", "degres", "grados", "graus", "gradi", "grader", "grader", "astetta", "stopnie", "stupne", "fok", "gradusy", "gradusy", "kraadid", "laipsniai", "gradi", "digrii", "du", "degree"]),
  factor("rad", 1, "rad", "angle", [], [0, 0.785398, 1.5708, 3.14159, 6.28319], [
    "radian", "radian", "Radiant", "radian", "radián", "radiano", "radiante", "radian", "radian", "radiaani", "radian", "radián", "radián", "радиан", "радіан", "radiaan", "radianas", "radiāns", "radiani", "弧度", "रेडियन"
  ], ["radians", "radianer", "radiant", "radians", "radianes", "radianos", "radianti", "radianer", "radianer", "radiaania", "radiany", "radiany", "radian", "radiany", "radiany", "radiaanid", "radianai", "radiani", "radiani", "hudu", "radian"]),
  factor("grad", Math.PI / 200, "gon", "angle", [], [0, 50, 100, 200, 400], [
    "gradian", "gon", "Gon", "grade", "gradián", "grado centesimal", "grado centesimale", "gon", "gon", "gooni", "grad", "gradián", "grád", "град", "град", "goon", "gradas", "grads", "gradieni", "百分度", "ग्रेडियन"
  ], ["gradians", "gon", "gon", "grades", "gradianes", "grados-centesimais", "gradi-centesimali", "gon", "gon", "gooneja", "grady", "gradiany", "grad", "grady", "grady", "goonid", "gradai", "gradi-gon", "gradieni", "gongdu", "gradian"]),
  factor("turn", Math.PI * 2, "tr", "angle", [], [0.25, 0.5, 1, 2, 4], [
    "turn", "varv", "Umdrehung", "tour", "vuelta", "volta", "giro", "omdreining", "omgang", "kierros", "obrót", "otáčka", "fordulat", "оборот", "оберт", "pööre", "apsisukimas", "apgrieziens", "mzunguko", "圈", "चक्कर"
  ], ["turns", "varv", "umdrehungen", "tours", "vueltas", "voltas", "giri", "omdreininger", "omgange", "kierrosta", "obroty", "otacky", "fordulat", "oboroty", "oberty", "poordeid", "apsisukimai", "apgriezieni", "mizunguko", "quan", "chakar"]),

  factor("Hz", 1, "Hz", "frequency", [], [1, 10, 50, 60, 100, 440, 1000], [
    "hertz", "hertz", "Hertz", "hertz", "hercio", "hertz", "hertz", "hertz", "hertz", "hertsi", "herc", "hertz", "hertz", "герц", "герц", "herts", "hercas", "hercs", "herzi", "赫兹", "हर्ट्ज़"
  ], "hz"),
  factor("kHz", 1000, "kHz", "frequency", [], [1, 2, 10, 20, 44.1, 100], [
    "kilohertz", "kilohertz", "Kilohertz", "kilohertz", "kilohercio", "quilohertz", "kilohertz", "kilohertz", "kilohertz", "kilohertsi", "kiloherc", "kilohertz", "kilohertz", "килогерц", "кілогерц", "kiloherts", "kilohercas", "kilohercs", "kilohersi", "千赫", "किलोहर्ट्ज़"
  ], "khz"),
  factor("MHz", 1e6, "MHz", "frequency", [], [1, 2, 10, 88, 100, 108], [
    "megahertz", "megahertz", "Megahertz", "mégahertz", "megahercio", "megahertz", "megahertz", "megahertz", "megahertz", "megahertsi", "megaherc", "megahertz", "megahertz", "мегагерц", "мегагерц", "megaherts", "megahercas", "megahercs", "megahersi", "兆赫", "मेगाहर्ट्ज़"
  ], "mhz"),
  factor("GHz", 1e9, "GHz", "frequency", [], [1, 2, 2.4, 5, 10], [
    "gigahertz", "gigahertz", "Gigahertz", "gigahertz", "gigahercio", "gigahertz", "gigahertz", "gigahertz", "gigahertz", "gigahertsi", "gigaherc", "gigahertz", "gigahertz", "гигагерц", "гігагерц", "gigaherts", "gigahercas", "gigahercs", "gigahersi", "吉赫", "गीगाहर्ट्ज़"
  ], "ghz"),
  factor("rpm", 1 / 60, "rpm", "frequency", [], [1, 33, 45, 60, 78, 100, 1000, 3000], [
    "revolution per minute", "varv per minut", "Umdrehung pro Minute", "tour par minute", "revolución por minuto", "rotação por minuto", "giro al minuto", "omdreining per minutt", "omdrejning per minut", "kierros minuutissa", "obrót na minutę", "otáčka za minutu", "fordulat percenként", "оборот в минуту", "оберт за хвилину", "pööre minutis", "apsisukimas per minutę", "apgrieziens minūtē", "mzunguko kwa dakika", "转每分钟", "चक्कर प्रति मिनट"
  ], "rpm"),

  factor("l100", 1, "l/100 km", "fuel", [], [3, 4, 5, 6, 7, 8, 10, 12], [
    "liter per 100 kilometers", "liter per 100 km", "Liter auf 100 Kilometer", "litre aux 100 kilomètres", "litro a los 100 kilómetros", "litro por 100 quilómetros", "litro per 100 chilometri", "liter per 100 km", "liter pr. 100 km", "litraa 100 kilometrillä", "litr na 100 kilometrów", "litr na 100 kilometrů", "liter 100 kilométerenként", "литр на 100 километров", "літр на 100 кілометрів", "liiter 100 kilomeetri kohta", "litras 100 kilometrų", "litrs uz 100 kilometriem", "lita kwa kilomita 100", "升每100千米", "लीटर प्रति 100 किलोमीटर"
  ], "l-100km"),
  reciprocal("mpgus", MPG_US, "mpg", "fuel", [10, 15, 20, 25, 30, 35, 40, 50], [
    "mile per US gallon", "engelsk mil per gallon (US)", "Meile pro US-Gallone", "mille par gallon US", "milla por galón de EE. UU.", "milha por galão americano", "miglio per gallone USA", "engelsk mil per gallon (US)", "engelsk mil pr. gallon (US)", "maili US-gallonaa kohti", "mila na galon amerykański", "míle na americký galon", "mérföld amerikai gallononként", "миля на галлон США", "миля на галон США", "miil USA galloni kohta", "mylia JAV galonui", "jūdze uz ASV galonu", "maili kwa galoni ya Marekani", "英里每美制加仑", "मील प्रति अमेरिकी गैलन"
  ], "mpg"),
  reciprocal("mpguk", MPG_UK, "mpg UK", "fuel", [10, 20, 30, 40, 50, 60], [
    "mile per UK gallon", "engelsk mil per gallon (UK)", "Meile pro UK-Gallone", "mille par gallon UK", "milla por galón imperial", "milha por galão imperial", "miglio per gallone imperiale", "engelsk mil per gallon (UK)", "engelsk mil pr. gallon (UK)", "maili UK-gallonaa kohti", "mila na galon brytyjski", "míle na britský galon", "mérföld birodalmi gallononként", "миля на имперский галлон", "миля на імперський галон", "miil Briti galloni kohta", "mylia imperiniam galonui", "jūdze uz impērijas galonu", "maili kwa galoni ya Uingereza", "英里每英制加仑", "मील प्रति ब्रिटिश गैलन"
  ], "mpg-uk"),
  reciprocal("kml", 100, "km/l", "fuel", [5, 8, 10, 12, 15, 20, 25], [
    "kilometer per liter", "kilometer per liter", "Kilometer pro Liter", "kilomètre par litre", "kilómetro por litro", "quilómetro por litro", "chilometro per litro", "kilometer per liter", "kilometer pr. liter", "kilometri litralla", "kilometr na litr", "kilometr na litr", "kilométer literenként", "километр на литр", "кілометр на літр", "kilomeeter liitri kohta", "kilometras litrui", "kilometrs uz litru", "kilomita kwa lita", "千米每升", "किलोमीटर प्रति लीटर"
  ], "km-l"),

  factor("N", 1, "N", "force", [], [1, 2, 5, 10, 20, 50, 100], [
    "newton", "newton", "Newton", "newton", "newton", "newton", "newton", "newton", "newton", "newton", "niuton", "newton", "newton", "ньютон", "ньютон", "njuuton", "niutonas", "ņūtons", "nyutoni", "牛顿", "न्यूटन"
  ], "n"),
  factor("kN", 1000, "kN", "force", [], [1, 2, 5, 10, 20, 50], [
    "kilonewton", "kilonewton", "Kilonewton", "kilonewton", "kilonewton", "quilonewton", "kilonewton", "kilonewton", "kilonewton", "kilonewton", "kiloniuton", "kilonewton", "kilonewton", "килоньютон", "кілоньютон", "kilonewton", "kiloniutonas", "kiloņūtons", "kilonyutoni", "千牛", "किलोन्यूटन"
  ], "kn-force"),
  factor("kgf", KGF, "kgf", "force", [], [1, 2, 5, 10, 50, 70, 100], [
    "kilogram-force", "kilopond", "Kilopond", "kilogramme-force", "kilogramo-fuerza", "quilograma-força", "chilogrammo-forza", "kilopond", "kilopond", "kilopondi", "kilogram-siła", "kilopond", "kilopond", "килограмм-сила", "кілограм-сила", "kilopond", "kilogramjėgė", "kilogramspēks", "kilogramu-nguvu", "千克力", "किलोग्राम-बल"
  ], ["kgf", "kilopond", "kilopond", "kgf", "kgf", "kgf", "kgf", "kilopond", "kilopond", "kilopondi", "kgf", "kilopond", "kilopond", "kgs", "kgs", "kilopond", "kgf", "kgf", "kgf", "qianli", "kgf"]),
  factor("lbf", LBF, "lbf", "force", [], [1, 2, 5, 10, 20, 50, 100], [
    "pound-force", "pund-kraft", "Pound-Kraft", "livre-force", "libra-fuerza", "libra-força", "libbra-forza", "pund-kraft", "pund-kraft", "paunavoima", "funt-siła", "libra-síla", "font-erő", "фунт-сила", "фунт-сила", "naeljõud", "svaras-jėga", "mārciņspēks", "pauni-nguvu", "磅力", "पाउंड-बल"
  ], ["lbf", "pundkraft", "pfundkraft", "lbf", "lbf", "lbf", "lbf", "pundkraft", "pundkraft", "paunavoima", "lbf", "lbf", "lbf", "lbf", "lbf", "naeljoud", "lbf", "lbf", "lbf", "bangli", "lbf"])
];
