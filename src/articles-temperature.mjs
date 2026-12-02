function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const TEMPERATURE = {
  "sv:C:F": piece(
    "Celsius till Fahrenheit är omvandlingen mellan svenska väderrapporter och amerikanska.",
    [
      "Celsiusskalan sätter 0 vid vattnets fryspunkt och 100 vid kokpunkten, vid normalt tryck. Fahrenheit sätter 32 vid fryspunkten och 212 vid kokpunkten. Avståndet mellan de punkterna är 180 fahrenheitgrader mot 100 celsiusgrader, alltså 9/5.",
      "Ett rum på 20 °C är 20 × 9/5 + 32 = 68 °F. Kroppstemperatur kring 37 °C är 98,6 °F. En sommardag på 30 °C är 86 °F. Noll grader är 32 °F, inte noll.",
      "Formeln är linjär men inte en ren gångring. Glömmer du +32 hamnar du 32 grader för lågt. Avrunda väder till heltal. För feber, behåll en decimal: 38,5 °C är 101,3 °F. Skalan säger inget om vindavkylning.",
      "Hållpunkter: 0 °C = 32 °F, 10 °C = 50 °F och 100 °C = 212 °F."
    ],
    [
      { q: "Varför inte bara gångra med två?", a: "Gånger två och plus 30 är en minnesregel. 20 °C blir då 70, mot de riktiga 68. För ett ungefärligt väder duger det, inte för ett recept." },
      { q: "Är 98,6 °F exakt 37 °C?", a: "Ja, med formeln 37 × 1,8 + 32. Kroppen varierar mer än den decimalen." },
      { q: "Gäller samma tal under noll?", a: "Ja. −10 °C är 14 °F. Minus gånger 9/5 är fortfarande minus, och sedan lägger du till 32." },
      { q: "Ingår kelvin?", a: "Inte på den här sidan. Kelvin ligger 273,15 över Celsius och har en egen omvandling." }
    ]
  ),
  "en:C:F": piece(
    "Celsius to Fahrenheit is the conversion between a metric weather report and one written in the United States.",
    [
      "The Celsius scale puts 0 at the freezing point of water and 100 at the boiling point, at ordinary pressure. Fahrenheit puts 32 at freezing and 212 at boiling. The gap is 180 Fahrenheit degrees against 100 Celsius degrees, which is 9/5.",
      "A room at 20 °C is 20 × 9/5 + 32 = 68 °F. A body temperature around 37 °C is 98.6 °F. A summer day at 30 °C is 86 °F. Zero Celsius is 32 °F, not zero.",
      "The formula is linear but not a plain multiplication. Forgetting the +32 leaves you 32 degrees low. Round weather to a whole number. For a fever, keep one decimal: 38.5 °C is 101.3 °F. The scale says nothing about wind chill.",
      "Checks: 0 °C = 32 °F, 10 °C = 50 °F, and 100 °C = 212 °F."
    ],
    [
      { q: "Why not just double it and add 30?", a: "That is a memory trick. 20 °C becomes 70, against the real 68. Fine for a glance at the weather, not for a recipe." },
      { q: "Is 98.6 °F exactly 37 °C?", a: "Yes, by 37 × 1.8 + 32. A real body moves more than that decimal." },
      { q: "Does the same formula work below zero?", a: "Yes. −10 °C is 14 °F. The negative times 9/5 stays negative, and you still add 32." },
      { q: "Where does kelvin fit?", a: "Not on this page. Kelvin sits 273.15 above Celsius and has its own conversion." }
    ]
  ),
  "sv:F:C": piece(
    "Fahrenheit till Celsius behövs när ett amerikanskt recept, en termostat eller en febertermometer ska läsas i grader Celsius.",
    [
      "Dra först bort 32, som är fryspunkten på fahrenheitskalan. Gångra sedan med 5/9. 68 °F är (68 − 32) × 5/9 = 20 °C. 212 °F är 100 °C. 32 °F är 0 °C.",
      "Ett recept som säger 350 °F är ugnsvärme: (350 − 32) × 5/9 ≈ 177 °C. Många ugnar är märkta 180 °C i det läget. 98,6 °F är 37 °C. 104 °F, hög feber, är 40 °C.",
      "Hoppa inte över minus 32. 100 °F är inte 100 × 5/9. Det är (100 − 32) × 5/9 ≈ 37,8 °C. Avrunda ugnstemperatur till närmaste 5 grader på en enkel ugn. För feber, behåll en decimal.",
      "Hållpunkter: 50 °F = 10 °C, 70 °F ≈ 21,1 °C och 32 °F = 0 °C."
    ],
    [
      { q: "Vilken ugnsiffra motsvarar 350 °F?", a: "Ungefär 177 °C. Europeiska ugnar står ofta på 180 °C för samma bakning." },
      { q: "Är 0 °F samma sak som 0 °C?", a: "Nej. 0 °F är cirka −17,8 °C. Fryspunkten för vatten är 32 °F." },
      { q: "Hur räknar jag en negativ fahrenheit?", a: "Samma formel. −4 °F är (−4 − 32) × 5/9 = −20 °C." },
      { q: "Ska jag lita på en omvandlad feber?", a: "Ja om termometern var i fahrenheit. 100,4 °F är 38 °C, en vanlig gräns för feber." }
    ]
  ),
  "en:F:C": piece(
    "Fahrenheit to Celsius is what you need when a US recipe, thermostat or fever thermometer has to be read in degrees Celsius.",
    [
      "Subtract 32 first, the freezing point on the Fahrenheit scale. Then multiply by 5/9. 68 °F is (68 − 32) × 5/9 = 20 °C. 212 °F is 100 °C. 32 °F is 0 °C.",
      "A recipe that says 350 °F is oven heat: (350 − 32) × 5/9 ≈ 177 °C. Many ovens are marked 180 °C for that setting. 98.6 °F is 37 °C. 104 °F, a high fever, is 40 °C.",
      "Do not skip the minus 32. 100 °F is not 100 × 5/9. It is (100 − 32) × 5/9 ≈ 37.8 °C. Round an oven to the nearest 5 degrees on a simple dial. For a fever, keep one decimal.",
      "Checks: 50 °F = 10 °C, 70 °F ≈ 21.1 °C, and 32 °F = 0 °C."
    ],
    [
      { q: "What oven mark matches 350 °F?", a: "About 177 °C. European ovens are often set to 180 °C for the same baking." },
      { q: "Is 0 °F the same as 0 °C?", a: "No. 0 °F is about −17.8 °C. Water freezes at 32 °F." },
      { q: "How do I convert a negative Fahrenheit?", a: "Use the same formula. −4 °F is (−4 − 32) × 5/9 = −20 °C." },
      { q: "Can I trust a converted fever?", a: "Yes if the thermometer was in Fahrenheit. 100.4 °F is 38 °C, a common fever line." }
    ]
  ),
  "sv:C:K": piece(
    "Celsius till kelvin flyttar bara nollpunkten. Ett steg är lika stort på båda skalorna.",
    [
      "Kelvin används i fysik och i många datablad. Noll kelvin är den absoluta nollpunkten. Vattnets fryspunkt ligger vid 273,15 K, inte vid 0. Därför är kelvin lika med celsius plus 273,15.",
      "20 °C är 293,15 K. 100 °C är 373,15 K. −40 °C är 233,15 K. Ett rum och en kokande kastrull skiljer 80 grader på båda skalorna.",
      "Skriv inte grader-tecken på kelvin i teknisk text. Avrunda inte bort ,15 om värdet ska tillbaka till celsius: 293 K är 19,85 °C, inte 20, om du tappade hundradelarna. För väder är kelvin fel skala.",
      "Hållpunkter: 0 °C = 273,15 K, 25 °C = 298,15 K och −273,15 °C = 0 K."
    ],
    [
      { q: "Är en kelvin lika stor som en celsiusgrad?", a: "Ja. Bara nollpunkten skiljer. En höjning på 1 °C är en höjning på 1 K." },
      { q: "Varför 273,15 och inte 273?", a: "273 är en avrundning. Definitionen bygger på 273,15. Skillnaden är 0,15 grader." },
      { q: "Kan kelvin bli negativt?", a: "Inte på den absoluta skalan. Ett negativt resultat betyder att celsius-talet var under −273,15, vilket inte är en fysisk temperatur." },
      { q: "Används det här för väder?", a: "Nej. Väder skrivs i celsius eller fahrenheit. Kelvin hör hemma i teknik och vetenskap." }
    ]
  ),
  "en:C:K": piece(
    "Celsius to kelvin only moves the zero point. One step is the same size on both scales.",
    [
      "Kelvin is used in physics and on many data sheets. Zero kelvin is absolute zero. Water freezes at 273.15 K, not at 0. So kelvin equals Celsius plus 273.15.",
      "20 °C is 293.15 K. 100 °C is 373.15 K. −40 °C is 233.15 K. A room and a boiling pot are 80 degrees apart on both scales.",
      "Technical writing does not put a degree sign on kelvin. Do not drop the .15 if the value has to come back to Celsius: 293 K is 19.85 °C, not 20, once the hundredths are gone. Weather is the wrong place for kelvin.",
      "Checks: 0 °C = 273.15 K, 25 °C = 298.15 K, and −273.15 °C = 0 K."
    ],
    [
      { q: "Is a kelvin the same size as a Celsius degree?", a: "Yes. Only the zero differs. A rise of 1 °C is a rise of 1 K." },
      { q: "Why 273.15 and not 273?", a: "273 is a rounding. The defined offset is 273.15. The gap is 0.15 degrees." },
      { q: "Can kelvin be negative?", a: "Not as a physical temperature. A negative result means the Celsius figure was below −273.15." },
      { q: "Is this used for weather?", a: "No. Weather is written in Celsius or Fahrenheit. Kelvin belongs in technical and scientific work." }
    ]
  ),
  "sv:K:C": piece(
    "Kelvin till Celsius drar bort 273,15. Skalstegen är redan lika stora.",
    [
      "Datablad för sensorer och gaser anger ofta kelvin. En verkstad som tänker i celsius behöver dra bort fryspunktens kelvin-tal. 293,15 K är exakt 20 °C. 273,15 K är 0 °C. 373,15 K är 100 °C.",
      "En sensor som rapporterar 310 K är 36,85 °C, nära kroppstemperatur. 255 K är −18,15 °C, en vanlig frys. Skriv inte 310 − 273 = 37 och tro att det är exakt.",
      "Behåll två decimaler om underlaget hade hundradelar. Absoluta nollpunkten, 0 K, är −273,15 °C och är inte ett väder. Fahrenheit får du inte genom att bara byta tecken.",
      "Hållpunkter: 273,15 K = 0 °C, 298,15 K = 25 °C och 253,15 K = −20 °C."
    ],
    [
      { q: "Räcker det att dra bort 273?", a: "För ett ungefärligt värde. 293 K minus 273 är 20, men 293,15 minus 273,15 är också 20. Tappar du ,15 på ett udda tal blir det 0,15 grader fel." },
      { q: "Vad är rumstemperatur i kelvin?", a: "Ungefär 293 K, om rummet är 20 °C. 25 °C är 298,15 K." },
      { q: "Kan jag gå vidare till fahrenheit härifrån?", a: "Inte med den här sidan. Räkna först till celsius, eller använd sidan från fahrenheit." },
      { q: "Varför saknar kelvin gradtecken?", a: "Kelvin är en absolut skala och skrivs utan ° i teknisk text. Själva storleken på steget är ändå samma som en celsiusgrad." }
    ]
  ),
  "en:K:C": piece(
    "Kelvin to Celsius subtracts 273.15. The steps are already the same size.",
    [
      "Data sheets for sensors and gases often quote kelvin. A workshop that thinks in Celsius has to subtract the freezing point's kelvin value. 293.15 K is exactly 20 °C. 273.15 K is 0 °C. 373.15 K is 100 °C.",
      "A sensor reporting 310 K is 36.85 °C, near body temperature. 255 K is −18.15 °C, a typical freezer. Do not write 310 − 273 = 37 and treat it as exact.",
      "Keep two decimal places if the source had hundredths. Absolute zero, 0 K, is −273.15 °C and is not a weather report. You do not reach Fahrenheit by changing the sign.",
      "Checks: 273.15 K = 0 °C, 298.15 K = 25 °C, and 253.15 K = −20 °C."
    ],
    [
      { q: "Is subtracting 273 good enough?", a: "For a rough value. 293 minus 273 is 20, and 293.15 minus 273.15 is also 20. Dropping the .15 on an odd figure costs 0.15 degrees." },
      { q: "What is room temperature in kelvin?", a: "About 293 K if the room is 20 °C. 25 °C is 298.15 K." },
      { q: "Can I continue on to Fahrenheit from here?", a: "Not on this page. Convert to Celsius first, or use the Fahrenheit page." },
      { q: "Why is there no degree sign on kelvin?", a: "Kelvin is an absolute scale and technical writing leaves off the °. The size of one step is still a Celsius degree." }
    ]
  ),
  "sv:F:K": piece(
    "Fahrenheit till kelvin går via båda nollpunkterna: först bort från 32, sedan upp med 273,15.",
    [
      "Formeln är (fahrenheit − 32) × 5/9 + 273,15. Fryspunkten 32 °F är 273,15 K. Kokpunkten 212 °F är 373,15 K. Rummet 68 °F är 293,15 K.",
      "En amerikansk termostat på 72 °F är (72 − 32) × 5/9 + 273,15 ≈ 295,37 K, alltså cirka 22,2 °C. 0 °F är 255,37 K. Det är kallt, men långt från absoluta nollpunkten.",
      "Gör subtraktionen av 32 före gångringen. Avrunda kelvin till två decimaler om indata var heltal i fahrenheit. Blanda inte ihop resultatet med celsius: 293 K är inte 293 °C.",
      "Hållpunkter: 32 °F = 273,15 K, 70 °F ≈ 294,26 K och 212 °F = 373,15 K."
    ],
    [
      { q: "Finns det en genväg via celsius?", a: "Ja. Räkna fahrenheit till celsius och lägg sedan till 273,15. Det är samma matematik." },
      { q: "Vad är absoluta nollpunkten i fahrenheit?", a: "Ungefär −459,67 °F. Den siffran hör hemma i fysiken, inte i väderrutan." },
      { q: "Hur känslig är ett fel på en fahrenheitgrad?", a: "En fahrenheitgrad är 5/9 kelvin, cirka 0,56 K. Ett avrundat heltal i fahrenheit flyttar kelvin mindre än ett steg." },
      { q: "Används den här omvandlingen i köket?", a: "Sällan. Köket stannar vid fahrenheit eller celsius. Kelvin syns i tekniska datablad." }
    ]
  ),
  "en:F:K": piece(
    "Fahrenheit to kelvin passes both zero points: first away from 32, then up by 273.15.",
    [
      "The formula is (Fahrenheit − 32) × 5/9 + 273.15. Freezing, 32 °F, is 273.15 K. Boiling, 212 °F, is 373.15 K. A room at 68 °F is 293.15 K.",
      "A US thermostat at 72 °F is (72 − 32) × 5/9 + 273.15 ≈ 295.37 K, about 22.2 °C. 0 °F is 255.37 K. That is cold, and still far from absolute zero.",
      "Subtract 32 before you multiply. Round kelvin to two decimal places when the input was a whole Fahrenheit number. Do not read the result as Celsius: 293 K is not 293 °C.",
      "Checks: 32 °F = 273.15 K, 70 °F ≈ 294.26 K, and 212 °F = 373.15 K."
    ],
    [
      { q: "Is there a path through Celsius?", a: "Yes. Convert Fahrenheit to Celsius, then add 273.15. It is the same arithmetic." },
      { q: "What is absolute zero in Fahrenheit?", a: "About −459.67 °F. That figure belongs in physics, not on a weather forecast." },
      { q: "How much is one Fahrenheit degree in kelvin?", a: "Five ninths of a kelvin, about 0.56 K. Rounding to a whole Fahrenheit degree moves kelvin by less than one step." },
      { q: "Is this used in the kitchen?", a: "Rarely. Kitchens stay in Fahrenheit or Celsius. Kelvin shows up on technical data sheets." }
    ]
  )
};
