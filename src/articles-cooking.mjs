function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const COOKING = {
  "sv:cup_us:ml": piece(
    "Amerikansk cup till milliliter behövs när ett recept från USA ska mätas med en europeisk kanna.",
    [
      "En US cup är 8 fluid ounce, 236,588 milliliter. Den är inte en kaffekopp och inte den metriska cupen på 250 ml. Skillnaden är 13 ml per cup, ungefär en matsked. I en sockerkaka med tre cup märks det.",
      "1 cup mjöl är 237 ml volym, men väger ungefär 120 gram om det är vetemjöl. Sidan räknar volym. En våg är säkrare för mjöl, eftersom hur du öser ändrar mängden. 1/2 cup är 118 ml. 1/4 cup är 59 ml.",
      "Avrunda till hela milliliter. Skriv inte 240 om receptet är känsligt för vätska. 250 ml, en vanlig europeisk cup, är 1,06 US cup och är för mycket om du följer ett amerikanskt recept slaviskt.",
      "Hållpunkter: 1 cup = 237 ml, 2 cup = 473 ml och 1/3 cup = 79 ml."
    ],
    [
      { q: "Är en cup 2,5 dl?", a: "Nej. 2,5 dl är 250 ml, den metriska cupen. Den amerikanska är 237 ml." },
      { q: "Väger en cup mjöl 237 gram?", a: "Nej. 237 är milliliter. Vetemjöl väger ungefär hälften. Socker väger mer. Sidan byter inte till gram." },
      { q: "Hur många matskedar är en cup?", a: "16 amerikanska matskedar. En sådan är 14,8 ml, inte 15 ml exakt." },
      { q: "Ska jag packa mjölet?", a: "Receptet måste säga det. Omvandlingen antar bara volymen. Packat mjöl får plats mer massa i samma cup." }
    ]
  ),
  "en:cup_us:ml": piece(
    "US cups to millilitres is what you need when a recipe from the United States has to be measured with a metric jug.",
    [
      "A US cup is 8 fluid ounces, 236.588 millilitres. It is not a teacup and not the metric cup of 250 ml. The gap is 13 ml per cup, about a tablespoon. In a cake with three cups it shows.",
      "1 cup of flour is 237 ml of volume, but it weighs about 120 grams if it is wheat flour. The page converts volume. A scale is safer for flour, because how you scoop changes the amount. 1/2 cup is 118 ml. 1/4 cup is 59 ml.",
      "Round to the nearest millilitre. Do not write 240 if the recipe is sensitive to liquid. 250 ml, a common metric cup, is 1.06 US cups and is too much if you follow an American recipe strictly.",
      "Checks: 1 cup = 237 ml, 2 cups = 473 ml, and 1/3 cup = 79 ml."
    ],
    [
      { q: "Is a cup 250 ml?", a: "Not the US cup. 250 ml is the metric cup. The American one is 237 ml." },
      { q: "Does a cup of flour weigh 237 grams?", a: "No. 237 is millilitres. Wheat flour weighs about half of that. Sugar weighs more. The page does not switch to grams." },
      { q: "How many tablespoons are in a cup?", a: "16 US tablespoons. One of those is 14.8 ml, not exactly 15 ml." },
      { q: "Should I pack the flour?", a: "The recipe has to say. The conversion only assumes the volume. Packed flour fits more mass in the same cup." }
    ]
  ),
  "sv:tbsp_us:ml": piece(
    "Amerikansk matsked till milliliter används i såser och medicin där skeden inte är den svenska 15-millilitersskeden.",
    [
      "En US tablespoon är en halv fluid ounce, 14,7868 milliliter. Tre sådana är en fluid ounce. Sexton är en cup. Den metriska matskeden är 15 ml. Skillnaden är 0,2 ml, liten i en gryta och synlig om du räknar tjugo skedar.",
      "2 msk olja är 29,6 ml. 1 msk vanilj är 14,8 ml. En sked som du öser rågad rymmer mer än definitionen. Recept menar oftast struken sked om inget annat sägs.",
      "Avrunda till en decimal för bakning och till hela milliliter för en gryta. Byt inte till vikt. En matsked mjöl väger ungefär 8 gram, inte 15.",
      "Hållpunkter: 1 msk = 14,8 ml, 3 msk = 44,4 ml och 8 msk = 118 ml, en halv cup."
    ],
    [
      { q: "Kan jag använda en 15 ml-sked?", a: "Ja i en sås. I en sockerkaka med många skedar, räkna med 14,8 om receptet är amerikanskt." },
      { q: "Hur många teskedar går det på en matsked?", a: "Tre amerikanska. Varje tesked är 4,93 ml." },
      { q: "Är en rågad sked dubbelt så stor?", a: "Inte exakt. Den kan vara hälften till igen. Receptet måste säga rawgad eller struken." },
      { q: "Passar det för hostmedicin?", a: "Bara om flaskan säger tablespoon och menar US. Många flaskor menar 15 ml. Läs etiketten." }
    ]
  ),
  "en:tbsp_us:ml": piece(
    "US tablespoons to millilitres is for sauces and medicine where the spoon is not the metric 15 millilitre spoon.",
    [
      "A US tablespoon is half a fluid ounce, 14.7868 millilitres. Three of them make a fluid ounce. Sixteen make a cup. The metric tablespoon is 15 ml. The gap is 0.2 ml, small in a pot and visible if you count twenty spoons.",
      "2 tablespoons of oil is 29.6 ml. 1 tablespoon of vanilla is 14.8 ml. A heaped spoon holds more than the definition. Recipes usually mean a level spoon unless they say otherwise.",
      "Round to one decimal for baking and to the nearest millilitre for a stew. Do not switch to weight. A tablespoon of flour weighs about 8 grams, not 15.",
      "Checks: 1 tbsp = 14.8 ml, 3 tbsp = 44.4 ml, and 8 tbsp = 118 ml, half a cup."
    ],
    [
      { q: "Can I use a 15 ml spoon?", a: "Yes in a sauce. In a cake with many spoons, count 14.8 if the recipe is American." },
      { q: "How many teaspoons are in a tablespoon?", a: "Three US teaspoons. Each is 4.93 ml." },
      { q: "Is a heaped spoon twice as big?", a: "Not exactly. It can be half as much again. The recipe has to say heaped or level." },
      { q: "Does this work for cough medicine?", a: "Only if the bottle says tablespoon and means US. Many bottles mean 15 ml. Read the label." }
    ]
  ),
  "sv:tsp_us:ml": piece(
    "Amerikansk tesked till milliliter är måttet för bakpulver, salt och extrakt i recept från USA.",
    [
      "En US teaspoon är en tredjedels tablespoon, 4,9289 milliliter. Den metriska teskeden är 5 ml. Skillnaden är sju hundradels milliliter. För salt i en gryta spelar det ingen roll. För jäst i ett litet degspad gör det det om du har många teskedar.",
      "1 tsk vaniljextrakt är 4,9 ml. 1/2 tsk salt är 2,5 ml. 1/4 tsk är 1,2 ml. En kryddmått i Sverige är ofta 1 ml och är inte en tesked.",
      "Avrunda till en decimal. Ösa inte rågat om receptet säger level. En rågad tesked bakpulver kan jäsa sönder kakan. Sidan antar den definierade volymen.",
      "Hållpunkter: 1 tsk = 4,93 ml, 3 tsk = 14,8 ml och 6 tsk = 29,6 ml, en fluid ounce."
    ],
    [
      { q: "Är en tesked 5 ml?", a: "Nästan. Den amerikanska är 4,93 ml. Den metriska är 5 ml. I ett recept från USA är 4,93 rätt." },
      { q: "Hur många teskedar är en matsked?", a: "Tre. Det gäller både i USA och i det metriska köket, även om skedarna är lite olika stora." },
      { q: "Vad är 1/8 tesked?", a: "0,62 ml. Det är svårt att mäta. En nypa är inte ett standardmått." },
      { q: "Kan jag väga bakpulver i stället?", a: "Ja, och det är ofta bättre. En tesked bakpulver väger ungefär 4 gram. Sidan ger bara volymen." }
    ]
  ),
  "en:tsp_us:ml": piece(
    "US teaspoons to millilitres is the measure for baking powder, salt and extract in recipes from the United States.",
    [
      "A US teaspoon is one third of a tablespoon, 4.9289 millilitres. The metric teaspoon is 5 ml. The gap is seven hundredths of a millilitre. For salt in a stew it does not matter. For yeast in a small dough it does if you have many teaspoons.",
      "1 teaspoon of vanilla extract is 4.9 ml. 1/2 teaspoon of salt is 2.5 ml. 1/4 teaspoon is 1.2 ml. A measuring pinch is often 1 ml and is not a teaspoon.",
      "Round to one decimal. Do not heap the spoon if the recipe says level. A heaped teaspoon of baking powder can blow a cake apart. The page assumes the defined volume.",
      "Checks: 1 tsp = 4.93 ml, 3 tsp = 14.8 ml, and 6 tsp = 29.6 ml, one fluid ounce."
    ],
    [
      { q: "Is a teaspoon 5 ml?", a: "Almost. The American one is 4.93 ml. The metric one is 5 ml. In a US recipe, 4.93 is the right figure." },
      { q: "How many teaspoons are in a tablespoon?", a: "Three. That is true in both the US and the metric kitchen, even though the spoons differ slightly." },
      { q: "What is 1/8 teaspoon?", a: "0.62 ml. That is hard to measure. A pinch is not a standard measure." },
      { q: "Can I weigh the baking powder instead?", a: "Yes, and it is often better. A teaspoon of baking powder weighs about 4 grams. The page only gives the volume." }
    ]
  ),
  "sv:cup_m:ml": piece(
    "Metrisk cup till milliliter är den cup som är satt till 250 milliliter, vanlig i Australien, Nya Zeeland och en del europeiska recept.",
    [
      "En metric cup är exakt 250 ml, 2,5 deciliter. Den är större än den amerikanska cupen på 237 ml. Ett recept som säger cup utan land är tvetydigt. Om det kommer från Australien är 250 ml rätt gissning. Om det kommer från USA är det 237.",
      "1 cup socker är 250 ml volym och väger ungefär 200 gram om det är strösocker. 3/4 cup är 188 ml, inte 187,5 om du redan avrundat cupen. Räkna 0,75 × 250 = 187,5 och avrunda sist.",
      "Faktorn är exakt. Ingen orsak att skriva 240 eller 250 huller om buller. Halv cup är 125 ml. Det är ett vanligt glas, inte ett vinprovarglas.",
      "Hållpunkter: 1 cup = 250 ml, 1/2 cup = 125 ml och 2 cup = 500 ml."
    ],
    [
      { q: "Hur vet jag om cupen är metrisch?", a: "Receptet säger metric, eller det kommer från Australien eller Nya Zeeland. Annars kan det vara 237 ml." },
      { q: "Är 250 ml en kopp kaffe?", a: "En stor kopp. En vanlig kaffekopp är närmare 150 till 180 ml. Måttenheten är inte porslinet." },
      { q: "Hur många matskedar är en metric cup?", a: "Ungefär 16,7 metriska matskedar på 15 ml. Det går inte jämnt upp. Mät hellre 250 ml." },
      { q: "Ska mjöl vägas?", a: "Gärna. 250 ml vetemjöl är ungefär 130 gram, beroende på hur det öses. Volymen är ändå 250 ml." }
    ]
  ),
  "en:cup_m:ml": piece(
    "Metric cups to millilitres is the cup fixed at 250 millilitres, common in Australia, New Zealand and some European recipes.",
    [
      "A metric cup is exactly 250 ml, 2.5 decilitres. It is larger than the US cup of 237 ml. A recipe that says cup without a country is ambiguous. If it comes from Australia, 250 ml is the right guess. If it comes from the United States, it is 237.",
      "1 cup of sugar is 250 ml of volume and weighs about 200 grams if it is caster sugar. 3/4 cup is 188 ml, not 187.5 if you already rounded the cup. Compute 0.75 × 250 = 187.5 and round last.",
      "The factor is exact. There is no reason to write 240 or 250 at random. Half a cup is 125 ml. That is a common glass, not a tasting glass.",
      "Checks: 1 cup = 250 ml, 1/2 cup = 125 ml, and 2 cups = 500 ml."
    ],
    [
      { q: "How do I know the cup is metric?", a: "The recipe says metric, or it comes from Australia or New Zealand. Otherwise it may be 237 ml." },
      { q: "Is 250 ml a cup of coffee?", a: "A large one. An ordinary coffee cup is closer to 150 to 180 ml. The measuring unit is not the china." },
      { q: "How many tablespoons are in a metric cup?", a: "About 16.7 metric tablespoons of 15 ml. It does not divide evenly. Measure 250 ml instead." },
      { q: "Should flour be weighed?", a: "Preferably. 250 ml of wheat flour is about 130 grams, depending on how it is scooped. The volume is still 250 ml." }
    ]
  ),
  "sv:tbsp_m:ml": piece(
    "Metrisk matsked till milliliter är köksmåttet 15 milliliter, inte den amerikanska skeden på 14,8.",
    [
      "En metric tablespoon är 15 ml, en centiliter och en halv. Tre teskedar på 5 ml fyller den. En deciliter är 100 ml, alltså 6 matskedar och 10 ml över, inte 6 jämna skedar. Räkna 100 ÷ 15 = 6,67.",
      "2 msk olivolja är 30 ml. 4 msk soja är 60 ml. En sås som säger en matsked honung är 15 ml, ungefär 21 gram, eftersom honung är tyngre än vatten. Sidan ger volymen.",
      "Faktorn är exakt. Avrunda inte 15 till 14,8 om receptet är svenskt. Det talet är den amerikanska skeden. Struken sked om inget annat står.",
      "Hållpunkter: 1 msk = 15 ml, 2 msk = 30 ml och 10 msk = 150 ml."
    ],
    [
      { q: "Är en matsked alltid 15 ml?", a: "I metersystemet, ja. I ett amerikanskt recept är den 14,8 ml. Skillnaden är liten men den är definierad." },
      { q: "Hur många matskedar är en deciliter?", a: "6 och 2/3. 100 ml delat med 15. Sex skedar är 90 ml." },
      { q: "Väger en matsked smör 15 gram?", a: "Ungefär, eftersom smör ligger nära vatten. Olja är lättare, sirap tyngre. Volymen är 15 ml oavsett." },
      { q: "Ska skeden vara rågad?", a: "Nej, om receptet inte säger det. Definitionen är struken." }
    ]
  ),
  "en:tbsp_m:ml": piece(
    "Metric tablespoons to millilitres is the kitchen measure of 15 millilitres, not the US spoon of 14.8.",
    [
      "A metric tablespoon is 15 ml, a centilitre and a half. Three teaspoons of 5 ml fill it. A decilitre is 100 ml, so 6 tablespoons and 10 ml over, not 6 even spoons. 100 ÷ 15 = 6.67.",
      "2 tablespoons of olive oil is 30 ml. 4 tablespoons of soy sauce is 60 ml. A sauce that says one tablespoon of honey is 15 ml, about 21 grams, because honey is heavier than water. The page gives the volume.",
      "The factor is exact. Do not round 15 down to 14.8 if the recipe is metric. That figure is the US spoon. A level spoon unless the recipe says otherwise.",
      "Checks: 1 tbsp = 15 ml, 2 tbsp = 30 ml, and 10 tbsp = 150 ml."
    ],
    [
      { q: "Is a tablespoon always 15 ml?", a: "In the metric system, yes. In a US recipe it is 14.8 ml. The gap is small, but it is defined." },
      { q: "How many tablespoons are in a decilitre?", a: "6 and 2/3. 100 ml divided by 15. Six spoons is 90 ml." },
      { q: "Does a tablespoon of butter weigh 15 grams?", a: "About, because butter is close to water. Oil is lighter, syrup is heavier. The volume is 15 ml either way." },
      { q: "Should the spoon be heaped?", a: "No, unless the recipe says so. The definition is level." }
    ]
  ),
  "sv:floz_us:cup_us": piece(
    "Amerikansk fluid ounce till cup används när ett recept blandar uns och cup, båda i det amerikanska köket.",
    [
      "En US cup är 8 fluid ounce. En fluid ounce är alltså en åttondels cup, 0,125 cup. 4 fl oz är en halv cup. 16 fl oz är två cup, en pint i USA. Pint och cup hänger ihop: två cup är en pint.",
      "6 fl oz juice är 0,75 cup. 1 fl oz extrakt är 2 matskedar, inte en cup. Det är lätt att ta i för mycket om du tänker uns som en stor sked. 1 fl oz är 29,6 ml.",
      "Faktorn är exakt, 8. Avrunda cup till två decimaler, 0,13 snarare än 0,125 om måttet är grovt, men behåll 0,125 om du har åttondelsstreck. Vikt-uns ingår inte. 8 oz ost är massa, ungefär 227 gram, inte en cup.",
      "Hållpunkter: 2 fl oz = 0,25 cup, 8 fl oz = 1 cup och 12 fl oz = 1,5 cup."
    ],
    [
      { q: "Hur många uns är en cup?", a: "Åtta fluid ounce. Inte åtta vikt-uns. Etiketten måste säga fl oz." },
      { q: "Är 16 fl oz en pint?", a: "Ja, en US pint. Den är 473 ml, två cup. En imperial pint är 568 ml." },
      { q: "Kan jag mäta 0,125 cup?", a: "Det är 2 matskedar. Lättare än att gissa en åttondel av en cup." },
      { q: "Varför blir ost i uns inte en cup?", a: "Därför att uns utan fl är vikt. En cup ost beror på hur den är riven. Sidan räknar vätskevolym." }
    ]
  ),
  "en:floz_us:cup_us": piece(
    "US fluid ounces to cups is for a recipe that mixes ounces and cups, both in the American kitchen.",
    [
      "A US cup is 8 fluid ounces. One fluid ounce is therefore an eighth of a cup, 0.125 cup. 4 fl oz is half a cup. 16 fl oz is two cups, a US pint. Pint and cup are tied: two cups make a pint.",
      "6 fl oz of juice is 0.75 cup. 1 fl oz of extract is 2 tablespoons, not a cup. It is easy to pour too much if you think of an ounce as a large spoon. 1 fl oz is 29.6 ml.",
      "The factor is exact, 8. Round cups to two decimals, 0.13 rather than 0.125 if the measure is coarse, but keep 0.125 if you have eighth marks. Weight ounces are not included. 8 oz of cheese is mass, about 227 grams, not a cup.",
      "Checks: 2 fl oz = 0.25 cup, 8 fl oz = 1 cup, and 12 fl oz = 1.5 cup."
    ],
    [
      { q: "How many ounces are in a cup?", a: "Eight fluid ounces. Not eight weight ounces. The label has to say fl oz." },
      { q: "Is 16 fl oz a pint?", a: "Yes, a US pint. It is 473 ml, two cups. An imperial pint is 568 ml." },
      { q: "Can I measure 0.125 cup?", a: "That is 2 tablespoons. Easier than guessing an eighth of a cup." },
      { q: "Why is cheese in ounces not a cup?", a: "Because ounces without fl are weight. A cup of cheese depends on how it is grated. The page converts liquid volume." }
    ]
  )
};
