function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const POWER = {
  "sv:ps:kW": piece(
    "Metrisk hästkraft till kilowatt används på europeiska motorer, särskilt äldre bilannonser.",
    [
      "Metrisk hästkraft, PS eller hk, är exakt 735,49875 watt, alltså 0,73549875 kilowatt. Den är lite svagare än den mekaniska hästkraften på 745,7 watt som används i USA och Storbritannien. En bil märkt 100 hk är inte 100 mekaniska horsepower.",
      "100 hk är 73,55 kW. 150 hk är 110,32 kW. En gräsklippare på 3 hk är 2,21 kW. Effekten är inte energin: 73 kW under en timme är 73 kWh.",
      "Avrunda till en decimal i kW för en bil och till två för ett litet verktyg. Blanda inte hk med skattehästkrafter, som var en administrativ siffra. Vridmoment i newtonmeter är en annan storhet.",
      "Hållpunkter: 1 hk = 0,735 kW, 50 hk = 36,8 kW och 200 hk = 147,1 kW."
    ],
    [
      { q: "Är hk och hp samma sak?", a: "Nej. Metrisk hk är 735,5 watt. Mekanisk hp är 745,7 watt. Skillnaden är ungefär 1,4 procent." },
      { q: "Varför står det kW i registreringsbeviset?", a: "Därför att kilowatt är SI-enheten. Hästkrafter finns kvar i annonsen. Båda kan stå bredvid varandra." },
      { q: "Ingår förluster i drivlinan?", a: "Nej. Om källan sa motorhk är det vid motorn. Hjulhästkrafter är lägre och måste mätas för sig." },
      { q: "Hur blir 1 kW i hk?", a: "Ungefär 1,36 hk. Den riktningen har en egen sida." }
    ]
  ),
  "en:ps:kW": piece(
    "Metric horsepower to kilowatts is for European engines, especially older car adverts.",
    [
      "Metric horsepower, PS or cv, is exactly 735.49875 watts, or 0.73549875 kilowatts. It is a little weaker than the mechanical horsepower of 745.7 watts used in the United States and Britain. A car marked 100 PS is not 100 mechanical horsepower.",
      "100 PS is 73.55 kW. 150 PS is 110.32 kW. A mower of 3 PS is 2.21 kW. Power is not energy: 73 kW for an hour is 73 kWh.",
      "Round to one decimal kilowatt for a car and to two for a small tool. Do not mix PS with taxable horsepower, which was an administrative figure. Torque in newton-metres is a different quantity.",
      "Checks: 1 PS = 0.735 kW, 50 PS = 36.8 kW, and 200 PS = 147.1 kW."
    ],
    [
      { q: "Are PS and hp the same?", a: "No. Metric horsepower is 735.5 watts. Mechanical hp is 745.7 watts. The gap is about 1.4 percent." },
      { q: "Why does the registration show kW?", a: "Because the kilowatt is the SI unit. Horsepower remains in the advert. Both can sit side by side." },
      { q: "Are drivetrain losses included?", a: "No. If the source said engine horsepower, that is at the engine. Wheel horsepower is lower and has to be measured separately." },
      { q: "What is 1 kW in PS?", a: "About 1.36 PS. That direction has its own page." }
    ]
  ),
  "sv:hp:kW": piece(
    "Mekanisk hästkraft till kilowatt används på amerikanska och brittiska motorer.",
    [
      "Mekanisk horsepower är 745,6998715822702 watt, ungefär 0,7457 kilowatt. Den kommer från James Watts definition med fot, pund och en häst. Metrisk hk är 735,5 watt. Skillnaden märks när två annonser jämförs.",
      "En motor på 300 hp är 223,7 kW. En utombordare på 50 hp är 37,3 kW. 1 hp är 0,746 kW om du nöjer dig med tre decimaler. Effekten vid axeln är inte effekten i propellern.",
      "Avrunda till en decimal i kW. Blanda inte brake horsepower med shaft horsepower utan att veta var den mättes. Sidan byter bara enhet på det tal du skriver in.",
      "Hållpunkter: 1 hp = 0,746 kW, 100 hp = 74,6 kW och 10 hp = 7,46 kW."
    ],
    [
      { q: "Vilken hästkraft är hp?", a: "Den mekaniska, 746 watt ungefär. Europeisk PS är 735,5 watt och har en egen sida." },
      { q: "Är 1 hp exakt 746 watt?", a: "Nej. Den definierade siffran är 745,69987 watt. 746 räcker i en överslagsräkning." },
      { q: "Ingår propellerns förlust?", a: "Bara om tillverkaren redan dragit av den. Sidan vet inte var effekten mättes." },
      { q: "Hur jämför jag hp med hk i en annons?", a: "Räkna båda till kilowatt. 100 hp är 74,6 kW. 100 hk är 73,5 kW." }
    ]
  ),
  "en:hp:kW": piece(
    "Mechanical horsepower to kilowatts is for American and British engines.",
    [
      "Mechanical horsepower is 745.6998715822702 watts, about 0.7457 kilowatts. It comes from James Watt's definition with feet, pounds and a horse. Metric horsepower is 735.5 watts. The gap shows up when two adverts are compared.",
      "An engine of 300 hp is 223.7 kW. An outboard of 50 hp is 37.3 kW. 1 hp is 0.746 kW if three decimal places are enough. Power at the shaft is not power at the propeller.",
      "Round to one decimal kilowatt. Do not mix brake horsepower with shaft horsepower unless you know where it was measured. The page only changes the unit of the number you type.",
      "Checks: 1 hp = 0.746 kW, 100 hp = 74.6 kW, and 10 hp = 7.46 kW."
    ],
    [
      { q: "Which horsepower is hp?", a: "The mechanical one, about 746 watts. European PS is 735.5 watts and has its own page." },
      { q: "Is 1 hp exactly 746 watts?", a: "No. The defined figure is 745.69987 watts. 746 is enough for a rough check." },
      { q: "Is the propeller loss included?", a: "Only if the maker already subtracted it. The page does not know where the power was measured." },
      { q: "How do I compare hp with PS in an advert?", a: "Take both to kilowatts. 100 hp is 74.6 kW. 100 PS is 73.5 kW." }
    ]
  ),
  "sv:kW:ps": piece(
    "Kilowatt till metriska hästkrafter är omvandlingen när ett registreringsbevis i kW ska bli annonsens hk.",
    [
      "Dela kilowatt med 0,73549875, eller gångra med ungefär 1,35962. 100 kW är 135,96 hk. 50 kW är 67,98 hk. En elmotor på 7,5 kW är 10,2 hk.",
      "Skriv hk bara om läsaren väntar sig metriska hästkrafter. En amerikansk läsare hör horsepower och tänker 745,7 watt. 100 kW är 134,1 sådana hp, inte 136. Skillnaden är liten men den finns.",
      "En decimal i hk räcker i en annons. För en typskylt, behåll en decimal i kW och räkna hk sist. Effekten säger inte hur stark bilen känns i en backe. Det beror på vikten och växlarna.",
      "Kontroller: 1 kW = 1,360 hk, 10 kW = 13,60 hk och 200 kW = 271,9 hk."
    ],
    [
      { q: "Varför 1,36 och inte 1,34?", a: "1,36 gäller metriska hk. Mekanisk hp ger ungefär 1,34 per kilowatt. Välj den enhet texten använder." },
      { q: "Är 100 kW en stark bil?", a: "Det beror på bilen. 100 kW är 136 hk. En liten bil känns stark, en tung svag. Sidan räknar bara effekten." },
      { q: "Ingår vridmomentet?", a: "Nej. Newtonmeter är en annan storhet. Effekten är vridmoment gånger varvtal, med rätt faktorer." },
      { q: "Hur avrundar bilregistret?", a: "Ofta till heltal eller en decimal. Om du ska matcha ett bevis, använd samma avrundning som beviset." }
    ]
  ),
  "en:kW:ps": piece(
    "Kilowatts to metric horsepower is the conversion when a registration in kW has to become the advert's PS.",
    [
      "Divide kilowatts by 0.73549875, or multiply by about 1.35962. 100 kW is 135.96 PS. 50 kW is 67.98 PS. An electric motor of 7.5 kW is 10.2 PS.",
      "Write PS only if the reader expects metric horsepower. An American reader hears horsepower and thinks 745.7 watts. 100 kW is 134.1 of those hp, not 136. The gap is small, but it is there.",
      "One decimal place in PS is enough in an advert. For a nameplate, keep one decimal in kilowatts and convert to PS last. Power does not say how strong a car feels on a hill. That depends on the weight and the gears.",
      "Checks: 1 kW = 1.360 PS, 10 kW = 13.60 PS, and 200 kW = 271.9 PS."
    ],
    [
      { q: "Why 1.36 and not 1.34?", a: "1.36 is for metric horsepower. Mechanical hp gives about 1.34 per kilowatt. Pick the unit the text uses." },
      { q: "Is 100 kW a strong car?", a: "It depends on the car. 100 kW is 136 PS. A small car feels strong, a heavy one weak. The page only counts the power." },
      { q: "Is torque included?", a: "No. Newton-metres are a different quantity. Power is torque times speed, with the right factors." },
      { q: "How does a vehicle register round?", a: "Often to a whole number or one decimal. If you need to match a document, use the same rounding as the document." }
    ]
  ),
  "sv:W:kW": piece(
    "Watt till kilowatt är ett prefix. Tusen watt är en kilowatt.",
    [
      "Watt är den effekt som ger en joule per sekund. En brödrost på 800 W är 0,8 kW. En spisplatta på 2 000 W är 2 kW. En villas huvudsäkring tål en viss kilowatt, inte en viss watt på varje apparat för sig, om de är på samtidigt.",
      "Flytta decimaltecknet tre steg. 1 500 W är 1,5 kW. 450 W är 0,45 kW. 75 W är 0,075 kW. Att skriva 75 W som 0,75 kW är tio gånger för mycket och ger en felaktig elräkning om du gångrar med tiden.",
      "Behåll watt under ungefär 500 W. Dammsugare och lampor är lättare så. Motorer och värmepumpar är lättare i kilowatt. Energin i kilowattimmar får du först när du tar med hur länge apparaten är på.",
      "Hållpunkter: 1 000 W = 1 kW, 2 500 W = 2,5 kW och 100 W = 0,1 kW."
    ],
    [
      { q: "Hur blir watt en kostnad?", a: "Gångra kilowatt med timmar, då har du kilowattimmar. Multiplicera med priset. Sidan stannar vid effekten." },
      { q: "Är 2 000 W alltid 2 kW på säkringen?", a: "Som märkeffekt, ja. Startström och samtidig användning kan belasta säkringen mer än summan av skyltarna." },
      { q: "Drar en 100 W-lampa 100 W hela tiden?", a: "En glödlampa ungefär ja. En LED märkt som 100 W-ersättare drar mycket mindre. Läs den verkliga watten." },
      { q: "Ingår effektfaktor?", a: "Nej. Watt är aktiv effekt. En motor kan dra mer ström än watten ensam antyder." }
    ]
  ),
  "en:W:kW": piece(
    "Watts to kilowatts is a prefix. A thousand watts is a kilowatt.",
    [
      "A watt is the power that delivers one joule per second. A toaster of 800 W is 0.8 kW. A hob of 2,000 W is 2 kW. A house fuse can carry a certain number of kilowatts, not a certain number of watts on each appliance, if they are on together.",
      "Move the decimal point three places. 1,500 W is 1.5 kW. 450 W is 0.45 kW. 75 W is 0.075 kW. Writing 75 W as 0.75 kW is ten times too much and makes a wrong electricity bill if you then multiply by time.",
      "Keep watts below about 500 W. Vacuum cleaners and lamps are easier that way. Motors and heat pumps are easier in kilowatts. Energy in kilowatt-hours appears only when you include how long the appliance is on.",
      "Checks: 1,000 W = 1 kW, 2,500 W = 2.5 kW, and 100 W = 0.1 kW."
    ],
    [
      { q: "How do watts become a cost?", a: "Multiply kilowatts by hours and you have kilowatt-hours. Multiply by the price. The page stops at the power." },
      { q: "Is 2,000 W always 2 kW on the fuse?", a: "As a nameplate, yes. Starting current and using several things at once can load the fuse more than the sum of the labels." },
      { q: "Does a 100 W lamp draw 100 W all the time?", a: "An incandescent lamp roughly does. An LED sold as a 100 W replacement draws much less. Read the actual watts." },
      { q: "Is power factor included?", a: "No. Watts are real power. A motor can draw more current than the watts alone suggest." }
    ]
  ),
  "sv:btuh:W": piece(
    "BTU per timme till watt översätter ett amerikanskt värme- eller kylelement till en effekt i SI.",
    [
      "En BTU är 1 055,05585262 joule. Per timme blir det 1 055,05585262 delat med 3 600, alltså 0,293071 watt. Tusen BTU/h är 293 watt. Märkningen på ett element är effekt, inte en hög energi som redan finns.",
      "Ett element på 5 000 BTU/h är 1 465 W, ungefär 1,47 kW. En luftkonditionering på 12 000 BTU/h är 3 517 W. Den siffran är kyleffekt, inte vad apparaten drar ur väggen. Verkningsgraden, EER eller COP, säger hur mycket el som går åt.",
      "Avrunda till hela watt för ett element och till kilowatt med två decimaler för en större maskin. Blanda inte BTU/h med BTU. Utan per timme är det energi, och då blir watten fel med en faktor 3 600.",
      "Hållpunkter: 1 000 BTU/h = 293 W, 10 000 BTU/h = 2 931 W och 3 412 BTU/h ≈ 1 000 W."
    ],
    [
      { q: "Drar en AC på 12 000 BTU/h 3,5 kW ur väggen?", a: "Nej, det är oftast kyleffekten. Elförbrukningen är lägre om COP är över 1. Läs ampere eller watt på typskylten." },
      { q: "Varför 3 412 BTU/h per kilowatt?", a: "Därför att 1 kW är 1 000 joule per sekund, och en BTU är 1 055 joule. På en timme blir det ungefär 3 412 BTU." },
      { q: "Är brittisk och amerikansk BTU/h samma?", a: "Tillräckligt för ett hus. Definitionerna skiljer sig långt ute i decimalerna." },
      { q: "Ska jag ta med timmarna?", a: "Om du vill ha energi, ja. 1 000 BTU/h i två timmar är 2 000 BTU, ungefär 586 wattimmar." }
    ]
  ),
  "en:btuh:W": piece(
    "BTU per hour to watts translates an American heater or cooler into a power in SI.",
    [
      "One BTU is 1,055.05585262 joules. Per hour that is 1,055.05585262 divided by 3,600, or 0.293071 watts. A thousand BTU/h is 293 watts. The rating on a unit is power, not a pile of energy that is already there.",
      "A unit of 5,000 BTU/h is 1,465 W, about 1.47 kW. An air conditioner of 12,000 BTU/h is 3,517 W. That figure is often the cooling power, not what the machine draws from the wall. The efficiency, EER or COP, says how much electricity is used.",
      "Round to the nearest watt for a small unit and to kilowatts with two decimals for a larger machine. Do not mix BTU/h with BTU. Without per hour it is energy, and the watts are then wrong by a factor of 3,600.",
      "Checks: 1,000 BTU/h = 293 W, 10,000 BTU/h = 2,931 W, and 3,412 BTU/h ≈ 1,000 W."
    ],
    [
      { q: "Does a 12,000 BTU/h air conditioner draw 3.5 kW from the wall?", a: "No, that is usually the cooling power. The electricity is lower if the COP is above 1. Read the amps or watts on the nameplate." },
      { q: "Why 3,412 BTU/h per kilowatt?", a: "Because 1 kW is 1,000 joules per second, and one BTU is 1,055 joules. Over an hour that is about 3,412 BTU." },
      { q: "Are British and US BTU/h the same?", a: "Close enough for a house. The definitions differ far out in the decimals." },
      { q: "Should I include the hours?", a: "If you want energy, yes. 1,000 BTU/h for two hours is 2,000 BTU, about 586 watt-hours." }
    ]
  )
};
