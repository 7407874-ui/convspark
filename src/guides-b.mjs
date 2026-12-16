import { doc, h2, p, table, ul } from "./guide-shape.mjs";

export const GUIDES_B = [
  {
    id: "in-cm",
    links: [{ from: "in", to: "cm" }],
    sv: doc(
      "tum-till-centimeter",
      "Hur många centimeter är en tum?",
      "En internationell tum är exakt 2,54 centimeter. Tolv tum är en fot, 30,48 cm.",
      [
        h2("Tumen som används i handeln"),
        p("Tumen på ConvSpark är den internationella inch, definierad som exakt 25,4 millimeter, alltså 2,54 centimeter. Den sitter i skärmdiagonaler, rör, däckbeteckningar och virke som säljs mot USA eller Storbritannien. Den är inte den gamla svenska tummen från före metersystemet, och den är inte en fot. En fot är tolv sådana tum, 30,48 cm."),
        p("Eftersom faktorn är exakt blir också multiplar exakta tills du avrundar. 6 tum är 15,24 cm. 12 tum är 30,48 cm. 27 tum, en vanlig skärm, är 68,58 cm på diagonalen. 36 tum är en yard, 91,44 cm. Avrundar du 2,54 till 2,5 redan i första steget förlorar du 0,4 mm per tum. På en 2 meter lång list, omkring 79 tum, är det drygt 3 cm. Det är ett synligt fel i en fog."),
        p("Skärmtum är diagonalen, från hörn till hörn, inte bredden. En teve på 55 tum är 139,7 cm snett över panelen. Bredden beror på bildformatet. 16:9 gör bredden kortare än diagonalen. Att köpa en bänk efter tumtalet utan att mäta bredden är ett vanligt sätt att få en teve som inte får plats."),
        h2("Räkna"),
        p("Från tum till centimeter gångrar du med 2,54. 1 in = 2,54 cm. 2 in = 5,08 cm. 10 in = 25,4 cm. En kvartstum är 0,635 cm. Tre åttondels tum är 0,9525 cm, inte 1 cm. Bråk i tum måste bli decimal innan du gångrar, annars räknar du namnet på dimensionen i stället för måttet."),
        p("Från centimeter till tum delar du med 2,54. 10 cm är 3,937 tum. 30 cm är 11,811 tum. 100 cm är 39,370 tum. Ett A4-ark är 21,0 cm brett, 8,27 tum. Säger du 8 tum har du kapat 7 mm."),
        table("Tum och centimeter", ["Tum", "Centimeter", "Kommentar"], [
          ["1", "2,54", "definitionen"],
          ["6", "15,24", "en liten skärm, diagonal"],
          ["12", "30,48", "en fot"],
          ["27", "68,58", "vanlig monitor, diagonal"],
          ["36", "91,44", "en yard"]
        ]),
        h2("Exempel"),
        p("En hyllplanritning säger 31,5 tum. 31,5 × 2,54 = 80,01 cm. Det är i praktiken 80 cm. Att säga 30 tum gånger 2,5 och lägga till lite blir 75 plus en gissning, och hyllan möter inte skåpet."),
        p("Ett rör är märkt 3/4 tum. 0,75 × 2,54 = 1,905 cm. I kataloger är 3/4 tum ofta ett handelsnamn på gängan, inte den invändiga diametern du kan mäta med ett skjutmått. Räkna om talet du får, och läs om det är ytterdiameter eller namnet på kopplingen."),
        p("En dörrkarm från en amerikansk beskrivning är 30 tum bred. Det är 76,2 cm. En svensk innerdörr är ofta 80 eller 90 cm i karmyttermått, men modulerna skiljer sig. 30 tum är inte en 70-dörr. Mät karmen, översätt en gång, och jämför med hålet."),
        h2("Fel"),
        ul([
          "Att ta 2,5 cm per tum. Du tappar 0,4 mm varje tum.",
          "Att läsa skärmtum som bredd.",
          "Att blanda fot och tum. 5 fot 4 tum är 64 tum, 162,56 cm, inte 5,4 fot.",
          "Att använda en gammal svensk tum. Den hör hemma i historien, inte i en modern ritning."
        ]),
        p("I verkstaden är millimeter ofta ärligare än tum med två decimaler. Räkna om till millimeter när passformen är tight, och behåll två decimaler i tum bara när motparten verkligen beställer i tum. Faktorn 2,54 ändras inte av det valet.")
      ]
    ),
    en: doc(
      "inch-to-cm",
      "How many centimetres are in an inch?",
      "An international inch is exactly 2.54 centimetres. Twelve inches are a foot, 30.48 cm.",
      [
        h2("The inch used in trade"),
        p("The inch on ConvSpark is the international inch, defined as exactly 25.4 millimetres, or 2.54 centimetres. It appears in screen diagonals, pipes, tyre markings and timber sold into the United States or Britain. It is not a historical local inch, and it is not a foot. A foot is twelve of these inches, 30.48 cm."),
        p("Because the factor is exact, the multiples stay exact until you round. 6 inches are 15.24 cm. 12 inches are 30.48 cm. 27 inches, a common monitor, are 68.58 cm on the diagonal. 36 inches are a yard, 91.44 cm. Rounding 2.54 to 2.5 at the first step loses 0.4 mm per inch. On a 2 metre batten, about 79 inches, that is more than 3 cm. A joint will show it."),
        p("A screen inch is the diagonal, corner to corner, not the width. A 55 inch television is 139.7 cm across the panel on the diagonal. The width depends on the aspect ratio. 16:9 makes the width shorter than the diagonal. Buying a bench from the inch figure without measuring the width is a reliable way to own a set that does not fit."),
        h2("The arithmetic"),
        p("From inches to centimetres, multiply by 2.54. 1 in = 2.54 cm. 2 in = 5.08 cm. 10 in = 25.4 cm. A quarter inch is 0.635 cm. Three eighths of an inch is 0.9525 cm, not 1 cm. Fractions of an inch have to become decimals before you multiply, or you convert the trade name instead of the length."),
        p("From centimetres to inches, divide by 2.54. 10 cm is 3.937 inches. 30 cm is 11.811 inches. 100 cm is 39.370 inches. An A4 sheet is 21.0 cm wide, 8.27 inches. Calling it 8 inches cuts off about 7 mm."),
        table("Inches and centimetres", ["Inches", "Centimetres", "Note"], [
          ["1", "2.54", "the definition"],
          ["6", "15.24", "a small screen, diagonal"],
          ["12", "30.48", "one foot"],
          ["27", "68.58", "a common monitor, diagonal"],
          ["36", "91.44", "one yard"]
        ]),
        h2("Examples"),
        p("A shelf drawing says 31.5 inches. 31.5 × 2.54 = 80.01 cm. That is 80 cm for any practical cut. Guessing from 30 inches times 2.5 and adding a bit lands near 75 cm plus a hope, and the shelf misses the cabinet."),
        p("A pipe is marked 3/4 inch. 0.75 × 2.54 = 1.905 cm. In catalogues, 3/4 inch is often the name of the thread, not the inside diameter you can check with calipers. Convert the number you were given, and read whether it is an outside diameter or the name of the fitting."),
        p("A door opening in an American description is 30 inches wide. That is 76.2 cm. Metric interior doors are often discussed as 80 or 90 cm overall, and the modules differ. 30 inches is not a 70 cm door leaf. Measure the frame, translate once, and compare with the hole."),
        h2("Mistakes"),
        ul([
          "Using 2.5 cm per inch. You lose 0.4 mm on every inch.",
          "Reading a screen size as a width.",
          "Mixing feet and inches. 5 feet 4 inches is 64 inches, 162.56 cm, not 5.4 feet.",
          "Using a historical local inch. It belongs in a museum note, not on a current drawing."
        ]),
        p("In a workshop, millimetres are often clearer than inches carried to two decimals. Convert to millimetres when the fit is tight, and keep two decimal inches only when the other person truly orders in inches. The factor 2.54 does not change with that choice.")
      ]
    )
  },
  {
    id: "ft-m",
    links: [{ from: "ft", to: "m" }],
    sv: doc(
      "fot-till-meter",
      "Hur många meter är en fot?",
      "En fot är exakt 0,3048 meter. Tre fot är en yard, 0,9144 m.",
      [
        h2("Fot, inte ungefär 30 centimeter"),
        p("Den internationella foten är exakt 0,3048 meter, eller 30,48 centimeter. Den är tolv internationella tum, och varje tum är 2,54 cm, så 12 × 2,54 = 30,48 utan rest. Tre fot är en yard, 0,9144 m. Säger du att en fot är 30 cm har du tappat 4,8 mm. På en tio fots vägg är det 4,8 cm, en list som inte möter hörnet."),
        p("Fot används fortfarande i takhöjd, båtlängd, flyghöjd i en del länder och i amerikanska byggbeskrivningar. I Sverige är meter och centimeter det som står på ritningen. Omvandlingen är till för att läsa den utländska siffran en gång, inte för att tänka i fot resten av dagen."),
        p("Fot och kvadratfot är olika frågor. En sida på 10 fot är 3,048 m. En yta på 10 fot gånger 10 fot är 100 kvadratfot, ungefär 9,29 kvadratmeter, inte 3 meter något. Längdgångern och ytfaktorn får inte bytas. Den här guiden är bara längden."),
        h2("Tal att ha i huvudet och tal att räkna med"),
        p("1 fot = 0,3048 m. 3 fot = 0,9144 m. 6 fot = 1,8288 m, en vanlig kroppslängd i engelska mått. 10 fot = 3,048 m. 50 fot = 15,24 m. 100 fot = 30,48 m. För en person räcker två decimaler i meter, eller hela centimeter. För en bro eller en mast, behåll centimetern."),
        p("Åt andra hållet är en meter 3,28084 fot. 2 meter är 6,56168 fot. En takhöjd på 2,40 m är 7,874 fot, alltså 7 fot och 0,874 × 12 = 10,5 tum. Att säga 8 fot är 2,44 m, fyra centimeter för högt. I en dörröppning är de fyra centimetrarna skillnaden mellan att gå rak och att luta sig."),
        table("Fot och meter", ["Fot", "Meter", "Centimeter"], [
          ["1", "0,3048", "30,48"],
          ["3", "0,9144", "91,44"],
          ["6", "1,8288", "182,88"],
          ["10", "3,048", "304,8"],
          ["100", "30,48", "3 048"]
        ]),
        h2("Exempel"),
        p("En båt annonseras som 28 fot. 28 × 0,3048 = 8,534 m. Det är skrovlängden i den enhet annonsen valde, inte nödvändigtvis längden över allt enligt en svensk mäklare. Jämför samma definition, inte bara talet."),
        p("En takhöjd är 8 fot. 8 × 0,3048 = 2,438 m. En svensk våning med 2,40 i tak är alltså något lägre. En bokhylla på 240 cm går inte in utan att sågas."),
        p("Någon säger 5 fot 11 tum. Fem fot är 1,524 m och elva tum är 0,2794 m. Summan är 1,8034 m, eller 180 cm. Att läsa 5,11 fot som ett decimaltal ger 1,558 m och en person som plötsligt blivit 25 cm kortare."),
        h2("Fel"),
        ul([
          "Att ta 30 cm per fot. Felet är 4,8 mm per fot.",
          "Att skriva fot och tum som ett decimaltal. 5 fot 10 tum är inte 5,10 fot.",
          "Att använda fotfaktorn på en yta.",
          "Att blanda survey foot och internationell fot. Skillnaden är liten, men på en lång kartering finns den. Sajten använder 0,3048 m."
        ]),
        p("Mät i den enhet ritningen redan använder och översätt en gång på slutet. Att byta varje delmått och avrunda däremellan bygger ett snett rum. För en människa räcker centimeter. För ett passningsmått, stanna i millimeter.")
      ]
    ),
    en: doc(
      "foot-to-metre",
      "How many metres are in a foot?",
      "A foot is exactly 0.3048 metres. Three feet are a yard, 0.9144 m.",
      [
        h2("A foot is not quite 30 centimetres"),
        p("The international foot is exactly 0.3048 metres, or 30.48 centimetres. It is twelve international inches, and each inch is 2.54 cm, so 12 × 2.54 = 30.48 with nothing left over. Three feet are a yard, 0.9144 m. Calling a foot 30 cm drops 4.8 mm. On a ten-foot wall that is 4.8 cm, a trim piece that misses the corner."),
        p("Feet are still used for ceiling height, boat length, aviation in some countries, and American building descriptions. Metric drawings speak metres and centimetres. The conversion is for reading the foreign figure once, not for thinking in feet for the rest of the day."),
        p("Feet and square feet are different questions. A side of 10 feet is 3.048 m. A floor of 10 feet by 10 feet is 100 square feet, about 9.29 square metres, not three metres of anything. The length factor and the area factor must not be swapped. This guide is length only."),
        h2("Figures to remember and figures to calculate"),
        p("1 foot = 0.3048 m. 3 feet = 0.9144 m. 6 feet = 1.8288 m, a common height in English measures. 10 feet = 3.048 m. 50 feet = 15.24 m. 100 feet = 30.48 m. For a person, two decimals in metres, or whole centimetres, are enough. For a bridge or a mast, keep the centimetre."),
        p("The other way, a metre is 3.28084 feet. 2 metres are 6.56168 feet. A ceiling of 2.40 m is 7.874 feet, which is 7 feet and 0.874 × 12 = 10.5 inches. Saying 8 feet is 2.44 m, four centimetres too tall. In a doorway those four centimetres are the difference between walking straight and ducking."),
        table("Feet and metres", ["Feet", "Metres", "Centimetres"], [
          ["1", "0.3048", "30.48"],
          ["3", "0.9144", "91.44"],
          ["6", "1.8288", "182.88"],
          ["10", "3.048", "304.8"],
          ["100", "30.48", "3,048"]
        ]),
        h2("Examples"),
        p("A boat is advertised as 28 feet. 28 × 0.3048 = 8.534 m. That is the hull length in the unit the advert chose, not necessarily length overall as a metric broker would define it. Compare the same definition, not only the number."),
        p("A ceiling is 8 feet. 8 × 0.3048 = 2.438 m. A flat described as 2.40 m to the ceiling is slightly lower. A bookcase of 240 cm will not stand up without a cut."),
        p("Someone says 5 feet 11 inches. Five feet are 1.524 m and eleven inches are 0.2794 m. The sum is 1.8034 m, or 180 cm. Reading 5.11 feet as a decimal gives 1.558 m and a person who has suddenly lost 25 cm."),
        h2("Mistakes"),
        ul([
          "Using 30 cm per foot. The error is 4.8 mm per foot.",
          "Writing feet and inches as a decimal. 5 feet 10 inches is not 5.10 feet.",
          "Using the foot factor on an area.",
          "Mixing the survey foot with the international foot. The gap is small, but a long survey can see it. This site uses 0.3048 m."
        ]),
        p("Measure in the unit the drawing already uses and translate once at the end. Converting every partial length and rounding in between builds a crooked room. For a person, centimetres are enough. For a fitted piece, stay in millimetres.")
      ]
    )
  },
  {
    id: "mi-km",
    links: [{ from: "mi", to: "km" }],
    sv: doc(
      "engelsk-mil-till-kilometer",
      "Hur lång är en engelsk mil i kilometer?",
      "En engelsk mil är 1,609344 kilometer. En svensk mil är 10 kilometer och är ett annat mått.",
      [
        h2("Tre olika mil"),
        p("Ordet mil betyder inte samma sak i Sverige och i USA. Den engelska milen, statute mile, är 1 609,344 meter, alltså 1,609344 km. Den svenska milen är 10 km. Den nautiska milen är 1 852 meter. ConvSparks sida för mile använder den engelska. Tar du en svensk mil när skylten säger mile har du räknat mer än sex gånger för långt."),
        p("Faktorn 1,609344 kommer av att milen är 5 280 fot och foten är 0,3048 m. 5 280 × 0,3048 = 1 609,344 meter exakt. Avrundar du till 1,6 km tappar du 9,3 meter per mil. På ett maraton, 26,2 engelska mil, är det omkring 250 meter, mer än ett varv på en liten bana. 26,2 × 1,609344 = 42,165 km. Den officiella maratondistansen är 42,195 km. Skillnaden ligger i att 26,2 är en avrundning av 26,21875, inte i faktorn."),
        p("En minnesregel gånger 1,6 duger för att veta om en resa är tre eller fyra mil i svenskt tal. Den duger inte när du ska svänga av vid en avfart som ligger 0,3 mile bort. 0,3 × 1,609344 = 0,483 km, ungefär 480 meter. Gånger 1,6 ger 480 meter också, så just där syns felet knappt. På 40 mile blir 1,6 till 64,0 km och 1,609344 till 64,37 km. 370 meter är en hel avfart i tät trafik."),
        h2("Båda riktningarna"),
        p("Från engelsk mil till kilometer gångrar du med 1,609344. 1 mi = 1,609 km. 5 mi = 8,047 km. 10 mi = 16,093 km. 50 mi = 80,467 km. 100 mi = 160,934 km. En decimal i kilometer räcker mot ett vägmärke. Fler siffror behövs om du lägger ihop etapper."),
        p("Från kilometer till engelsk mil delar du med 1,609344. 1 km är 0,621 mile. 10 km, en svensk mil, är 6,214 mile. 42,195 km är 26,219 mile. 100 km är 62,137 mile. Att säga 100 km är 60 mile ligger 3,4 km fel, en liten by förbi."),
        table("Engelsk mil och kilometer", ["Mile", "Kilometer", "Svensk mil"], [
          ["1", "1,609", "0,16"],
          ["5", "8,047", "0,80"],
          ["10", "16,093", "1,61"],
          ["26,219", "42,195", "4,22"],
          ["62,137", "100", "10"]
        ]),
        h2("Exempel"),
        p("En hyrbil i USA visar att hotellet ligger 12 mile bort. 12 × 1,609344 = 19,31 km. I en svensk bil med kilometerräknare är det knappt två svenska mil. Att säga en och en halv svensk mil är 15 km och gör att du letar hotellet för tidigt."),
        p("Ett lopp är 10 km. Det är 6,214 engelska mil, inte 6 mile jämnt. 6 mile är 9,656 km. Skillnaden är 344 meter, en lång spurtssträcka om du jämför tider med en amerikansk vän som sprang 6 mile."),
        p("En skylt säger 1/4 mile till avfarten. Det är 0,402 km, 402 meter. I motorvägsfart har du ungefär femton sekunder. Räkna inte om en gång till medan du byter fil."),
        h2("Fel"),
        ul([
          "Att ta en svensk mil, 10 km, när texten säger mile.",
          "Att ta 1,6 och summera många etapper utan att gå tillbaka till 1,609344.",
          "Att blanda nautisk mil, 1,852 km, med landmil.",
          "Att översätta en fart i mph med samma känsla som en sträcka. Farten har en egen sida."
        ]),
        p("På en biltur i Sverige stannar du i kilometer. Den engelska milen kommer in via en hyrbil, ett lopp eller ett datablad. Översätt skylten en gång, avrunda till en decimal, och kör. Lägg inte ihop avrundade mile om du ska träffa en adress.")
      ]
    ),
    en: doc(
      "mile-to-km",
      "How long is a mile in kilometres?",
      "A statute mile is 1.609344 kilometres. A Scandinavian mil is 10 kilometres and is a different measure.",
      [
        h2("Three different miles"),
        p("The word mile does not travel well. The statute mile used on ConvSpark is 1,609.344 metres, or 1.609344 km. A Swedish or Norwegian mil is 10 km. A nautical mile is 1,852 metres. If you read a road sign in miles as a Scandinavian mil, you have made the trip more than six times too long."),
        p("The factor 1.609344 is 5,280 feet times 0.3048 m. 5,280 × 0.3048 = 1,609.344 metres exactly. Rounding to 1.6 km drops 9.3 metres per mile. On a marathon, often quoted as 26.2 miles, that is about 250 metres, more than a lap of a small track. 26.2 × 1.609344 = 42.165 km. The official marathon is 42.195 km. The gap is the rounding of 26.21875 miles down to 26.2, not the factor."),
        p("Multiplying by 1.6 is fine for knowing whether a drive is short or long. It is not fine when the exit is 0.3 mile ahead and you are adding many such pieces. 0.3 × 1.609344 = 0.483 km. Times 1.6 it is 0.480 km, so one sign hides the error. Over 40 miles, 1.6 gives 64.0 km and 1.609344 gives 64.37 km. 370 metres is a whole exit in thick traffic."),
        h2("Both directions"),
        p("From statute miles to kilometres, multiply by 1.609344. 1 mi = 1.609 km. 5 mi = 8.047 km. 10 mi = 16.093 km. 50 mi = 80.467 km. 100 mi = 160.934 km. One decimal in kilometres is enough against a road sign. Keep more digits if you are adding stages."),
        p("From kilometres to statute miles, divide by 1.609344. 1 km is 0.621 mile. 10 km, one Scandinavian mil, is 6.214 miles. 42.195 km is 26.219 miles. 100 km is 62.137 miles. Calling 100 km 60 miles is 3.4 km out, a small village past the turn."),
        table("Statute miles and kilometres", ["Miles", "Kilometres", "Scandinavian mil"], [
          ["1", "1.609", "0.16"],
          ["5", "8.047", "0.80"],
          ["10", "16.093", "1.61"],
          ["26.219", "42.195", "4.22"],
          ["62.137", "100", "10"]
        ]),
        h2("Examples"),
        p("A hire car in the United States says the hotel is 12 miles away. 12 × 1.609344 = 19.31 km. In a car that thinks in kilometres that is just under two Scandinavian mil. Calling it one and a half puts you at 15 km and makes you look for the hotel too early."),
        p("A race is 10 km. That is 6.214 statute miles, not 6 miles exactly. 6 miles is 9.656 km. The difference is 344 metres, a long sprint if you compare times with a friend who ran a 6 mile event."),
        p("A sign says 1/4 mile to the exit. That is 0.402 km, 402 metres. At motorway speed you have about fifteen seconds. Do not convert it a second time while you change lanes."),
        h2("Mistakes"),
        ul([
          "Using a 10 km mil when the text says mile.",
          "Using 1.6 and adding many stages without going back to 1.609344.",
          "Mixing a nautical mile, 1.852 km, with a land mile.",
          "Treating a speed in mph as if it were the same feeling as a distance. Speed has its own page."
        ]),
        p("On a drive at home, stay in kilometres or miles, whichever the signs use. Translate a foreign sign once, round to one decimal, and drive. Do not add rounded miles if you need to hit an address.")
      ]
    )
  }
];
