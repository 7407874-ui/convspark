import { doc, h2, p, table, ul } from "./guide-shape.mjs";

export const GUIDES_C = [
  {
    id: "mph-kmh",
    links: [{ from: "mph", to: "kmh" }],
    sv: doc("mph-till-kmh", "Hur fort är mph i km/h?", "En mile i timmen är 1,609344 km/h. 60 mph är 96,6 km/h, inte 100.", [
      h2("Samma mil som på kartan, fast per timme"),
      p("En mile per hour är en engelsk mil i timmen. Milen är 1,609344 km, så farten är 1,609344 km/h per mph. Det är inte en ungefärlig växelkurs. 30 mph är 48,28 km/h. 50 mph är 80,47 km/h. 70 mph är 112,65 km/h. 100 km/h är 62,14 mph, inte 60. Den som säger att 100 är 60 har kört 3,4 km/h för fort mot skylten, eller för sakta, beroende på vilket håll man läser."),
      p("Svenska vägmärken står i km/h. En hyrbil i USA eller Storbritannien kan ha mph på mätaren och mph på skylten. Felet är att läsa mph-talet som om det redan vore km/h. 30 på en brittisk skylt är en bostadsgata kring 48 km/h, nära ett svenskt 50-märke men inte samma gräns. 70 på en brittisk motorväg är 113 km/h. Norsk och svensk motorväg är ofta skyltad 110. Följ skylten du ser, inte en omvandling du minns från igår."),
      p("Hastighetsmätaren visar ofta lite för högt. Omvandlingen är exakt. Klockan i bilen är det inte. Lita på en decimal mot skylten och inte på tiondelen i mätaren. Knop är en annan fart: en nautisk mil i timmen, 1,852 km/h. Den ersätter inte mph på land."),
      h2("Räkna innan du tittar upp"),
      p("Gångra mph med 1,609344. 20 mph = 32,19 km/h. 25 mph = 40,23 km/h. 35 mph = 56,33 km/h. 55 mph = 88,51 km/h. 60 mph = 96,56 km/h. 80 mph = 128,75 km/h. Dela km/h med 1,609344 åt andra hållet. 80 km/h är 49,71 mph. 110 km/h är 68,35 mph. 120 km/h är 74,56 mph."),
      table("mph och km/h", ["mph", "km/h", "Ungefärligt svenskt märke"], [
        ["20", "32,2", "30"],
        ["30", "48,3", "50"],
        ["50", "80,5", "80"],
        ["60", "96,6", "inte 100"],
        ["70", "112,7", "110"]
      ]),
      h2("Exempel"),
      p("Du hyr en bil i Kalifornien och skylten säger 65. 65 × 1,609344 = 104,6 km/h. Det är inte hundra jämnt och inte svensk motorväg. Håll 65 på mätaren om den är i mph, inte 65 som om den vore km/h."),
      p("En vän säger att hen körde 80 hela vägen. Fråga enheten. 80 mph är 129 km/h. 80 km/h är 50 mph. Samma ord, två lagliga världar."),
      p("En cykeldator kan ställas om mellan mph och km/h. Ett pass på 30 km blir 18,6 mile. Medelhastighet 25 km/h är 15,5 mph. Jämför inte Strava-rundor förrän båda visar samma enhet."),
      h2("Fel"),
      ul([
        "Att läsa 60 mph som 100 km/h. Det är 96,6.",
        "Att läsa 30 mph som 50 km/h. Det är 48,3.",
        "Att använda knop på en landsväg.",
        "Att lita på mätarens sista streck. Det visar ofta högt."
      ]),
      p("Översätt skylten en gång när du sätter dig i bilen, skriv de tre farterna du kommer att se på en lapp, och titta sedan på vägen. En omvandling i en rondell är sämre än en lapp på ratten.")
    ]),
    en: doc("mph-to-kmh", "How fast is mph in km/h?", "One mile per hour is 1.609344 km/h. 60 mph is 96.6 km/h, not 100.", [
      h2("The same mile as the map, per hour"),
      p("A mile per hour is one statute mile in an hour. The mile is 1.609344 km, so the speed is 1.609344 km/h for each mph. It is not a rough exchange rate. 30 mph is 48.28 km/h. 50 mph is 80.47 km/h. 70 mph is 112.65 km/h. 100 km/h is 62.14 mph, not 60. Anyone who calls 100 sixty has read the sign 3.4 km/h off, fast or slow depending on the direction."),
      p("Road signs in Sweden are in km/h. A hire car in the United States or Britain may show mph on the dial and mph on the sign. The mistake is to read the mph figure as if it were already km/h. 30 on a British sign is a residential street around 48 km/h, near a 50 km/h sign and not the same limit. 70 on a British motorway is 113 km/h. Swedish motorways are often signed 110. Follow the sign you can see."),
      p("Speedometers often read a little high. The conversion is exact. The needle is not. Trust one decimal against the sign and not the last mark on the dial. A knot is a different speed: one nautical mile per hour, 1.852 km/h. It does not replace mph on land."),
      h2("Do the sum before you look up"),
      p("Multiply mph by 1.609344. 20 mph = 32.19 km/h. 25 mph = 40.23 km/h. 35 mph = 56.33 km/h. 55 mph = 88.51 km/h. 60 mph = 96.56 km/h. 80 mph = 128.75 km/h. Divide km/h by 1.609344 the other way. 80 km/h is 49.71 mph. 110 km/h is 68.35 mph. 120 km/h is 74.56 mph."),
      table("mph and km/h", ["mph", "km/h", "Nearby metric sign"], [
        ["20", "32.2", "30"],
        ["30", "48.3", "50"],
        ["50", "80.5", "80"],
        ["60", "96.6", "not 100"],
        ["70", "112.7", "110"]
      ]),
      h2("Examples"),
      p("You hire a car in California and the sign says 65. 65 × 1.609344 = 104.6 km/h. That is not a round hundred and not a Swedish motorway. Hold 65 on the dial if the dial is in mph. Do not hold 65 as though it were km/h."),
      p("A friend says they drove at 80 the whole way. Ask the unit. 80 mph is 129 km/h. 80 km/h is 50 mph. One sentence, two legal worlds."),
      p("A bike computer can switch between mph and km/h. A 30 km ride is 18.6 miles. An average of 25 km/h is 15.5 mph. Do not compare two rides until both head units show the same unit."),
      h2("Mistakes"),
      ul([
        "Reading 60 mph as 100 km/h. It is 96.6.",
        "Reading 30 mph as 50 km/h. It is 48.3.",
        "Using knots on a highway.",
        "Trusting the last mark on the speedometer. It often reads high."
      ]),
      p("Translate the signs once when you sit down, write the three speeds you will actually see on a slip of paper, and then watch the road. A conversion in a roundabout is worse than a note on the wheel.")
    ])
  },
  {
    id: "gal-l",
    links: [{ from: "gal_us", to: "l" }, { from: "gal_uk", to: "l" }],
    sv: doc("gallon-till-liter", "Hur många liter är en gallon?", "En amerikansk gallon är 3,785411784 liter. En brittisk gallon är 4,54609 liter.", [
      h2("Två kannor med samma namn"),
      p("Gallonen som står på en amerikansk bensindunk är 3,785411784 liter. Gallonen som står i äldre brittiska mått, imperial gallon, är 4,54609 liter. Skillnaden är 0,761 liter, ungefär en vinflaska, på varje gallon. En bil som drar 6 liter per 100 km får därför olika miles per gallon i de två länderna, fast själva förbrukningen är densamma. Den här guiden håller isär kannorna."),
      p("Den amerikanska gallonen är 231 kubiktum. Den brittiska definierades från tio pund vatten under bestämda villkor och är större. Ingen av dem är 4 liter jämnt, och ingen är 5. Säger du en gallon ungefär fyra liter har du beskrivit den brittiska inom en deciliter och den amerikanska en dryg deciliter för högt. På en 20-liters dunk är det skillnaden mellan fem amerikanska gallon, 18,93 liter, och fyra brittiska, 18,18 liter."),
      p("Mjölk, färg och bensin använder volymen, inte vikten. En gallon mjölk och en gallon bensin rymmer samma antal liter och väger inte lika. Omvandlaren byter volym. Den säger inte vad kannan väger."),
      h2("Siffror"),
      p("1 US gal = 3,785411784 l. 2 = 7,571 l. 5 = 18,927 l. 10 = 37,854 l. 15 = 56,781 l. 1 UK gal = 4,54609 l. 2 = 9,092 l. 5 = 22,730 l. Från liter till amerikansk gallon delar du med 3,785411784. 10 liter är 2,642 US gal. 50 liter, en vanlig tank, är 13,209 US gal."),
      table("Gallon i liter", ["Antal", "US gallon", "UK gallon"], [
        ["1", "3,785 l", "4,546 l"],
        ["2", "7,571 l", "9,092 l"],
        ["5", "18,927 l", "22,730 l"],
        ["10", "37,854 l", "45,461 l"]
      ]),
      h2("Exempel"),
      p("En färgburk säger 1 gal och är köpt i USA. Du behöver 3,79 liter, inte 4,55. Köper du en brittisk burk med samma siffra får du mer färg än väggen bad om, eller mindre om du räknat åt fel håll."),
      p("Tanklocket rymmer 60 liter. I en amerikansk mätare är det 15,85 gallon. Står pumpen i liter spelar gallonen ingen roll. Står den i gallon måste du veta vilken, annars tankar du en vinflaska fel per varv."),
      p("Ett recept säger 1/2 gallon buljong. Amerikanskt är det 1,893 liter. Brittiskt är det 2,273 liter. Soppan tål skillnaden. En kemikalie i samma text gör det inte."),
      h2("Fel"),
      ul([
        "Att ta 4 liter för båda. Bara den brittiska ligger nära.",
        "Att ta 3,8 liter för den brittiska. Den är 4,546.",
        "Att väga gallonen. Olja och vatten skiljer sig.",
        "Att blanda quart i talet. Fyra US quart är en US gallon."
      ]),
      p("Läs landet på burken innan du räknar. USA och nästan allt som exporteras därifrån är 3,785 liter. Äldre brittiska mått och en del Commonwealth-texter är 4,546 liter. Tvivlar du, mät upp en liter och se hur långt kannan räcker, i stället för att gissa namnet.")
    ]),
    en: doc("gallon-to-litres", "How many litres are in a gallon?", "A US gallon is 3.785411784 litres. An imperial gallon is 4.54609 litres.", [
      h2("Two cans with one name"),
      p("The gallon on an American fuel can is 3.785411784 litres. The gallon in older British measures, the imperial gallon, is 4.54609 litres. The gap is 0.761 litres, about a bottle of wine, on every gallon. A car that uses 6 litres per 100 km therefore posts a different miles-per-gallon figure in the two countries even though the thirst is the same. This guide keeps the cans apart."),
      p("The US gallon is 231 cubic inches. The imperial gallon was tied to ten pounds of water under stated conditions and is larger. Neither is exactly 4 litres, and neither is 5. Saying a gallon is about four litres describes the British one within a decilitre and overstates the American one by more than a decilitre. On a 20 litre jerry can the choice is five US gallons, 18.93 litres, against a bit more than four imperial gallons."),
      p("Milk, paint and petrol use the volume, not the weight. A gallon of milk and a gallon of petrol hold the same number of litres and do not weigh the same. The converter changes volume. It does not say what the can weighs."),
      h2("Figures"),
      p("1 US gal = 3.785411784 l. 2 = 7.571 l. 5 = 18.927 l. 10 = 37.854 l. 15 = 56.781 l. 1 UK gal = 4.54609 l. 2 = 9.092 l. 5 = 22.730 l. From litres to US gallons, divide by 3.785411784. 10 litres is 2.642 US gal. 50 litres, a common tank, is 13.209 US gal."),
      table("Gallons in litres", ["Count", "US gallon", "Imperial gallon"], [
        ["1", "3.785 l", "4.546 l"],
        ["2", "7.571 l", "9.092 l"],
        ["5", "18.927 l", "22.730 l"],
        ["10", "37.854 l", "45.461 l"]
      ]),
      h2("Examples"),
      p("A paint tin says 1 gal and was bought in the United States. You need 3.79 litres, not 4.55. A British tin with the same printed number holds more paint than the wall asked for, or less if you converted the wrong way."),
      p("The filler takes 60 litres. On a US pump that is 15.85 gallons. If the pump is in litres the gallon does not matter. If it is in gallons you have to know which, or you are out by a bottle of wine on each fill."),
      p("A recipe says 1/2 gallon of stock. In US measure that is 1.893 litres. In imperial measure it is 2.273 litres. Soup survives the difference. A chemical in the same sentence does not."),
      h2("Mistakes"),
      ul([
        "Using 4 litres for both. Only the imperial gallon is close.",
        "Using 3.8 litres for the imperial gallon. It is 4.546.",
        "Weighing the gallon. Oil and water differ.",
        "Folding quarts into the number without noticing. Four US quarts make one US gallon."
      ]),
      p("Read the country on the tin before you calculate. The United States, and almost everything exported from there, is 3.785 litres. Older British measures and some Commonwealth texts are 4.546 litres. If you are unsure, pour a litre and see how far the can goes, instead of guessing the name.")
    ])
  }
];
