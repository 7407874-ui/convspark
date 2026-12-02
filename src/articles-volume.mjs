function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const VOLUME = {
  "sv:l:gal_us": piece(
    "Liter mot amerikansk gallon dyker upp vid bränsle, färgburkar och motorer som är specade i USA.",
    [
      "Litern är en kubikdecimeter, tusen milliliter. Den amerikanska gallonen, US liquid gallon, är exakt 3,785411784 liter. Den är mindre än den brittiska gallonen. En dunk märkt gallon i en amerikansk butik är alltså inte samma sak som en gallon på en brittisk mack.",
      "En tank på 50 liter rymmer 50 ÷ 3,785411784 ≈ 13,21 US gallon. En färgburk på 1 US gallon är 3,79 liter, ofta avrundat till 3,8 liter på hyllan. Fem gallon, en vanlig hink, är 18,93 liter.",
      "Faktorn är exakt. Avrunda till två decimaler när du jämför pris per liter med pris per gallon. För en dos i en motor, behåll tre decimaler så att 1 gallon inte blir 3,79 i stället för 3,785. Imperial gallon hör inte hemma i den här rutan.",
      "Hållpunkter: 1 US gallon = 3,785 liter, 10 liter ≈ 2,64 US gallon och 20 liter ≈ 5,28 US gallon."
    ],
    [
      { q: "Är amerikansk och brittisk gallon lika?", a: "Nej. US gallon är 3,785 liter. Den brittiska är 4,546 liter. Skillnaden är ungefär 20 procent." },
      { q: "Hur många liter är en femgallonsdunk?", a: "18,93 liter om dunken är amerikansk. En brittisk femgallonsdunk är drygt 22,7 liter." },
      { q: "Räcker 3,8 som faktor?", a: "För en överslagsräkning på en mack. För en blandning i en maskin, använd 3,785." },
      { q: "Ingår fluid ounce här?", a: "Nej. En US gallon är 128 fluid ounce. Den omvandlingen ligger på en annan sida." }
    ]
  ),
  "en:l:gal_us": piece(
    "Litres to US gallons comes up for fuel, paint tins and engines specified in the United States.",
    [
      "A litre is a cubic decimetre, a thousand millilitres. The US liquid gallon is exactly 3.785411784 litres. It is smaller than the imperial gallon. A jug marked gallon in a US shop is not the gallon on a British forecourt.",
      "A 50 litre tank holds 50 ÷ 3.785411784 ≈ 13.21 US gallons. A one-gallon paint tin is 3.79 litres, often rounded to 3.8 on the shelf. Five gallons, a common bucket, is 18.93 litres.",
      "The factor is exact. Round to two decimal places when you compare a price per litre with a price per gallon. For a mix in an engine, keep three decimal places so that 1 gallon does not collapse from 3.785 to 3.79. The imperial gallon does not belong in this box.",
      "Checks: 1 US gallon = 3.785 litres, 10 litres ≈ 2.64 US gallons, and 20 litres ≈ 5.28 US gallons."
    ],
    [
      { q: "Are the US and UK gallons the same?", a: "No. The US gallon is 3.785 litres. The imperial gallon is 4.546 litres. The gap is about 20 percent." },
      { q: "How many litres are in a five-gallon jug?", a: "18.93 litres if the jug is American. A British five-gallon container is a bit over 22.7 litres." },
      { q: "Is 3.8 a good enough factor?", a: "For a rough price at a pump. For a mixture in a machine, use 3.785." },
      { q: "Are fluid ounces included?", a: "Not here. A US gallon is 128 fluid ounces. That conversion has its own page." }
    ]
  ),
  "sv:gal_us:l": piece(
    "Amerikansk gallon till liter behövs när en bruksanvisning från USA ska fyllas med en europeisk dunk.",
    [
      "US liquid gallon är 231 kubiktum, vilket ger 3,785411784 liter. En gallon är 4 quart, 8 pint eller 128 fluid ounce. Inget av de talen gäller den brittiska gallonen.",
      "En instruktion som säger 2 gallon olja är 7,57 liter. En 15-gallons tank är 56,78 liter. Om du häller upp 2 gallon med ett litermått och stannar vid 7,5 liter saknas ungefär 0,07 liter.",
      "Avrunda till centiliter i ett kök och till deciliter i en verkstad. Skriv inte om resultatet till brittiska gallon efteråt utan att byta faktor. Dry gallon, för torra varor, är en annan historisk enhet och används inte här.",
      "Kontroller: 1 gallon = 3,785 liter, 5 gallon = 18,927 liter och 10 gallon = 37,854 liter."
    ],
    [
      { q: "Hur många liter ska jag hälla för 1 gallon?", a: "3,785 liter. I en hushållskanna blir det ofta 3,8 liter, vilket är 15 milliliter för mycket." },
      { q: "Är quart och pint med i faktorn?", a: "Indirekt. Fyra quart är en gallon, och en quart är 0,946 liter. Sidan räknar hela gallonen." },
      { q: "Kan jag använda samma tal för bensin i Storbritannien?", a: "Nej. Där är gallonen imperial, 4,546 liter. En amerikansk gallon bensin är en mindre volym." },
      { q: "Hur fin avrundning för spolarvätska?", a: "En deciliter räcker. 3,8 liter i stället för 3,785 märks inte i en spolartank." }
    ]
  ),
  "en:gal_us:l": piece(
    "US gallons to litres is the step when a manual from the United States has to be filled from a metric can.",
    [
      "The US liquid gallon is 231 cubic inches, which is 3.785411784 litres. A gallon is 4 quarts, 8 pints or 128 fluid ounces. None of those counts match the imperial gallon.",
      "An instruction that says 2 gallons of oil is 7.57 litres. A 15-gallon tank is 56.78 litres. If you stop a 2-gallon pour at 7.5 litres, you are short by about 0.07 litres.",
      "Round to centilitres in a kitchen and to decilitres in a workshop. Do not turn the result into imperial gallons afterwards without changing the factor. The old dry gallon is a different historical unit and is not used here.",
      "Checks: 1 gallon = 3.785 litres, 5 gallons = 18.927 litres, and 10 gallons = 37.854 litres."
    ],
    [
      { q: "How many litres do I pour for 1 gallon?", a: "3.785 litres. A household jug often lands on 3.8 litres, which is 15 millilitres too much." },
      { q: "Are quarts and pints inside the factor?", a: "Indirectly. Four quarts make a gallon, and a quart is 0.946 litres. This page converts the whole gallon." },
      { q: "Can I use the same number for petrol in Britain?", a: "No. There the gallon is imperial, 4.546 litres. A US gallon of fuel is a smaller volume." },
      { q: "How finely should washer fluid be rounded?", a: "A decilitre is enough. 3.8 litres instead of 3.785 does not show in a washer bottle." }
    ]
  ),
  "sv:ml:l": piece(
    "Milliliter till liter är ett prefix. Tusen milliliter är en liter, utan någon annan faktor.",
    [
      "Milli betyder tusendel. En liter vatten väger ungefär ett kilo, men den här sidan räknar volym, inte massa. Läsk, medicin och laboratoriemått skrivs ofta i milliliter även när mängden är en hel liter.",
      "750 ml vin är 0,75 liter. 330 ml är 0,33 liter. 1 500 ml är 1,5 liter. Flytta decimaltecknet tre steg åt vänster. 250 ml är inte 2,5 liter och inte 0,025 liter.",
      "Ingen avrundning behövs om du behåller tre decimaler. En spruta märkt 5 ml är 0,005 liter. Skriv kvar milliliter för doser under en deciliter, annars försvinner siffran i nollorna.",
      "Hållpunkter: 100 ml = 0,1 liter, 500 ml = 0,5 liter och 2 000 ml = 2 liter."
    ],
    [
      { q: "Är 1 liter exakt 1 000 ml?", a: "Ja. Det är definitionen. Ingen avrundning ingår." },
      { q: "Väger 1 ml alltid 1 gram?", a: "Bara för vatten vid ungefär 4 °C. Olja och sprit väger annorlunda. Sidan byter inte till massa." },
      { q: "Hur många steg flyttas kommatecknet?", a: "Tre steg åt vänster. 1 250 ml blir 1,250 liter." },
      { q: "När ska jag stanna i milliliter?", a: "Under ungefär 100 ml, och alltid på en medicindos. Då är 5 ml tydligare än 0,005 liter." }
    ]
  ),
  "en:ml:l": piece(
    "Millilitres to litres is a prefix change. A thousand millilitres is a litre, with no other factor.",
    [
      "Milli means a thousandth. A litre of water weighs about a kilogram, but this page converts volume, not mass. Soft drinks, medicines and lab measures are often written in millilitres even when the amount is a whole litre.",
      "750 ml of wine is 0.75 litres. 330 ml is 0.33 litres. 1,500 ml is 1.5 litres. Move the decimal point three places to the left. 250 ml is not 2.5 litres and not 0.025 litres.",
      "No rounding is required if you keep three decimal places. A syringe marked 5 ml is 0.005 litres. Keep millilitres for doses under a decilitre, or the digits disappear into the zeros.",
      "Checks: 100 ml = 0.1 litres, 500 ml = 0.5 litres, and 2,000 ml = 2 litres."
    ],
    [
      { q: "Is 1 litre exactly 1,000 ml?", a: "Yes. That is the definition. No rounding is involved." },
      { q: "Does 1 ml always weigh 1 gram?", a: "Only for water near 4 °C. Oil and spirits weigh differently. This page does not switch to mass." },
      { q: "How many places does the point move?", a: "Three places to the left. 1,250 ml becomes 1.250 litres." },
      { q: "When should I stay in millilitres?", a: "Below about 100 ml, and always for a medicine dose. Then 5 ml is clearer than 0.005 litres." }
    ]
  ),
  "sv:l:ml": piece(
    "Liter till milliliter används när ett recept eller en spädning är skriven i liter men sprutan är graderad i milliliter.",
    [
      "Gångra med 1 000. En halv liter är 500 ml. 1,5 liter är 1 500 ml. 0,02 liter är 20 ml. Det sista talet är lätt att tappa: två decimaler i liter är tiotals milliliter, tre decimaler är enstaka milliliter.",
      "En flaska läsk på 1,5 liter fyller fem glas om glaset är 300 ml, med inget kvar. En utspädning som säger 0,25 liter koncentrat är 250 ml i måttkannan. Skriv inte 0,25 liter som 25 ml.",
      "Faktorn är exakt. Avrunda bara om kärlet inte har finare grader än 5 ml. Matolja och vatten har samma volym vid samma streck, även om vikten skiljer.",
      "Kontroller: 0,1 liter = 100 ml, 0,75 liter = 750 ml och 2 liter = 2 000 ml."
    ],
    [
      { q: "Hur många milliliter är 0,33 liter?", a: "330 ml. Det är en vanlig burk, inte 33 ml." },
      { q: "Ska jag avrunda 1,333 liter?", a: "Till 1 333 ml om du mäter noga. Till 1 330 ml om kannan bara har steg om 10 ml." },
      { q: "Är centiliter med i omvandlingen?", a: "Indirekt. En centiliter är 10 ml, och en liter är 100 centiliter. Sidan hoppar direkt till milliliter." },
      { q: "Kan jag använda samma tal för vikt?", a: "Bara för vatten. 1 liter mjölk väger lite mer än 1 kg. Volymen är ändå 1 000 ml." }
    ]
  ),
  "en:l:ml": piece(
    "Litres to millilitres is what you use when a recipe or a dilution is written in litres but the syringe is marked in millilitres.",
    [
      "Multiply by 1,000. Half a litre is 500 ml. 1.5 litres is 1,500 ml. 0.02 litres is 20 ml. That last figure is easy to lose: two decimal places in litres are tens of millilitres, three decimal places are single millilitres.",
      "A 1.5 litre bottle fills five glasses if the glass is 300 ml, with nothing left. A dilution that says 0.25 litres of concentrate is 250 ml in the jug. Do not write 0.25 litres as 25 ml.",
      "The factor is exact. Round only if the vessel has no mark finer than 5 ml. Cooking oil and water occupy the same volume at the same line, even though the weight differs.",
      "Checks: 0.1 litres = 100 ml, 0.75 litres = 750 ml, and 2 litres = 2,000 ml."
    ],
    [
      { q: "How many millilitres are in 0.33 litres?", a: "330 ml. That is a common can, not 33 ml." },
      { q: "Should I round 1.333 litres?", a: "To 1,333 ml if you are measuring carefully. To 1,330 ml if the jug only has 10 ml steps." },
      { q: "Are centilitres part of this?", a: "Indirectly. A centilitre is 10 ml, and a litre is 100 centilitres. This page jumps straight to millilitres." },
      { q: "Can I reuse the number as a weight?", a: "Only for water. A litre of milk weighs a little more than 1 kg. The volume is still 1,000 ml." }
    ]
  ),
  "sv:gal_uk:l": piece(
    "Brittisk gallon till liter behövs på brittiska mackar, i äldre bilhandböcker och i en del Commonwealth-mått.",
    [
      "Imperial gallon är exakt 4,54609 liter. Den är 8 imperial pint och rymmer ungefär 20 procent mer än en US gallon. En brittisk gallon är alltså närmare 4,5 liter än 3,8.",
      "En tank som rymmer 12 imperial gallon tar 54,55 liter. Bränsleförbrukning i miles per imperial gallon är inte samma siffra som miles per US gallon. 1 imperial gallon motorbensin är 4,546 liter i kannan.",
      "Avrunda till två decimaler i liter för en tankning. För en skatteberäkning, behåll 4,54609. Byt inte tyst till US gallon: 10 imperial gallon är 45,46 liter, medan 10 US gallon är 37,85 liter.",
      "Hållpunkter: 1 imperial gallon = 4,546 liter, 2 gallon = 9,092 liter och 5 gallon = 22,730 liter."
    ],
    [
      { q: "Hur ser jag att det är imperial och inte US?", a: "Texten säger imperial, UK eller kommer från Storbritannien. En gallon nära 4,5 liter är brittisk. En gallon nära 3,8 liter är amerikansk." },
      { q: "Hur många pint är en imperial gallon?", a: "Åtta imperial pint. En sådan pint är 568 ml, större än den amerikanska pinten." },
      { q: "Påverkar det mpg?", a: "Ja. Samma sträcka ger ett högre mpg-tal med den större brittiska gallonen. Bränslesidan skiljer på US och UK." },
      { q: "Räcker 4,55 liter som minne?", a: "Ja i vardagen. Den definierade siffran är 4,54609 liter." }
    ]
  ),
  "en:gal_uk:l": piece(
    "UK gallons to litres is for British forecourts, older car handbooks and some Commonwealth measures.",
    [
      "The imperial gallon is exactly 4.54609 litres. It is 8 imperial pints and holds about 20 percent more than a US gallon. A British gallon is closer to 4.5 litres than to 3.8.",
      "A tank of 12 imperial gallons takes 54.55 litres. Fuel economy in miles per imperial gallon is not the same figure as miles per US gallon. One imperial gallon of petrol is 4.546 litres in the can.",
      "Round to two decimal litres for a fill-up. For a tax calculation, keep 4.54609. Do not silently switch to US gallons: 10 imperial gallons are 45.46 litres, while 10 US gallons are 37.85 litres.",
      "Checks: 1 imperial gallon = 4.546 litres, 2 gallons = 9.092 litres, and 5 gallons = 22.730 litres."
    ],
    [
      { q: "How do I tell imperial from US?", a: "The text says imperial or UK, or it comes from Britain. A gallon near 4.5 litres is British. A gallon near 3.8 litres is American." },
      { q: "How many pints are in an imperial gallon?", a: "Eight imperial pints. That pint is 568 ml, larger than the US pint." },
      { q: "Does this change mpg?", a: "Yes. The same distance produces a higher mpg figure with the larger British gallon. The fuel pages keep US and UK apart." },
      { q: "Is 4.55 litres a fair memory aid?", a: "Yes for everyday use. The defined figure is 4.54609 litres." }
    ]
  ),
  "sv:m3:l": piece(
    "Kubikmeter till liter används för tankar, pooler och leveranser som anges i kubik, medan kärlet är graderat i liter.",
    [
      "En kubikmeter är en kub med sidan 1 meter. Den rymmer exakt 1 000 liter. Vatten i den volymen väger ungefär ett ton, men sidan räknar volym. En lastbil kan ange flaket i kubikmeter och pumpen i liter.",
      "0,3 kubikmeter är 300 liter. 2,5 kubikmeter är 2 500 liter. En liten pool på 8 kubikmeter är 8 000 liter. Flytta decimaltecknet tre steg åt höger, från kubikmeter till liter.",
      "Faktorn är exakt. Avrunda till hela liter för en tank. Tappa inte en nolla: 0,05 kubikmeter är 50 liter, inte 500. Kubikfot och kubikmeter är inte samma steg.",
      "Hållpunkter: 0,1 m³ = 100 liter, 1 m³ = 1 000 liter och 0,001 m³ = 1 liter."
    ],
    [
      { q: "Är 1 kubikmeter alltid 1 000 liter?", a: "Ja. En liter är en kubikdecimeter, och det går tusen sådana i en kubikmeter." },
      { q: "Väger den volymen ett ton?", a: "Ungefär, om det är vatten. Olja väger mindre. Sidan säger inget om vikten." },
      { q: "Hur räknar jag 0,75 kubikmeter?", a: "750 liter. Tre steg åt höger från 0,750." },
      { q: "Passar det för en simbassäng?", a: "Ja för volymen. Avdunstning och fribord ingår inte i talet." }
    ]
  ),
  "en:m3:l": piece(
    "Cubic metres to litres is for tanks, pools and deliveries quoted in cubic metres when the vessel is marked in litres.",
    [
      "A cubic metre is a cube one metre on each side. It holds exactly 1,000 litres. That much water weighs about a tonne, but the page converts volume. A truck may quote the body in cubic metres and the pump in litres.",
      "0.3 cubic metres is 300 litres. 2.5 cubic metres is 2,500 litres. A small pool of 8 cubic metres is 8,000 litres. Move the decimal point three places to the right, from cubic metres to litres.",
      "The factor is exact. Round to the nearest litre for a tank. Do not drop a zero: 0.05 cubic metres is 50 litres, not 500. Cubic feet and cubic metres are not the same step.",
      "Checks: 0.1 m³ = 100 litres, 1 m³ = 1,000 litres, and 0.001 m³ = 1 litre."
    ],
    [
      { q: "Is 1 cubic metre always 1,000 litres?", a: "Yes. A litre is a cubic decimetre, and a thousand of those fill a cubic metre." },
      { q: "Does that volume weigh a tonne?", a: "About, if it is water. Oil weighs less. The page does not speak about weight." },
      { q: "How do I convert 0.75 cubic metres?", a: "750 litres. Three places to the right from 0.750." },
      { q: "Does this work for a swimming pool?", a: "Yes for the volume. Evaporation and freeboard are not in the number." }
    ]
  ),
  "sv:floz_us:ml": piece(
    "Amerikansk fluid ounce till milliliter behövs i drinkrecept, medicin från USA och flaskor märkta fl oz.",
    [
      "US fluid ounce är en volym, en 128-del av en US gallon. Det ger 29,5735295625 milliliter. Den är inte vikt-unset på 28,35 gram och inte den brittiska fluid ounce på 28,41 milliliter.",
      "En shot som anges som 1,5 fl oz är 44,4 ml. En flaska på 12 fl oz, en vanlig läskburk i USA, är 354,9 ml. Åtta fluid ounce, en cup, är 236,6 ml.",
      "Avrunda till hela milliliter i ett glas och till en decimal om du späder ett läkemedel. Häll inte efter vikt-unset: 1 oz smör är massa, 1 fl oz mjölk är volym. De råkar ligga nära varandra bara för vatten.",
      "Hållpunkter: 1 fl oz = 29,57 ml, 2 fl oz = 59,15 ml och 8 fl oz = 236,59 ml."
    ],
    [
      { q: "Är fl oz samma som oz?", a: "Nej. fl oz är volym. oz utan fl är vikt, cirka 28 gram. Etiketten måste säga fluid eller fl." },
      { q: "Hur stor är en amerikansk burk?", a: "12 fl oz är cirka 355 ml. En europeisk 33 cl-burk är 330 ml, lite mindre." },
      { q: "Skiljer sig brittisk fluid ounce?", a: "Ja, den är 28,41 ml. Sidan använder den amerikanska på 29,57 ml." },
      { q: "Hur många fl oz är en liter?", a: "Ungefär 33,8. En liter är alltså drygt 34 amerikanska fluid ounce." }
    ]
  ),
  "en:floz_us:ml": piece(
    "US fluid ounces to millilitres is for drink recipes, medicine from the United States and bottles marked fl oz.",
    [
      "The US fluid ounce is a volume, one 128th of a US gallon. That is 29.5735295625 millilitres. It is not the weight ounce of 28.35 grams and not the imperial fluid ounce of 28.41 millilitres.",
      "A shot listed as 1.5 fl oz is 44.4 ml. A 12 fl oz bottle, a common US soda can, is 354.9 ml. Eight fluid ounces, one cup, is 236.6 ml.",
      "Round to the nearest millilitre in a glass and to one decimal if you are diluting a medicine. Do not pour by the weight ounce: 1 oz of butter is mass, 1 fl oz of milk is volume. They sit near each other only for water.",
      "Checks: 1 fl oz = 29.57 ml, 2 fl oz = 59.15 ml, and 8 fl oz = 236.59 ml."
    ],
    [
      { q: "Is fl oz the same as oz?", a: "No. fl oz is volume. oz without fl is weight, about 28 grams. The label has to say fluid or fl." },
      { q: "How big is a US can?", a: "12 fl oz is about 355 ml. A European 33 cl can is 330 ml, a little smaller." },
      { q: "Is the imperial fluid ounce different?", a: "Yes, it is 28.41 ml. This page uses the US fluid ounce of 29.57 ml." },
      { q: "How many fluid ounces are in a litre?", a: "About 33.8. A litre is a bit more than 34 US fluid ounces." }
    ]
  ),
  "sv:ft3:l": piece(
    "Kubikfot till liter används för kompressorer, kylskåp och amerikanska lastrum som anges i cubic feet.",
    [
      "En internationell kubikfot är 28,316846592 liter. Den är en fot i kub, 12 × 12 × 12 tum. En kubikmeter är ungefär 35,3 kubikfot, så en kubikfot är en liten del av en kubikmeter.",
      "Ett kylskåp på 15 kubikfot har 424,8 liter invändig volym, innan hyllor räknas bort. En kompressor som ger 10 cubic feet per minute säger något om flöde, inte om en stillastående volym. Den här sidan räknar volym, inte flöde per minut.",
      "Avrunda till en decimal i liter för ett skåp och till hela liter för ett lastrum. Blanda inte kubikfot med board feet, som är ett virkesmått. 1 kubikfot vatten väger ungefär 28,3 kg.",
      "Hållpunkter: 1 ft³ = 28,32 liter, 5 ft³ = 141,6 liter och 20 ft³ = 566,3 liter."
    ],
    [
      { q: "Är kubikfot samma som fot?", a: "Nej. Fot är en längd. Kubikfot är längden i tre riktningar. Tre fot på rad är inte tre kubikfot." },
      { q: "Hur många kubikfot går det på en kubikmeter?", a: "Ungefär 35,3. En kubikmeter är 1 000 liter, och en kubikfot är 28,32 liter." },
      { q: "Kan jag omvandla ett flöde i cfm?", a: "Inte med den här sidan. cfm är kubikfot per minut. Gångra volymen med tiden först, eller använd en flödesberäkning." },
      { q: "Räcker 28,3 liter som faktor?", a: "Ja för ett skåp. Den exakta siffran är 28,316846592 liter." }
    ]
  ),
  "en:ft3:l": piece(
    "Cubic feet to litres is for compressors, refrigerators and US cargo volumes quoted in cubic feet.",
    [
      "One international cubic foot is 28.316846592 litres. It is a foot cubed, 12 × 12 × 12 inches. A cubic metre is about 35.3 cubic feet, so one cubic foot is a small slice of a cubic metre.",
      "A refrigerator of 15 cubic feet has 424.8 litres of interior volume, before the shelves are subtracted. A compressor rated at 10 cubic feet per minute is talking about flow, not a standing volume. This page converts volume, not flow per minute.",
      "Round to one decimal litre for an appliance and to the nearest litre for a cargo hold. Do not mix cubic feet with board feet, which is a timber measure. One cubic foot of water weighs about 28.3 kg.",
      "Checks: 1 ft³ = 28.32 litres, 5 ft³ = 141.6 litres, and 20 ft³ = 566.3 litres."
    ],
    [
      { q: "Is a cubic foot the same as a foot?", a: "No. A foot is a length. A cubic foot is that length in three directions. Three feet in a row is not three cubic feet." },
      { q: "How many cubic feet are in a cubic metre?", a: "About 35.3. A cubic metre is 1,000 litres, and a cubic foot is 28.32 litres." },
      { q: "Can I convert a flow in cfm?", a: "Not with this page. cfm is cubic feet per minute. Multiply the volume by time first, or use a flow calculation." },
      { q: "Is 28.3 litres a fair factor?", a: "Yes for an appliance. The exact figure is 28.316846592 litres." }
    ]
  )
};
