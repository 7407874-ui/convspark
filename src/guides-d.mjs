import { doc, h2, p, table, ul } from "./guide-shape.mjs";

export const GUIDES_D = [
  {
    id: "spoon-ml",
    links: [{ from: "tsp_us", to: "ml" }, { from: "tbsp_us", to: "ml" }, { from: "tbsp_m", to: "ml" }],
    sv: doc("sked-till-ml", "Hur många ml är en tesked?", "Amerikansk tesked 4,929 ml, matsked 14,787 ml. Metrisk tesked 5 ml, matsked 15 ml.", [
      h2("Skeden i lådan är inte en enhet"),
      p("En receptsked är ett volymmått, inte den sked du äter soppa med. Den amerikanska teskeden är 4,92892159375 ml, en 768-del av en amerikansk gallon. Den amerikanska matskeden är tre sådana, 14,78676478125 ml. Den metriska teskeden är exakt 5 ml och den metriska matskeden exakt 15 ml. Tre mot en stämmer i båda systemen. Själva skeden är olika stor."),
      p("Skillnaden på en tesked är 0,071 ml. På en nypa salt syns den inte. Tio matskedar, en sås eller en dos som någon skrivit av från en amerikansk bok och mätt med ett europeiskt 15 ml-mått, skiljer 2,1 ml. För bakpulver i en liten kaka kan det räcka. För hostmedicin är det ett skäl att använda sprutan i paketet."),
      p("Svenska recept säger oftast tsk och msk och menar 5 och 15 ml, eller de säger ml direkt. Amerikanska säger tsp och tbsp. Moderna australiska böcker ligger nära de metriska måtten. Äldre brittiska matskedar kunde vara större än 15 ml. När boken tiger, titta på landet och året innan du väljer faktor."),
      p("En deciliter är 100 ml, alltså 20 metriska teskedar eller 6,67 metriska matskedar. 100 delat med 14,787 är 6,76 amerikanska matskedar. Den som säger att en deciliter är 6 matskedar har valt system utan att säga vilket, och ligger en sked fel i det ena av dem."),
      h2("Exempel"),
      p("Ett recept säger 2 msk vanilj. Amerikanskt är det 29,57 ml, samma som en fluid ounce. Metriskt är det 30 ml. I en smet är skillnaden en droppe. I en uppmätt shot är den en procent."),
      p("Jäst säger 2 1/4 tsk. Amerikanskt är det 11,09 ml. Mäter du 2,25 gånger 5 ml får du 11,25 ml. Torrjäst tål det oftare än färsk. Följ paketet om det anger gram."),
      p("En medicin säger 5 ml och du bara har en amerikansk tesked. En sked är 4,93 ml. Två skedar är 9,86 ml, nästan dubbelt. Dubbla inte skeden för att kompensera. Använd ett märkt mått."),
      table("Skedar i milliliter", ["Sked", "ml"], [["1 US tsk", "4,929"], ["1 US msk", "14,787"], ["1 metrisk tsk", "5"], ["1 metrisk msk", "15"], ["1 dl", "20 metriska tsk"]]),
      h2("Fel"),
      ul(["Att ta 15 ml för en amerikansk matsked när dosen är exakt.", "Att ta en soppsked ur lådan och kalla den matsked.", "Att väga salt när receptet säger sked. Kornstorleken ändrar vikten.", "Att blanda systemen i samma recept utan att skriva om hela listan."]),
      p("För vardagsmat duger 5 och 15. För bakning som redan är kinkig, och för allt som är en dos, använd milliliter och det mått som hör till flaskans land. Omvandlaren ger volymen. Den vet inte om skeden var rågad.")
    ]),
    en: doc("spoon-to-ml", "How many millilitres are in a teaspoon?", "A US teaspoon is 4.929 ml and a US tablespoon is 14.787 ml. Metric spoons are 5 ml and 15 ml.", [
      h2("The spoon in the drawer is not a unit"),
      p("A recipe spoon is a volume, not the spoon you eat soup with. The US teaspoon is 4.92892159375 ml, one 768th of a US gallon. The US tablespoon is three of those, 14.78676478125 ml. The metric teaspoon is exactly 5 ml and the metric tablespoon is exactly 15 ml. Three-to-one holds in both systems. The spoon itself does not."),
      p("The gap on one teaspoon is 0.071 ml. A pinch of salt will not show it. Ten tablespoons, a sauce or a dose copied from an American book and measured with a European 15 ml spoon, differ by 2.1 ml. For baking powder in a small cake that can be enough. For cough syrup it is a reason to use the syringe in the box."),
      p("Swedish recipes usually say tsk and msk and mean 5 and 15 ml, or they say ml outright. American recipes say tsp and tbsp. Modern Australian books sit near the metric spoons. Older British tablespoons could be larger than 15 ml. When the book is silent, look at the country and the year before you pick a factor."),
      p("A decilitre is 100 ml, which is 20 metric teaspoons or 6.67 metric tablespoons. 100 divided by 14.787 is 6.76 US tablespoons. Anyone who says a decilitre is 6 tablespoons has chosen a system without naming it, and is a spoon out in one of them."),
      h2("Examples"),
      p("A recipe says 2 tbsp of vanilla. In US spoons that is 29.57 ml, one fluid ounce. In metric spoons it is 30 ml. In a batter the gap is a drop. In a measured shot it is one percent."),
      p("Yeast says 2 1/4 tsp. In US spoons that is 11.09 ml. Measuring 2.25 times 5 ml gives 11.25 ml. Dry yeast forgives that more often than fresh yeast. Follow the packet if it gives grams."),
      p("A medicine says 5 ml and you only have a US teaspoon. One spoon is 4.93 ml. Two spoons are 9.86 ml, almost double. Do not double the spoon to compensate. Use a marked measure."),
      table("Spoons in millilitres", ["Spoon", "ml"], [["1 US tsp", "4.929"], ["1 US tbsp", "14.787"], ["1 metric tsp", "5"], ["1 metric tbsp", "15"], ["100 ml", "20 metric tsp"]]),
      h2("Mistakes"),
      ul(["Using 15 ml for a US tablespoon when the dose is exact.", "Taking a soup spoon from the drawer and calling it a tablespoon.", "Weighing salt when the recipe says a spoon. Grain size changes the weight.", "Mixing the two systems in one recipe without rewriting the whole list."]),
      p("For everyday food, 5 and 15 are fine. For fussy baking, and for anything that is a dose, use millilitres and the measure that belongs to the bottle's country. The converter returns the volume. It does not know whether the spoon was heaped.")
    ])
  }
];
