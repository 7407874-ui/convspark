function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const LENGTH = {
  "sv:cm:in": piece(
    "Centimeter mot tum dyker upp så fort en ritning, en skärm eller ett möbelmått blandar metersystemet med tum.",
    [
      "Centimetern är en hundradels meter och sitter på nästan varje linjal, måttband och förpackning i Sverige. Tumen är den internationella inch, definierad som exakt 2,54 centimeter. Den används fortfarande på skärmdiagonaler, rör, däck och virke som säljs mot USA eller Storbritannien.",
      "Ett bankkort är ungefär 8,56 cm långt. Det blir 8,56 ÷ 2,54 = 3,37 tum. En skärm som anges som 27 tum är 27 × 2,54 = 68,58 cm på diagonalen, inte på bredden.",
      "Räkningen är exakt. Det som syns i rutan är avrundat. Behåll minst två decimaler när du sågar eller beställer, och avrunda inte ett mellanresultat innan nästa steg. Blanda inte ihop tum med den äldre svenska tummen, och inte med fot: 12 tum är en fot.",
      "Vanliga träffar är 2,54 cm = 1 tum, 30 cm ≈ 11,81 tum och 100 cm ≈ 39,37 tum. På en linjal är centimetern den långa delningen och tummen den som ofta är numrerad 1, 2, 3."
    ],
    [
      { q: "Är en tum alltid 2,54 cm?", a: "Ja i modern teknik och handel. Definitionen är internationell och exakt. Äldre lokala tum, till exempel den svenska före metersystemet, är en annan sak och ska inte användas här." },
      { q: "Varför stämmer inte skärmens bredd med tumtalet?", a: "Tumtalet på en teve eller monitor är diagonalen, från hörn till hörn. Bredden är kortare och beror på bildformatet." },
      { q: "Hur många decimaler behövs i verkstaden?", a: "Två decimaler i tum räcker för de flesta möbelmått. För maskindelar är det bättre att stanna i millimeter hela vägen." },
      { q: "Kan jag mäta tum med ett svenskt måttband?", a: "Många måttband har tum på baksidan. Saknas det: dela centimeterna med 2,54. Mät inte med fotodelen om du bara ville ha tum." }
    ]
  ),
  "en:cm:in": piece(
    "Centimetres and inches meet whenever a metric drawing has to line up with a screen size, a pipe or a piece of lumber sold in inches.",
    [
      "A centimetre is one hundredth of a metre and is the everyday mark on rulers and tape measures outside the United States. The inch used here is the international inch, defined as exactly 2.54 centimetres. Screen diagonals, tyre sizes and a lot of US building materials are still named in inches.",
      "A bank card is about 8.56 cm long, which is 8.56 ÷ 2.54 = 3.37 inches. A monitor sold as 27 inches is 27 × 2.54 = 68.58 cm on the diagonal, not across the width.",
      "The factor is exact. Only the digits on screen are rounded. Keep at least two decimal places for a cut, and do not round a halfway result before the next step. Twelve inches make a foot, so do not treat an inch figure as a foot figure.",
      "Handy checkpoints: 1 inch = 2.54 cm, 30 cm is about 11.81 inches, and 100 cm is about 39.37 inches."
    ],
    [
      { q: "Is an inch always 2.54 cm?", a: "In current trade and engineering, yes. The international inch is defined that way. Older local inches are a different unit and are not what this page converts." },
      { q: "Why is a 27-inch screen not 27 inches wide?", a: "The advertised size is the diagonal. Width depends on the aspect ratio and is shorter than the diagonal." },
      { q: "How many decimals should I keep?", a: "Two decimal places in inches is enough for most furniture. For machined parts, stay in millimetres instead of bouncing through inches." },
      { q: "Which side of a tape measure is inches?", a: "Often the reverse side, numbered 1, 2, 3 rather than 10, 20, 30. If the tape is metric only, divide centimetres by 2.54." }
    ]
  ),
  "sv:in:cm": piece(
    "Från tum till centimeter behövs när ett amerikanskt mått ska in på en svensk ritning eller ett europeiskt beställningsformulär.",
    [
      "Tumen på den här sidan är exakt 25,4 millimeter. Den sitter i skärmstorlekar, nycklar, slangdimensioner och många verktygsbeteckningar. Centimetern är den enhet snickare och inredare i Sverige skriver på skissen.",
      "En 6-tumsskärm i diagonal är 6 × 2,54 = 15,24 cm. En 2-tums slang är 5,08 cm i diameter, inte i omkrets. En fot är 12 tum, alltså 30,48 cm, om någon har angett fot men kallat det tum.",
      "Multiplikationen är exakt. Avrunda till millimeter när du sågar trä, och till tiondels millimeter bara om underlaget är en maskinritning. Skriv inte om 15,24 cm till 15 cm om passformen är tajt.",
      "Vanliga hållpunkter: 1 tum = 2,54 cm, 12 tum = 30,48 cm och 36 tum = 91,44 cm, vilket också är en yard."
    ],
    [
      { q: "Är tum och inch samma sak här?", a: "Ja. Sidan använder den internationella inch. Den ska inte blandas med historiska svenska tum." },
      { q: "Hur lång är en fot om jag bara har tum?", a: "Tolv tum. Det är 30,48 cm. Tre fot är en yard, 91,44 cm." },
      { q: "Räcker det att avrunda till hela centimeter?", a: "För ett ungefärligt rumsmått, ja. För en list som ska möta en annan list, behåll millimetern." },
      { q: "Gäller samma faktor för skärmtum?", a: "Ja, diagonalen är vanliga tum. Det är bildformatet som gör att bredden inte blir diagonalen gånger ett." }
    ]
  ),
  "en:in:cm": piece(
    "Inches need to become centimetres when a US size has to be written on a metric drawing or ordered from a supplier that works in centimetres.",
    [
      "The inch here is exactly 25.4 millimetres. It still names displays, wrenches, hose and a lot of tool markings. The centimetre is what most metric workshops write on the sketch.",
      "A 6-inch diagonal is 6 × 2.54 = 15.24 cm. A 2-inch hose is 5.08 cm across, which is the diameter, not the circumference. If someone said inches but meant feet, twelve inches are 30.48 cm.",
      "The multiplication is exact. Round to the nearest millimetre for timber, and keep a tenth of a millimetre only when the source is a machine drawing. Do not collapse 15.24 cm to 15 cm if the fit is tight.",
      "Checkpoints: 1 inch = 2.54 cm, 12 inches = 30.48 cm, and 36 inches = 91.44 cm, which is also one yard."
    ],
    [
      { q: "Is this the same inch as on a US ruler?", a: "Yes. It is the international inch of 25.4 mm, which is what US customary length uses today." },
      { q: "How do I spot a foot that was mislabelled as inches?", a: "A room height of 8 is feet, not inches. Eight inches is only about 20 cm. Eight feet is about 244 cm." },
      { q: "Should I round to a whole centimetre?", a: "For a rough room size, yes. For trim that has to meet another piece, keep the millimetre." },
      { q: "Does a screen inch use a different factor?", a: "No. The diagonal is an ordinary inch. The aspect ratio is what makes the width differ from the diagonal." }
    ]
  ),
  "sv:km:mi": piece(
    "Kilometer mot engelska mil behövs för vägskyltar, löprundor och kartor som blandar Europa med USA eller Storbritannien.",
    [
      "En kilometer är 1 000 meter. Den engelska milen, statute mile, är exakt 1 609,344 meter. Den är inte den svenska milen, som är 10 kilometer. På den här sidan betyder mil den engelska.",
      "Ett lopp på 10 km är 10 ÷ 1,609344 ≈ 6,21 engelska mil. En vägskylt med 60 miles är 60 × 1,609344 = 96,56 km. Håll hastigheten i samma enhet som skylten.",
      "Faktorn är exakt, men tre decimaler i mil räcker för en resväg. Avrunda inte 6,21 till 6 om du jämför tider på en löprunda. Förbränning i liter per 100 km hör inte hemma i det här längdmåttet.",
      "Tumregler som håller: 5 km är ungefär 3,1 engelska mil, 8 km är ungefär 5 miles, och 100 km är 62,14 miles."
    ],
    [
      { q: "Menar sidan den svenska milen?", a: "Nej. Svensk mil är 10 km och finns inte i den här omvandlingen. Mile här är den engelska statute mile." },
      { q: "Hur lång är ett maraton i engelska mil?", a: "42,195 km är 26,22 engelska mil. Det är därför distansen ofta kallas 26,2 miles." },
      { q: "Kan jag använda samma tal för hastighet?", a: "Bara om både sträcka och tid är med. 100 km är inte 100 km/h. Hastighet har en egen sida." },
      { q: "Hur många decimaler på en vägkarta?", a: "En decimal i miles räcker för en dagsresa. För ett varv på en bana, behåll två." }
    ]
  ),
  "en:km:mi": piece(
    "Kilometres and miles meet on road signs, race distances and maps that cross between metric countries and the United States or Britain.",
    [
      "A kilometre is 1,000 metres. The mile on this page is the statute mile, exactly 1,609.344 metres. It is not the Scandinavian mil, which is 10 kilometres and is a different word in Swedish.",
      "A 10 km run is 10 ÷ 1.609344 ≈ 6.21 miles. A sign that says 60 miles is 60 × 1.609344 = 96.56 km. Keep speed in the same unit as the sign you are reading.",
      "The factor is exact. One decimal place in miles is enough for a day's drive. Do not round 6.21 down to 6 if you are comparing lap times. Fuel use in litres per 100 km is not a length.",
      "Rough checks: 5 km is about 3.1 miles, 8 km is about 5 miles, and 100 km is 62.14 miles."
    ],
    [
      { q: "Which mile is this?", a: "The international statute mile of 1,609.344 m. Nautical miles are a separate unit and are not used on this page." },
      { q: "How long is a marathon in miles?", a: "42.195 km is 26.22 miles, which is why the race is often called 26.2 miles." },
      { q: "Can I reuse the number as a speed?", a: "No. A distance of 100 km is not a speed of 100 km/h. Speed has its own converter." },
      { q: "How many decimals on a road trip?", a: "One decimal place in miles is enough for the day. For a track lap, keep two." }
    ]
  ),
  "sv:mi:km": piece(
    "Engelska mil till kilometer är omvandlingen när en amerikansk vägbeskrivning eller ett lopp ska läsas i kilometer.",
    [
      "Statute mile är 1,609344 km, inte ett ungefär. En trippmätare i miles och en karta i kilometer möts i den faktorn. Sjömil är längre, 1,852 km, och ska inte stoppas in här.",
      "26,2 miles, den vanliga maratonsträckan, är 26,2 × 1,609344 ≈ 42,16 km. Den officiella maran är 42,195 km, så 26,2 är redan avrundat. 100 miles är 160,93 km.",
      "Tre decimaler i kilometer räcker på vägen. För en tävlingsbana, räkna med den oavrundade faktorn och avrunda först på slutet. Byt inte tyst till svenska mil: 10 engelska mil är 16,1 km, inte 10 svenska mil.",
      "Snabba kontroller: 1 mile = 1,609 km, 5 miles ≈ 8,05 km och 10 miles ≈ 16,09 km."
    ],
    [
      { q: "Varför är faktorn 1,609344 och inte 1,6?", a: "1,6 är en avrundning. Den lagliga milen är 1 609,344 meter. Skillnaden syns efter några mil." },
      { q: "Ingår sjömil?", a: "Nej. Sjömil är 1,852 km och har en egen omvandling mot kilometer." },
      { q: "Är 26,2 miles exakt ett maraton?", a: "Nästan. Den avrundade etiketten 26,2 miles är lite kortare än banans 42,195 km." },
      { q: "Hur undviker jag svenska mil?", a: "Om talet är litet, som 3 eller 8, och kommer från en amerikansk text, är det engelska mil. Svensk mil skrivs sällan som mile." }
    ]
  ),
  "en:mi:km": piece(
    "Miles to kilometres is the step when a US route or a race distance has to be read in kilometres.",
    [
      "The statute mile is 1.609344 km exactly, not a rounded 1.6. A trip meter in miles and a map in kilometres meet on that factor. The nautical mile is longer, 1.852 km, and does not belong in this box.",
      "26.2 miles, the usual marathon label, is 26.2 × 1.609344 ≈ 42.16 km. The official course is 42.195 km, so 26.2 is already rounded. 100 miles is 160.93 km.",
      "Three decimal places in kilometres is plenty on the road. For a measured course, keep the full factor and round only at the end. Ten miles are 16.09 km, not 10 of anything else.",
      "Quick checks: 1 mile = 1.609 km, 5 miles ≈ 8.05 km, and 10 miles ≈ 16.09 km."
    ],
    [
      { q: "Why not just use 1.6?", a: "1.6 is a rounding. The legal mile is 1,609.344 metres. The gap shows up after a few dozen miles." },
      { q: "Does this include nautical miles?", a: "No. A nautical mile is 1.852 km and has its own conversion to kilometres." },
      { q: "Is 26.2 miles an exact marathon?", a: "Not quite. The label 26.2 miles is a hair shorter than the course distance of 42.195 km." },
      { q: "How many decimals for a road distance?", a: "One decimal in kilometres is enough for driving. Keep three if you are checking a race course." }
    ]
  ),
  "sv:m:ft": piece(
    "Meter till fot används för takhöjd, båtlängd och amerikanska byggmått.",
    [
      "Metern är grundenheten. Fot, foot, är exakt 0,3048 meter, alltså 30,48 cm. Tolv tum bygger en fot. I Sverige anges rum i meter. I USA anges samma rum ofta i fot och tum.",
      "En takhöjd på 2,40 m är 2,40 ÷ 0,3048 ≈ 7,87 fot, alltså ungefär 7 fot och 10 tum. Räkna om resten till tum om mottagaren väntar sig fot och tum, inte en decimalfot. 8 fot är 2,4384 m.",
      "Decimalfot är vanligt i beräkningar och ovanligt på en byggplats. Avrunda inte 7,87 fot till 8 fot om du beställer en dörr. Internationell fot och US survey foot skiljde sig förr en aning. För husmått är 0,3048 m rätt fot.",
      "Hållpunkter: 1 m ≈ 3,281 fot, 2 m ≈ 6,562 fot och 10 m ≈ 32,81 fot."
    ],
    [
      { q: "Hur skriver jag om decimalfot till fot och tum?", a: "Ta heltalsdelen som fot. Multiplicera decimalerna med 12 för tum. 7,87 fot är 7 fot och 0,87 × 12 ≈ 10,4 tum." },
      { q: "Är en fot 30 cm?", a: "Nästan. Den är 30,48 cm. Tre decimeter är ett bekvämt minne, inte måttet på ritningen." },
      { q: "Vilken fot använder sidan?", a: "Den internationella foten, 0,3048 m. Den stämmer med tummen på 2,54 cm." },
      { q: "Passar det för höjd på en person?", a: "Ja. 1,80 m är ungefär 5 fot 11 tum. Säkrast är att räkna via tum och sedan gruppera i 12." }
    ]
  ),
  "en:m:ft": piece(
    "Metres to feet comes up for ceiling height, boat length and US building sizes.",
    [
      "The metre is the base unit. The foot is exactly 0.3048 metres, or 30.48 cm. Twelve inches make one foot. Metric plans write the room in metres. US plans often write the same room in feet and inches.",
      "A ceiling of 2.40 m is 2.40 ÷ 0.3048 ≈ 7.87 feet, about 7 feet 10 inches. Convert the fraction to inches if the reader expects feet and inches rather than a decimal foot. Eight feet is 2.4384 m.",
      "Decimal feet are common in calculations and uncommon on a job site. Do not round 7.87 feet up to 8 feet when ordering a door. The international foot of 0.3048 m is the one that matches the 2.54 cm inch.",
      "Checks: 1 m ≈ 3.281 ft, 2 m ≈ 6.562 ft, and 10 m ≈ 32.81 ft."
    ],
    [
      { q: "How do I turn decimal feet into feet and inches?", a: "Keep the whole feet. Multiply the fraction by 12. 7.87 feet is 7 feet and 0.87 × 12 ≈ 10.4 inches." },
      { q: "Is a foot 30 cm?", a: "Close, but it is 30.48 cm. Three decimetres is a memory aid, not the figure to cut to." },
      { q: "Which foot is this?", a: "The international foot of 0.3048 m, consistent with the inch of 2.54 cm." },
      { q: "Does it work for a person's height?", a: "Yes. 1.80 m is about 5 feet 11 inches. Convert to inches, then group by twelves." }
    ]
  ),
  "sv:ft:m": piece(
    "Fot till meter behövs när ett amerikanskt rums- eller båtmått ska in i meter.",
    [
      "En internationell fot är 0,3048 m. Byggare i USA delar ofta upp längden i fot och tum. En båt som anges i fot använder samma fot, inte en egen båtfot.",
      "10 fot är 3,048 m. 6 fot 2 tum är 74 tum, och 74 × 0,0254 = 1,8796 m. Gör om fot och tum till tum innan du gångrar, annars tappar du tummen.",
      "Två decimaler i meter räcker för ett rum. För en personlängd, behåll centimetern: 1,88 m snarare än 1,9 m. Survey foot används i en del äldre amerikanska kartdata och är inte den här faktorn.",
      "Kontroller: 3 fot = 0,9144 m (en yard), 6 fot ≈ 1,829 m och 100 fot = 30,48 m."
    ],
    [
      { q: "Hur räknar jag fot och tum tillsammans?", a: "Fot gånger 12, plus tummen, ger totala tum. Gångra sedan med 0,0254 för meter." },
      { q: "Är båtfot något annat?", a: "Nej i längdangivelsen. En 30-fots båt är 30 × 0,3048 = 9,144 m." },
      { q: "Ska jag avrunda 3,048 m till 3,05 m?", a: "För ett rum, ja. Om måttet sedan ska tillbaka till fot, behåll 3,048 så att 10 fot kommer tillbaka." },
      { q: "Vad är en survey foot?", a: "En äldre amerikansk karteringsfot som avviker lite från 0,3048 m. Husmått använder inte den." }
    ]
  ),
  "en:ft:m": piece(
    "Feet to metres is the conversion when a US room or boat length has to be stated in metres.",
    [
      "One international foot is 0.3048 m. US builders often split a length into feet and inches. A boat length in feet uses this same foot.",
      "Ten feet is 3.048 m. Six feet two inches is 74 inches, and 74 × 0.0254 = 1.8796 m. Turn feet and inches into inches before multiplying, or the inches get dropped.",
      "Two decimal places in metres is enough for a room. For a person's height, keep the centimetre: 1.88 m rather than 1.9 m. The older US survey foot is not this factor.",
      "Checks: 3 feet = 0.9144 m (one yard), 6 feet ≈ 1.829 m, and 100 feet = 30.48 m."
    ],
    [
      { q: "How do I combine feet and inches?", a: "Feet times 12, plus the inches, gives total inches. Multiply by 0.0254 to get metres." },
      { q: "Is a boat foot different?", a: "Not for the length. A 30-foot boat is 30 × 0.3048 = 9.144 m." },
      { q: "Should 3.048 m become 3.05 m?", a: "For a room, yes. If the number has to convert back to feet, keep 3.048 so that 10 feet returns." },
      { q: "What about the survey foot?", a: "It is an older US mapping foot, slightly off 0.3048 m. Building lengths do not use it." }
    ]
  ),
  "sv:m:yd": piece(
    "Meter till yard förekommer i sport, tyg och amerikanska avstånd som fortfarande anges i yard.",
    [
      "En yard är exakt 0,9144 meter, samma sak som 3 fot eller 36 tum. Amerikansk fotboll och en del golfavstånd räknas i yard. Tyg i USA kan säljas per yard medan europeiska rullar säljs per meter.",
      "100 meter på en löparbana är 100 ÷ 0,9144 ≈ 109,36 yard. En tygbit på 2 meter är 2 ÷ 0,9144 ≈ 2,19 yard. 10 yard är 9,144 meter, ett avstånd som syns i amerikansk fotboll.",
      "Faktorn är exakt. För tyg, avrunda uppåt till nästa tiondels yard om du beställer, så att fållen får plats. Byt inte yard mot fot: en yard är tre fot.",
      "Hållpunkter: 1 m ≈ 1,094 yard, 5 m ≈ 5,468 yard och 50 m ≈ 54,68 yard."
    ],
    [
      { q: "Hur många fot går det på en yard?", a: "Tre. En yard är också 36 tum, eller 91,44 cm." },
      { q: "Är yard och meter nästan lika?", a: "Metern är längre. 100 meter är drygt 109 yard. Skillnaden är ungefär 9 procent." },
      { q: "Hur beställer jag tyg som säljs i yard?", a: "Räkna om och avrunda uppåt. En exakt 2,19 yard kan behöva bli 2,25 yard i butiken." },
      { q: "Används yard i Sverige?", a: "Sällan i bygghandel. Den syns i sportreferat och i importerade mått." }
    ]
  ),
  "en:m:yd": piece(
    "Metres to yards shows up in sport, cloth and US distances that are still named in yards.",
    [
      "A yard is exactly 0.9144 metres, the same as 3 feet or 36 inches. American football and some golf distances are counted in yards. Cloth in the US may be sold by the yard while a European roll is sold by the metre.",
      "One hundred metres on a track is 100 ÷ 0.9144 ≈ 109.36 yards. Two metres of cloth is 2 ÷ 0.9144 ≈ 2.19 yards. Ten yards is 9.144 metres, a distance you see marked on a US football field.",
      "The factor is exact. When ordering cloth, round up to the next tenth of a yard so the hem has room. Do not swap yards and feet: a yard is three feet.",
      "Checks: 1 m ≈ 1.094 yd, 5 m ≈ 5.468 yd, and 50 m ≈ 54.68 yd."
    ],
    [
      { q: "How many feet are in a yard?", a: "Three. A yard is also 36 inches, or 91.44 cm." },
      { q: "Are yards and metres almost the same?", a: "The metre is longer. 100 metres is a bit over 109 yards, about 9 percent more." },
      { q: "How should I order cloth sold by the yard?", a: "Convert and round up. An exact 2.19 yards may need to be bought as 2.25 yards." },
      { q: "Is a yard used in metric countries?", a: "Rarely at the building counter. It still appears in sport reports and imported sizes." }
    ]
  ),
  "sv:yd:m": piece(
    "Yard till meter är steget när ett avstånd i yard ska läggas in på en meterskiss.",
    [
      "Yarden är 91,44 cm. Den lever kvar i amerikansk fotboll, en del trädgårdsavstånd och tyglängd. På en meter-ritning är den bara en längd bland andra.",
      "50 yard är 45,72 m. En golfdrive som uppges till 250 yard är 228,6 m i luften, om siffran var carry och inte en ungefärlig känsla. 1 yard av tyg är 0,9144 m.",
      "Två decimaler i meter räcker utomhus. I ett sömnadsmått, behåll centimetern. Tre yard är inte en meter: det är 2,743 m.",
      "Kontroller: 10 yard = 9,144 m, 100 yard = 91,44 m och 1 000 yard = 914,4 m."
    ],
    [
      { q: "Är 100 yard en löparhundra?", a: "Nej. 100 yard är 91,44 m. En hundrametersbana är längre." },
      { q: "Hur mycket tyg är två yard?", a: "1,8288 m. I en affär blir det ofta 1,83 m om de klipper i centimeter." },
      { q: "Ska jag ta med foten separat?", a: "Bara om måttet var blandat, till exempel 4 yard och 1 fot. En yard är redan tre fot." },
      { q: "Är faktorn exakt?", a: "Ja. 0,9144 m är definierat, eftersom yarden är 36 tum på 2,54 cm." }
    ]
  ),
  "en:yd:m": piece(
    "Yards to metres is the step when a distance in yards has to land on a metric sketch.",
    [
      "The yard is 91.44 cm. It remains in American football, some garden distances and cloth length. On a metric drawing it is just another length.",
      "Fifty yards is 45.72 m. A drive quoted as 250 yards is 228.6 m of carry, if the number was a measurement and not a guess. One yard of cloth is 0.9144 m.",
      "Two decimal places in metres is enough outdoors. For sewing, keep the centimetre. Three yards are not a metre: they are 2.743 m.",
      "Checks: 10 yards = 9.144 m, 100 yards = 91.44 m, and 1,000 yards = 914.4 m."
    ],
    [
      { q: "Is 100 yards a 100-metre sprint?", a: "No. 100 yards is 91.44 m. A 100-metre track is longer." },
      { q: "How much cloth is two yards?", a: "1.8288 m. A shop that cuts in centimetres will often call that 1.83 m." },
      { q: "Do I add feet on the side?", a: "Only when the original was mixed, such as 4 yards and 1 foot. A yard already contains three feet." },
      { q: "Is the factor exact?", a: "Yes. 0.9144 m is defined, because a yard is 36 inches of 2.54 cm." }
    ]
  ),
  "sv:mm:in": piece(
    "Millimeter till tum är omvandlingen för plåt, skruvar och toleranser där tum fortfarande står på ritningen.",
    [
      "Millimetern är en tusendels meter och den vanliga enheten på verkstadsritningar i Sverige. Tumen är 25,4 mm exakt. Små mått i tum skrivs ofta som decimal, till exempel 0,5 tum, eller som bråk, till exempel 1/2.",
      "En M8-skruv har inte ett tummått, men ett 10 mm gods är 10 ÷ 25,4 ≈ 0,394 tum. En halv tum är 12,7 mm. En plåt på 2 mm är 0,079 tum, alltså knappt åtta hundradels tum.",
      "Bråk och decimaler måste mötas. 3/8 tum är 0,375 tum och 9,525 mm. Avrunda inte ett toleransmått till två decimaler i tum om ritningen anger tusendelar. Sidan visar ett avrundat tal. Toleransen står i underlaget, inte här.",
      "Hållpunkter: 1 mm ≈ 0,0394 tum, 5 mm ≈ 0,197 tum och 25,4 mm = 1 tum."
    ],
    [
      { q: "Hur blir ett bråk i tum till millimeter?", a: "Gör bråket till decimal och gångra med 25,4. 1/4 tum är 0,25 × 25,4 = 6,35 mm." },
      { q: "Räcker två decimaler i tum?", a: "För snickeri ofta ja. För maskindelar med tolerans i tusendels tum, behåll tre eller fyra decimaler." },
      { q: "Är 1 tum 25 eller 25,4 mm?", a: "25,4. Att säga 25 mm är en minnesregel som är 0,4 mm kort." },
      { q: "Kan jag mäta millimeter med ett tum-skjutmått?", a: "Ja om det har millimeterskala. Annars läs tumdecimalen och gångra med 25,4." }
    ]
  ),
  "en:mm:in": piece(
    "Millimetres to inches is the conversion for sheet, fasteners and tolerances when the drawing is still in inches.",
    [
      "The millimetre is a thousandth of a metre and the usual unit on metric shop drawings. The inch is exactly 25.4 mm. Small inch sizes are written as decimals, such as 0.5 inch, or as fractions, such as 1/2.",
      "A 10 mm thickness is 10 ÷ 25.4 ≈ 0.394 inch. Half an inch is 12.7 mm. A 2 mm sheet is 0.079 inch, just under eight hundredths of an inch.",
      "Fractions and decimals have to meet. 3/8 inch is 0.375 inch and 9.525 mm. Do not round a tolerance to two decimal inches if the drawing is in thousandths. This page shows a rounded figure. The tolerance lives on the drawing, not here.",
      "Checks: 1 mm ≈ 0.0394 in, 5 mm ≈ 0.197 in, and 25.4 mm = 1 in."
    ],
    [
      { q: "How do I turn an inch fraction into millimetres?", a: "Make the fraction a decimal and multiply by 25.4. One quarter inch is 0.25 × 25.4 = 6.35 mm." },
      { q: "Are two decimal inches enough?", a: "Often for carpentry. For a machined part toleranced in thousandths of an inch, keep three or four decimal places." },
      { q: "Is 1 inch 25 mm or 25.4 mm?", a: "25.4. Calling it 25 mm is a memory aid that is 0.4 mm short." },
      { q: "Can I read millimetres on an inch caliper?", a: "Only if it has a millimetre scale. Otherwise read the inch decimal and multiply by 25.4." }
    ]
  ),
  "sv:nmi:km": piece(
    "Sjömil till kilometer används i sjökort, flyg och väder, där avståndet inte följer landsvägsmilen.",
    [
      "En internationell sjömil är exakt 1 852 meter, alltså 1,852 km. Den är vald för att ligga nära en bågminut på jorden. Den engelska landsvägsmilen är kortare, 1,609 km, och ska inte användas till sjöss.",
      "12 sjömil, en vanlig territorialgräns, är 22,224 km. En distans på 100 sjömil är 185,2 km. En knop är en sjömil i timmen, inte en kilometer i timmen.",
      "Tre decimaler i kilometer räcker för navigering i skärgård. För ett långt flygben syns skillnaden mot 1,85 om du slår ihop många ben. Avrunda inte varje ben för sig om du summerar.",
      "Kontroller: 1 sjömil = 1,852 km, 10 sjömil = 18,52 km och 60 sjömil = 111,12 km, ungefär en breddgrad."
    ],
    [
      { q: "Är sjömil och engelsk mil samma?", a: "Nej. Sjömil är 1,852 km. Engelsk mil är 1,609 km. Skillnaden är ungefär 15 procent." },
      { q: "Hur hänger knop ihop med det här?", a: "En knop är en sjömil per timme. Sträckan i kilometer säger inget om farten förrän tiden är med." },
      { q: "Varför just 1 852 meter?", a: "Det är den internationella definitionen, nära en bågminut längs en meridian." },
      { q: "Kan jag använda sidan för flyg?", a: "Ja för avstånd i sjömil, som fortfarande används i luften. Höjd i fot är en annan omvandling." }
    ]
  ),
  "en:nmi:km": piece(
    "Nautical miles to kilometres is for charts, aviation and weather, where the distance is not a road mile.",
    [
      "One international nautical mile is exactly 1,852 metres, or 1.852 km. It was chosen to sit close to one minute of latitude. The statute mile is shorter, 1.609 km, and is the wrong unit offshore.",
      "Twelve nautical miles, a common territorial limit, is 22.224 km. A run of 100 nautical miles is 185.2 km. A knot is one nautical mile per hour, not one kilometre per hour.",
      "Three decimal places in kilometres is enough for coastal navigation. On a long flight the gap versus 1.85 shows up if you add many legs. Do not round each leg before you add them.",
      "Checks: 1 nmi = 1.852 km, 10 nmi = 18.52 km, and 60 nmi = 111.12 km, about one degree of latitude."
    ],
    [
      { q: "Is a nautical mile the same as a statute mile?", a: "No. A nautical mile is 1.852 km. A statute mile is 1.609 km. The gap is about 15 percent." },
      { q: "How do knots fit in?", a: "A knot is one nautical mile per hour. A distance in kilometres says nothing about speed until time is included." },
      { q: "Why 1,852 metres?", a: "That is the international definition, close to one minute of arc along a meridian." },
      { q: "Can I use this for flying?", a: "Yes for distance in nautical miles, which aviation still uses. Altitude in feet is a different conversion." }
    ]
  ),
  "sv:cm:m": piece(
    "Centimeter till meter är ett skalbyte, inte ett nytt måttsystem. Båda är meter, med olika prefix.",
    [
      "En meter är 100 centimeter. Prefixet centi betyder hundradel. På ett måttband är metern den långa markeringen och centimetern den korta. I en ritning i meter blir 186 cm lätt 1,86 m.",
      "En dörr på 210 cm är 2,10 m. En bänkskiva på 240 cm är 2,40 m. En människa på 174 cm är 1,74 m. Flytta decimaltecknet två steg, från 174 till 1,74. Det är hela räkningen.",
      "Felet som smyger in är ett steg för mycket eller för lite. 174 cm är inte 17,4 m och inte 0,174 m. Behåll två decimaler när metern ska tillbaka till en beställning i centimeter.",
      "Hållpunkter: 50 cm = 0,50 m, 100 cm = 1 m och 250 cm = 2,50 m."
    ],
    [
      { q: "Flyttar jag kommatecknet åt vilket håll?", a: "Från centimeter till meter, två steg åt vänster. 186 cm blir 1,86 m." },
      { q: "Är 1,5 m samma sak som 150 cm?", a: "Ja, exakt. Ingen avrundning ingår." },
      { q: "Varför skriva meter om jag mätte i centimeter?", a: "Ritningar, volymberäkningar och många formulär vill ha meter. Då är 2,40 tydligare än 240 om resten av arket är i meter." },
      { q: "Hur många centimeter ska jag behålla?", a: "Hela centimetern, som två decimaler i meter. 1,86 m är 186 cm, inte 190 cm." }
    ]
  ),
  "en:cm:m": piece(
    "Centimetres to metres is a change of scale, not a change of system. Both are the metre, with a different prefix.",
    [
      "One metre is 100 centimetres. The prefix centi means a hundredth. On a tape the metre is the long mark and the centimetre is the short one. On a drawing in metres, 186 cm wants to be 1.86 m.",
      "A door of 210 cm is 2.10 m. A worktop of 240 cm is 2.40 m. A person of 174 cm is 1.74 m. Move the decimal point two places, from 174 to 1.74. That is the whole calculation.",
      "The mistake that creeps in is one extra or one missing step. 174 cm is not 17.4 m and not 0.174 m. Keep two decimal places when the metre has to go back to an order written in centimetres.",
      "Checks: 50 cm = 0.50 m, 100 cm = 1 m, and 250 cm = 2.50 m."
    ],
    [
      { q: "Which way does the decimal point move?", a: "From centimetres to metres, two places to the left. 186 cm becomes 1.86 m." },
      { q: "Is 1.5 m exactly 150 cm?", a: "Yes. No rounding is involved." },
      { q: "Why write metres if I measured in centimetres?", a: "Drawings, volume calculations and many forms want metres. Then 2.40 is clearer than 240 if the rest of the sheet is in metres." },
      { q: "How many centimetres should I keep?", a: "The whole centimetre, which is two decimal places in metres. 1.86 m is 186 cm, not 190 cm." }
    ]
  )
};
