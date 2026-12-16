import { doc, h2, p, table, ul } from "./guide-shape.mjs";

export const GUIDES_F = [
  {
    id: "mm-in",
    links: [{ from: "mm", to: "in" }, { from: "in", to: "cm" }],
    sv: doc(
      "millimeter-till-tum",
      "Hur många tum är en millimeter?",
      "En millimeter är 0,0393700787 tum. En tum är exakt 25,4 mm.",
      [
        h2("Millimetern är en tusendel, tummen är 25,4 mm"),
        p("En millimeter är en tusendels meter. Den internationella tummen är exakt 25,4 millimeter, så en millimeter är 1 / 25,4 tum, alltså 0,0393700787 tum. Det är inte en avrundning som någon valt för att det ser jämnt ut. Yard sattes till 0,9144 meter 1959, och en yard är 36 tum, så tummen blev 25,4 mm och stannade där."),
        p("Svenska ritningar, borr och skruvar står nästan alltid i millimeter. Amerikanska verktyg, däck och en del rör står i tum, ofta som bråk: 1/4, 5/16, 3/8. Frågan på verkstaden är sällan den filosofiska. Den är om 10 mm-nyckeln passar muttern som är stämplad i tum, eller om hålet blir för stort."),
        p("Tio millimeter är 0,3937 tum, tydligt under en halv tum. En halv tum är 12,7 mm. Sexton millimeter är 0,6299 tum. Tjugofem millimeter är 0,9843 tum, alltså en knapp millimeter kortare än en hel tum. Hundra millimeter är 3,937 tum. Den som säger att 100 mm är fyra tum har lagt på 1,6 mm."),
        h2("Borr, skruv och skärm"),
        p("Ett borr märkt 8 mm och ett borr märkt 5/16 tum är inte samma hål. 5/16 tum är 7,9375 mm. Skillnaden är 0,0625 mm. I trä syns den knappt. I en passning av metall, eller i ett hål som ska gängas, är den hela poängen med att läsa stämpeln."),
        p("M6-skruven har en ytterdiameter nära 6 mm, 0,236 tum. En 1/4-tumsskruv är 6,35 mm. De tar inte varandras muttrar. Att ”det är ungefär en kvarts tum” räcker när du berättar för någon. Det räcker inte när du köper påsen."),
        p("En skärm på 27 tum mäts på diagonalen, 685,8 mm. Bredden beror på bildformatet. 16:9 är inte 27 tum gånger något fast tal för bredden. Millimeter-till-tum byter bara den längd du redan har. Den gissar inte hur bred rutan är."),
        p("En list som är 2 tum bred är 50,8 mm. Sågad till 50 mm blir den 1,6 mm smalare. På en synlig kant mot en annan list är det ett glapp. Räkna 2 × 25,4 = 50,8 och såga efter det talet om ritningen är i tum."),
        table("Millimeter och tum", ["mm", "tum"], [
          ["1", "0,03937"],
          ["5", "0,19685"],
          ["8", "0,3150"],
          ["10", "0,3937"],
          ["12,7", "0,5000"],
          ["16", "0,6299"],
          ["25,4", "1"],
          ["100", "3,937"]
        ]),
        h2("Räkna utan att tappa en nolla"),
        p("Från millimeter till tum delar du med 25,4. Från tum till millimeter gångrar du med 25,4. 2 × 25,4 = 50,8 mm. Att dela med 25 i stället för 25,4 gör varje tum ungefär 0,4 mm för lång, och felet växer med antalet tum."),
        p("Bråk på en tumstock är delar av tummen, inte delar av en millimeter. 1/16 tum är 1,5875 mm. 1/8 tum är 3,175 mm. 3/8 tum är 9,525 mm. Om du bara har en millimeterskala, mät och dela med 25,4. Avrunda inte till närmaste hela millimeter förrän passningen tål det."),
        p("En gammal svensk tum hör hemma i bouppteckningar och timmer, inte i en mutter från i år. När en samtida ritning säger tum är det 25,4 mm. Byt inte system mitt i en kedja av mått: mät i den enhet ritningen använder, räkna om en gång, och behåll minst en tiondels millimeter om delarna ska mötas."),
        h2("Fel som ger fel hål"),
        ul([
          "Att ta 1 mm som 0,04 tum och sedan gångra ett långt mått, så att tiondelarna driver.",
          "Att blanda 8 mm med 5/16 tum för att båda ser ut som ett litet borr.",
          "Att läsa skärmens tum som bredd i stället för diagonal.",
          "Att dela med 2,54 när måttet redan är millimeter. 2,54 hör till centimeter."
        ]),
        p("Omvandlaren använder 25,4 rakt av. Tabellen ovan är avrundad så att den går att läsa. För ett hål, en gänga eller en list som ska ligga tätt: dela med 25,4 och behåll fler siffror än den första du ser.")
      ]
    ),
    en: doc(
      "millimetre-to-inch",
      "How many inches are in a millimetre?",
      "One millimetre is 0.0393700787 inches. One inch is exactly 25.4 mm.",
      [
        h2("A millimetre is a thousandth, an inch is 25.4 mm"),
        p("A millimetre is a thousandth of a metre. The international inch is exactly 25.4 millimetres, so one millimetre is 1 / 25.4 inches, which is 0.0393700787 inches. Nobody rounded that to make the poster look tidy. The yard was fixed at 0.9144 metres in 1959, a yard is 36 inches, and the inch has been 25.4 mm ever since."),
        p("Metric drawings, drills and screws are written in millimetres. US tools, tyres and a lot of pipe are written in inches, often as fractions: 1/4, 5/16, 3/8. The question in the workshop is rarely abstract. It is whether the 10 mm spanner fits the nut stamped in inches, or whether the hole will be too large."),
        p("Ten millimetres are 0.3937 inches, clearly under half an inch. Half an inch is 12.7 mm. Sixteen millimetres are 0.6299 inches. Twenty-five millimetres are 0.9843 inches, a short step under a full inch. One hundred millimetres are 3.937 inches. Calling 100 mm four inches adds 1.6 mm."),
        h2("Drills, screws and screens"),
        p("A drill marked 8 mm and a drill marked 5/16 inch are not the same hole. 5/16 inch is 7.9375 mm. The gap is 0.0625 mm. In soft wood you may not see it. In a metal fit, or a hole that will be tapped, that gap is why the stamp exists."),
        p("An M6 screw has an outside diameter near 6 mm, 0.236 inches. A 1/4 inch screw is 6.35 mm. They do not share nuts. “About a quarter of an inch” is fine in a sentence. It is not fine on the packet you buy."),
        p("A 27 inch screen is measured on the diagonal, 685.8 mm. The width depends on the aspect ratio. 16:9 is not 27 inches times some fixed width. Millimetres to inches only changes the length you already have. It does not guess how wide the panel is."),
        p("A batten that is 2 inches wide is 50.8 mm. Cut to 50 mm it is 1.6 mm narrower. Against another piece that gap shows. Compute 2 × 25.4 = 50.8 and cut to that if the drawing is in inches."),
        table("Millimetres and inches", ["mm", "in"], [
          ["1", "0.03937"],
          ["5", "0.19685"],
          ["8", "0.3150"],
          ["10", "0.3937"],
          ["12.7", "0.5000"],
          ["16", "0.6299"],
          ["25.4", "1"],
          ["100", "3.937"]
        ]),
        h2("Divide by 25.4, not by 25"),
        p("Millimetres become inches when you divide by 25.4. Inches become millimetres when you multiply by 25.4. 2 × 25.4 = 50.8 mm. Dividing by 25 instead of 25.4 makes every inch about 0.4 mm too long, and the error grows with the count."),
        p("Fractions on an inch rule are parts of the inch, not parts of a millimetre. 1/16 inch is 1.5875 mm. 1/8 inch is 3.175 mm. 3/8 inch is 9.525 mm. If you only have a millimetre scale, measure and divide by 25.4. Do not round to a whole millimetre until the fit can live with it."),
        p("A historical Swedish inch belongs in old inventories, not on a nut bought this year. When a current drawing says inch it means 25.4 mm. Do not change systems in the middle of a chain of sizes: measure in the unit the drawing uses, convert once, and keep at least a tenth of a millimetre if the parts have to meet."),
        h2("Mistakes that drill the wrong hole"),
        ul([
          "Taking 1 mm as 0.04 inches and then scaling a long length, so the tenths drift.",
          "Treating 8 mm and 5/16 inch as the same small drill.",
          "Reading a screen’s inches as width instead of the diagonal.",
          "Dividing by 2.54 when the measurement is already in millimetres. 2.54 belongs to centimetres."
        ]),
        p("The converter divides by 25.4 directly. The table above is rounded so it can be read. For a hole, a thread or a joint that has to sit tight, divide by 25.4 and keep more digits than the first ones you see.")
      ]
    )
  },
  {
    id: "acre-ha",
    links: [{ from: "acre", to: "ha" }, { from: "ha", to: "acre" }, { from: "m2", to: "ha" }],
    sv: doc(
      "acre-till-hektar",
      "Hur många hektar är ett acre?",
      "Ett internationellt acre är 0,404685642 hektar, eller 4 046,8564224 kvadratmeter.",
      [
        h2("Acre är en yta, inte en sida"),
        p("Ett internationellt acre är 4 840 kvadratyard. Yarden är 0,9144 m, så ett acre är 4 046,8564224 kvadratmeter. Ett hektar är 10 000 kvadratmeter. Dela acre-ytan med 10 000 och du får 0,404685642 hektar. Två acre är 2 × 0,40468564224 = 0,80937128448 hektar. Fyrtio acre, en siffra som återkommer i amerikanska tomter, är 16,1874256896 hektar."),
        p("Åt andra hållet rymmer ett hektar 2,47105381 acre. Den som säger ”ett tunnland” menar inte det här. Tunnland är ett äldre nordiskt mått. Acre på den här sidan är det internationella, samma som brittiska och amerikanska fastighetsannonser använder när de skriver acre."),
        p("Du kan inte ta längden av en sida, byta den från yard till meter, och kalla resultatet ett acre. Ytan är sidan gånger sidan. Om du avrundar yarden till 0,91 innan du kvadrerar, driver felet. Räkna ytan färdig i acre eller i kvadratmeter, och byt en gång."),
        h2("Tomt, åker och karta"),
        p("En tomt på ett halvt acre är 2 023,4 m², ungefär 0,202 hektar. Det är större än en vanlig villatomt i en svensk stad och mindre än en liten åker. Priset per yta måste räknas efter bytet. Ett acre-pris delat med 0,40 i stället för 0,404685642 gör kvadratmetern lite för dyr."),
        p("En åker på 10 hektar är 24,7105 acre. Tio hektar är också 100 000 m². Om annonsen blandar acre och hektar i samma stycke, skriv om båda till kvadratmeter innan du jämför. Annars vinner den siffra som råkar se störst ut."),
        p("En fotbollsplan på 105 gånger 68 meter är 7 140 m². Det är 0,714 hektar och 1,764 acre. Planen är alltså knappt två acre. Säg inte ”en acre” om du menar planen, och säg inte ”ett hektar” om du menar ett ensamt acre."),
        p("Kartor i Sverige ritas i meter och hektar. Skifteskartor och amerikanska ”plat maps” ritas ofta i acre. När du lägger dem ovanpå varandra är det ytan som ska stämma, inte hur tjock linjen är. 1 acre = 4 046,8564224 m² är talet att ta med till den jämförelsen."),
        p("En arrendeavgift per acre blir fel om du först avrundar till 0,4 hektar och sedan gångrar med priset per hektar. 0,4 hektar är 4 000 m². Ett acre är 4 046,8564224 m². Skillnaden på ett skifte är 46,8564224 m². På fyrtio skiften är det 1 874,256896 m², knappt två tiondels hektar, och då är kontraktet en annan yta än den som står i annonsen."),
        p("Kvadratfot är ett annat ytmått och har en egen guide. Ett hus på 2 000 kvadratfot är inte två acre. Två acre är drygt 8 000 kvadratmeter, medan 2 000 kvadratfot är under 200 kvadratmeter. Byt inte ord bara för att båda låter som ”yta på marken”."),
        table("Acre, hektar och kvadratmeter", ["acre", "hektar", "m²"], [
          ["1", "0,4047", "4 046,86"],
          ["2", "0,8094", "8 093,71"],
          ["5", "2,0234", "20 234,3"],
          ["10", "4,0469", "40 468,6"],
          ["40", "16,187", "161 874"]
        ]),
        h2("Vad som är lätt att blanda"),
        ul([
          "Att ta ett acre som ett halvt hektar. Det saknas ungefär en tiondel.",
          "Att blanda acre med kvadratmil. En engelsk kvadratmil är 640 acre.",
          "Att byta varje sida till meter, avrunda, och gångra.",
          "Att kalla ett tunnland för acre för att båda är ”gamla ytmått”."
        ]),
        p("Omvandlaren använder 4 046,8564224 kvadratmeter per acre och 10 000 kvadratmeter per hektar. Tabellen är avrundad. Vid ett köp, en arrendeavgift eller en ansökan: behåll fler siffror än den första raden, och jämför samma slags yta.")
      ]
    ),
    en: doc(
      "acre-to-hectare",
      "How many hectares are in an acre?",
      "One international acre is 0.404685642 hectares, or 4,046.8564224 square metres.",
      [
        h2("An acre is an area, not a side"),
        p("An international acre is 4,840 square yards. The yard is 0.9144 m, so an acre is 4,046.8564224 square metres. A hectare is 10,000 square metres. Divide the acre by 10,000 and you get 0.404685642 hectares. Two acres are 2 × 0.40468564224 = 0.80937128448 hectares. Forty acres, a figure that keeps turning up on American land, is 16.1874256896 hectares."),
        p("The other way, one hectare holds 2.47105381 acres. A Scandinavian tunnland is not this unit. The acre on this page is the international acre, the one British and American listings mean when they print the word."),
        p("You cannot convert one side from yards to metres and call the result an acre. Area is the side times the side. Round the yard to 0.91 before you square it and the error drifts. Finish the area in acres or in square metres, then convert once."),
        h2("Plots, fields and maps"),
        p("A plot of half an acre is 2,023.4 m², about 0.202 hectares. That is larger than a typical urban house plot in Sweden and smaller than a small field. Price per area has to be computed after the change of unit. Dividing an acre price by 0.40 instead of 0.404685642 makes the square metre a little too dear."),
        p("A field of 10 hectares is 24.7105 acres. Ten hectares are also 100,000 m². If a listing mixes acres and hectares in one paragraph, rewrite both as square metres before you compare them. Otherwise the number that looks larger wins for no good reason."),
        p("A football pitch of 105 by 68 metres is 7,140 m². That is 0.714 hectares and 1.764 acres. The pitch is a little under two acres. Do not say “an acre” when you mean the pitch, and do not say “a hectare” when you mean a single acre."),
        p("Swedish maps are drawn in metres and hectares. Allotment maps in the US are often drawn in acres. When you lay one over the other, the area has to match, not the thickness of the line. 1 acre = 4,046.8564224 m² is the figure to carry into that comparison."),
        p("A rent quoted per acre goes wrong if you first round to 0.4 hectares and then multiply by the price per hectare. 0.4 hectares are 4,000 m². One acre is 4,046.8564224 m². The gap on one parcel is 46.8564224 m². Across forty parcels it is 1,874.256896 m², just under a fifth of a hectare, and the contract then describes a different area from the listing."),
        p("Square feet are a different area and have their own guide. A house of 2,000 square feet is not two acres. Two acres are a bit over 8,000 square metres, while 2,000 square feet are under 200 square metres. Do not swap the words just because both sound like ground."),
        table("Acres, hectares and square metres", ["acre", "ha", "m²"], [
          ["1", "0.4047", "4,046.86"],
          ["2", "0.8094", "8,093.71"],
          ["5", "2.0234", "20,234.3"],
          ["10", "4.0469", "40,468.6"],
          ["40", "16.187", "161,874"]
        ]),
        h2("What gets mixed up"),
        ul([
          "Taking an acre as half a hectare. About a tenth is missing.",
          "Mixing acres with square miles. A statute square mile is 640 acres.",
          "Converting each side to metres, rounding, then multiplying.",
          "Calling a tunnland an acre because both sound like old land measures."
        ]),
        p("The converter uses 4,046.8564224 square metres per acre and 10,000 square metres per hectare. The table is rounded. For a purchase, a rent or an application, keep more digits than the first row, and compare the same kind of area.")
      ]
    )
  }
];
