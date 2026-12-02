function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const AREA = {
  "sv:m2:ft2": piece(
    "Kvadratmeter mot kvadratfot behövs för golv, tapeter och amerikanska lägenhetsannonser.",
    [
      "En kvadratmeter är en ruta med sidan 1 meter. En kvadratfot är en ruta med sidan 1 fot, exakt 0,09290304 kvadratmeter. Därför går det ungefär 10,764 kvadratfot på en kvadratmeter. Sidan i kvadrat är inte samma sak som att gångra längden med 10,764.",
      "Ett rum på 20 m² är 215,3 kvadratfot. En matta på 12 fot gånger 15 fot är 180 kvadratfot, alltså 16,72 m². Räkna arean i den enhet du mätte, och omvandla först därefter. Att omvandla varje sida och sedan gångra är rätt, men avrunda inte sidorna först.",
      "Två decimaler i kvadratfot räcker för ett golv. För en parkettbeställning, lägg till spill ovanpå talet. Kvadrattum och kvadratfot är olika: 144 kvadrattum är en kvadratfot.",
      "Hållpunkter: 1 m² ≈ 10,76 ft², 10 m² ≈ 107,6 ft² och 50 m² ≈ 538,2 ft²."
    ],
    [
      { q: "Varför inte gångra längden med 3,28 två gånger?", a: "Det går, om båda sidor omvandlas utan avrundning. 3,2808 × 3,2808 är ungefär 10,764. Avrundar du sidan till 3,3 blir arean för stor." },
      { q: "Ingår takhöjden?", a: "Nej. Sidan räknar golvyta. En volym kräver en tredje sida." },
      { q: "Hur mycket spill ska jag lägga på?", a: "Det står inte i omvandlingen. För flytande golv är 5 till 10 procent vanligt, ovanpå kvadratmeterna." },
      { q: "Är kvadratfot och fot samma på en ritning?", a: "Nej. Fot är en längd. Kvadratfot är ytan. Ett rum som är 10 fot långt är inte 10 kvadratfot." }
    ]
  ),
  "en:m2:ft2": piece(
    "Square metres to square feet is for floors, wallpaper and US apartment listings.",
    [
      "A square metre is a square one metre on each side. A square foot is a square one foot on each side, exactly 0.09290304 square metres. So a square metre is about 10.764 square feet. Squaring the side is not the same as multiplying a length by 10.764.",
      "A room of 20 m² is 215.3 square feet. A rug 12 feet by 15 feet is 180 square feet, or 16.72 m². Compute the area in the unit you measured, then convert. Converting each side and then multiplying is fine, but do not round the sides first.",
      "Two decimal places in square feet is enough for a floor. For a timber order, add waste on top of the number. Square inches and square feet differ: 144 square inches make a square foot.",
      "Checks: 1 m² ≈ 10.76 ft², 10 m² ≈ 107.6 ft², and 50 m² ≈ 538.2 ft²."
    ],
    [
      { q: "Why not multiply the length by 3.28 twice?", a: "That works if both sides are converted without rounding. 3.2808 × 3.2808 is about 10.764. Rounding a side to 3.3 makes the area too big." },
      { q: "Does ceiling height count?", a: "No. The page converts floor area. A volume needs a third side." },
      { q: "How much waste should I add?", a: "The conversion does not say. For a floating floor, 5 to 10 percent on top of the square metres is common." },
      { q: "Is a square foot the same as a foot on a plan?", a: "No. A foot is a length. A square foot is an area. A room 10 feet long is not 10 square feet." }
    ]
  ),
  "sv:ft2:m2": piece(
    "Kvadratfot till kvadratmeter behövs när en amerikansk annons eller en golvleverantör ska jämföras med en svensk ritning.",
    [
      "En kvadratfot är 0,09290304 m². Tio kvadratfot är alltså knappt en kvadratmeter. Lägenheter i USA anges ofta i square feet, kontor i Sverige i kvadratmeter.",
      "Ett vardagsrum på 200 kvadratfot är 18,58 m². Ett hus på 2 000 kvadratfot är 185,8 m² boyta, innan man frågar om källare och garage ingår i siffran. Annonsen måste säga vad som räknas.",
      "Avrunda till en decimal i kvadratmeter för en visning och till två decimaler om du beställer golv. Gångra inte fot med kvadratfot. En vägg som är 8 fot hög och 10 fot lång är 80 kvadratfot, 7,43 m².",
      "Kontroller: 100 ft² = 9,29 m², 500 ft² = 46,45 m² och 1 000 ft² = 92,90 m²."
    ],
    [
      { q: "Ingår garaget i square feet?", a: "Det beror på annonsen, inte på omvandlingen. Fråga om siffran är living area eller total under tak." },
      { q: "Hur stor är 100 kvadratfot i ett rum?", a: "Ungefär 9,3 m², till exempel 3 m gånger 3,1 m." },
      { q: "Ska jag räkna varje vägg för sig?", a: "Ja om du målar. Golvytan och väggytan är olika areor även i samma rum." },
      { q: "Är faktorn exakt?", a: "Ja. Den följer av foten 0,3048 m, i kvadrat." }
    ]
  ),
  "en:ft2:m2": piece(
    "Square feet to square metres is how a US listing or a flooring supplier lines up with a metric plan.",
    [
      "One square foot is 0.09290304 m². Ten square feet is just under a square metre. US apartments are often quoted in square feet, while offices in metric countries are quoted in square metres.",
      "A living room of 200 square feet is 18.58 m². A house of 2,000 square feet is 185.8 m² of floor, before anyone asks whether the basement and garage are inside the figure. The listing has to say what is counted.",
      "Round to one decimal square metre for a viewing and to two decimals if you are ordering flooring. Do not multiply feet by square feet. A wall 8 feet high and 10 feet long is 80 square feet, 7.43 m².",
      "Checks: 100 ft² = 9.29 m², 500 ft² = 46.45 m², and 1,000 ft² = 92.90 m²."
    ],
    [
      { q: "Does the garage count in the square feet?", a: "That depends on the listing, not on the conversion. Ask whether the figure is living area or everything under the roof." },
      { q: "How big is 100 square feet as a room?", a: "About 9.3 m², for example 3 m by 3.1 m." },
      { q: "Should I convert each wall separately?", a: "Yes if you are painting. Floor area and wall area are different even in the same room." },
      { q: "Is the factor exact?", a: "Yes. It follows from the foot of 0.3048 m, squared." }
    ]
  ),
  "sv:ha:acre": piece(
    "Hektar till acre används för åker, skog och tomter som korsar metersystemet och brittisk-amerikanska arealmått.",
    [
      "En hektar är 10 000 kvadratmeter, en ruta 100 gånger 100 meter. Ett acre är 4 046,8564224 kvadratmeter. En hektar är alltså ungefär 2,471 acre. Acre är inte ett tunnland. Det svenska tunnlandet var ett annat mått och används inte här.",
      "En åker på 12 hektar är 29,65 acre. En tomt på 0,5 hektar är 1,24 acre. 100 hektar, en kvadratkilometer, är 247,1 acre.",
      "Avrunda till två decimaler i acre för en försäljning och till hela acre för en översikt på en karta. Blanda inte hektar med kvadratkilometer: 100 hektar är 1 km².",
      "Hållpunkter: 1 ha ≈ 2,47 acre, 5 ha ≈ 12,36 acre och 40 ha ≈ 98,84 acre."
    ],
    [
      { q: "Är acre och tunnland samma sak?", a: "Nej. Sidan räknar det internationella acre på 4 047 m². Historiska svenska tunnland är ett annat mått." },
      { q: "Hur många fotbollsplaner är en hektar?", a: "Ungefär en och en halv liten plan, beroende på måtten. Omvandlingen säger bara 10 000 m²." },
      { q: "Hur blir 2,5 acre i hektar?", a: "Ungefär 1,01 hektar. Vänd faktorn: dela acre med 2,471." },
      { q: "Ska skog och impediment räknas?", a: "Om de ingår i arealen du fick. Sidan byter enhet, den bedömer inte vad som är produktiv mark." }
    ]
  ),
  "en:ha:acre": piece(
    "Hectares to acres is for fields, woods and plots that cross the metric system and British or American land measure.",
    [
      "A hectare is 10,000 square metres, a square 100 metres by 100 metres. An acre is 4,046.8564224 square metres. A hectare is about 2.471 acres. An acre is not an old Scandinavian tunnland. That was a different measure and is not used here.",
      "A field of 12 hectares is 29.65 acres. A plot of 0.5 hectares is 1.24 acres. One hundred hectares, a square kilometre, is 247.1 acres.",
      "Round to two decimal acres for a sale and to the nearest acre for a glance at a map. Do not mix hectares with square kilometres: 100 hectares is 1 km².",
      "Checks: 1 ha ≈ 2.47 acres, 5 ha ≈ 12.36 acres, and 40 ha ≈ 98.84 acres."
    ],
    [
      { q: "Is an acre a tunnland?", a: "No. This page uses the international acre of 4,047 m². Historical local land units are different." },
      { q: "How many football pitches is a hectare?", a: "About one and a half small pitches, depending on the lines. The conversion only says 10,000 m²." },
      { q: "What is 2.5 acres in hectares?", a: "About 1.01 hectares. Invert the factor: divide acres by 2.471." },
      { q: "Should woodland and waste ground be included?", a: "If they were inside the area you were given. The page changes the unit. It does not judge productive land." }
    ]
  ),
  "sv:acre:ha": piece(
    "Acre till hektar behövs när en brittisk eller amerikansk fastighet ska skrivas i hektar.",
    [
      "Ett acre är 4 046,8564224 m², ungefär 0,4047 hektar. Det definieras som en kedja gånger en furlong, men i praktiken är det talet i kvadratmeter som gäller. En hektar är 10 000 m².",
      "En ranch på 160 acre, ett quarter section i det amerikanska rutnätet, är 64,75 hektar. 1 acre är 0,4047 hektar. 10 acre är 4,047 hektar.",
      "Avrunda till två decimaler i hektar för ett prospekt och till tre om arealen är liten, under ett par acre. Section och township är antal acre, inte en egen omvandling till hektar förrän du vet hur många acre som ingår.",
      "Kontroller: 1 acre = 0,405 ha, 5 acre = 2,023 ha och 100 acre = 40,47 ha."
    ],
    [
      { q: "Vad är ett quarter section?", a: "160 acre i det amerikanska Public Land Survey. Det är 64,75 hektar, en fjärdedel av en square mile." },
      { q: "Är ett acre en kvadrat med sidan 63 meter?", a: "Ungefär. Roten ur 4 047 är cirka 63,6 meter. Formen behöver inte vara en kvadrat." },
      { q: "Skiljer sig brittiskt och amerikanskt acre?", a: "Inte i den internationella definitionen som sidan använder. Äldre lokala acre kan avvika." },
      { q: "Hur många kvadratmeter ska jag behålla?", a: "Hela kvadratmetern om du sedan ska räkna stängsel. I hektar syns det som fyra decimaler." }
    ]
  ),
  "en:acre:ha": piece(
    "Acres to hectares is how a British or American property gets written in hectares.",
    [
      "An acre is 4,046.8564224 m², about 0.4047 hectares. It is defined from a chain by a furlong, but in practice the square-metre figure is what matters. A hectare is 10,000 m².",
      "A ranch of 160 acres, a quarter section in the US grid, is 64.75 hectares. One acre is 0.4047 hectares. Ten acres is 4.047 hectares.",
      "Round to two decimal hectares for a prospectus and to three if the plot is small, under a couple of acres. Sections and townships are counts of acres. They are not a conversion to hectares until you know how many acres are included.",
      "Checks: 1 acre = 0.405 ha, 5 acres = 2.023 ha, and 100 acres = 40.47 ha."
    ],
    [
      { q: "What is a quarter section?", a: "160 acres in the US Public Land Survey. That is 64.75 hectares, a quarter of a square mile." },
      { q: "Is an acre a square 63 metres on a side?", a: "About. The square root of 4,047 is about 63.6 metres. The shape does not have to be a square." },
      { q: "Do the British and US acres differ?", a: "Not in the international acre this page uses. Older local acres can drift." },
      { q: "How many square metres should I keep?", a: "The whole square metre if you will price a fence afterwards. In hectares that is four decimal places." }
    ]
  ),
  "sv:km2:mi2": piece(
    "Kvadratkilometer mot kvadratmil används för kommuner, sjöar och kartor i liten skala.",
    [
      "En kvadratkilometer är en miljon kvadratmeter, eller 100 hektar. En statute square mile är en engelsk mil i kvadrat, 2,589988110336 kvadratkilometer. Den är inte en svensk mil i kvadrat. Svensk mil är 10 km, och en kvadrat av den skulle vara 100 km².",
      "En kommun på 400 km² är 154,4 kvadratmil. London anges ofta i square miles i engelska texter och i kvadratkilometer i svenska. 1 kvadratmil är 259 hektar, ungefär.",
      "En decimal i kvadratmil räcker för en region. För en sjö, behåll två decimaler. Blanda inte längdmil med yta: 10 miles på en väg är inte 10 square miles.",
      "Hållpunkter: 1 km² ≈ 0,386 mi², 10 km² ≈ 3,86 mi² och 100 km² ≈ 38,6 mi²."
    ],
    [
      { q: "Är kvadratmil en svensk kvadratmil?", a: "Nej. Sidan använder den engelska square mile, cirka 2,59 km². En ruta med sidan en svensk mil är 100 km²." },
      { q: "Hur många hektar är en kvadratmil?", a: "Ungefär 259. En kvadratkilometer är 100 hektar, och en square mile är 2,59 km²." },
      { q: "Kan jag omvandla en kustlinje?", a: "Nej. En kust är en längd. Sidan räknar yta." },
      { q: "Hur många decimaler för ett län?", a: "En decimal i square miles räcker. Skillnaden mot kartans generalisering är större än den sista siffran." }
    ]
  ),
  "en:km2:mi2": piece(
    "Square kilometres to square miles is for counties, lakes and small-scale maps.",
    [
      "A square kilometre is a million square metres, or 100 hectares. A statute square mile is an English mile squared, 2.589988110336 square kilometres. It is not a square Scandinavian mil. That mil is 10 km, and a square of it would be 100 km².",
      "A municipality of 400 km² is 154.4 square miles. The same city is often given in square miles in British text and in square kilometres in metric text. One square mile is about 259 hectares.",
      "One decimal place in square miles is enough for a region. For a lake, keep two. Do not mix a distance in miles with an area: 10 miles of road is not 10 square miles.",
      "Checks: 1 km² ≈ 0.386 mi², 10 km² ≈ 3.86 mi², and 100 km² ≈ 38.6 mi²."
    ],
    [
      { q: "Is this a square Scandinavian mil?", a: "No. The page uses the statute square mile, about 2.59 km². A square with a 10 km side is 100 km²." },
      { q: "How many hectares are in a square mile?", a: "About 259. A square kilometre is 100 hectares, and a square mile is 2.59 km²." },
      { q: "Can I convert a coastline?", a: "No. A coast is a length. The page converts area." },
      { q: "How many decimals for a county?", a: "One decimal in square miles is enough. Map generalisation is larger than the last digit." }
    ]
  ),
  "sv:m2:ha": piece(
    "Kvadratmeter till hektar är skalbytet från en tomt till en åker.",
    [
      "En hektar är 10 000 kvadratmeter. Dela kvadratmeterna med 10 000, eller flytta decimaltecknet fyra steg. 2 500 m² är 0,25 hektar. 10 000 m² är 1 hektar. 500 m² är 0,05 hektar.",
      "En villatomt på 800 m² är 0,08 hektar. Det låter litet i hektar, och det är poängen: hektar är ett åkermått. Skriv kvar kvadratmeter när ytan är under några tusen. En fotbollsplan ligger ofta kring 7 000 m², 0,7 hektar, men måtten varierar.",
      "Faktorn är exakt. Avrunda till två decimaler i hektar för mark över ett hektar, och till tre eller fyra när tomten är liten. Byt inte till acre i samma andetag.",
      "Hållpunkter: 1 000 m² = 0,1 ha, 5 000 m² = 0,5 ha och 20 000 m² = 2 ha."
    ],
    [
      { q: "Hur många kvadratmeter är 0,3 hektar?", a: "3 000 m². Gångra hektar med 10 000." },
      { q: "Är ett tunnland en hektar?", a: "Nej. Sidan använder bara hektar och kvadratmeter. Tunnland är ett äldre mått." },
      { q: "När ser hektar konstigt ut?", a: "Under ungefär 1 000 m². 0,08 hektar är svårare att läsa än 800 m²." },
      { q: "Ingår byggnaden?", a: "Om den står på den yta du mätte. Sidan skiljer inte på mark och byggnadsarea." }
    ]
  ),
  "en:m2:ha": piece(
    "Square metres to hectares is the change of scale from a plot to a field.",
    [
      "A hectare is 10,000 square metres. Divide the square metres by 10,000, or move the decimal point four places. 2,500 m² is 0.25 hectares. 10,000 m² is 1 hectare. 500 m² is 0.05 hectares.",
      "A house plot of 800 m² is 0.08 hectares. That sounds small in hectares, and that is the point: a hectare is a field measure. Keep square metres when the area is under a few thousand. A football pitch is often around 7,000 m², 0.7 hectares, but the lines vary.",
      "The factor is exact. Round to two decimal hectares for land over a hectare, and to three or four when the plot is small. Do not switch to acres in the same step.",
      "Checks: 1,000 m² = 0.1 ha, 5,000 m² = 0.5 ha, and 20,000 m² = 2 ha."
    ],
    [
      { q: "How many square metres are in 0.3 hectares?", a: "3,000 m². Multiply hectares by 10,000." },
      { q: "Is an old tunnland a hectare?", a: "No. This page uses only hectares and square metres. A tunnland is an older measure." },
      { q: "When do hectares look odd?", a: "Below about 1,000 m². 0.08 hectares is harder to read than 800 m²." },
      { q: "Does the building count?", a: "If it stands on the area you measured. The page does not separate land from floor area." }
    ]
  )
};
