function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const ENERGY = {
  "sv:kWh:MJ": piece(
    "Kilowattimme mot megajoule möts på elräkningen och i tekniska datablad för värme.",
    [
      "En kilowattimme är den energi en apparat på 1 kilowatt drar på en timme. En timme är 3 600 sekunder, och 1 000 watt gånger 3 600 sekunder är 3 600 000 joule, alltså exakt 3,6 megajoule. Faktorn är inte en avrundning.",
      "En torktumlare som drar 2,5 kWh använder 9 MJ. En villa som gör av med 15 000 kWh på ett år har använt 54 000 MJ. Det är samma energi, bara ett annat namn. Effekten i kilowatt säger inget förrän tiden är med.",
      "Avrunda till en decimal i MJ för hushållsel och behåll 3,6 exakt om du summerar många poster. Värmevärdet i ett bränsle anges ofta i MJ per kilo och är inte en elräkning.",
      "Hållpunkter: 1 kWh = 3,6 MJ, 10 kWh = 36 MJ och 0,5 kWh = 1,8 MJ."
    ],
    [
      { q: "Varför 3,6 och inte 3,600?", a: "Det är 3,6 exakt. Tre decimaler skulle bara upprepa nollor. 1 kW under 3 600 sekunder är 3,6 MJ." },
      { q: "Är kilowatt och kilowattimme samma sak?", a: "Nej. Kilowatt är effekt, hur fort energin går åt. Kilowattimme är mängden. En vattenkokare på 2 kW som står på en halvtimme drar 1 kWh." },
      { q: "Ingår nätavgiften?", a: "Nej. Sidan byter enhet på energin. Priset per kWh står på fakturan." },
      { q: "Passar det för bensin?", a: "Bara om du redan har energin i kWh eller MJ. Literns energiinnehåll är ett eget tal och ingår inte." }
    ]
  ),
  "en:kWh:MJ": piece(
    "Kilowatt-hours to megajoules meet on an electricity bill and on a technical sheet for heat.",
    [
      "A kilowatt-hour is the energy a 1 kilowatt appliance uses in one hour. An hour is 3,600 seconds, and 1,000 watts times 3,600 seconds is 3,600,000 joules, exactly 3.6 megajoules. The factor is not a rounding.",
      "A dryer that uses 2.5 kWh consumes 9 MJ. A house that uses 15,000 kWh in a year has used 54,000 MJ. It is the same energy under another name. Power in kilowatts says nothing until the time is included.",
      "Round to one decimal megajoule for household electricity and keep 3.6 exact if you are adding many lines. The heating value of a fuel, often in MJ per kilogram, is not an electricity bill.",
      "Checks: 1 kWh = 3.6 MJ, 10 kWh = 36 MJ, and 0.5 kWh = 1.8 MJ."
    ],
    [
      { q: "Why 3.6 and not 3.600?", a: "It is 3.6 exactly. Extra decimals would only repeat zeros. 1 kW for 3,600 seconds is 3.6 MJ." },
      { q: "Are kilowatts and kilowatt-hours the same?", a: "No. Kilowatts are power, how fast the energy is used. Kilowatt-hours are the amount. A 2 kW kettle run for half an hour uses 1 kWh." },
      { q: "Is the grid fee included?", a: "No. The page changes the unit of the energy. The price per kWh is on the bill." },
      { q: "Does this work for petrol?", a: "Only if you already have the energy in kWh or MJ. The energy in a litre is a separate figure and is not included." }
    ]
  ),
  "sv:kWh:kcal": piece(
    "Kilowattimme till kilokalorier jämför el med den energi som står på ett livsmedel.",
    [
      "Sidan använder den termokemiska kalorin, 4,184 joule. En kilowattimme är 3 600 000 joule, alltså 3 600 000 ÷ 4 184 ≈ 860,6 kilokalorier. Matens kalorier är egentligen kilokalorier, även när förpackningen bara säger kalorier.",
      "En timme med en platta på 1 kW är ungefär 861 kcal, mer än en rejäl lunch. En cykeltur som en mätare säger är 0,3 kWh är cirka 258 kcal, om mätaren räknar mekanisk energi och inte kroppens högre åtgång.",
      "Avrunda till hela kilokalorier för mat och behåll en decimal om du jämför med en elmätare. Kroppen har inte 100 procents verkningsgrad. 860 kcal el blir inte 860 kcal arbete i benen.",
      "Hållpunkter: 1 kWh ≈ 861 kcal, 0,1 kWh ≈ 86 kcal och 2 kWh ≈ 1 721 kcal."
    ],
    [
      { q: "Är en kalori på paketet en kilokalori?", a: "Nästan alltid. Näringsvärdet säger kcal eller Calorie med stort C. Den lilla kalorin är tusen gånger mindre." },
      { q: "Varför inte 860 jämnt?", a: "3 600 000 delat med 4 184 är 860,6. Att säga 860 räcker för en måltid, inte för en summering." },
      { q: "Kan jag räkna om träning så här?", a: "Bara grovt. En effektmätare på cykeln visar arbete mot pedalen. Kroppen gör av med mer." },
      { q: "Ingår fett och kolhydrater?", a: "Nej. Sidan byter enhet. Hur maten är sammansatt står på förpackningen." }
    ]
  ),
  "en:kWh:kcal": piece(
    "Kilowatt-hours to kilocalories compares electricity with the energy printed on food.",
    [
      "This page uses the thermochemical calorie, 4.184 joules. A kilowatt-hour is 3,600,000 joules, so 3,600,000 ÷ 4,184 ≈ 860.6 kilocalories. Food calories are really kilocalories, even when the packet just says calories.",
      "An hour on a 1 kW hob is about 861 kcal, more than a large lunch. A ride that a meter calls 0.3 kWh is about 258 kcal, if the meter counted mechanical energy and not the body's higher cost.",
      "Round to whole kilocalories for food and keep one decimal if you are matching an electricity meter. The body is not 100 percent efficient. 860 kcal of electricity is not 860 kcal of work in the legs.",
      "Checks: 1 kWh ≈ 861 kcal, 0.1 kWh ≈ 86 kcal, and 2 kWh ≈ 1,721 kcal."
    ],
    [
      { q: "Is a calorie on the packet a kilocalorie?", a: "Almost always. Nutrition labels say kcal, or Calorie with a capital C. The small calorie is a thousand times smaller." },
      { q: "Why not a round 860?", a: "3,600,000 divided by 4,184 is 860.6. Saying 860 is fine for a meal, not for a running total." },
      { q: "Can I convert exercise this way?", a: "Only roughly. A power meter on a bike shows work at the pedal. The body spends more." },
      { q: "Are fat and carbohydrate included?", a: "No. The page changes the unit. How the food is made up is on the packet." }
    ]
  ),
  "sv:cal:J": piece(
    "Kalori till joule är den lilla kalorin, inte kilokalorin på matpaketet.",
    [
      "En termokemisk kalori är exakt 4,184 joule. Tusen sådana är en kilokalori, 4 184 joule. När någon säger att ett äpple har 80 kalorier menar de nästan alltid 80 kilokalorier, 334 720 joule, inte 335 joule.",
      "100 kalorier i den lilla betydelsen är 418,4 joule, ungefär den energi som krävs för att värma 100 gram vatten en grad. 100 kilokalorier är tusen gånger mer. Läs om det står cal eller kcal.",
      "Behåll tre decimaler bara i kemin. I köket, kontrollera att du inte tappat ordet kilo. Sidan gångrar inte med tusen åt dig.",
      "Hållpunkter: 1 cal = 4,184 J, 100 cal = 418,4 J och 1 kcal = 4 184 J."
    ],
    [
      { q: "Menar förpackningen den här kalorin?", a: "Sällan. Näringsvärde i kalorier är kilokalorier. Den här sidan räknar den lilla kalorin på 4,184 joule." },
      { q: "Varför 4,184 och inte 4,2?", a: "4,184 är den definierade termokemiska kalorin. 4,2 är en avrundning som märks när du gångrar upp till kilokalorier." },
      { q: "Hur värmer 1 kalori vatten?", a: "Ungefär 1 gram vatten en grad, vid den gamla definitionen. Verkligt vatten beror på temperaturen." },
      { q: "Hur får jag matens energi i joule?", a: "Ta kilokalorierna och gångra med 4 184. Eller ta den lilla kalorin gånger tusen först." }
    ]
  ),
  "en:cal:J": piece(
    "Calories to joules uses the small calorie, not the kilocalorie on a food packet.",
    [
      "One thermochemical calorie is exactly 4.184 joules. A thousand of them is a kilocalorie, 4,184 joules. When someone says an apple has 80 calories they almost always mean 80 kilocalories, 334,720 joules, not 335 joules.",
      "100 calories in the small sense is 418.4 joules, about the energy to warm 100 grams of water by one degree. 100 kilocalories is a thousand times more. Read whether the label says cal or kcal.",
      "Keep three decimal places only in chemistry. In the kitchen, check that you have not dropped the word kilo. The page does not multiply by a thousand for you.",
      "Checks: 1 cal = 4.184 J, 100 cal = 418.4 J, and 1 kcal = 4,184 J."
    ],
    [
      { q: "Does a food packet mean this calorie?", a: "Rarely. Nutrition calories are kilocalories. This page converts the small calorie of 4.184 joules." },
      { q: "Why 4.184 and not 4.2?", a: "4.184 is the defined thermochemical calorie. 4.2 is a rounding that shows up when you scale to kilocalories." },
      { q: "How does 1 calorie warm water?", a: "About 1 gram of water by one degree, in the old definition. Real water depends on the temperature." },
      { q: "How do I get food energy in joules?", a: "Take the kilocalories and multiply by 4,184. Or take the small calorie and multiply by a thousand first." }
    ]
  ),
  "sv:J:kJ": piece(
    "Joule till kilojoule är ett prefix. Tusen joule är ett kilojoule.",
    [
      "Joule är SI-enheten för energi, samma sak som en watt under en sekund. Kilojoule står på europeiska näringsdeklarationer bredvid kilokalorierna. 1 kJ är 1 000 J. Inget annat tal ingår.",
      "En näringsrad på 880 kJ är 880 000 joule. 4 184 joule, en kilokalori, är 4,184 kJ. Ett lyft på 100 joule är 0,1 kJ, för lite för att synas som mat men nog för en fysikuppgift.",
      "Flytta decimaltecknet tre steg. Tappa inte en nolla mellan 500 J och 0,5 kJ. Avrunda näringsvärden till hela kilojoule som förpackningen gör, men räkna med de joule du faktiskt har.",
      "Hållpunkter: 1 000 J = 1 kJ, 4 184 J = 4,184 kJ och 1 J = 0,001 kJ."
    ],
    [
      { q: "Hur många kilojoule är en kilokalori?", a: "4,184 kJ. Det är samma 4,184 joule per kalori, i tusental." },
      { q: "Är joule och watt samma sak?", a: "Nej. Watt är joule per sekund. En lampa på 10 watt ger 10 joule varje sekund, 36 kJ på en timme." },
      { q: "När ska jag stanna i joule?", a: "I små mekaniska tal, under några hundra joule. Mat och elräkningar är lättare i kilojoule eller kilowattimmar." },
      { q: "Ingår verkningsgrad?", a: "Nej. 1 kJ in är inte 1 kJ nyttigt arbete om maskinen blir varm." }
    ]
  ),
  "en:J:kJ": piece(
    "Joules to kilojoules is a prefix. A thousand joules is a kilojoule.",
    [
      "The joule is the SI unit of energy, the same as one watt for one second. Kilojoules appear on European nutrition labels next to the kilocalories. 1 kJ is 1,000 J. No other number is involved.",
      "A nutrition line of 880 kJ is 880,000 joules. 4,184 joules, one kilocalorie, is 4.184 kJ. A lift of 100 joules is 0.1 kJ, too small to notice as food but enough for a physics problem.",
      "Move the decimal point three places. Do not drop a zero between 500 J and 0.5 kJ. Round nutrition the way the packet does, to whole kilojoules, but calculate with the joules you actually have.",
      "Checks: 1,000 J = 1 kJ, 4,184 J = 4.184 kJ, and 1 J = 0.001 kJ."
    ],
    [
      { q: "How many kilojoules are in a kilocalorie?", a: "4.184 kJ. That is the same 4.184 joules per calorie, in thousands." },
      { q: "Are joules and watts the same?", a: "No. Watts are joules per second. A 10 watt lamp delivers 10 joules every second, 36 kJ in an hour." },
      { q: "When should I stay in joules?", a: "For small mechanical figures, under a few hundred joules. Food and electricity bills are easier in kilojoules or kilowatt-hours." },
      { q: "Is efficiency included?", a: "No. 1 kJ in is not 1 kJ of useful work if the machine gets hot." }
    ]
  ),
  "sv:BTU:J": piece(
    "British thermal unit till joule översätter ett värmemått från amerikanska och brittiska anläggningar.",
    [
      "Den BTU sidan använder är den internationella ångtabell-närstående definitionen på 1 055,05585262 joule. En BTU är ungefär den värme som höjer ett pund vatten en fahrenheitgrad. Den är inte en kilowattimme och inte en kalori.",
      "100 BTU är 105 506 joule, 105,5 kJ. Ett litet element märkt 5 000 BTU per timme säger effekt, inte en energimängd. Dela inte den siffran som om den vore ren energi. Gångra med timmar först om du vill ha joule.",
      "Avrunda till hela joule för ett enstaka tal och till kilojoule när summan blir stor. Äldre BTU-definitioner skiljer sig på fjärde siffran. För en offert räcker 1 055 joule per BTU.",
      "Hållpunkter: 1 BTU = 1 055 J, 10 BTU = 10 551 J och 1 kWh ≈ 3 412 BTU."
    ],
    [
      { q: "Är BTU och BTU/h samma sak?", a: "Nej. BTU är energi. BTU per timme är effekt. Ett element på 5 000 BTU/h ger 5 000 BTU först efter en timme." },
      { q: "Hur många BTU är en kilowattimme?", a: "Ungefär 3 412. Det följer av att 1 kWh är 3,6 MJ och 1 BTU är 1 055 J." },
      { q: "Vilken BTU är det?", a: "Den internationella på 1 055,05585262 joule. Skillnaden mot andra tabeller är liten för ett hus." },
      { q: "Passar det för en air condition?", a: "Ja om märkningen är energi. Om den är BTU per timme ska du inte mata in den som BTU utan att ta med tiden." }
    ]
  ),
  "en:BTU:J": piece(
    "British thermal units to joules translates a heat measure from American and British plant.",
    [
      "The BTU on this page is the international figure of 1,055.05585262 joules, close to the steam-table BTU. One BTU is about the heat that raises a pound of water by one Fahrenheit degree. It is not a kilowatt-hour and not a calorie.",
      "100 BTU is 105,506 joules, 105.5 kJ. A small unit marked 5,000 BTU per hour is stating power, not a quantity of energy. Do not treat that figure as pure energy. Multiply by hours first if you want joules.",
      "Round to the nearest joule for a single figure and to kilojoules when the total gets large. Older BTU definitions differ in the fourth digit. For a quote, 1,055 joules per BTU is enough.",
      "Checks: 1 BTU = 1,055 J, 10 BTU = 10,551 J, and 1 kWh ≈ 3,412 BTU."
    ],
    [
      { q: "Are BTU and BTU/h the same?", a: "No. BTU is energy. BTU per hour is power. A 5,000 BTU/h unit delivers 5,000 BTU only after an hour." },
      { q: "How many BTU are in a kilowatt-hour?", a: "About 3,412. That follows from 1 kWh being 3.6 MJ and 1 BTU being 1,055 J." },
      { q: "Which BTU is this?", a: "The international one of 1,055.05585262 joules. The difference from other tables is small for a house." },
      { q: "Does this work for an air conditioner?", a: "Yes if the rating is energy. If it is BTU per hour, do not type it in as BTU without including the time." }
    ]
  ),
  "sv:Wh:kJ": piece(
    "Wattimme till kilojoule är samma energi som kilowattimmen, bara i en mindre portion.",
    [
      "En wattimme är en watt under en timme, 3 600 joule, exakt 3,6 kilojoule. Tusen wattimmar är en kilowattimme, 3 600 kJ eller 3,6 MJ. Batterier i viss hemelektronik anges i wattimmar.",
      "Ett powerbank på 74 Wh lagrar 266,4 kJ om allt kunde tas ut. I praktiken blir det mindre på grund av omvandlaren. En lampa på 10 W i fem timmar drar 50 Wh, 180 kJ.",
      "Faktorn 3,6 är exakt. Avrunda till en decimal i kilojoule för ett batteri. Blanda inte wattimme med ampere-timme: det senare kräver batteriets spänning innan det blir energi.",
      "Hållpunkter: 1 Wh = 3,6 kJ, 10 Wh = 36 kJ och 100 Wh = 360 kJ."
    ],
    [
      { q: "Hur hänger Wh och kWh ihop?", a: "1 000 Wh är 1 kWh. Båda blir joule via 3 600 per wattimme." },
      { q: "Är 74 Wh samma som 74 watt?", a: "Nej. 74 Wh kan vara 74 watt i en timme eller 37 watt i två timmar. Watt utan tid är effekt." },
      { q: "Varför får jag inte ut alla kilojoule ur powerbanken?", a: "Omvandling till rätt spänning ger värme. Sidan räknar den lagrade energin, inte det som når telefonen." },
      { q: "Ingår amperetimmar?", a: "Nej. Amperetimme gånger volt ger wattimme. Utan volt saknas energin." }
    ]
  ),
  "en:Wh:kJ": piece(
    "Watt-hours to kilojoules is the same energy as the kilowatt-hour, in a smaller portion.",
    [
      "A watt-hour is one watt for one hour, 3,600 joules, exactly 3.6 kilojoules. A thousand watt-hours is a kilowatt-hour, 3,600 kJ or 3.6 MJ. Batteries in some electronics are rated in watt-hours.",
      "A 74 Wh power bank stores 266.4 kJ if all of it could be taken out. In practice you get less because of the converter. A 10 W lamp for five hours uses 50 Wh, 180 kJ.",
      "The factor 3.6 is exact. Round to one decimal kilojoule for a battery. Do not mix watt-hours with ampere-hours: the latter needs the battery voltage before it becomes energy.",
      "Checks: 1 Wh = 3.6 kJ, 10 Wh = 36 kJ, and 100 Wh = 360 kJ."
    ],
    [
      { q: "How do Wh and kWh connect?", a: "1,000 Wh is 1 kWh. Both become joules through 3,600 per watt-hour." },
      { q: "Is 74 Wh the same as 74 watts?", a: "No. 74 Wh can be 74 watts for an hour or 37 watts for two hours. Watts without time are power." },
      { q: "Why can I not take every kilojoule out of the power bank?", a: "Converting to the right voltage makes heat. The page counts the stored energy, not what reaches the phone." },
      { q: "Are ampere-hours included?", a: "No. Ampere-hours times volts gives watt-hours. Without the volts, the energy is missing." }
    ]
  )
};
