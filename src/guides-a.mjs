import { doc, h2, p, table, ul } from "./guide-shape.mjs";

export const GUIDES_A = [
  {
    id: "cup-dl",
    links: [{ from: "cup_us", to: "ml" }, { from: "cup_m", to: "ml" }],
    sv: doc(
      "cup-till-dl",
      "Hur mycket är en cup i dl?",
      "En amerikansk cup är 2,365882 dl. En metrisk kopp är 2,5 dl. Så räknar du utan att blanda ihop dem.",
      [
        h2("Två koppar som inte är samma"),
        p("En svensk receptbok mäter nästan alltid i deciliter. En amerikansk mäter i cups. Frågan hur mycket en cup är i dl har därför två riktiga svar, och det är blandningen av dem som gör att en kaka blir torr eller en smet för lös. ConvSpark använder den cup som följer av den amerikanska gallonen, inte en avrundad köksregel och inte den kopp som står i ett europeiskt måttset."),
        p("En amerikansk gallon är 3,785411784 liter. Cupen är en sextondel av den gallonen. 3,785411784 liter delat med 16 är 0,2365882365 liter, alltså 236,5882365 milliliter. En deciliter är 100 milliliter, så samma cup är 2,365882365 dl. Det talet avrundas ofta till 2,37 dl eller till 2,4 dl. Avrundningen är läsning. Faktorn i omvandlaren är den exakta."),
        p("Den metriska koppen på sajten är 250 milliliter, alltså exakt 2,5 dl. Den är en kvarts liter och en fjärdedels decimeter i kubik. Två sådana koppar är 5 dl. Tre är 7,5 dl. Den amerikanska cupen är mindre: två cups är 473,176473 ml, eller 4,731765 dl, inte 5 dl. Skillnaden på en enda kopp är 13,4 ml. På tre koppar sockerlag är den ungefär 40 ml, nog för att märkas."),
        p("Det finns ytterligare en siffra som dyker upp i näringsvärdestexter från USA. Food and Drug Administration använder en cup på 240 ml, alltså 2,4 dl, när energiinnehåll räknas per portion. Den är en märkningsenhet, inte den sextondels gallon som bakböcker och den här omvandlaren använder. 240 och 236,6 ligger nära varandra. De är ändå inte samma definition, och ingen av dem är 250."),
        h2("Så räknar du för hand"),
        p("Har receptet cups och du vill ha deciliter, gångra antalet cups med 2,365882365. En halv amerikansk cup är 1,182941 dl. En tredjedels cup är 0,788627 dl. En kvarts cup är 0,591471 dl. Vill du bara ha ett överslag i huvudet kan du ta 2,4 dl per cup och sedan lägga till en knapp tesked om det är en vätska som måste vara exakt. För mjöl är volymen ändå ett sämre mått än vikten, så överslaget duger ofta."),
        p("Går du åt andra hållet, från ett svenskt recept till cups, dela deciliterna med 2,365882365. 5 dl är 2,113 cups, inte 2 cups. 2,5 dl är 1,057 cups, alltså nästan en metrisk kopp men lite mer än en amerikansk. 1 dl är 0,423 cups. Skriver du om ett recept till en amerikansk vän och byter 1 dl mot en halv cup har du gett dem 18 procent för mycket."),
        table("Amerikansk cup och metrisk kopp i deciliter", ["Mått", "Milliliter", "Deciliter"], [
          ["1/4 US cup", "59,147", "0,591"],
          ["1/2 US cup", "118,294", "1,183"],
          ["1 US cup", "236,588", "2,366"],
          ["2 US cups", "473,176", "4,732"],
          ["1 metrisk kopp", "250", "2,5"],
          ["2 metriska koppar", "500", "5"]
        ]),
        h2("Tre exempel"),
        p("Ett pannkaksrecept säger 2 cups mjölk. Det är 4,732 dl, inte 5 dl. Häller du upp en halv liter har du lagt i 27 ml extra, ungefär två matskedar. Smaken märks kanske inte. Konsistensen på en tunn pannkaka gör det."),
        p("En browniesmet säger 1 3/4 cups socker. Det är 1,75 × 2,365882 = 4,140 dl. En metrisk läsning som tar 1,75 × 2,5 ger 4,375 dl. Skillnaden är 23 ml socker. I en liten form blir kakan märkbart sötare om du tar den större koppen."),
        p("En sås säger 3/4 cup grädde och du bara har ett decilitermått. 0,75 × 2,365882 = 1,774 dl. Fyll 1 dl, sedan 7 dl-strecket på ett mindre mått om du har ett, eller 77 ml i en spruta. Att säga ungefär 2 dl är 12 procent för mycket grädde."),
        h2("Vanliga fel"),
        ul([
          "Att ta 2,5 dl för en amerikansk cup. Det är den metriska koppen, 13 ml för stor.",
          "Att väga en cup. En cup socker och en cup mjöl har inte samma massa. Omvandlaren ger volym.",
          "Att blanda US cup med fluid ounces i huvudet och glömma att det går 8 fluid ounces på cupen, inte 16. Sexton är viktunsen.",
          "Att använda en kaffekopp från skåpet. Den rymmer ofta 1,5 till 2,5 dl och är inte en cup."
        ]),
        p("När receptet kommer från USA, Kanada i äldre böcker, eller en blogg som skriver cups utan att säga metric, använd 2,365882 dl. När receptet säger metric cup, cup (250 ml) eller är australiskt i modern tappning, använd 2,5 dl och kontrollera att boken verkligen menar det. Osäkerhet löser du genom att väga nästa gång, inte genom att medelvärdesbilda de två kopparna.")
      ]
    ),
    en: doc(
      "cup-to-dl",
      "How many decilitres are in a cup?",
      "A US cup is 2.365882 dl. A metric cup is 2.5 dl. Here is how to tell them apart.",
      [
        h2("Two cups that are not the same size"),
        p("Decilitres are the everyday volume in Swedish and some other European recipes. Cups are the everyday volume in American recipes. Asking how many decilitres are in a cup has two honest answers, and mixing them up is why a batter turns out wet or a cake turns out dry. ConvSpark uses the cup that comes from the US gallon, not a rounded kitchen slogan and not the 250 ml cup in a European measuring set."),
        p("A US gallon is 3.785411784 litres. A US cup is one sixteenth of that gallon. Dividing 3.785411784 by 16 gives 0.2365882365 litres, or 236.5882365 millilitres. A decilitre is 100 millilitres, so the same cup is 2.365882365 dl. People often round that to 2.37 dl or even 2.4 dl. Rounding is for reading. The converter keeps the exact factor."),
        p("The metric cup on this site is 250 millilitres, exactly 2.5 dl. Two of them are 5 dl. Three are 7.5 dl. The US cup is smaller: two US cups are 473.176473 ml, or 4.731765 dl, not 5 dl. One cup of difference is about 13.4 ml. Three cups of syrup differ by about 40 ml, which is enough to see in a small pan."),
        p("Nutrition labels in the United States use yet another figure. The Food and Drug Administration counts a cup as 240 ml, or 2.4 dl, when it states amounts per serving. That is a labelling unit. It is not the sixteenth of a gallon that cookbooks and this converter use. 240 and 236.6 are close. They are not the same definition, and neither of them is 250."),
        h2("How to calculate it yourself"),
        p("If the recipe is in cups and you want decilitres, multiply the number of cups by 2.365882365. Half a US cup is 1.182941 dl. A third of a cup is 0.788627 dl. A quarter cup is 0.591471 dl. For a rough mental figure, 2.4 dl per cup is close, and you can add a scant teaspoon if the liquid has to be exact. For flour, volume is a worse measure than weight anyway, so the rough figure is often good enough."),
        p("Going the other way, from decilitres to cups, divide by 2.365882365. 5 dl is 2.113 US cups, not 2 cups. 2.5 dl is 1.057 US cups, almost a metric cup and a little more than a US cup. 1 dl is 0.423 US cups. If you rewrite a Swedish recipe for an American friend and replace 1 dl with half a cup, you have handed them about 18 percent too much."),
        table("US cup and metric cup in decilitres", ["Measure", "Millilitres", "Decilitres"], [
          ["1/4 US cup", "59.147", "0.591"],
          ["1/2 US cup", "118.294", "1.183"],
          ["1 US cup", "236.588", "2.366"],
          ["2 US cups", "473.176", "4.732"],
          ["1 metric cup", "250", "2.5"],
          ["2 metric cups", "500", "5"]
        ]),
        h2("Three examples"),
        p("A pancake recipe says 2 cups of milk. That is 4.732 dl, not 5 dl. Pouring a half litre adds 27 ml, about two tablespoons. The taste may survive. The thickness of a thin pancake may not."),
        p("A brownie batter says 1 3/4 cups of sugar. That is 1.75 × 2.365882 = 4.140 dl. Reading it as a metric cup, 1.75 × 2.5, gives 4.375 dl. The difference is 23 ml of sugar. In a small tin the cake is noticeably sweeter if you use the larger cup."),
        p("A sauce says 3/4 cup of cream and you only have a decilitre measure. 0.75 × 2.365882 = 1.774 dl. Fill 1 dl, then about 77 ml more. Calling it 2 dl is about 12 percent too much cream."),
        h2("Mistakes that show up in the bowl"),
        ul([
          "Using 2.5 dl for a US cup. That is the metric cup, about 13 ml too large.",
          "Weighing a cup. A cup of sugar and a cup of flour do not have the same mass. The converter returns volume.",
          "Counting 16 fluid ounces to the cup. A US cup is 8 fluid ounces. Sixteen is the weight ounce in a pound.",
          "Grabbing a coffee cup from the cupboard. Those often hold 1.5 to 2.5 dl and are not a cup in the recipe sense."
        ]),
        p("When the recipe is from the United States, or from an older Canadian book, or from a blog that writes cups without saying metric, use 2.365882 dl. When it says metric cup, cup (250 ml), or a modern Australian cup, use 2.5 dl and check that the book really means it. If you are unsure, weigh the ingredient next time instead of averaging the two cups.")
      ]
    )
  },
  {
    id: "oz-g",
    links: [{ from: "oz", to: "g" }],
    sv: doc(
      "uns-till-gram",
      "Hur många gram är en uns?",
      "En avoirdupois-uns är 28,349523125 gram. Så skiljer den sig från fluid ounce och från troy-uns.",
      [
        h2("Vilken uns receptet menar"),
        p("När ett paket ost, en påse nötter eller ett amerikanskt recept säger ounce utan tillägget fluid, är det nästan alltid vikt. ConvSpark räknar den unsen som en sextondel av avoirdupois-pundet. Pundet är 0,45359237 kg, så unsen är 0,45359237 delat med 16, vilket är 0,028349523125 kg, eller 28,349523125 gram. Det är inte 30 gram och inte 25 gram. Båda avrundningarna syns i köket och båda är fel om du ska träffa en vikt på förpackningen."),
        p("Fluid ounce är en annan enhet och ett annat problem. Den mäter volym. En amerikansk fluid ounce är 29,5735 ml. Den råkar ligga nära 28,35 gram vatten, eftersom vatten väger ungefär 1 gram per milliliter, men ost, smör och mjöl gör det inte. Ser du fl oz eller fluid ounce ska du inte använda den här vikttabellen. Ser du bara oz bredvid ett livsmedel som säljs i vikt, ska du det."),
        p("Troy-unsen, som används för guld och silver, är också en annan sak. Den är tyngre, omkring 31,1 gram, och ingår inte i omvandlaren. En smyckesbutik som säger ounce menar troy. En ostdisk som säger ounce menar avoirdupois. Blandar du dem har du räknat fel på guldet eller på smörgåsen, beroende på vilket håll misstaget går."),
        h2("Räkna utan att gissa 30"),
        p("Gångra antalet unser med 28,349523125. En uns är 28,35 g om du avrundar till två decimaler. Två är 56,70 g. Fyra är 113,40 g. Åtta är 226,80 g, ett halvt pund. Sexton är 453,59 g, hela pundet. Att säga 30 gram per uns ger 16 × 30 = 480 gram på ett pund, 26 gram för mycket. På en ostbit om 8 oz är felet 13 gram, en extra skiva."),
        p("Åt andra hållet, från gram till unser, dela med 28,349523125. 100 gram är 3,527 unser, inte 3,5 och inte 4. 250 gram är 8,818 unser. 500 gram är 17,637 unser, lite mer än ett pund. Ett hekto, som svenska förpackningar fortfarande säger, är 100 gram och alltså 3,527 oz."),
        table("Avoirdupois-uns i gram", ["Unser", "Gram, exakt", "Avrundat"], [
          ["1 oz", "28,349523125", "28,35 g"],
          ["2 oz", "56,69904625", "56,70 g"],
          ["4 oz", "113,3980925", "113,40 g"],
          ["8 oz", "226,796185", "226,80 g"],
          ["12 oz", "340,1942775", "340,19 g"],
          ["16 oz", "453,59237", "453,59 g"]
        ]),
        h2("Exempel från affären"),
        p("En påse cheddar säger 8 oz. Det är 226,8 gram. En svensk förpackning på 200 gram är lättare. En på 250 gram är tyngre. Jämför pris per hekto genom att räkna om först, annars vinner fel påse."),
        p("Ett recept säger 6 oz smör. Det är 170,1 gram. Ett svenskt paket smör är ofta 500 gram. 6 oz är ungefär en tredjedel av paketet plus en liten bit, inte halva paketet. Halva paketet är 250 gram, eller 8,8 oz."),
        p("En påse kyckling säger 1,5 lb, och du har redan lärt dig unsen. 1,5 pund är 24 unser, 680,4 gram. Du behöver inte gå via unsen, men om påsen är märkt 24 oz är det samma tal. Kontrollen är 24 × 28,3495 = 680,4."),
        h2("Fel som väger mer än de ser ut"),
        ul([
          "Att ta 25 eller 30 gram per uns. Faktorn är 28,3495.",
          "Att läsa fl oz som vikt. Det är milliliter.",
          "Att använda troy-uns på mat. Den är för ädelmetall.",
          "Att glömma att 16 oz är ett pund, och att pundet inte är ett halvt kilo. Det är 453,6 gram."
        ]),
        p("På en köksvåg i Sverige är gram det ärliga måttet. Unsen är till för att läsa en utländsk påse eller ett utländskt recept. Räkna om en gång, till hela gram, och väg sedan. Avrunda inte varje uns till 30 och gångra efteråt.")
      ]
    ),
    en: doc(
      "ounce-to-grams",
      "How many grams are in an ounce?",
      "An avoirdupois ounce is 28.349523125 grams. It is not a fluid ounce and not a troy ounce.",
      [
        h2("Which ounce the label means"),
        p("When a packet of cheese, a bag of nuts or an American recipe says ounce without the word fluid, it almost always means weight. ConvSpark treats that ounce as one sixteenth of the avoirdupois pound. The pound is 0.45359237 kg, so the ounce is 0.45359237 divided by 16, which is 0.028349523125 kg, or 28.349523125 grams. That is not 30 grams and not 25 grams. Both of those roundings show up in kitchens, and both miss a printed net weight."),
        p("A fluid ounce is a different unit and a different mistake. It measures volume. A US fluid ounce is 29.5735 ml. It happens to sit near 28.35 grams of water, because water is about a gram per millilitre, but cheese, butter and flour are not water. If the label says fl oz, do not use this weight table. If it says oz next to a food sold by weight, do."),
        p("The troy ounce, used for gold and silver, is a third unit. It is heavier, about 31.1 grams, and it is not in the converter. A jeweller who says ounce means troy. A deli counter who says ounce means avoirdupois. Mixing them misprices the gold or the sandwich, depending on which way the error runs."),
        h2("Multiply, do not guess 30"),
        p("Multiply the number of ounces by 28.349523125. One ounce is 28.35 g if you keep two decimals. Two are 56.70 g. Four are 113.40 g. Eight are 226.80 g, half a pound. Sixteen are 453.59 g, the whole pound. Saying 30 grams per ounce makes 16 × 30 = 480 grams to the pound, 26 grams too heavy. On an 8 oz piece of cheese the error is about 13 grams, an extra slice."),
        p("The other way, from grams to ounces, divide by 28.349523125. 100 grams is 3.527 ounces, not 3.5 and not 4. 250 grams is 8.818 ounces. 500 grams is 17.637 ounces, a little over a pound. A Swedish hekto, still printed on some packets, is 100 grams and therefore 3.527 oz."),
        table("Avoirdupois ounces in grams", ["Ounces", "Grams, exact", "Rounded"], [
          ["1 oz", "28.349523125", "28.35 g"],
          ["2 oz", "56.69904625", "56.70 g"],
          ["4 oz", "113.3980925", "113.40 g"],
          ["8 oz", "226.796185", "226.80 g"],
          ["12 oz", "340.1942775", "340.19 g"],
          ["16 oz", "453.59237", "453.59 g"]
        ]),
        h2("Examples from the packet"),
        p("A bag of cheddar says 8 oz. That is 226.8 grams. A 200 gram packet is lighter. A 250 gram packet is heavier. Compare price per 100 grams only after the conversion, or the wrong bag wins."),
        p("A recipe says 6 oz of butter. That is 170.1 grams. A common butter block is 500 grams in Sweden and 227 grams, or 8 oz, in the United States. Six ounces is not half of a 500 gram block. Half of that block is 250 grams, or 8.8 oz."),
        p("A tray of chicken says 1.5 lb, and you already think in ounces. 1.5 pounds is 24 ounces, 680.4 grams. You do not have to go through ounces, but if the tray is marked 24 oz it is the same number. The check is 24 × 28.3495 = 680.4."),
        h2("Errors that weigh more than they look"),
        ul([
          "Using 25 or 30 grams per ounce. The factor is 28.3495.",
          "Reading fl oz as weight. That is millilitres.",
          "Using the troy ounce on food. It belongs to precious metal.",
          "Forgetting that 16 oz is a pound, and that a pound is not half a kilo. It is 453.6 grams."
        ]),
        p("On a kitchen scale marked in grams, grams are the honest unit. The ounce is for reading a foreign packet or a foreign recipe. Convert once, to the nearest gram, and then weigh. Do not round every ounce to 30 and multiply afterwards.")
      ]
    )
  },
  {
    id: "lb-kg",
    links: [{ from: "lb", to: "kg" }],
    sv: doc(
      "pund-till-kilogram",
      "Hur många kilo är ett pund?",
      "Ett avoirdupois-pund är 0,45359237 kilogram. Ett halvt kilo är alltså lite mer än ett pund.",
      [
        h2("Pundet är inte ett halvt kilo"),
        p("Svenska vågar visar kilogram. Amerikanska och brittiska vågar visar pounds. Frågan hur många kilo ett pund är har ett exakt svar: 0,45359237 kg. Det är definitionen av avoirdupois-pundet, samma pund som unsen ovan är en sextondel av. Tio pund är 4,5359237 kg. Hundra pund är 45,359237 kg. Ingen av de siffrorna är 0,5 eller 50."),
        p("Att säga att ett pund är ett halvt kilo är en minnesregel som ligger 10 procent fel. Felet är 46,4 gram per pund. På en person som väger 180 pund blir minnesregeln 90 kg, medan det riktiga talet är 81,65 kg. Det är mer än åtta kilo, en hel viktklass i många sporter. På en resväska med gränsen 50 pund är minnesregeln 25 kg och det riktiga talet 22,68 kg. Flygbolaget använder det riktiga."),
        p("Det finns fler ton och fler pund i språket än i omvandlaren. Short ton är 2 000 pund, long ton är 2 240 pund, och det metriska tonnet är 1 000 kg, alltså 2 204,62 pund. Stone, som brittiska vågar fortfarande visar för kroppsvikt, är 14 pund eller 6,35029318 kg. Ingen av dem är ett avoirdupois-pund ensamt. Om vågen säger 11 stone 4 pounds ska du räkna stenen för sig och punden för sig."),
        h2("Båda hållen"),
        p("Från pund till kilogram gångrar du med 0,45359237. 1 lb = 0,4536 kg. 2 lb = 0,9072 kg. 5 lb = 2,2680 kg. 10 lb = 4,5359 kg. 150 lb = 68,0389 kg. 200 lb = 90,7185 kg. Avrunda till en decimal för en person och till två för en vara som säljs i lösvikt."),
        p("Från kilogram till pund delar du med 0,45359237, eller gångrar med 2,20462262. 1 kg är 2,205 pund. 70 kg är 154,32 pund. 80 kg är 176,37 pund. 100 kg är 220,46 pund. En person på 70 kg som säger 140 pounds har tappat 14 pund i översättningen, ungefär 6,5 kg."),
        table("Pund och kilogram", ["Pund", "Kilogram", "Kilogram till pund"], [
          ["1 lb", "0,4536 kg", "1 kg = 2,205 lb"],
          ["10 lb", "4,5359 kg", "10 kg = 22,046 lb"],
          ["50 lb", "22,680 kg", "50 kg = 110,23 lb"],
          ["150 lb", "68,039 kg", "70 kg = 154,32 lb"],
          ["200 lb", "90,718 kg", "90 kg = 198,42 lb"]
        ]),
        h2("Tre situationer där avrundningen kostar"),
        p("Bagagegränsen är 50 lb. 50 × 0,45359237 = 22,680 kg. En väska på 23 kg är redan över. En väska på 22,5 kg är under. Skillnaden är ett par skor, inte en känsla."),
        p("Ett recept säger 2 lb nötkött. Det är 907 gram, inte ett kilo. Ett svenskt paket på 1 000 gram är 2,205 pund. Köper du ett kilo när det står två pund har du 93 gram extra, en liten biff."),
        p("En bebisvägt i USA är 7 lb 8 oz. Det är 7,5 pund, 3,402 kg. Att säga tre och ett halvt kilo är 100 gram för mycket. På en nyfödd är det en synlig skillnad i journalen."),
        h2("Misstag"),
        ul([
          "Att ta 0,5 kg per pund. Faktorn är 0,45359237.",
          "Att ta 2 pund per kilo. Det riktiga talet är 2,205.",
          "Att läsa stone som pund. En stone är 14 pund.",
          "Att blanda short ton med metriska ton. De skiljer ungefär 90 kg."
        ]),
        p("Skriv om talet en gång, med hela faktorn, och avrunda sist. En person behöver en decimal i kilo. En vara nära en gräns behöver två. Pundet är en vikt, inte en kraft. Pound-force hör hemma i en annan kategori.")
      ]
    ),
    en: doc(
      "pound-to-kg",
      "How many kilograms are in a pound?",
      "An avoirdupois pound is 0.45359237 kilograms. Half a kilo is a little more than a pound.",
      [
        h2("A pound is not half a kilo"),
        p("Kitchen scales in metric countries show kilograms. Scales in the United States and Britain show pounds. The exact answer to how many kilograms are in a pound is 0.45359237 kg. That is the definition of the avoirdupois pound, the same pound whose sixteenth is the ounce. Ten pounds are 4.5359237 kg. A hundred pounds are 45.359237 kg. None of those figures is 0.5 or 50."),
        p("Calling a pound half a kilo is a memory trick that is about 10 percent high. The error is 46.4 grams per pound. A person who weighs 180 pounds becomes 90 kg by that trick, while the real figure is 81.65 kg. That is more than eight kilograms, a whole weight class in many sports. A suitcase limit of 50 pounds becomes 25 kg by the trick and 22.68 kg for real. The airline uses the real one."),
        p("English has more tons and more pounds than this one conversion. A short ton is 2,000 pounds, a long ton is 2,240 pounds, and a metric tonne is 1,000 kg, which is 2,204.62 pounds. A stone, still used for body weight in Britain, is 14 pounds or 6.35029318 kg. None of those is a single avoirdupois pound. If the scale says 11 stone 4 pounds, convert the stone and the leftover pounds separately."),
        h2("Both directions"),
        p("From pounds to kilograms, multiply by 0.45359237. 1 lb = 0.4536 kg. 2 lb = 0.9072 kg. 5 lb = 2.2680 kg. 10 lb = 4.5359 kg. 150 lb = 68.0389 kg. 200 lb = 90.7185 kg. Keep one decimal for a person and two for goods sold loose."),
        p("From kilograms to pounds, divide by 0.45359237, or multiply by 2.20462262. 1 kg is 2.205 pounds. 70 kg is 154.32 pounds. 80 kg is 176.37 pounds. 100 kg is 220.46 pounds. A 70 kg person who says 140 pounds has lost 14 pounds in the translation, about 6.5 kg."),
        table("Pounds and kilograms", ["Pounds", "Kilograms", "Kilograms back to pounds"], [
          ["1 lb", "0.4536 kg", "1 kg = 2.205 lb"],
          ["10 lb", "4.5359 kg", "10 kg = 22.046 lb"],
          ["50 lb", "22.680 kg", "50 kg = 110.23 lb"],
          ["150 lb", "68.039 kg", "70 kg = 154.32 lb"],
          ["200 lb", "90.718 kg", "90 kg = 198.42 lb"]
        ]),
        h2("Three places where the rounding costs something"),
        p("The baggage limit is 50 lb. 50 × 0.45359237 = 22.680 kg. A 23 kg bag is already over. A 22.5 kg bag is under. The difference is a pair of shoes, not a feeling."),
        p("A recipe says 2 lb of beef. That is 907 grams, not a kilogram. A 1,000 gram pack is 2.205 pounds. Buying a kilo when the recipe says two pounds adds 93 grams, a small steak."),
        p("A baby weighed in the United States is 7 lb 8 oz. That is 7.5 pounds, 3.402 kg. Saying three and a half kilograms is about 100 grams high. On a newborn that is a visible line in the notes."),
        h2("Mistakes"),
        ul([
          "Using 0.5 kg per pound. The factor is 0.45359237.",
          "Using 2 pounds per kilogram. The real figure is 2.205.",
          "Reading stone as pounds. A stone is 14 pounds.",
          "Mixing a short ton with a metric tonne. They differ by about 90 kg."
        ]),
        p("Rewrite the number once, with the full factor, and round at the end. A person needs one decimal in kilograms. Goods near a limit need two. A pound here is a mass, not a force. Pound-force belongs in another category.")
      ]
    )
  },
  {
    id: "f-c",
    links: [{ from: "F", to: "C" }],
    sv: doc(
      "fahrenheit-till-celsius",
      "Hur räknar man Fahrenheit till Celsius?",
      "Dra bort 32 och gångra med 5/9. 32 °F är 0 °C, 68 °F är 20 °C och 212 °F är 100 °C.",
      [
        h2("Skalorna har olika nollpunkt"),
        p("Celsius sätter 0 vid vattnets fryspunkt och 100 vid kokpunkten, vid normalt lufttryck. Fahrenheit sätter 32 vid fryspunkten och 212 vid kokpunkten. Mellan de punkterna ligger 180 fahrenheitgrader och 100 celsiusgrader. En fahrenheitgrad är därför 5/9 av en celsiusgrad, eller 0,555... grader. Du kan inte gångra med ett tal och vara klar, eftersom nollpunkterna inte ligger på samma ställe."),
        p("Formeln från Fahrenheit till Celsius är (F − 32) × 5/9. Formeln åt andra hållet är C × 9/5 + 32. Båda är exakta. 32 °F är 0 °C. 68 °F är (68 − 32) × 5/9 = 20 °C. 212 °F är 100 °C. 98,6 °F är 37 °C, den siffra som ofta kallas normal kroppstemperatur i amerikanska texter. 0 °F är −17,78 °C. −40 är den enda punkten där talen sammanfaller: −40 °F är −40 °C."),
        p("En minnesregel som säger dubbla Celsius och lägg till 30 träffar 10 °C, som blir 50 °F, men missar 20 °C, som är 68 °F och inte 70. Regeln är ett överslag för väder kring noll. Den duger inte till feber, ugn eller ett laboratorium. Omvandlaren använder formeln, inte minnesregeln."),
        h2("Räkna ett tal i tre steg"),
        p("Ta 77 °F. Dra bort 32 och få 45. Gångra med 5 och få 225. Dela med 9 och få 25. 77 °F är exakt 25 °C. Ta 350 °F, en vanlig ugnsmarkering. 350 − 32 = 318. 318 × 5 = 1 590. 1 590 / 9 = 176,666..., alltså 176,7 °C. Många svenska ugnar är märkta 175 eller 180 i det läget. Skillnaden på några grader är ugnens steg, inte ett fel i formeln."),
        p("Från Celsius till Fahrenheit, ta 180 °C. 180 × 9 = 1 620. 1 620 / 5 = 324. 324 + 32 = 356 °F. En ugn på 200 °C är 392 °F. En ugn på 220 °C är 428 °F. Feber på 38,5 °C är 101,3 °F. 39 °C är 102,2 °F. Här är tiondelen viktig. En hel fahrenheitgrad är bara 0,56 celsiusgrader, så ett avrundat heltal döljer en feber som en förälder vill se."),
        table("Fasta punkter", ["Fahrenheit", "Celsius", "Hur det räknas"], [
          ["32 °F", "0 °C", "fryspunkt"],
          ["68 °F", "20 °C", "(68−32)×5/9"],
          ["98,6 °F", "37 °C", "kroppstemperatur i många US-texter"],
          ["212 °F", "100 °C", "kokpunkt"],
          ["350 °F", "176,7 °C", "vanlig ugn"],
          ["−40 °F", "−40 °C", "skalorna möts"]
        ]),
        h2("Exempel"),
        p("Ett vädertelegram säger 86 °F. (86 − 32) × 5/9 = 30 °C. Det är en varm sommardag, inte 86 minus något ungefärligt. Att bara dra bort 30 ger 56, vilket är meningslöst på Celsius."),
        p("Ett recept säger 375 °F. (375 − 32) × 5/9 = 190,6 °C. Sätt ugnen på 190. Att sätta den på 175, för att 350 °F låg där, gör kakan långsammare utan att receptet har bett om det."),
        p("En termometer visar 100,4 °F. (100,4 − 32) × 5/9 = 38,0 °C. Det är feber i de flesta skalor. 99 °F är 37,2 °C, en lätt höjning som en del kallar normal variation. Räkna tiondelen innan du ringer."),
        h2("Fel"),
        ul([
          "Att glömma minus 32. 100 × 5/9 är 55,6, inte kroppstemperatur.",
          "Att dubbla och lägga till 30 för en ugn. 180 °C blir då 390 i huvudet och 356 på riktigt.",
          "Att blanda ihop kelvin. Kelvin är Celsius plus 273,15, inte Fahrenheit.",
          "Att tro att en grad är en grad. 1 °F är 5/9 °C."
        ]),
        p("För väder räcker hela grader. För en ugn, följ ugnens steg på fem grader. För feber, behåll en tiondel. Formeln vet inte om termometern låg i solen. Den byter bara talet du skriver in.")
      ]
    ),
    en: doc(
      "fahrenheit-to-celsius",
      "How do you convert Fahrenheit to Celsius?",
      "Subtract 32 and multiply by 5/9. 32 °F is 0 °C, 68 °F is 20 °C and 212 °F is 100 °C.",
      [
        h2("The scales do not share a zero"),
        p("Celsius puts 0 at the freezing point of water and 100 at the boiling point, at ordinary air pressure. Fahrenheit puts 32 at freezing and 212 at boiling. Between those points there are 180 Fahrenheit degrees and 100 Celsius degrees. One Fahrenheit degree is therefore 5/9 of a Celsius degree, about 0.556 degrees. You cannot multiply by one number and be finished, because the zeros are not in the same place."),
        p("The formula from Fahrenheit to Celsius is (F − 32) × 5/9. The other way is C × 9/5 + 32. Both are exact. 32 °F is 0 °C. 68 °F is (68 − 32) × 5/9 = 20 °C. 212 °F is 100 °C. 98.6 °F is 37 °C, the figure often called normal body temperature in American writing. 0 °F is −17.78 °C. −40 is the only point where the numbers coincide: −40 °F is −40 °C."),
        p("A memory rule that says double the Celsius and add 30 hits 10 °C, which becomes 50 °F, and misses 20 °C, which is 68 °F rather than 70. The rule is a sketch for weather near freezing. It is no good for a fever, an oven or a lab. The converter uses the formula, not the memory rule."),
        h2("Three steps for one number"),
        p("Take 77 °F. Subtract 32 and get 45. Multiply by 5 and get 225. Divide by 9 and get 25. 77 °F is exactly 25 °C. Take 350 °F, a common oven mark. 350 − 32 = 318. 318 × 5 = 1,590. 1,590 / 9 = 176.666..., or 176.7 °C. Many metric ovens are marked 175 or 180 around there. The few degrees are the oven's step, not a fault in the formula."),
        p("From Celsius to Fahrenheit, take 180 °C. 180 × 9 = 1,620. 1,620 / 5 = 324. 324 + 32 = 356 °F. An oven at 200 °C is 392 °F. An oven at 220 °C is 428 °F. A fever of 38.5 °C is 101.3 °F. 39 °C is 102.2 °F. The tenth matters. One whole Fahrenheit degree is only 0.56 Celsius degrees, so a rounded integer hides a rise a parent wants to see."),
        table("Fixed points", ["Fahrenheit", "Celsius", "What it is"], [
          ["32 °F", "0 °C", "freezing"],
          ["68 °F", "20 °C", "(68−32)×5/9"],
          ["98.6 °F", "37 °C", "body temperature in many US texts"],
          ["212 °F", "100 °C", "boiling"],
          ["350 °F", "176.7 °C", "a common oven"],
          ["−40 °F", "−40 °C", "the scales meet"]
        ]),
        h2("Examples"),
        p("A forecast says 86 °F. (86 − 32) × 5/9 = 30 °C. That is a hot summer day, not 86 minus some rough offset. Subtracting 30 and calling it Celsius produces 56, which is nonsense on that scale."),
        p("A recipe says 375 °F. (375 − 32) × 5/9 = 190.6 °C. Set the oven to 190. Setting it to 175, because 350 °F lived near there, slows the cake without the recipe asking for it."),
        p("A thermometer reads 100.4 °F. (100.4 − 32) × 5/9 = 38.0 °C. That is a fever on most charts. 99 °F is 37.2 °C, a small rise that some texts still call normal variation. Convert the tenth before you phone anyone."),
        h2("Mistakes"),
        ul([
          "Forgetting to subtract 32. 100 × 5/9 is 55.6, not a body temperature.",
          "Doubling and adding 30 for an oven. 180 °C becomes 390 in your head and 356 for real.",
          "Mixing in kelvin. Kelvin is Celsius plus 273.15, not a Fahrenheit figure.",
          "Treating a degree as a degree. 1 °F is 5/9 °C."
        ]),
        p("For weather, whole degrees are enough. For an oven, follow the oven's five-degree step. For a fever, keep one decimal. The formula does not know whether the thermometer sat in the sun. It only changes the number you type.")
      ]
    )
  }
];
