function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const FUEL = {
  "sv:l100:mpgus": piece(
    "Liter per 100 kilometer mot amerikanska miles per gallon vänder skalan. Lägre liter är högre mpg.",
    [
      "L/100 km säger hur många liter som går åt för att köra 100 kilometer. Amerikansk mpg säger hur många miles du kommer på en US gallon, 3,785 liter. Ju snålare bil, desto mindre blir det första talet och desto större det andra. De är omvända, inte proportionella.",
      "6 L/100 km är 39,2 mpg med amerikansk gallon. 8 L/100 km är 29,4 mpg. 5 L/100 km är 47,0 mpg. En törstig bil på 12 L/100 km är 19,6 mpg. Dubblar du förbrukningen i liter halveras mpg.",
      "Avrunda till en decimal i mpg för en jämförelse och till heltal i en annons. Byt inte till brittisk gallon i efterhand. Den ger ett högre mpg-tal för samma bil, eftersom gallonen är större. Siffran gäller den körning som mättes, inte en garanti i motlut.",
      "Hållpunkter: 5 L/100 km = 47,0 mpg, 7 L/100 km = 33,6 mpg och 10 L/100 km = 23,5 mpg."
    ],
    [
      { q: "Varför blir mpg lägre när litertalet stiger?", a: "Därför att mpg mäter hur långt du kommer på en given mängd. Mer bränsle per sträcka betyder kortare sträcka per bränsle." },
      { q: "Är 40 mpg ungefär 6 liter?", a: "39,2 mpg är 6 L/100 km. 40 mpg är 5,9 L/100 km. Nära, men inte samma." },
      { q: "Gäller talet i stad och på landsväg?", a: "Bara för den förbrukning du skrev in. Blandad körning är ett annat mätvärde." },
      { q: "Vilken gallon är det?", a: "Den amerikanska, 3,785 liter. Brittisk mpg ligger högre för samma liter per 100 km." }
    ]
  ),
  "en:l100:mpgus": piece(
    "Litres per 100 kilometres to US miles per gallon turns the scale over. Fewer litres means higher mpg.",
    [
      "L/100 km says how many litres it takes to drive 100 kilometres. US mpg says how many miles you travel on a US gallon, 3.785 litres. The thriftier the car, the smaller the first number and the larger the second. They are reciprocals, not a straight proportion.",
      "6 L/100 km is 39.2 mpg on a US gallon. 8 L/100 km is 29.4 mpg. 5 L/100 km is 47.0 mpg. A thirsty car at 12 L/100 km is 19.6 mpg. Double the litres and the mpg is cut in half.",
      "Round to one decimal mpg for a comparison and to a whole number in an advert. Do not switch to the imperial gallon afterwards. That produces a higher mpg for the same car, because the gallon is larger. The figure is the driving you measured, not a promise uphill.",
      "Checks: 5 L/100 km = 47.0 mpg, 7 L/100 km = 33.6 mpg, and 10 L/100 km = 23.5 mpg."
    ],
    [
      { q: "Why does mpg fall when the litre figure rises?", a: "Because mpg measures how far you go on a fixed amount. More fuel per distance means less distance per fuel." },
      { q: "Is 40 mpg about 6 litres?", a: "39.2 mpg is 6 L/100 km. 40 mpg is 5.9 L/100 km. Close, but not the same." },
      { q: "Does the number cover city and highway?", a: "Only for the consumption you typed. Combined driving is a different measurement." },
      { q: "Which gallon is this?", a: "The US gallon, 3.785 litres. Imperial mpg sits higher for the same litres per 100 km." }
    ]
  ),
  "sv:mpgus:l100": piece(
    "Amerikanska miles per gallon till liter per 100 kilometer vänder ett amerikanskt annonstal till den skala svenska tester använder.",
    [
      "Ju högre mpg, desto mindre bensin per mil. 30 mpg är 7,84 L/100 km. 25 mpg är 9,41 L/100 km. 40 mpg är 5,88 L/100 km. En bil som går från 20 till 40 mpg har halverat förbrukningen i liter, inte sänkt den med 20 enheter.",
      "Räkningen använder US gallon. En brittisk annons med samma mpg-siffra dricker mer, eftersom deras gallon är större. 30 imperial mpg är inte 7,84 L/100 km. Elbilar i miles per kWh är en annan kvot.",
      "Avrunda till en decimal i L/100 km. Skillnaden mellan 7,8 och 7,84 är liten på en tank, men den summeras om du jämför tio bilar. Siffran säger inget om literpriset.",
      "Hållpunkter: 20 mpg = 11,8 L/100 km, 30 mpg = 7,8 L/100 km och 50 mpg = 4,7 L/100 km."
    ],
    [
      { q: "Varför är 20 mpg inte dubbelt så törstig som 40 i liter på ett enkelt sätt?", a: "Den är exakt dubbelt så törstig. 11,8 är det dubbla mot 5,9. Skillnaden i mpg-tal, 20, är inte ett litertal." },
      { q: "Kan jag använda brittiska mpg här?", a: "Nej. Sidan antar amerikansk gallon. Brittisk mpg har en egen omvandling och ger färre liter för samma siffra." },
      { q: "Ingår stadskörning?", a: "Bara om mpg-talet du skrev var uppmätt i stad. EPA:s city och highway är olika tester." },
      { q: "Hur många liter går åt på 100 miles?", a: "Det är en annan fråga. 30 mpg betyder 100/30 gallon på 100 miles, ungefär 12,6 liter, inte L/100 km." }
    ]
  ),
  "en:mpgus:l100": piece(
    "US miles per gallon to litres per 100 kilometres turns an American advert figure into the scale metric tests use.",
    [
      "The higher the mpg, the less fuel per distance. 30 mpg is 7.84 L/100 km. 25 mpg is 9.41 L/100 km. 40 mpg is 5.88 L/100 km. A car that goes from 20 to 40 mpg has halved its consumption in litres, not cut it by 20 units.",
      "The arithmetic uses the US gallon. A British advert with the same mpg number drinks more, because their gallon is larger. 30 imperial mpg is not 7.84 L/100 km. Electric cars in miles per kWh are a different ratio.",
      "Round to one decimal L/100 km. The gap between 7.8 and 7.84 is small on one tank, but it adds up if you compare ten cars. The figure says nothing about the price per litre.",
      "Checks: 20 mpg = 11.8 L/100 km, 30 mpg = 7.8 L/100 km, and 50 mpg = 4.7 L/100 km."
    ],
    [
      { q: "Why is 20 mpg not simply 20 units thirstier than 40?", a: "It is exactly twice as thirsty. 11.8 is double 5.9. The gap in the mpg numbers, 20, is not a litre figure." },
      { q: "Can I type imperial mpg here?", a: "No. The page assumes a US gallon. Imperial mpg has its own conversion and means fewer litres for the same number." },
      { q: "Is city driving included?", a: "Only if the mpg you typed was measured in the city. EPA city and highway are different tests." },
      { q: "How many litres for 100 miles?", a: "That is a different question. 30 mpg means 100/30 gallons in 100 miles, about 12.6 litres, not L/100 km." }
    ]
  ),
  "sv:l100:mpguk": piece(
    "Liter per 100 kilometer mot brittiska miles per gallon använder den större imperial-gallonen.",
    [
      "En imperial gallon är 4,546 liter. Samma bil får därför ett högre mpg-tal i Storbritannien än i USA. 6 L/100 km är 47,1 mpg imperial, mot 39,2 mpg med amerikansk gallon. Skalan är fortfarande omvänd.",
      "8 L/100 km är 35,3 mpg. 5 L/100 km är 56,5 mpg. En bil på 10 L/100 km är 28,2 mpg. Äldre brittiska tester skrev ofta mpg utan att säga imperial. Om texten är från Storbritannien före den metriska märkningen är det den här gallon.",
      "Avrunda till en decimal. Byt inte resultatets mpg till en amerikansk jämförelsesajt utan att gå tillbaka till liter. 47 mpg UK är inte 47 mpg US.",
      "Hållpunkter: 5 L/100 km = 56,5 mpg, 7 L/100 km = 40,4 mpg och 10 L/100 km = 28,2 mpg."
    ],
    [
      { q: "Varför är brittiska mpg högre?", a: "Gallonen rymmer mer. Du kommer längre på en gallon även om bilen dricker lika många liter per kilometer." },
      { q: "Är 40 mpg UK ungefär 7 liter?", a: "40,4 mpg är 7 L/100 km. 40 mpg är 7,06 L/100 km." },
      { q: "Gäller det diesel och bensin lika?", a: "Ja för volymen. Energiinnehållet per liter skiljer, men omvandlingen bryr sig bara om liter och miles." },
      { q: "Hur känner jag igen imperial?", a: "Texten säger UK, imperial eller kommer från en brittisk källa. Annars är US-sidan säkrare." }
    ]
  ),
  "en:l100:mpguk": piece(
    "Litres per 100 kilometres to imperial miles per gallon uses the larger imperial gallon.",
    [
      "An imperial gallon is 4.546 litres. The same car therefore gets a higher mpg figure in Britain than in the United States. 6 L/100 km is 47.1 imperial mpg, against 39.2 mpg on a US gallon. The scale is still reversed.",
      "8 L/100 km is 35.3 mpg. 5 L/100 km is 56.5 mpg. A car at 10 L/100 km is 28.2 mpg. Older British tests often printed mpg without saying imperial. If the text is from Britain before metric labels, this is the gallon.",
      "Round to one decimal. Do not take the resulting mpg to an American comparison site without going back to litres. 47 mpg UK is not 47 mpg US.",
      "Checks: 5 L/100 km = 56.5 mpg, 7 L/100 km = 40.4 mpg, and 10 L/100 km = 28.2 mpg."
    ],
    [
      { q: "Why is British mpg higher?", a: "The gallon holds more. You travel farther on one gallon even if the car drinks the same litres per kilometre." },
      { q: "Is 40 mpg UK about 7 litres?", a: "40.4 mpg is 7 L/100 km. 40 mpg is 7.06 L/100 km." },
      { q: "Does it treat diesel and petrol the same?", a: "Yes for the volume. The energy per litre differs, but the conversion only cares about litres and miles." },
      { q: "How do I recognise imperial?", a: "The text says UK or imperial, or it comes from a British source. Otherwise the US page is safer." }
    ]
  ),
  "sv:kml:l100": piece(
    "Kilometer per liter till liter per 100 kilometer vänder en snålhetssiffra till den officiella europeiska skalan.",
    [
      "Km/l säger hur långt du kommer på en liter. L/100 km säger hur många liter 100 kilometer kostar i bränsle. Sambandet är 100 delat med km/l. 20 km/l är 5,00 L/100 km. 15 km/l är 6,67 L/100 km. 10 km/l är 10 L/100 km.",
      "En bil som gör 18 km/l på landsväg drar 5,56 L/100 km där, inte nödvändigtvis i stan. Dubblar du km/l halveras L/100 km. Skillnaden mellan 12 och 14 km/l är 1,19 L/100 km, inte två liter.",
      "Avrunda till två decimaler under 10 L/100 km och till en decimal över. Gallon ingår inte. 15 km/l är inte ett mpg-tal. För att komma till mpg måste du veta vilken gallon.",
      "Hållpunkter: 25 km/l = 4 L/100 km, 12,5 km/l = 8 L/100 km och 8 km/l = 12,5 L/100 km."
    ],
    [
      { q: "Varför dela 100 med km/l?", a: "Därför att 100 kilometer delat med hur många kilometer du får per liter ger antalet liter." },
      { q: "Är 20 km/l dubbelt så bra som 10?", a: "Ja i sträcka per liter, och hälften så många liter per 100 km. 5 mot 10." },
      { q: "Kan jag jämföra med mpg direkt?", a: "Nej. Gör om till L/100 km först, eller till mpg med rätt gallon. Skalorna är inte linjära mot varandra." },
      { q: "Ingår tomgång?", a: "Bara om den ingick i körningen som gav km/l. En stillastående bil har ingen sträcka och alltså inget km/l." }
    ]
  ),
  "en:kml:l100": piece(
    "Kilometres per litre to litres per 100 kilometres turns a thrift figure into the official European scale.",
    [
      "Km/l says how far you go on one litre. L/100 km says how many litres 100 kilometres cost in fuel. The link is 100 divided by km/l. 20 km/l is 5.00 L/100 km. 15 km/l is 6.67 L/100 km. 10 km/l is 10 L/100 km.",
      "A car that does 18 km/l on a highway uses 5.56 L/100 km there, not necessarily in town. Double the km/l and the L/100 km is cut in half. The gap between 12 and 14 km/l is 1.19 L/100 km, not two litres.",
      "Round to two decimals below 10 L/100 km and to one decimal above. Gallons are not included. 15 km/l is not an mpg figure. Reaching mpg means knowing which gallon.",
      "Checks: 25 km/l = 4 L/100 km, 12.5 km/l = 8 L/100 km, and 8 km/l = 12.5 L/100 km."
    ],
    [
      { q: "Why divide 100 by km/l?", a: "Because 100 kilometres divided by how many kilometres you get per litre is the number of litres." },
      { q: "Is 20 km/l twice as good as 10?", a: "Yes in distance per litre, and half as many litres per 100 km. 5 against 10." },
      { q: "Can I compare with mpg directly?", a: "No. Go to L/100 km first, or to mpg with the right gallon. The scales are not linear against each other." },
      { q: "Is idling included?", a: "Only if it was part of the drive that produced the km/l. A stationary car has no distance and therefore no km/l." }
    ]
  )
};
