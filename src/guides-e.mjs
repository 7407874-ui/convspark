import { doc, h2, p, table, ul } from "./guide-shape.mjs";

export const GUIDES_E = [
  {
    id: "ft2-m2",
    links: [{ from: "ft2", to: "m2" }],
    sv: doc("kvadratfot-till-kvadratmeter", "Hur många kvadratmeter är en kvadratfot?", "En kvadratfot är 0,09290304 m². En kvadratmeter är 10,7639 kvadratfot.", [
      h2("Yta är inte en sida till"),
      p("En kvadratfot är en ruta med sidan en fot. Fotens längd är 0,3048 m, så ytan är 0,3048 × 0,3048 = 0,09290304 kvadratmeter. En kvadratmeter rymmer 1 / 0,09290304 = 10,763910 kvadratfot. Du kan inte ta längdfaktorn 0,3048 en gång till och kalla resultatet area. Då har du räknat en sträcka två gånger och fått en siffra som inte är en yta."),
      p("Amerikanska bostadsannonser anger ofta golv i square feet. Svenska anger kvadratmeter, ibland uppdelat i boarea och biarea. Omvandlaren byter talet. Den vet inte om ytan är innanför väggarna eller om den inkluderar förråd. Jämför samma sorts yta, annars vinner fel lägenhet."),
      p("Hundra kvadratfot är 9,290 kvadratmeter. Tusen kvadratfot är 92,903 kvadratmeter. Ett hus på 2 000 ft² är 185,8 m². Ett rum på 12 m² är 129,2 kvadratfot. Ett rum som beskrivs som 10 fot gånger 12 fot är 120 kvadratfot, 11,15 m², inte 10 gånger 12 meter."),
      h2("Exempel"),
      p("En matta säljs per kvadratfot och rummet är 18 m². 18 × 10,7639 = 193,8 kvadratfot. Lägg till spill efter omräkningen, inte före. Tio procent spill är 19 kvadratfot till, inte tio procent av metertalet blandat med fot."),
      p("En tomt på 5 000 ft² är 464,5 m². Ett svenskt småhustomt-snack om 500 kvadratmeter är alltså lite större. Priset per yta måste räknas efter bytet, annars ser den amerikanska tomten dyr eller billig ut av fel skäl."),
      p("En vägg som ska målas är 8 fot hög och 12 fot bred, 96 kvadratfot, 8,92 m². En burk som räcker till 10 m² räcker. En burk som räcker till 8 m² gör det inte, trots att 96 låter stort."),
      table("Kvadratfot och kvadratmeter", ["ft²", "m²"], [["1", "0,0929"], ["100", "9,290"], ["500", "46,45"], ["1 000", "92,90"], ["2 000", "185,81"]]),
      h2("Fel"),
      ul(["Att gångra med 0,30 i stället för 0,0929.", "Att byta varje vägg till meter, avrunda, och gångra.", "Att blanda kvadratfot med löpmeter list.", "Att jämföra boarea med bruttoarea som om orden vore samma."]),
      p("Räkna arean färdig i den enhet ritningen använder, byt en gång, och lägg spill sist. Ett rum tål en decimal. Ett köp vill ha fler siffror än det första du ser.")
    ]),
    en: doc("square-foot-to-square-metre", "How many square metres are in a square foot?", "A square foot is 0.09290304 m². A square metre is 10.7639 square feet.", [
      h2("Area is not the side taken twice"),
      p("A square foot is a square one foot on a side. The foot is 0.3048 m, so the area is 0.3048 × 0.3048 = 0.09290304 square metres. A square metre holds 1 / 0.09290304 = 10.763910 square feet. You cannot apply the length factor 0.3048 a second time and call the result an area. That counts a length twice and produces a number that is not a floor."),
      p("American listings often give floor area in square feet. Swedish listings give square metres, sometimes split into living area and extra space. The converter changes the number. It does not know whether the figure is inside the walls or includes a store. Compare like with like, or the wrong flat wins."),
      p("One hundred square feet are 9.290 square metres. One thousand square feet are 92.903 square metres. A house of 2,000 ft² is 185.8 m². A room of 12 m² is 129.2 square feet. A room described as 10 feet by 12 feet is 120 square feet, 11.15 m², not 10 by 12 metres."),
      h2("Examples"),
      p("A carpet is sold per square foot and the room is 18 m². 18 × 10.7639 = 193.8 square feet. Add waste after the conversion, not before. Ten percent waste is another 19 square feet, not ten percent of the metres stirred in with the feet."),
      p("A lot of 5,000 ft² is 464.5 m². A chat about a 500 square metre plot is therefore a slightly larger piece of ground. Price per area has to be computed after the change of unit, or the American lot looks cheap or dear for the wrong reason."),
      p("A wall to be painted is 8 feet high and 12 feet wide, 96 square feet, 8.92 m². A tin that covers 10 m² is enough. A tin that covers 8 m² is not, even though 96 sounds large."),
      table("Square feet and square metres", ["ft²", "m²"], [["1", "0.0929"], ["100", "9.290"], ["500", "46.45"], ["1,000", "92.90"], ["2,000", "185.81"]]),
      h2("Mistakes"),
      ul(["Multiplying by 0.30 instead of 0.0929.", "Converting each wall to metres, rounding, then multiplying.", "Mixing square feet with the running length of a skirting board.", "Comparing living area with gross area as if the words were the same."]),
      p("Finish the area in the unit the drawing uses, convert once, and add waste last. A room can live with one decimal. A purchase wants more digits than the first one you see.")
    ])
  },
  {
    id: "psi-bar",
    links: [{ from: "psi", to: "bar" }],
    sv: doc("psi-till-bar", "Hur många bar är en psi?", "En psi är 0,0689476 bar. En bar är 14,5038 psi.", [
      h2("Tryck är kraft per yta"),
      p("Psi betyder pound-force per square inch. Pund-kraften är 4,4482216152605 newton och kvadrattummen är 0,00064516 kvadratmeter. Delar man får man 6 894,757 pascal, alltså 0,06894757 bar, eftersom en bar är exakt 100 000 pascal. En bar är därför 14,5038 psi. Talen 1 och 14 ligger inte nära varandra. Att läsa 32 psi som 32 bar skulle spränga ett cykeldäck flera gånger om."),
      p("En atmosfär är 1,01325 bar, omkring 14,70 psi, nära 1 bar men inte samma siffra. Däcktryck är nästan alltid övertryck, trycket över luften runt omkring, inte absolut tryck från vakuum. Omvandlaren byter enheten på talet du skriver. Den lägger inte till och drar inte ifrån atmosfären. Vet du att den ena mätaren visar övertryck och den andra absolut tryck måste du själv flytta nollpunkten."),
      p("Mät kallt när däcktillverkaren ber om det. Varm luft visar högre. En omvandling förklarar inte den höjningen. 2,5 bar kallt är 36,26 psi. Efter en motorvägsfärd kan samma däck visa mer utan att du har pumpat."),
      h2("Exempel"),
      p("Ett bildäck säger 32 psi. 32 × 0,0689476 = 2,206 bar. En mackpump i Sverige som står på 2,2 bar träffar det. 2,5 bar vore 36,3 psi, för hårt om föreskriften är 32."),
      p("En cykel säger 65 psi. Det är 4,48 bar. Många racercyklar ligger där. En bredare däcktyp på 35 psi är 2,41 bar. Läs sidan på däcket, inte kompisens pumpminne."),
      p("En kompressor är märkt 8 bar. Det är 116 psi. En amerikansk kompressor märkt 90 psi är 6,21 bar, en mindre maskin. Jämför inte hästkrafterna förrän trycket är i samma enhet."),
      table("psi och bar", ["psi", "bar"], [["1", "0,0689"], ["14,5", "1,00"], ["32", "2,21"], ["40", "2,76"], ["65", "4,48"], ["100", "6,89"]]),
      h2("Fel"),
      ul(["Att tro att psi är ungefär bar.", "Att dra ifrån 14,7 utan att veta att talet är absolut.", "Att mäta varmt när tabellen säger kallt.", "Att blanda pund, som är vikt, med psi, som är tryck."]),
      p("Använd enheten som står på däcket eller i manualen. Räkna om en gång till pumpens visning och pumpa mot den. Gissa inte ett jämnt tal i den andra enheten.")
    ]),
    en: doc("psi-to-bar", "How many bar are in a psi?", "One psi is 0.0689476 bar. One bar is 14.5038 psi.", [
      h2("Pressure is force per area"),
      p("Psi means pound-force per square inch. The pound-force is 4.4482216152605 newtons and the square inch is 0.00064516 square metres. Dividing gives 6,894.757 pascals, or 0.06894757 bar, because a bar is exactly 100,000 pascals. One bar is therefore 14.5038 psi. The numbers 1 and 14 are not neighbours. Reading 32 psi as 32 bar would overfill a bicycle tyre several times over."),
      p("One standard atmosphere is 1.01325 bar, about 14.70 psi, close to 1 bar and not the same figure. Tyre pressure is almost always gauge pressure, the pressure above the air around you, not absolute pressure from a vacuum. The converter changes the unit of the number you type. It does not add or subtract the atmosphere. If one gauge is gauge pressure and the other is absolute, you have to move the zero yourself."),
      p("Measure cold when the tyre maker asks for it. Warm air reads higher. A conversion does not explain that rise. 2.5 bar cold is 36.26 psi. After a motorway run the same tyre can read more without anyone having used the pump."),
      h2("Examples"),
      p("A car tyre says 32 psi. 32 × 0.0689476 = 2.206 bar. A European forecourt pump set to 2.2 bar hits it. 2.5 bar would be 36.3 psi, too high if the placard says 32."),
      p("A bicycle says 65 psi. That is 4.48 bar. Many road bikes live there. A wider tyre at 35 psi is 2.41 bar. Read the sidewall, not a friend's memory of a pump."),
      p("A compressor is marked 8 bar. That is 116 psi. An American compressor marked 90 psi is 6.21 bar, a smaller machine. Do not compare the horsepower claims until the pressure is in one unit."),
      table("psi and bar", ["psi", "bar"], [["1", "0.0689"], ["14.5", "1.00"], ["32", "2.21"], ["40", "2.76"], ["65", "4.48"], ["100", "6.89"]]),
      h2("Mistakes"),
      ul(["Thinking psi is roughly bar.", "Subtracting 14.7 without knowing the reading is absolute.", "Measuring hot when the table says cold.", "Mixing pounds, which are weight, with psi, which is pressure."]),
      p("Use the unit printed on the tyre or in the manual. Convert once into the pump's units and inflate against that. Do not guess a round number in the other unit.")
    ])
  },
  {
    id: "kcal-kj",
    links: [{ from: "cal", to: "J" }, { from: "J", to: "kJ" }],
    sv: doc("kcal-till-kj", "Hur många kilojoule är en kilokalori?", "En kilokalori är 4,184 kilojoule. 2 000 kcal är 8 368 kJ.", [
      h2("Paketet menar den stora kalorin"),
      p("Den lilla kalorin är 4,184 joule. Det är den termokemiska kalorin som omvandlaren använder. En kilokalori är tusen sådana, 4 184 joule, alltså 4,184 kilojoule. På en livsmedelsförpackning står det ofta kcal och kJ bredvid varandra, och ordet kalori betyder där nästan alltid kilokalori. Hundra kcal är 418,4 kJ. Tvåtusen kcal, en vanlig dagssiffra i äldre texter, är 8 368 kJ."),
      p("Att lägga in 100 i fältet för den lilla kalorin när paketet säger 100 kcal gör energin tusen gånger för liten. Skriv 100 000 cal eller, enklare, använd omvandlaren från kilokalori till kilojoule. 1 kcal × 4,184 = 4,184 kJ. Faktorn är exakt i den definition sajten valt. Äldre kalorier finns, med andra decimaler. De hör inte hemma här."),
      p("Kilojoule och kilokalori är energi. Effekt är hur fort energin används. En kilowattimme är 3,6 megajoule och hör hemma i en annan guide. Att säga att en måltid på 500 kcal är en halv kilowattimme är en annan uträkning, 500 × 4,184 = 2 092 kJ, delat med 3 600 är 0,581 kWh. Den säger något om el, inte om hur kroppen tar upp maten."),
      h2("Exempel"),
      p("En yoghurt säger 150 kcal. 150 × 4,184 = 627,6 kJ. Står det 628 kJ på raden under är avrundningen en joule, inte ett annat livsmedel."),
      p("En löprunda som en klocka kallar 400 kcal är 1 673,6 kJ. Klockan har gissat från puls och vikt. Omvandlingen är exakt. Gissningen är det inte."),
      p("Ett datablad säger 250 kJ per portion och du vill jämföra med en bok i kcal. 250 / 4,184 = 59,75 kcal. Att säga 60 kcal är ärligt. Att säga 250 kcal vore att glömma tusen."),
      table("kcal och kJ", ["kcal", "kJ"], [["1", "4,184"], ["100", "418,4"], ["250", "1 046"], ["500", "2 092"], ["2 000", "8 368"]]),
      h2("Fel"),
      ul(["Att ta 4,2 och tappa 0,016 kJ per kcal. På 2 000 kcal är det 32 kJ.", "Att läsa cal på paketet som den lilla kalorin.", "Att blanda kWh rakt av utan att gå via 3,6 MJ.", "Att tro att omvandlingen säger hur mycket kroppen tar upp."]),
      p("Använd 4,184 när du jämför två förpackningar. Avrunda till hela kilojoule på hyllan och behåll en decimal bara om två produkter ligger tätt. Energin i talet är inte nyttan i magen.")
    ]),
    en: doc("kcal-to-kj", "How many kilojoules are in a kilocalorie?", "One kilocalorie is 4.184 kilojoules. 2,000 kcal is 8,368 kJ.", [
      h2("The packet means the large calorie"),
      p("The small calorie is 4.184 joules. That is the thermochemical calorie the converter uses. A kilocalorie is a thousand of them, 4,184 joules, or 4.184 kilojoules. On a food packet the letters kcal and kJ often sit side by side, and the word calorie there almost always means kilocalorie. One hundred kcal is 418.4 kJ. Two thousand kcal, a round daily figure in older writing, is 8,368 kJ."),
      p("Typing 100 into the small-calorie field when the packet says 100 kcal makes the energy a thousand times too small. Enter 100,000 cal or, more simply, convert kilocalories to kilojoules. 1 kcal × 4.184 = 4.184 kJ. The factor is exact for the definition this site chose. Older calories exist, with other decimals. They do not belong here."),
      p("Kilojoules and kilocalories are energy. Power is how fast that energy is used. A kilowatt-hour is 3.6 megajoules and has another guide. Saying a 500 kcal meal is half a kilowatt-hour is a further sum: 500 × 4.184 = 2,092 kJ, divided by 3,600 is 0.581 kWh. It says something about electricity, not about what the body keeps."),
      h2("Examples"),
      p("A yoghurt says 150 kcal. 150 × 4.184 = 627.6 kJ. If the line below says 628 kJ, the rounding is one joule, not a different food."),
      p("A run that a watch calls 400 kcal is 1,673.6 kJ. The watch guessed from pulse and weight. The conversion is exact. The guess is not."),
      p("A data sheet says 250 kJ per serving and you want to compare it with a book in kcal. 250 / 4.184 = 59.75 kcal. Saying 60 kcal is fair. Saying 250 kcal would be forgetting the thousand."),
      table("kcal and kJ", ["kcal", "kJ"], [["1", "4.184"], ["100", "418.4"], ["250", "1,046"], ["500", "2,092"], ["2,000", "8,368"]]),
      h2("Mistakes"),
      ul(["Using 4.2 and dropping 0.016 kJ per kcal. On 2,000 kcal that is 32 kJ.", "Reading cal on the packet as the small calorie.", "Mixing in kWh without going through 3.6 MJ.", "Thinking the conversion says what the body absorbs."]),
      p("Use 4.184 when you compare two packets. Round to whole kilojoules on the shelf and keep a decimal only when two products sit close. The energy in the number is not the benefit in the meal.")
    ])
  },
  {
    id: "floz-ml",
    links: [{ from: "floz_us", to: "ml" }],
    sv: doc("fluid-ounce-till-ml", "Hur många ml är en fluid ounce?", "En amerikansk fluid ounce är 29,5735 ml. Åtta är en cup, 236,6 ml.", [
      h2("Volym, inte vikt"),
      p("Fluid ounce förkortas fl oz och mäter volym. Den amerikanska är 1/128 av en amerikansk gallon. Gallonen är 3,785411784 liter, så fluid ounce är 29,5735295625 ml. Åtta är 236,588 ml, exakt en amerikansk cup. Sexton är en pint i det amerikanska systemet, 473,176 ml. Viktunsen är 28,3495 gram och ska inte användas här."),
      p("Vatten väger ungefär ett gram per milliliter, så 29,57 ml vatten är ungefär 29,6 gram, nära viktunsen. Mjölk, olja och sirap väger annorlunda i samma streck. En flaska som säger 12 fl oz läsk är 354,9 ml. En svensk burk på 330 ml är mindre. Att jämföra pris per burk utan att räkna om volymen gynnar fel vara."),
      p("Den brittiska fluid ounce är något mindre, omkring 28,41 ml, och ingår inte som eget fält på den här sidan. Ser du imperial fl oz i en äldre bok, räkna inte med 29,57. Skillnaden är en milliliter per uns och blir en matsked på en pint."),
      h2("Exempel"),
      p("En sås säger 4 fl oz grädde. Det är 118,3 ml, en halv cup. En deciliter är 100 ml, så du behöver 1 dl plus 18 ml. Att hälla 1 dl och stanna är 15 procent för lite."),
      p("En flaska hostmedicin säger 8 fl oz. Det är 236,6 ml. Räcker den i tio dagar om dosen är 10 ml två gånger om dagen, 20 ml, blir det 11 dagar med lite kvar. Räkna milliliter, inte antal klunkar."),
      p("Ett kaffe säger 12 fl oz. Det är 355 ml. En svensk mugg på 2 dl är 200 ml. Den amerikanska muggen är större även när båda kallas kopp."),
      table("US fluid ounce", ["fl oz", "ml"], [["1", "29,57"], ["4", "118,3"], ["8", "236,6"], ["12", "354,9"], ["16", "473,2"]]),
      h2("Fel"),
      ul(["Att ta 30 ml och summera många uns.", "Att ta viktunsen 28,35 g för vätska som inte är vatten.", "Att kalla 8 fl oz för 16. Sexton är en pint, åtta är en cup.", "Att använda brittisk fluid ounce med den amerikanska faktorn."]),
      p("Läs fl eller fluid innan du väljer sida. Utan de bokstäverna på en ost är det vikt. Med dem på en flaska är det milliliter. Räkna om till ml en gång och mät där.")
    ]),
    en: doc("fluid-ounce-to-ml", "How many millilitres are in a fluid ounce?", "A US fluid ounce is 29.5735 ml. Eight are a cup, 236.6 ml.", [
      h2("Volume, not weight"),
      p("Fluid ounce, written fl oz, measures volume. The US one is 1/128 of a US gallon. The gallon is 3.785411784 litres, so the fluid ounce is 29.5735295625 ml. Eight are 236.588 ml, exactly one US cup. Sixteen are a US pint, 473.176 ml. The weight ounce is 28.3495 grams and does not belong on this page."),
      p("Water weighs about a gram per millilitre, so 29.57 ml of water is about 29.6 grams, near the weight ounce. Milk, oil and syrup weigh something else at the same line. A bottle that says 12 fl oz of soda is 354.9 ml. A 330 ml can is smaller. Comparing price per can without converting the volume favours the wrong product."),
      p("The imperial fluid ounce is a little smaller, about 28.41 ml, and it is not its own field on this page. If an older book says imperial fl oz, do not use 29.57. The gap is about a millilitre per ounce and becomes a spoonful over a pint."),
      h2("Examples"),
      p("A sauce says 4 fl oz of cream. That is 118.3 ml, half a cup. A decilitre is 100 ml, so you need 1 dl plus 18 ml. Stopping at 1 dl is about 15 percent short."),
      p("A bottle of cough syrup says 8 fl oz. That is 236.6 ml. If the dose is 10 ml twice a day, 20 ml, the bottle lasts about eleven days with a little left. Count millilitres, not swallows."),
      p("A coffee says 12 fl oz. That is 355 ml. A 2 dl mug is 200 ml. The American mug is larger even when both are called a cup."),
      table("US fluid ounces", ["fl oz", "ml"], [["1", "29.57"], ["4", "118.3"], ["8", "236.6"], ["12", "354.9"], ["16", "473.2"]]),
      h2("Mistakes"),
      ul(["Using 30 ml and adding many ounces.", "Using the 28.35 g weight ounce for a liquid that is not water.", "Calling 8 fl oz sixteen. Sixteen is a pint. Eight is a cup.", "Using the US factor on an imperial fluid ounce."]),
      p("Read fl or fluid before you pick a page. Without those letters on a cheese it is weight. With them on a bottle it is millilitres. Convert to ml once and measure there.")
    ])
  },
  {
    id: "stone-kg",
    links: [{ from: "kg", to: "st" }],
    sv: doc("stone-till-kg", "Hur många kilo är en stone?", "En stone är 14 pund, 6,35029318 kg. Tio stone är 63,50 kg.", [
      h2("Kroppsvikt i Storbritannien"),
      p("En stone är 14 avoirdupois-pund. Pundet är 0,45359237 kg, så stenen är 6,35029318 kg. Det är ett brittiskt sätt att säga kroppsvikt, inte ett mått för post eller mjöl. Tio stone är 63,5029 kg. Elva stone är 69,8532 kg. Tolv stone är 76,2035 kg. En person på 70 kg är 11,02 stone, alltså 11 stone och ett litet pund, inte 11 stone jämnt."),
      p("Vågen säger ofta 11 stone 6 pounds. Stenen och punden måste räknas var för sig. 11 × 6,35029318 = 69,853 kg. Sex pund är 6 × 0,45359237 = 2,722 kg. Summan är 72,57 kg. Lägger du 6 i stone-fältet har du räknat 6 stone, 38 kg, och personen har försvunnit."),
      p("Sverige använder kilo. Stone dyker upp i brittiska tidningar, i äldre journaler och i en del appar som inte är omställda. Översätt till kilo en gång och spara kilona. Att tänka i stone utan att bo där är ett sätt att tappa en viktklass."),
      h2("Exempel"),
      p("Någon säger 10 stone. Det är 63,5 kg. En kompis på 70 kg är tyngre med 6,5 kg, ungefär en stone till. Att säga att de väger ungefär lika är fel med en jacka och en ryggsäck."),
      p("En text säger 15 stone. 15 × 6,35029318 = 95,25 kg. Det är inte 100 kg och inte 90. Avrunda till en decimal för en person, 95,3 kg, och behåll mer om det är en journal."),
      p("Du väger 82 kg och vill svara en brittisk släkting. 82 / 6,35029318 = 12,913 stone. Det är 12 stone och 0,913 × 14 = 12,8 pund, alltså 12 stone 13 pounds om man avrundar punden. Säg hellre 12 stone 13 lb än 13 stone."),
      table("Stone och kilogram", ["Stone", "kg"], [["1", "6,350"], ["8", "50,80"], ["10", "63,50"], ["11", "69,85"], ["14", "88,90"]]),
      h2("Fel"),
      ul(["Att ta 6 kg per stone. Faktorn är 6,350.", "Att lägga lösa pund i stone-fältet.", "Att använda stone för bagage. Där står pund eller kilo.", "Att glömma att 14 pund är stenen, inte 10 eller 16."]),
      p("Räkna stenarna, lägg till punden i kilogram, och avrunda sist. För ett samtal räcker en decimal. För en journal, behåll hectot. Stone är kroppsvikt i ett land, inte ett internationellt köksmått.")
    ]),
    en: doc("stone-to-kg", "How many kilograms are in a stone?", "A stone is 14 pounds, 6.35029318 kg. Ten stone are 63.50 kg.", [
      h2("Body weight in Britain"),
      p("A stone is 14 avoirdupois pounds. The pound is 0.45359237 kg, so the stone is 6.35029318 kg. It is a British way to state body weight, not a measure for post or flour. Ten stone are 63.5029 kg. Eleven stone are 69.8532 kg. Twelve stone are 76.2035 kg. A person of 70 kg is 11.02 stone, which is 11 stone and a small leftover pound, not 11 stone exactly."),
      p("The scale often says 11 stone 6 pounds. The stone and the pounds have to be converted apart. 11 × 6.35029318 = 69.853 kg. Six pounds are 6 × 0.45359237 = 2.722 kg. The sum is 72.57 kg. Putting 6 into the stone field counts 6 stone, 38 kg, and the person disappears."),
      p("Metric countries use kilograms. Stone shows up in British papers, in older notes and in apps that have not been switched. Convert to kilograms once and keep the kilograms. Thinking in stone without living there is a way to lose a weight class."),
      h2("Examples"),
      p("Someone says 10 stone. That is 63.5 kg. A friend at 70 kg is heavier by 6.5 kg, about one more stone. Saying they weigh about the same is wrong by a coat and a bag."),
      p("A text says 15 stone. 15 × 6.35029318 = 95.25 kg. That is not 100 kg and not 90. Round to one decimal for a person, 95.3 kg, and keep more if it is a medical note."),
      p("You weigh 82 kg and want to answer a British relative. 82 / 6.35029318 = 12.913 stone. That is 12 stone and 0.913 × 14 = 12.8 pounds, so about 12 stone 13 lb if the pounds are rounded. Say 12 stone 13 lb rather than 13 stone."),
      table("Stone and kilograms", ["Stone", "kg"], [["1", "6.350"], ["8", "50.80"], ["10", "63.50"], ["11", "69.85"], ["14", "88.90"]]),
      h2("Mistakes"),
      ul(["Using 6 kg per stone. The factor is 6.350.", "Putting leftover pounds into the stone field.", "Using stone for baggage. That is quoted in pounds or kilograms.", "Forgetting that a stone is 14 pounds, not 10 or 16."]),
      p("Count the stone, add the pounds in kilograms, and round at the end. For a conversation one decimal is enough. For a note, keep the hectogram. Stone is body weight in one country, not an international kitchen measure.")
    ])
  },
  {
    id: "c-k",
    links: [{ from: "C", to: "K" }],
    sv: doc("celsius-till-kelvin", "Hur räknar man Celsius till kelvin?", "Lägg till 273,15. 0 °C är 273,15 K och 100 °C är 373,15 K.", [
      h2("Samma steg, annan nolla"),
      p("Kelvin och Celsius har samma avstånd mellan strecken. En kelvin upp är en celsiusgrad upp. Skillnaden är nollpunkten. Celsius sätter 0 vid vattnets fryspunkt. Kelvin sätter 0 vid absoluta nollpunkten, 273,15 grader under det. Därför är omvandlingen en addition, inte en multiplikation. 0 °C är 273,15 K. 20 °C är 293,15 K. 100 °C är 373,15 K. −273,15 °C är 0 K, och lägre än så finns inte på skalan."),
      p("Skriv kelvin utan gradtecken. Det heter 293 K, inte 293 grader kelvin. Att bara stryka gradtecknet från ett celsiustal och kalla det kelvin är fel med 273 grader. Ett rum på 20 blir då 20 K, kallare än flytande kväve, i stället för 293 K."),
      p("I ett kök eller ett vädertelegram stannar du i Celsius. Kelvin hör hemma i fysik, datablad och en del standarder. Formeln vet inte vilket sammanhang talet kom ifrån. Den lägger bara till 273,15."),
      h2("Exempel"),
      p("Ett laboratorium säger 298,15 K. Dra bort 273,15 och få 25,00 °C. Säger de 298 K utan decimalerna är det 24,85 °C. De 0,15 är en tiondel och spelar roll om receptet i labbet är kinkigt."),
      p("Kroppstemperatur 37 °C är 310,15 K. 310 K är 36,85 °C. Avrundar du bort ,15 har du sänkt febern på pappret utan att patienten märkt det."),
      p("En frys på −18 °C är 255,15 K. Att säga 255 K är nära. Att säga 18 K är en frys som inte finns, kallare än allt du har i köket."),
      table("Celsius och kelvin", ["°C", "K"], [["−18", "255,15"], ["0", "273,15"], ["20", "293,15"], ["25", "298,15"], ["37", "310,15"], ["100", "373,15"]]),
      h2("Fel"),
      ul(["Att multiplicera. Steget är redan detsamma.", "Att glömma ,15. 273 är 0,15 grader fel.", "Att skriva grader kelvin.", "Att blanda in Fahrenheit. Den skalan har en egen formel."]),
      p("Lägg till 273,15 en gång. Behåll decimalen om du ska träffa en celsiusgrad exakt. I en lärobok där svaret är 300 K räcker heltalet, och då står det 26,85 °C om någon frågar tillbaka.")
    ]),
    en: doc("celsius-to-kelvin", "How do you convert Celsius to kelvin?", "Add 273.15. 0 °C is 273.15 K and 100 °C is 373.15 K.", [
      h2("The same step, a different zero"),
      p("Kelvin and Celsius use the same distance between marks. One kelvin up is one degree Celsius up. The difference is the zero. Celsius puts 0 at the freezing point of water. Kelvin puts 0 at absolute zero, 273.15 degrees below that. The conversion is therefore an addition, not a multiplication. 0 °C is 273.15 K. 20 °C is 293.15 K. 100 °C is 373.15 K. −273.15 °C is 0 K, and the scale does not go lower."),
      p("Write kelvin without a degree sign. It is 293 K, not 293 degrees kelvin. Striking the degree sign off a Celsius number and calling it kelvin is wrong by 273 degrees. A room at 20 becomes 20 K, colder than liquid nitrogen, instead of 293 K."),
      p("In a kitchen or a weather report, stay in Celsius. Kelvin belongs in physics, data sheets and some standards. The formula does not know the context. It only adds 273.15."),
      h2("Examples"),
      p("A lab says 298.15 K. Subtract 273.15 and get 25.00 °C. If they say 298 K without the decimals it is 24.85 °C. The 0.15 is a tenth of a degree and matters when the lab recipe is fussy."),
      p("A body temperature of 37 °C is 310.15 K. 310 K is 36.85 °C. Dropping the .15 lowers the fever on paper without the person noticing."),
      p("A freezer at −18 °C is 255.15 K. Saying 255 K is close. Saying 18 K is a freezer that does not exist, colder than anything in the kitchen."),
      table("Celsius and kelvin", ["°C", "K"], [["−18", "255.15"], ["0", "273.15"], ["20", "293.15"], ["25", "298.15"], ["37", "310.15"], ["100", "373.15"]]),
      h2("Mistakes"),
      ul(["Multiplying. The step is already the same.", "Forgetting .15. 273 is 0.15 degrees off.", "Writing degrees kelvin.", "Mixing in Fahrenheit. That scale has its own formula."]),
      p("Add 273.15 once. Keep the decimal if you need to hit a Celsius degree exactly. In a textbook where the answer is 300 K the integer is enough, and the way back is 26.85 °C if someone asks.")
    ])
  },
  {
    id: "kwh-mj",
    links: [{ from: "kWh", to: "MJ" }],
    sv: doc("kwh-till-mj", "Hur många megajoule är en kilowattimme?", "En kilowattimme är exakt 3,6 megajoule. Tio kWh är 36 MJ.", [
      h2("Energi, inte effekt"),
      p("En watt är en joule per sekund. En kilowatt är tusen joule per sekund. Låter den gå en timme, 3 600 sekunder, har den levererat 3 600 000 joule, alltså 3,6 megajoule. Därför är en kilowattimme exakt 3,6 MJ. Tio kWh är 36 MJ. En halv kWh är 1,8 MJ. Faktorn är inte en avrundning. Den följer av att timmen har 3 600 sekunder."),
      p("Elräkningen står i kilowattimmar. En fysikbok står ofta i joule. En ugn på 2 kW som är på i en timme har använt 2 kWh, 7,2 MJ. Samma ugn på i en halvtimme har använt 1 kWh. Effekten, kilowatten, säger hur fort. Energin, kilowattimmen, säger hur mycket. Byt inte ord och tro att talet följer med."),
      p("Verkningsgrad ingår inte. 1 kWh in i en motor är inte 1 kWh arbete ut. Omvandlaren byter enhet på den energi du redan har räknat fram. Den säger inte vad som blev värme på vägen."),
      h2("Exempel"),
      p("En elbil som dragit 15 kWh på en tur har använt 54 MJ. 15 × 3,6 = 54 exakt. En bensinbil som förbrukat energi i megajoule kan jämföras först efter den multiplikationen, och då fortfarande utan att blanda in motorns förluster."),
      p("En dusch som en mätare kallar 2,5 kWh är 9 MJ. Om varmvattnet beskrivs som 8 MJ i en rapport är duschen lite större, 2,22 kWh. Skillnaden är en kort dusch, inte ett annat hus."),
      p("Ett batteri på 50 Wh är 0,05 kWh och 0,18 MJ. Wattimmen är en tusendel av kilowattimmen. Glömmer du de tre nollorna blir powerbanken ett element."),
      table("kWh och MJ", ["kWh", "MJ"], [["0,5", "1,8"], ["1", "3,6"], ["2", "7,2"], ["10", "36"], ["15", "54"]]),
      h2("Fel"),
      ul(["Att ta 3,5 eller 4. Det är 3,6 exakt.", "Att kalla kilowatt för kilowattimme.", "Att lägga in amperetimmar. De blir energi först när spänningen är med.", "Att tro att 1 kWh ut är 1 kWh nyttigt arbete."]),
      p("Gångra med 3,6 när du går från kWh till MJ och dela med 3,6 åt andra hållet. Skriv effekten och tiden bredvid om någon kan tro att kilowatten redan var energin.")
    ]),
    en: doc("kwh-to-mj", "How many megajoules are in a kilowatt-hour?", "One kilowatt-hour is exactly 3.6 megajoules. Ten kWh are 36 MJ.", [
      h2("Energy, not power"),
      p("A watt is one joule per second. A kilowatt is a thousand joules per second. Leave it running for an hour, 3,600 seconds, and it has delivered 3,600,000 joules, which is 3.6 megajoules. A kilowatt-hour is therefore exactly 3.6 MJ. Ten kWh are 36 MJ. Half a kWh is 1.8 MJ. The factor is not a rounding. It follows from the hour having 3,600 seconds."),
      p("The electricity bill is in kilowatt-hours. A physics book often uses joules. An oven at 2 kW left on for an hour has used 2 kWh, 7.2 MJ. The same oven on for half an hour has used 1 kWh. The power, the kilowatt, says how fast. The energy, the kilowatt-hour, says how much. Do not swap the words and expect the number to come along."),
      p("Efficiency is not included. 1 kWh into a motor is not 1 kWh of work out. The converter changes the unit of energy you already have. It does not say what became heat on the way."),
      h2("Examples"),
      p("An electric car that used 15 kWh on a trip has used 54 MJ. 15 × 3.6 = 54 exactly. A petrol car whose energy is quoted in megajoules can be compared only after that multiplication, and still without mixing in the engine's losses."),
      p("A shower that a meter calls 2.5 kWh is 9 MJ. If a report describes the hot water as 8 MJ, the shower is a little smaller, 2.22 kWh. The gap is a short shower, not a different house."),
      p("A battery of 50 Wh is 0.05 kWh and 0.18 MJ. The watt-hour is a thousandth of a kilowatt-hour. Drop the three zeros and the power bank becomes a heater."),
      table("kWh and MJ", ["kWh", "MJ"], [["0.5", "1.8"], ["1", "3.6"], ["2", "7.2"], ["10", "36"], ["15", "54"]]),
      h2("Mistakes"),
      ul(["Using 3.5 or 4. It is 3.6 exactly.", "Calling a kilowatt a kilowatt-hour.", "Entering ampere-hours. They become energy only when the voltage is included.", "Thinking 1 kWh out is 1 kWh of useful work."]),
      p("Multiply by 3.6 from kWh to MJ and divide by 3.6 the other way. Write the power and the time beside the figure if someone might think the kilowatt was already the energy.")
    ])
  },
  {
    id: "gb-gib",
    links: [{ from: "GB", to: "GiB" }],
    sv: doc("gb-till-gib", "Varför är disken mindre än kartongen?", "1 GB är 0,931322575 GiB. 1 GiB är 1,073741824 GB. Skillnaden är basen 1 000 mot 1 024.", [
      h2("Tusen eller 1 024"),
      p("En gigabyte i den här omvandlaren är 1 000 000 000 byte, tusen upphöjt till tre. En gibibyte är 1 024 × 1 024 × 1 024 byte, 1 073 741 824 byte. Delar man gigabyten med det talet får man 0,9313225746 gibibyte. En gibibyte är alltså 1,073741824 gigabyte. En disk som säljs som 1 TB, tusen gigabyte, visas i en dator som räknar tebibyte som ungefär 931 GiB. De saknade gigabytena är inte borta. De är en annan räkning."),
      p("Butiken använder nästan alltid tusen, för det är SI-prefixet och det ger ett större tal på kartongen. Operativsystem har ofta räknat i 1 024 och skrivit GB ändå. ConvSpark skiljer GB och GiB åt. 256 GB är 238,4 GiB. 512 GB är 476,8 GiB. 500 GB är 465,7 GiB. Skillnaden är omkring 6,9 procent, samma åt båda håll i den meningen att 1 024/1 000 är 1,024 och tre sådana steg blir 1,0737."),
      p("Megabit är ett tredje ord. En byte är 8 bit, så en hastighet i megabit per sekund är inte en filstorlek i megabyte. Den här guiden handlar om hur mycket som får plats, inte om hur fort det laddas. Blanda inte Mbit med MB och inte MB med MiB."),
      h2("Exempel"),
      p("Kartongen säger 1 TB. I GiB är det 931,3. Finder eller Utforskaren kan visa 931 GB och mena det binära talet. Filerna du redan har, mätta i GiB, ska bytas till samma enhet innan du ser om de får plats."),
      p("En film är 8 GiB. I den decimala räkningen är det 8,59 GB. Tio sådana filmer är 85,9 GB, inte 80. På en disk märkt 128 GB, 119,2 GiB, får det plats 14 sådana filmer och en stump, inte 16."),
      p("Ett minne sagt som 16 GB RAM är ofta 16 GiB i praktiken, för RAM räknas i tvåpotenser. En SSD märkt 16 GB är oftare 16 000 000 000 byte. Läs om det står GB eller GiB, och lita inte på att branschen är konsekvent."),
      table("GB och GiB", ["GB (tusen)", "GiB"], [["16", "14,90"], ["128", "119,2"], ["256", "238,4"], ["512", "476,8"], ["1 000", "931,3"]]),
      h2("Fel"),
      ul(["Att kräva de saknade procenten som en trasig disk.", "Att ta 1 024 bara ett steg. Tre steg ger 1,0737, inte 1,024.", "Att blanda megabit och megabyte.", "Att lägga ihop GiB-filer och GB-filer utan att byta enhet."]),
      p("Skriv enheten när du jämför kartong och skärm. Sju procent är verkliga, men de är två sätt att räkna, inte en försvunnen del av disken. Omvandlaren byter talet. Den formaterar inte om hårddisken.")
    ]),
    en: doc("gb-to-gib", "Why is the drive smaller than the box?", "1 GB is 0.931322575 GiB. 1 GiB is 1.073741824 GB. The gap is base 1,000 against base 1,024.", [
      h2("Thousands or 1,024"),
      p("A gigabyte in this converter is 1,000,000,000 bytes, a thousand cubed. A gibibyte is 1,024 × 1,024 × 1,024 bytes, 1,073,741,824 bytes. Divide the gigabyte by that and you get 0.9313225746 gibibytes. A gibibyte is therefore 1.073741824 gigabytes. A drive sold as 1 TB, a thousand gigabytes, shows up on a computer that counts tebibytes as about 931 GiB. The missing gigabytes are not gone. They are a different count."),
      p("The shop almost always uses thousands, because that is the SI prefix and it prints a larger number on the box. Operating systems have often counted in 1,024 and written GB anyway. ConvSpark keeps GB and GiB apart. 256 GB is 238.4 GiB. 512 GB is 476.8 GiB. 500 GB is 465.7 GiB. The gap is about 6.9 percent. 1,024/1,000 is 1.024, and three such steps make 1.0737."),
      p("Megabit is a third word. A byte is 8 bits, so a speed in megabits per second is not a file size in megabytes. This guide is about how much fits, not about how fast it downloads. Do not mix Mbit with MB, or MB with MiB."),
      h2("Examples"),
      p("The box says 1 TB. In GiB that is 931.3. Finder or Explorer may show 931 GB and mean the binary figure. Files you already have, measured in GiB, should be converted into the same unit before you decide they fit."),
      p("A film is 8 GiB. In decimal counting that is 8.59 GB. Ten such films are 85.9 GB, not 80. On a drive marked 128 GB, 119.2 GiB, you can store 14 such films and a stump, not 16."),
      p("Memory sold as 16 GB of RAM is often 16 GiB in practice, because RAM is counted in powers of two. An SSD marked 16 GB is more often 16,000,000,000 bytes. Read whether it says GB or GiB, and do not trust the industry to be consistent."),
      table("GB and GiB", ["GB (thousands)", "GiB"], [["16", "14.90"], ["128", "119.2"], ["256", "238.4"], ["512", "476.8"], ["1,000", "931.3"]]),
      h2("Mistakes"),
      ul(["Demanding the missing percent as a broken drive.", "Applying 1,024 only once. Three steps make 1.0737, not 1.024.", "Mixing megabits and megabytes.", "Adding GiB files and GB files without changing unit."]),
      p("Write the unit when you compare the box and the screen. Seven percent is real, but it is two ways of counting, not a missing slice of the drive. The converter changes the number. It does not reformat the disk.")
    ])
  }
];

