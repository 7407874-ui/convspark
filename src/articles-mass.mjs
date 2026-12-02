function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const MASS = {
  "sv:kg:lb": piece(
    "Kilogram mot pund behövs för kroppsvikt, bagage och recept som korsar Atlanten.",
    [
      "Kilogrammet är SI-enheten för massa. Pundet, avoirdupois pound, är exakt 0,45359237 kg. Det är det pund som står på amerikanska vågar och på brittiska kroppsvikter, inte det äldre svenska skålpundet.",
      "En person på 70 kg väger 70 ÷ 0,45359237 ≈ 154,3 pund. En resväska på 23 kg, den vanliga gränsen i ekonomiklass, är 50,7 pund. 1 pund är 0,454 kg om du nöjer dig med tre decimaler.",
      "Skillnaden mellan 0,454 och 0,45359237 är under ett gram per pund. För en person syns det inte. För en sändning på flera hundra pund ska den exakta faktorn användas och avrundas först på slutet. Sten, stone, är 14 pund och är en annan omvandling.",
      "Hållpunkter: 1 kg ≈ 2,205 pund, 10 kg ≈ 22,05 pund och 100 kg ≈ 220,5 pund."
    ],
    [
      { q: "Är brittiska och amerikanska pund lika?", a: "Ja för avoirdupois-pundet som används för kropp och varor. Troy-pund för ädelmetall är ett annat pund och ingår inte här." },
      { q: "Hur många pund är en stone?", a: "Fjorton. Den omvandlingen har en egen sida. Blanda inte in den i ett kilogramtal." },
      { q: "Räcker 2,2 som faktor?", a: "För en överslagsräkning. 70 × 2,2 = 154, mot 154,3 med den exakta faktorn. För frakt, använd hela faktorn." },
      { q: "Är vikt och massa samma sak på sidan?", a: "Sidan räknar massa. I dagligt tal säger vi vikt. Tyngdkraften ingår inte i talet." }
    ]
  ),
  "en:kg:lb": piece(
    "Kilograms to pounds is the conversion for body weight, luggage and recipes that cross the Atlantic.",
    [
      "The kilogram is the SI unit of mass. The pound here is the avoirdupois pound, exactly 0.45359237 kg. That is the pound on US scales and on British body weights, not a historical local pound.",
      "A person of 70 kg weighs 70 ÷ 0.45359237 ≈ 154.3 pounds. A 23 kg suitcase, the usual economy limit, is 50.7 pounds. One pound is 0.454 kg if three decimal places are enough.",
      "The gap between 0.454 and 0.45359237 is under a gram per pound. It does not show on a person. For a shipment of hundreds of pounds, keep the exact factor and round only at the end. A stone is 14 pounds and is a different conversion.",
      "Checks: 1 kg ≈ 2.205 lb, 10 kg ≈ 22.05 lb, and 100 kg ≈ 220.5 lb."
    ],
    [
      { q: "Are the British and US pounds the same?", a: "Yes for the avoirdupois pound used for people and goods. The troy pound for precious metal is a different pound and is not on this page." },
      { q: "How many pounds are in a stone?", a: "Fourteen. That conversion has its own page. Do not fold it into a kilogram figure." },
      { q: "Is 2.2 a good enough factor?", a: "For a rough check. 70 × 2.2 = 154, against 154.3 with the exact factor. For freight, keep the full factor." },
      { q: "Is this weight or mass?", a: "The page converts mass. Everyday speech calls it weight. Gravity is not part of the number." }
    ]
  ),
  "sv:lb:kg": piece(
    "Pund till kilogram är omvandlingen när en amerikansk våg eller ett recept ska läsas i kilo.",
    [
      "Ett avoirdupois-pund är 453,59237 gram. Recept i USA anger ofta pounds och ounces. Ett ounce är en sextondels pund, inte ett vikt-uns att blanda ihop med fluid ounce.",
      "En vikt på 150 pund är 150 × 0,45359237 ≈ 68,04 kg. 2 pund mjöl är 907 gram, alltså knappt 0,91 kg. 16 ounce är ett pund, så ett recept som säger 8 oz är ett halvt pund, 227 gram.",
      "Avrunda kroppsvikt till ett decimaltecken i kilo. För bakning, stanna i gram. Troy-uns för guld är tyngre än avoirdupois-uns och hör inte hemma i ett matrecept.",
      "Kontroller: 1 pund = 0,454 kg, 10 pund = 4,536 kg och 200 pund ≈ 90,72 kg."
    ],
    [
      { q: "Hur många uns går det på ett pund?", a: "Sexton avoirdupois-uns. Det är vikten, inte vätske-uns." },
      { q: "Varför blir 150 pund 68 kg och inte 75?", a: "Hälften av 150 är inte rätt faktor. Ett pund är ungefär 0,45 kg, inte 0,5 kg." },
      { q: "Ska jag avrunda 68,04 till 68?", a: "På en badrumsvåg, ja. I ett journalvärde, behåll en decimal." },
      { q: "Ingår det brittiska stone-systemet?", a: "Inte på den här sidan. 11 stone är 154 pund och räknas via stone-sidan." }
    ]
  ),
  "en:lb:kg": piece(
    "Pounds to kilograms is the conversion when a US scale or a recipe has to be read in kilos.",
    [
      "One avoirdupois pound is 453.59237 grams. US recipes often mix pounds and ounces. An ounce is one sixteenth of a pound. It is not a fluid ounce.",
      "A weight of 150 pounds is 150 × 0.45359237 ≈ 68.04 kg. Two pounds of flour is 907 grams, just under 0.91 kg. Sixteen ounces make a pound, so a line that says 8 oz is half a pound, 227 grams.",
      "Round a body weight to one decimal kilogram. For baking, stay in grams. The troy ounce used for gold is heavier than the avoirdupois ounce and does not belong in a food recipe.",
      "Checks: 1 lb = 0.454 kg, 10 lb = 4.536 kg, and 200 lb ≈ 90.72 kg."
    ],
    [
      { q: "How many ounces are in a pound?", a: "Sixteen avoirdupois ounces. That is weight, not fluid ounces." },
      { q: "Why is 150 pounds 68 kg and not 75?", a: "Half of 150 uses the wrong factor. A pound is about 0.45 kg, not 0.5 kg." },
      { q: "Should 68.04 become 68?", a: "On a bathroom scale, yes. In a recorded figure, keep one decimal." },
      { q: "Does this include British stones?", a: "Not on this page. Eleven stone is 154 pounds and is handled on the stone conversion." }
    ]
  ),
  "sv:g:oz": piece(
    "Gram till uns är omvandlingen för små mängder: kaffe, smycken i vardagstal och postens småpaket.",
    [
      "Grammet är en tusendels kilo. Uns på den här sidan är avoirdupois ounce, exakt 28,349523125 gram. Det är köks- och post-unset, inte troy-unset för guld som är cirka 31,1 gram.",
      "En kaffeböna-påse på 250 g är 250 ÷ 28,3495 ≈ 8,82 uns. 100 gram ost är 3,53 uns. En uns-stämpel på ett brev i USA ligger nära 28 gram.",
      "För mat, avrunda till ett gram eller ett tiondels uns. För ädelmetall, lämna sidan: troy ounce är en annan enhet. Fluid ounce är volym och väger inte 28 gram av alla vätskor.",
      "Hållpunkter: 1 uns ≈ 28,35 g, 4 uns ≈ 113,4 g och 8 uns ≈ 226,8 g, ett halvt pund."
    ],
    [
      { q: "Är uns och ounce samma här?", a: "Ja, avoirdupois ounce på 28,35 gram. Troy ounce för guld är tyngre." },
      { q: "Väger en fluid ounce 28 gram?", a: "Bara om vätskan har samma densitet som vatten, ungefär. Fluid ounce är en volym. Den hör hemma på volymsidan." },
      { q: "Hur fin avrundning i ett recept?", a: "Ett gram räcker för de flesta ingredienser. Salt och jäst kan behöva tiondelen." },
      { q: "Hur många uns är ett hekto?", a: "100 gram är cirka 3,53 uns. Ett hekto är inte ett uns." }
    ]
  ),
  "en:g:oz": piece(
    "Grams to ounces is the conversion for small amounts: coffee, everyday parcels and kitchen scales.",
    [
      "The gram is a thousandth of a kilogram. The ounce on this page is the avoirdupois ounce, exactly 28.349523125 grams. That is the kitchen and postal ounce, not the troy ounce used for gold, which is about 31.1 grams.",
      "A 250 g bag of coffee is 250 ÷ 28.3495 ≈ 8.82 ounces. One hundred grams of cheese is 3.53 ounces. A one-ounce US letter stamp sits near 28 grams.",
      "For food, round to a gram or a tenth of an ounce. For bullion, leave this page: the troy ounce is another unit. A fluid ounce is a volume and does not weigh 28 grams for every liquid.",
      "Checks: 1 oz ≈ 28.35 g, 4 oz ≈ 113.4 g, and 8 oz ≈ 226.8 g, which is half a pound."
    ],
    [
      { q: "Is this the ounce used for gold?", a: "No. Gold uses the troy ounce, about 31.1 g. This page uses the avoirdupois ounce of 28.35 g." },
      { q: "Does a fluid ounce weigh 28 grams?", a: "Only for a liquid about as dense as water. A fluid ounce is a volume. It belongs on a volume page." },
      { q: "How finely should a recipe be rounded?", a: "A gram is enough for most ingredients. Salt and yeast may need the tenth." },
      { q: "How many ounces are in 100 grams?", a: "About 3.53 ounces. A hectogram is not an ounce." }
    ]
  ),
  "sv:oz:g": piece(
    "Uns till gram behövs när ett amerikanskt recept eller en våg i ounce ska bli gram.",
    [
      "Avoirdupois-unset är 28,3495 gram. Köksvågar i USA visar ofta ounce med en decimal. Europeiska vågar visar gram. Sexton sådana uns är ett pund.",
      "4 oz smör, ett vanligt receptmått, är 4 × 28,3495 ≈ 113,4 gram. 1 oz är 28 gram om du bakar utan precision, och 28,3 gram om vågen visar tiondelar. 8 oz är 227 gram.",
      "Läs om det står oz eller fl oz. En fluid ounce vatten är ungefär 30 ml och väger ungefär 30 gram, inte 28. För torra varor är det vikt-unset på den här sidan som gäller.",
      "Kontroller: 2 oz ≈ 56,7 g, 6 oz ≈ 170,1 g och 12 oz ≈ 340,2 g."
    ],
    [
      { q: "Är 4 oz smör 113 gram?", a: "Ja, cirka 113,4 gram. Många recept avrundar till 113 eller 115 gram." },
      { q: "Varför står det 30 gram på en del flaskor?", a: "Det är ofta fluid ounce omräknat som vatten, ungefär 29,6 ml. Det är volym, inte vikt-unset." },
      { q: "Hur många uns är 500 gram?", a: "Ungefär 17,6 uns, lite mer än ett pund som är 16 uns." },
      { q: "Ska jag lita på en decimal i ounce?", a: "Ja för köket. 0,1 oz är knappt 3 gram." }
    ]
  ),
  "en:oz:g": piece(
    "Ounces to grams is what you need when a US recipe or an ounce scale has to become grams.",
    [
      "The avoirdupois ounce is 28.3495 grams. US kitchen scales often show ounces to one decimal. Metric scales show grams. Sixteen of these ounces make a pound.",
      "Four ounces of butter, a common recipe line, is 4 × 28.3495 ≈ 113.4 grams. One ounce is 28 grams if you are baking loosely, and 28.3 grams if the scale shows tenths. Eight ounces is 227 grams.",
      "Check whether the label says oz or fl oz. A fluid ounce of water is about 29.6 ml and weighs about 30 grams, not 28. For dry goods, this page's weight ounce is the one that applies.",
      "Checks: 2 oz ≈ 56.7 g, 6 oz ≈ 170.1 g, and 12 oz ≈ 340.2 g."
    ],
    [
      { q: "Is 4 oz of butter 113 grams?", a: "About 113.4 grams. Many recipes round that to 113 or 115 grams." },
      { q: "Why do some bottles say about 30 grams per ounce?", a: "That is usually a fluid ounce treated as water, about 29.6 ml. It is a volume, not the weight ounce." },
      { q: "How many ounces are in 500 grams?", a: "About 17.6 ounces, a little more than the 16 ounces in a pound." },
      { q: "Is one decimal ounce worth keeping?", a: "Yes in the kitchen. 0.1 oz is just under 3 grams." }
    ]
  ),
  "sv:kg:st": piece(
    "Kilogram till stone används nästan bara för kroppsvikt i Storbritannien och Irland.",
    [
      "En stone är exakt 14 avoirdupois-pund, alltså 6,35029318 kg. Den delas i pund: 11 stone 4 pund betyder 11 × 14 + 4 = 158 pund. Den används inte i svensk sjukvård.",
      "70 kg är 70 ÷ 6,35029318 ≈ 11,02 stone, alltså 11 stone och en liten rest. Resten i pund är 0,02 × 14 ≈ 0,3 pund. De flesta säger då 11 stone. 80 kg är 12 stone 8 pund, ungefär.",
      "Avrunda inte bort punden om någon frågar efter stone och pounds. 12,6 stone är inte 12 stone 6 pund. 0,6 stone är 0,6 × 14 = 8,4 pund.",
      "Hållpunkter: 1 stone ≈ 6,35 kg, 10 stone ≈ 63,5 kg och 15 stone ≈ 95,3 kg."
    ],
    [
      { q: "Hur blir decimal-stone till stone och pund?", a: "Heltalsdelen är stone. Decimalen gånger 14 är punden. 11,5 stone är 11 stone och 7 pund." },
      { q: "Används stone i USA?", a: "Nej i vardagen. USA stannar vid pounds. Stone är brittiskt och irländskt." },
      { q: "Är en stone 6 kg?", a: "Närmare 6,35 kg. Sex kilo är ungefär 13,2 pund, inte 14." },
      { q: "Ska jag använda sidan för gods?", a: "Nej. Stone är ett kroppsviktssätt att tala. Gods anges i kilogram eller pund." }
    ]
  ),
  "en:kg:st": piece(
    "Kilograms to stone is almost only for body weight in Britain and Ireland.",
    [
      "One stone is exactly 14 avoirdupois pounds, or 6.35029318 kg. It is spoken with leftover pounds: 11 stone 4 means 11 × 14 + 4 = 158 pounds. Clinical notes in metric countries do not use it.",
      "Seventy kilograms is 70 ÷ 6.35029318 ≈ 11.02 stone, so 11 stone and a small remainder. The remainder in pounds is 0.02 × 14 ≈ 0.3 pounds. Most people would say 11 stone. Eighty kilograms is about 12 stone 8 pounds.",
      "Do not drop the pounds if someone asked for stone and pounds. 12.6 stone is not 12 stone 6. The fraction 0.6 stone is 0.6 × 14 = 8.4 pounds.",
      "Checks: 1 st ≈ 6.35 kg, 10 st ≈ 63.5 kg, and 15 st ≈ 95.3 kg."
    ],
    [
      { q: "How do I turn decimal stone into stone and pounds?", a: "The whole part is stone. The fraction times 14 is pounds. 11.5 stone is 11 stone and 7 pounds." },
      { q: "Do people in the US use stone?", a: "Not in daily speech. The US stays with pounds. Stone is British and Irish." },
      { q: "Is a stone 6 kg?", a: "Closer to 6.35 kg. Six kilograms is about 13.2 pounds, not 14." },
      { q: "Should I use this for freight?", a: "No. Stone is a way of talking about body weight. Freight is written in kilograms or pounds." }
    ]
  ),
  "sv:g:kg": piece(
    "Gram till kilogram är ett prefixbyte. Tusen gram är ett kilo.",
    [
      "Kilo betyder tusen. En påse på 750 g är 0,75 kg. Ett kilo kaffe är 1 000 g. I butiken står ofta båda, men recept och fraktsedlar vill ha en av dem.",
      "Flytta decimaltecknet tre steg. 1 250 g är 1,250 kg. 80 g är 0,080 kg. Att skriva 80 g som 0,8 kg är tio gånger för mycket.",
      "Inget avrundningsfel finns i faktorn. Det enda felet är att tappa en nolla. Behåll grammet när mängden är under 100 g, till exempel bakpulver. Skriv kilogram när mängden passerar ett kilo.",
      "Hållpunkter: 500 g = 0,5 kg, 250 g = 0,25 kg och 2 000 g = 2 kg."
    ],
    [
      { q: "Är 1,5 kg exakt 1 500 g?", a: "Ja. Faktorn är 1 000, utan avrundning." },
      { q: "När ska jag stanna i gram?", a: "Under ungefär 100 gram, och alltid för kryddor och jäst. Då syns siffran bättre." },
      { q: "Hur många steg flyttas kommatecknet?", a: "Tre steg åt vänster från gram till kilogram. 2 350 g blir 2,350 kg." },
      { q: "Ingår hekto?", a: "Ett hekto är 100 g, alltså 0,1 kg. Det är bara ett annat sätt att säga samma massa." }
    ]
  ),
  "en:g:kg": piece(
    "Grams to kilograms is a prefix change. A thousand grams is a kilo.",
    [
      "Kilo means a thousand. A 750 g bag is 0.75 kg. A kilogram of coffee is 1,000 g. Shops often print both, but a recipe or a waybill wants one of them.",
      "Move the decimal point three places. 1,250 g is 1.250 kg. 80 g is 0.080 kg. Writing 80 g as 0.8 kg is ten times too much.",
      "The factor has no rounding error. The only mistake is dropping a zero. Keep grams below about 100 g, for example baking powder. Switch to kilograms once the amount passes a kilo.",
      "Checks: 500 g = 0.5 kg, 250 g = 0.25 kg, and 2,000 g = 2 kg."
    ],
    [
      { q: "Is 1.5 kg exactly 1,500 g?", a: "Yes. The factor is 1,000, with no rounding." },
      { q: "When should I stay in grams?", a: "Below about 100 grams, and always for spices and yeast. The digits are easier to read." },
      { q: "How many places does the point move?", a: "Three places to the left from grams to kilograms. 2,350 g becomes 2.350 kg." },
      { q: "Where does a hectogram fit?", a: "A hectogram is 100 g, or 0.1 kg. It is another name for the same mass." }
    ]
  ),
  "sv:t:lb": piece(
    "Ton till pund används när en last i ton ska delas upp i amerikanska pund.",
    [
      "Tonnen på den här sidan är det metriska tonnet, 1 000 kg. Det kallas också tonne. Det är inte det amerikanska short ton på 2 000 pund och inte det brittiska long ton på 2 240 pund.",
      "Ett metriskt ton är 1 000 ÷ 0,45359237 ≈ 2 204,62 pund. Två ton är alltså cirka 4 409 pund. Ett short ton är 2 000 pund, cirka 907 kg, och ska inte kallas ett ton i en svensk fraktsedel utan att det står short.",
      "Avrunda till hela pund för en lastbil. För en tulldeklaration, behåll kilona och räkna punden sist. Blanda inte tonne med ton i en amerikansk text utan att kontrollera vilket ton som avses.",
      "Hållpunkter: 1 t ≈ 2 205 pund, 0,5 t ≈ 1 102 pund och 10 t ≈ 22 046 pund."
    ],
    [
      { q: "Vilket ton räknar sidan med?", a: "Det metriska tonnet, 1 000 kg. Short ton och long ton är andra enheter." },
      { q: "Hur många pund är ett short ton?", a: "Exakt 2 000 pund, cirka 907 kg. Det är lättare än ett metriskt ton." },
      { q: "Varför står det 2 205 och inte 2 200?", a: "2 200 är en avrundning. Den exakta kvoten från 1 000 kg är cirka 2 204,62 pund." },
      { q: "Kan jag använda sidan för ett fartyg?", a: "Bara om lasten är given i metriska ton. Dödvikt i long ton behöver en annan faktor." }
    ]
  ),
  "en:t:lb": piece(
    "Tonnes to pounds is the conversion when a metric load has to be split into US pounds.",
    [
      "The tonne on this page is the metric tonne, 1,000 kg. It is not the US short ton of 2,000 pounds and not the British long ton of 2,240 pounds.",
      "One metric tonne is 1,000 ÷ 0.45359237 ≈ 2,204.62 pounds. Two tonnes are about 4,409 pounds. A short ton is 2,000 pounds, about 907 kg, and should not be called a tonne on a metric waybill.",
      "Round to the nearest pound for a truck. For a customs line, keep the kilograms and convert to pounds last. Do not treat the word ton in a US sentence as a metric tonne until you know which ton it is.",
      "Checks: 1 t ≈ 2,205 lb, 0.5 t ≈ 1,102 lb, and 10 t ≈ 22,046 lb."
    ],
    [
      { q: "Which ton does this page use?", a: "The metric tonne of 1,000 kg. The short ton and the long ton are different units." },
      { q: "How many pounds are in a short ton?", a: "Exactly 2,000 pounds, about 907 kg. That is lighter than a metric tonne." },
      { q: "Why 2,205 and not 2,200?", a: "2,200 is a rounding. The exact quotient of 1,000 kg is about 2,204.62 pounds." },
      { q: "Can I use this for a ship?", a: "Only if the cargo is given in metric tonnes. Deadweight in long tons needs another factor." }
    ]
  ),
  "sv:mg:g": piece(
    "Milligram till gram är prefixet för läkemedel, vitaminer och kemikalier i små doser.",
    [
      "Ett gram är 1 000 milligram. Milli betyder tusendel. En tablett kan vara stämplad 500 mg, vilket är 0,5 g. En köksvåg som visar gram ser inte 50 mg.",
      "Flytta decimaltecknet tre steg åt vänster. 2 000 mg är 2 g. 250 mg är 0,25 g. 5 mg är 0,005 g. Att skriva 5 mg som 0,5 g är hundra gånger för mycket och farligt i ett läkemedel.",
      "Sidan avrundar för visning. För en dos, behåll milligrammet och räkna inte om i onödan. Mikrogram, µg, är ännu tusen gånger mindre och ingår inte i den här faktorn.",
      "Hållpunkter: 1 000 mg = 1 g, 100 mg = 0,1 g och 50 mg = 0,05 g."
    ],
    [
      { q: "Är 500 mg ett halvt gram?", a: "Ja, exakt 0,5 g. Inget annat än ett prefix skiljer dem." },
      { q: "Varför inte väga dosen i gram?", a: "En köksvåg har för grov skala. 50 mg syns inte säkert. Använd den enhet förpackningen anger." },
      { q: "Hur skiljer jag mg från µg?", a: "1 000 µg är 1 mg. Ett mikrogram är inte ett milligram. Läs beteckningen på burken." },
      { q: "Hur många steg flyttas kommatecknet?", a: "Tre steg åt vänster från milligram till gram. 1 500 mg blir 1,5 g." }
    ]
  ),
  "en:mg:g": piece(
    "Milligrams to grams is the prefix change for medicines, vitamins and chemicals in small doses.",
    [
      "One gram is 1,000 milligrams. Milli means a thousandth. A tablet stamped 500 mg is 0.5 g. A kitchen scale that shows grams will not see 50 mg.",
      "Move the decimal point three places to the left. 2,000 mg is 2 g. 250 mg is 0.25 g. 5 mg is 0.005 g. Writing 5 mg as 0.5 g is a hundred times too much and unsafe for a medicine.",
      "The page rounds for display. For a dose, keep the milligrams and do not convert unless you have to. The microgram, µg, is another thousand times smaller and is not this factor.",
      "Checks: 1,000 mg = 1 g, 100 mg = 0.1 g, and 50 mg = 0.05 g."
    ],
    [
      { q: "Is 500 mg half a gram?", a: "Yes, exactly 0.5 g. Only the prefix is different." },
      { q: "Why not weigh the dose in grams?", a: "A kitchen scale is too coarse. 50 mg will not show reliably. Use the unit printed on the packet." },
      { q: "How do I tell mg from µg?", a: "1,000 µg is 1 mg. A microgram is not a milligram. Read the mark on the bottle." },
      { q: "How many places does the point move?", a: "Three places to the left from milligrams to grams. 1,500 mg becomes 1.5 g." }
    ]
  )
};
