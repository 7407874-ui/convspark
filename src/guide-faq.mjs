/** Two visible questions per guide. Answers stay on that guide only. */
export const GUIDE_FAQ = {
  "cup-dl": {
    sv: [
      { q: "Är en amerikansk cup 2,5 dl?", a: "Nej. Den amerikanska cupen är 2,365882 dl. 2,5 dl är den metriska koppen." },
      { q: "Vilken cup använder ett amerikanskt recept?", a: "Den lagliga amerikanska cupen, 236,5882365 ml, om receptet inte skriver metric cup." }
    ],
    en: [
      { q: "Is a US cup 250 ml?", a: "No. The legal US cup is 236.5882365 ml. 250 ml is the metric cup." },
      { q: "Which cup does an American recipe mean?", a: "The legal US cup, unless the recipe says metric cup or gives millilitres." }
    ]
  },
  "oz-g": {
    sv: [
      { q: "Är ett uns 30 gram?", a: "Nej. Ett avoirdupois-uns är 28,349523125 g. 30 g är ett överslag." },
      { q: "Gäller samma uns för vätska?", a: "Nej. Fluid ounce är volym. Den här faktorn är vikt." }
    ],
    en: [
      { q: "Is an ounce 30 grams?", a: "No. An avoirdupois ounce is 28.349523125 g. 30 g is only a rough stand-in." },
      { q: "Does this ounce measure liquid?", a: "No. A fluid ounce is volume. This factor is weight." }
    ]
  },
  "lb-kg": {
    sv: [
      { q: "Är ett pund ett halvt kilo?", a: "Nästan, men nej. Ett avoirdupois-pund är 0,45359237 kg." },
      { q: "Ingår stone i det här pundet?", a: "Ett stone är 14 sådana pund, 6,35029318 kg, och har en egen sida." }
    ],
    en: [
      { q: "Is a pound half a kilogram?", a: "Close, and still no. An avoirdupois pound is 0.45359237 kg." },
      { q: "Does this pound include stone?", a: "A stone is 14 of these pounds, 6.35029318 kg, and has its own page." }
    ]
  },
  "f-c": {
    sv: [
      { q: "Är noll Fahrenheit noll Celsius?", a: "Nej. 0 °F är −17,78 °C. Fryspunkten är 32 °F, och den är 0 °C." },
      { q: "Kan jag bara dra bort 32?", a: "Nej. Efter 32 multiplicerar du med 5 och delar med 9." }
    ],
    en: [
      { q: "Is zero Fahrenheit zero Celsius?", a: "No. 0 °F is −17.78 °C. Freezing is 32 °F, and that point is 0 °C." },
      { q: "Can I just subtract 32?", a: "No. After subtracting 32, multiply by 5 and divide by 9." }
    ]
  },
  "in-cm": {
    sv: [
      { q: "Får jag avrunda 2,54 till 2,5?", a: "Bara i huvudet. Tio tum blir då 25 cm, medan det exakta är 25,4 cm." },
      { q: "Är en skärmtum en annan tum?", a: "Nej. Diagonalen använder samma tum. Det är bildformatet som ändrar bredden." }
    ],
    en: [
      { q: "May I round 2.54 down to 2.5?", a: "Only in your head. Ten inches then look like 25 cm, and the exact length is 25.4 cm." },
      { q: "Is a screen inch a different inch?", a: "No. The diagonal uses the same inch. The aspect ratio is what changes the width." }
    ]
  },
  "ft-m": {
    sv: [
      { q: "Är en fot 30 cm?", a: "Nästan. En fot är 0,3048 m, alltså 30,48 cm. Tre fot är 0,9144 m." },
      { q: "Hur många tum går på en fot?", a: "Tolv. Byt inte fot till tum och avrunda innan du går vidare till meter." }
    ],
    en: [
      { q: "Is a foot 30 cm?", a: "Almost. A foot is 0.3048 m, which is 30.48 cm. Three feet are 0.9144 m." },
      { q: "How many inches are in a foot?", a: "Twelve. Do not convert feet to inches, round, and only then move to metres." }
    ]
  },
  "mi-km": {
    sv: [
      { q: "Är en engelsk mil en svensk mil?", a: "Nej. En engelsk mil är 1,609344 km. En svensk mil är 10 km." },
      { q: "Är en sjömil samma mil?", a: "Nej. En nautisk mil är 1,852 km och hör inte till landsvägen." }
    ],
    en: [
      { q: "Is a mile ten kilometres?", a: "No. A statute mile is 1.609344 km. A Swedish mil is the one that equals 10 km." },
      { q: "Is a nautical mile the same mile?", a: "No. A nautical mile is 1.852 km and is not a road mile." }
    ]
  },
  "mph-kmh": {
    sv: [
      { q: "Är 60 mph 100 km/h?", a: "Nära. 60 × 1,609344 = 96,56064 km/h. 100 km/h är ungefär 62 mph." },
      { q: "Gäller samma faktor för knop?", a: "Nej. En knop är en sjömil i timmen, 1,852 km/h." }
    ],
    en: [
      { q: "Is 60 mph 100 km/h?", a: "Nearly. 60 × 1.609344 = 96.56064 km/h. 100 km/h is about 62 mph." },
      { q: "Does the same factor cover knots?", a: "No. A knot is one nautical mile per hour, 1.852 km/h." }
    ]
  },
  "gal-l": {
    sv: [
      { q: "Finns det en enda gallon?", a: "Nej. Den amerikanska är 3,785411784 liter. Den brittiska är 4,54609 liter." },
      { q: "Vilken gallon står på en amerikansk färgburk?", a: "Den amerikanska, om burken inte skriver imperial eller UK." }
    ],
    en: [
      { q: "Is there only one gallon?", a: "No. The US gallon is 3.785411784 litres. The imperial gallon is 4.54609 litres." },
      { q: "Which gallon is on a US paint tin?", a: "The US gallon, unless the tin says imperial or UK." }
    ]
  },
  "spoon-ml": {
    sv: [
      { q: "Är en matsked alltid 15 ml?", a: "En metrisk matsked är 15 ml. En amerikansk är 14,78676478125 ml." },
      { q: "Är en tesked en tredjedel av matskeden?", a: "Ja i båda systemen: 5 ml mot 15 ml, och 4,92892159375 ml mot 14,78676478125 ml." }
    ],
    en: [
      { q: "Is a tablespoon always 15 ml?", a: "A metric tablespoon is 15 ml. A US tablespoon is 14.78676478125 ml." },
      { q: "Is a teaspoon one third of a tablespoon?", a: "Yes in both systems: 5 ml against 15 ml, and 4.92892159375 ml against 14.78676478125 ml." }
    ]
  },
  "ft2-m2": {
    sv: [
      { q: "Kan jag gångra med 0,30 två gånger?", a: "Nej. Arean är 0,09290304 m² per kvadratfot, inte 0,30 och sedan 0,30 igen som om det vore en längd." },
      { q: "Hur många kvadratfot är 10 m²?", a: "10 / 0,09290304 är ungefär 107,64 kvadratfot." }
    ],
    en: [
      { q: "Can I multiply by 0.30 twice?", a: "No. The area factor is 0.09290304 m² per square foot, not 0.30 applied again as if it were still a length." },
      { q: "How many square feet are in 10 m²?", a: "10 / 0.09290304 is about 107.64 square feet." }
    ]
  },
  "psi-bar": {
    sv: [
      { q: "Är 1 bar 14 psi?", a: "Nästan. 1 bar är 14,5038 psi. En psi är 0,06894757 bar." },
      { q: "Är bar och atmosfär samma sak?", a: "Nej. En atmosfär är 101 325 Pa. En bar är 100 000 Pa." }
    ],
    en: [
      { q: "Is 1 bar 14 psi?", a: "Almost. 1 bar is 14.5038 psi. One psi is 0.06894757 bar." },
      { q: "Are the bar and the atmosphere the same?", a: "No. One atmosphere is 101,325 Pa. One bar is 100,000 Pa." }
    ]
  },
  "kcal-kj": {
    sv: [
      { q: "Är en kalori på paketet en liten kalori?", a: "Nej. Livsmedel skriver nästan alltid kilokalorier. En kilokalori är 4,184 kJ." },
      { q: "Finns det en egen sida från kcal till kJ?", a: "Omvandlaren går via joule: kalori till joule, och joule till kilojoule. Faktorn är densamma." }
    ],
    en: [
      { q: "Is a food calorie the small calorie?", a: "No. Labels almost always mean kilocalories. One kilocalorie is 4.184 kJ." },
      { q: "Is there a direct kcal to kJ converter?", a: "The converter goes through the joule: calorie to joule, then joule to kilojoule. The factor is the same." }
    ]
  },
  "floz-ml": {
    sv: [
      { q: "Är en fluid ounce 30 ml?", a: "Nästan. En amerikansk fluid ounce är 29,5735295625 ml." },
      { q: "Väger en fluid ounce ett uns?", a: "Bara om vätskan har just den densiteten. Unsen i gram är en annan sida." }
    ],
    en: [
      { q: "Is a fluid ounce 30 ml?", a: "Almost. A US fluid ounce is 29.5735295625 ml." },
      { q: "Does a fluid ounce weigh an ounce?", a: "Only if the liquid has that density. The ounce in grams is a different page." }
    ]
  },
  "stone-kg": {
    sv: [
      { q: "Hur många pund är ett stone?", a: "Fjorton avoirdupois-pund, 6,35029318 kg." },
      { q: "Används stone i Sverige?", a: "Sällan. Brittisk kroppsvikt skrivs ofta så, och vågen hemma visar kilo." }
    ],
    en: [
      { q: "How many pounds are in a stone?", a: "Fourteen avoirdupois pounds, 6.35029318 kg." },
      { q: "Do Swedish scales show stone?", a: "Rarely. British body weight is often written that way, and a home scale shows kilograms." }
    ]
  },
  "c-k": {
    sv: [
      { q: "Är kelvin bara Celsius plus 273?", a: "Nästan. Skillnaden är 273,15, inte 273. Noll grader Celsius är 273,15 K." },
      { q: "Finns det negativa kelvin?", a: "Inte på den här skalan. 0 K är den absoluta nollpunkten, −273,15 °C." }
    ],
    en: [
      { q: "Is the kelvin just Celsius plus 273?", a: "Almost. The gap is 273.15, not 273. Zero degrees Celsius is 273.15 K." },
      { q: "Are there negative kelvin?", a: "Not on this scale. 0 K is absolute zero, −273.15 °C." }
    ]
  },
  "kwh-mj": {
    sv: [
      { q: "Varför är faktorn exakt 3,6?", a: "En kilowatt i 3 600 sekunder är 3 600 000 joule, alltså 3,6 MJ." },
      { q: "Är en wattimme också 3,6 av något?", a: "En wattimme är 3,6 kJ, en tusendel av kilowattimmen." }
    ],
    en: [
      { q: "Why is the factor exactly 3.6?", a: "One kilowatt for 3,600 seconds is 3,600,000 joules, which is 3.6 MJ." },
      { q: "Is a watt-hour also 3.6 of something?", a: "A watt-hour is 3.6 kJ, a thousandth of the kilowatt-hour." }
    ]
  },
  "gb-gib": {
    sv: [
      { q: "Är 1 GB en GiB?", a: "Nej. 1 GB är 0,931322575 GiB. 1 GiB är 1,073741824 GB." },
      { q: "Vilken använder en hårddiskförpackning?", a: "Nästan alltid decimala GB, steg om 1 000. Operativsystemet visar ofta GiB." }
    ],
    en: [
      { q: "Is 1 GB one GiB?", a: "No. 1 GB is 0.931322575 GiB. 1 GiB is 1.073741824 GB." },
      { q: "Which one does a drive label use?", a: "Almost always decimal GB, steps of 1,000. The operating system often shows GiB." }
    ]
  },
  "mm-in": {
    sv: [
      { q: "Hur många tum är 10 mm?", a: "10 mm är 0,393700787 tum. En tum är 25,4 mm, så tio millimeter är långt under en tum." },
      { q: "Är ett borr på 8 mm en 5/16-tum?", a: "5/16 tum är 7,9375 mm. 8 mm är en aning grövre. Byt inte utan att se skillnaden." }
    ],
    en: [
      { q: "How many inches is 10 mm?", a: "10 mm is 0.393700787 inches. An inch is 25.4 mm, so ten millimetres are well under an inch." },
      { q: "Is an 8 mm drill a 5/16 inch?", a: "5/16 inch is 7.9375 mm. 8 mm is a little thicker. Do not swap them without noticing the gap." }
    ]
  },
  "acre-ha": {
    sv: [
      { q: "Är ett acre ett halvt hektar?", a: "Mindre än så. Ett internationellt acre är 0,404685642 hektar, 4 046,8564224 m²." },
      { q: "Är acre samma sak som ett tunnland?", a: "Nej. Tunnland är ett äldre nordiskt ytmått. Acre här är det internationella, byggt på yard på 0,9144 m." }
    ],
    en: [
      { q: "Is an acre half a hectare?", a: "Less than that. An international acre is 0.404685642 hectares, 4,046.8564224 m²." },
      { q: "Is an acre an old Scandinavian tunnland?", a: "No. A tunnland is a different historical measure. The acre here is the international one, built on the 0.9144 m yard." }
    ]
  }
};
