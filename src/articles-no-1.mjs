function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const NO_1 = {
  "no:cm:in": piece(
    "Centimeter og tomme møtes når en skjerm, et rør eller et møbel kommer med målet i tommer.",
    [
      "Centimeteren er hundredelen av meteren og står på de fleste tommestokker og målebånd i Norge. Tommen på denne siden er den internasjonale: nøyaktig 2,54 centimeter. Det er ikke en gammel håndverkstomme fra et lokalt fag.",
      "Et bankkort er omtrent 8,56 cm langt, altså 8,56 ÷ 2,54 = 3,37 tommer. En skjerm på 27 tommer er 68,58 cm på diagonalen, fra hjørne til hjørne, ikke fra side til side.",
      "Faktoren avrundes ikke. Tallet i boksen kan bli det. Til et kutt bør du beholde minst to desimaler og ikke runde underveis. Tolv tommer er en fot: ikke les et tommemål som om det allerede er fot.",
      "Sjekkpunkter: 1 tomme = 2,54 cm, 30 cm ≈ 11,81 tommer og 100 cm ≈ 39,37 tommer."
    ],
    [
      { q: "Er tommen alltid 2,54 cm?", a: "I handel og teknikk i dag, ja. Historiske tommer fra enkelte fag er ikke med her." },
      { q: "Hvorfor stemmer ikke tv-bredden med tommene?", a: "Tallet i annonsen er diagonalen. Bredden avhenger av bildeformatet." },
      { q: "Hvor mange desimaler trengs på verkstedet?", a: "To desimaler i tommer holder til et møbel. Til en maskindel er det tryggere å bli i millimeter." },
      { q: "Duger et norsk målebånd?", a: "Har det tommer på baksiden, bruk dem. Hvis ikke, del centimeterne på 2,54." }
    ]
  ),
  "no:in:cm": piece(
    "Fra tommer til centimeter er steget når en amerikansk tegning skal sages med et blad merket i millimeter.",
    [
      "Gang med 2,54. Én tomme er 2,54 cm, og tolv tommer, en fot, er 30,48 cm. En yard, 36 tommer, er 91,44 cm. Siden regner løse tommer, ikke fot og ikke yard.",
      "Et rør merket 3/4 tomme er ikke 1,905 cm innvendig i alle kataloger. Handelsnavnet er ofte ikke det virkelige målet. Regn om tallet du får, og sjekk om det er utvendig diameter eller navnet på gjengen.",
      "Til en bilderamme holder to desimaler. Til en akseltilpasning bør du gå over til millimeter og ikke stoppe på 19 mm når regnestykket gir 19,05. Forskjellen merkes når delen skal på plass.",
      "Sjekkpunkter: 1 in = 2,54 cm, 6 in = 15,24 cm og 12 in = 30,48 cm."
    ],
    [
      { q: "Er 3/4 tomme 2 cm?", a: "Det er 1,905 cm. Å si 2 cm er nesten en millimeter for mye." },
      { q: "Er skjermtommen den samme?", a: "Ja, 2,54 cm, men den måler bare panelets diagonal." },
      { q: "Er foten med?", a: "Nei. Står det 5 fot 4 tommer, regner du foten for seg og legger tommene til." },
      { q: "Avrunding til stoff?", a: "Opp til neste centimeter hvis du skal klippe. Den nøyaktige faktoren er fortsatt 2,54." }
    ]
  ),
  "no:km:mi": piece(
    "Kilometer og engelsk mil møtes når et skilt i USA eller Storbritannia skal leses mot en kilometerteller.",
    [
      "Den engelske milen er 1,609344 km. Den er ikke den nautiske milen, og den er ikke den norske milen. I Norge er en mil 10 km. 100 km er 62,14 engelske mil. 1 km er 0,621 engelske mil.",
      "Et maraton på 42,195 km er 26,22 engelske mil. En fartsgrense på 70 mph i Storbritannia er ikke 70 km/t. Den er omtrent 113 km/t. Denne siden bytter bare avstand, ikke fart.",
      "På en biltur i Norge holder du deg til kilometer. Den engelske milen kommer inn via leiebil, løp eller et datablad. Rund til én desimal på et skilt. Behold flere siffer hvis du skal legge sammen etapper.",
      "Sjekkpunkter: 1 km ≈ 0,621 mi, 10 km ≈ 6,21 mi og 50 km ≈ 31,07 mi."
    ],
    [
      { q: "Er en norsk mil det samme som en engelsk?", a: "Nei. Den norske milen er 10 km. Siden bruker den engelske, 1,609344 km." },
      { q: "Er nautisk mil med her?", a: "Nei. Den er 1,852 km og har sin egen side." },
      { q: "Hvor mange engelske mil er 160 km?", a: "Omtrent 99,4. Det er ikke 100." },
      { q: "Bør jeg runde før jeg legger sammen?", a: "Nei. Legg sammen kilometerne først, og rund én gang til slutt." }
    ]
  ),
  "no:mi:km": piece(
    "Fra engelsk mil til kilometer er veien hjem når et kart eller en løpsdistanse er oppgitt i miles.",
    [
      "Gang med 1,609344. Fem engelske mil er 8,05 km. Ti er 16,09 km. En norsk mil, 10 km, er omtrent 6,21 engelske mil, så de to ordene kan ikke byttes.",
      "Boston maraton er 26,2 engelske mil, omtrent 42,16 km. Den offisielle maratondistansen er 42,195 km. Forskjellen ligger i avrundingen av 26,2, ikke i faktoren.",
      "Et veikart i USA merker avstand i miles. En norsk kilometerteller gjør det ikke. Regn om tallet på skiltet, ikke en huskeregel om gange med 1,6, hvis du skal treffe en avkjørsel.",
      "Sjekkpunkter: 1 mi = 1,609 km, 3 mi = 4,828 km og 26,2 mi ≈ 42,16 km."
    ],
    [
      { q: "Kan jeg gange med 1,6?", a: "Til et overslag, ja. 1,609344 er tallet siden bruker." },
      { q: "Er dette landmil eller sjømil?", a: "Landmil, den engelske. Sjømilen er 1,852 km." },
      { q: "Hva med en norsk mil?", a: "Den er 10 km og er ikke en enhet på siden." },
      { q: "Hvor mange desimaler på en kjøretur?", a: "Én i kilometer holder mot et skilt. Behold flere hvis du summerer." }
    ]
  ),
  "no:m:ft": piece(
    "Meter og fot møtes i takhøyde, båter og amerikanske byggetegninger.",
    [
      "En fot er 0,3048 m. En meter er 3,28084 fot. Ti fot er 3,048 m. Seks fot, en vanlig kroppshøyde i engelske mål, er 1,8288 m.",
      "En norsk dørkarm står i centimeter. En hyttebeskrivelse fra USA kan stå i fot. Regn om hele høyden én gang. Å runde hver fot for seg og legge sammen gir en skjev åpning.",
      "Fot og kvadratfot er ikke samme spørsmål. Denne siden bytter lengde. Gulvflate hører hjemme under areal.",
      "Sjekkpunkter: 1 m ≈ 3,281 ft, 2 m ≈ 6,562 ft og 10 ft = 3,048 m."
    ],
    [
      { q: "Er en fot 30 cm?", a: "Den er 30,48 cm. Tre millimeter per fot blir merkbart på en lang vegg." },
      { q: "Er tommer med i foten?", a: "Nei. 5 fot 10 tommer er 5 × 0,3048 m pluss 10 × 2,54 cm." },
      { q: "Brukes fot i Norge?", a: "Sjelden på land. Båter og fly kan fortsatt oppgi lengde i fot." },
      { q: "Hvor mange desimaler til en dør?", a: "To i meter, eller bli i centimeter." }
    ]
  ),
  "no:ft:m": piece(
    "Fra fot til meter er oversettelsen når en takhøyde eller en mast er oppgitt i fot.",
    [
      "Gang med 0,3048. Én fot er 30,48 cm. Tre fot er 0,9144 m, altså en yard. Hundre fot er 30,48 m.",
      "En broklarering på 14 fot er 4,27 m. Det er ikke 4,20 og ikke 4,50. På en høy bil eller en båt med mast er desimalen avgjørende.",
      "Siden tar bare fot. Står det fot og tommer, gjør tommene om til meter og legg til. Ikke rund foten først.",
      "Sjekkpunkter: 1 ft = 0,3048 m, 6 ft = 1,829 m og 20 ft = 6,096 m."
    ],
    [
      { q: "Er 10 fot 3 meter?", a: "10 fot er 3,048 m. Å si 3 m er 4,8 cm for lite." },
      { q: "Gjelder dette kvadratfot?", a: "Nei. Kvadratfot er areal." },
      { q: "Hva med en nautisk fot?", a: "Siden bruker den internasjonale foten, 0,3048 m." },
      { q: "Skal jeg runde til centimeter?", a: "Til snekkerarbeid, ja, etter at hele målet er regnet om." }
    ]
  ),
  "no:m:yd": piece(
    "Meter og yard møtes på idrettsbaner og i stoffbredder fra engelskspråklige land.",
    [
      "En yard er 0,9144 m, nøyaktig tre fot. En meter er omtrent 1,094 yard. Hundre meter er 109,4 yard. En bane på 100 yard er 91,44 m, ikke 100 m.",
      "Stoff selges noen steder i yard. En norsk rull står i meter. Bytt enheten før du klipper, og rund opp hvis du ikke kan skjøte.",
      "Yard og kvadratyard er ulike. Denne siden bytter lengde. Et gulv i kvadratyard må regnes som areal.",
      "Sjekkpunkter: 1 m ≈ 1,094 yd, 10 m ≈ 10,94 yd og 1 yd = 0,9144 m."
    ],
    [
      { q: "Er en yard nesten en meter?", a: "Den er 8,56 cm kortere. På ti yard blir det 85,6 cm." },
      { q: "Er fot med?", a: "Nei. Tre fot er én yard, men siden bytter bare yard." },
      { q: "Brukes yard i friidrett i Norge?", a: "Banene er i meter. Yard kommer fra amerikanske og britiske resultater." },
      { q: "Hvor mange desimaler til stoff?", a: "To i meter, og heller litt for mye enn for lite." }
    ]
  ),
  "no:yd:m": piece(
    "Fra yard til meter er steget når et banemål eller en stofflengde skal brukes i Norge.",
    [
      "Gang med 0,9144. Fem yard er 4,572 m. Ti yard er 9,144 m. En yard er tre fot, og hver fot er 0,3048 m.",
      "En amerikansk fotballbane er 100 yard mellom mållinjene, 91,44 m. En fotballbane i Norge måles i meter og er ikke det samme målet.",
      "Ikke bytt yard til fot, rund, og bytt igjen. Én omregning på slutten holder målet.",
      "Sjekkpunkter: 1 yd = 0,9144 m, 3 yd = 2,743 m og 100 yd = 91,44 m."
    ],
    [
      { q: "Er 1 yard 90 cm?", a: "Den er 91,44 cm. 90 cm er 1,44 cm for lite." },
      { q: "Er dette kvadratyard?", a: "Nei. Det er lengde." },
      { q: "Kan jeg bruke 0,91?", a: "Til et overslag. Siden bruker 0,9144." },
      { q: "Hva med tommer i samme mål?", a: "Regn tommene for seg, 2,54 cm, og legg til." }
    ]
  ),
  "no:mm:in": piece(
    "Millimeter og tomme møtes i skruer, bor og toleranser der tegningen er i tommer.",
    [
      "En tomme er 25,4 mm. En millimeter er 0,03937 tommer. 10 mm er 0,394 tommer. En halv tomme er 12,7 mm.",
      "Et bor merket 1/4 tomme er 6,35 mm. Nærmeste hele millimeter er 6, ikke 7. I metall merkes den tidelen.",
      "Siden bytter millimeter og tommer. Den gjør ikke brøker om til desimaler for deg. 3/8 tomme er 0,375 tommer, altså 9,525 mm.",
      "Sjekkpunkter: 1 mm ≈ 0,0394 in, 25,4 mm = 1 in og 50 mm ≈ 1,969 in."
    ],
    [
      { q: "Er 25 mm en tomme?", a: "En tomme er 25,4 mm. 25 mm er 0,4 mm for lite." },
      { q: "Hvilken tomme brukes?", a: "Den internasjonale, 25,4 mm." },
      { q: "Bør jeg bli i millimeter på verkstedet?", a: "Ja, når tegningen tillater det. Tommer er for å lese en utenlandsk tegning." },
      { q: "Er skjermens tommer det samme?", a: "Faktoren er den samme, men skjermen oppgir diagonalen." }
    ]
  ),
  "no:nmi:km": piece(
    "Nautisk mil og kilometer møtes når en distanse til sjøs skal leses på land.",
    [
      "En nautisk mil er nøyaktig 1 852 m, altså 1,852 km. Den er ikke den engelske milen på 1,609 km, og ikke den norske milen på 10 km.",
      "Ti nautiske mil er 18,52 km. En distanse på 60 nautiske mil, omtrent en breddegrad, er 111,12 km. Knop er nautiske mil per time og hører hjemme under fart.",
      "Sjøkart i Norge kan bruke nautiske mil. Veikartet bruker kilometer. Bytt enheten før du sammenligner en seilas med en kjøretur.",
      "Sjekkpunkter: 1 nmi = 1,852 km, 5 nmi = 9,26 km og 20 nmi = 37,04 km."
    ],
    [
      { q: "Er en nautisk mil en engelsk mil?", a: "Nei. Den er lengre: 1,852 km mot 1,609 km." },
      { q: "Er knop med?", a: "Nei. Knop er fart. Denne siden bytter lengde." },
      { q: "Hvorfor 1 852 meter?", a: "Det er den internasjonale definisjonen, knyttet til et bueminutt på jorden." },
      { q: "Kan jeg bruke 1,85?", a: "Til et overslag. Siden bruker 1,852." }
    ]
  ),
  "no:cm:m": piece(
    "Centimeter og meter er samme målestokk med flyttet komma, men folk runder ofte på veien.",
    [
      "Hundre centimeter er én meter. 175 cm er 1,75 m. 2,05 m er 205 cm. Det er ingen skjult faktor, bare en flytting av komma to plasser.",
      "Feilen kommer når et mål i centimeter blandes med et i meter uten å flytte komma. En list på 240 cm er 2,40 m, ikke 240 m og ikke 24 m.",
      "Til et rom holder to desimaler i meter. Til en list som skal passe, bli i millimeter. Siden bytter enheten, den måler ikke veggen.",
      "Sjekkpunkter: 1 m = 100 cm, 50 cm = 0,5 m og 250 cm = 2,5 m."
    ],
    [
      { q: "Er 1,5 m 150 cm?", a: "Ja. Kommaet flyttes to plasser." },
      { q: "Er millimeter med?", a: "Ikke på denne siden. 1 m er 1 000 mm, men her er det centimeter og meter." },
      { q: "Hvorfor blir det feil på en tegning?", a: "Fordi ett mål står i cm og et annet i m, og kommaet ikke ble flyttet." },
      { q: "Trengs det avrunding?", a: "Nei, så lenge du ikke kutter desimaler selv." }
    ]
  ),
  "no:kg:lb": piece(
    "Kilogram og pund møtes på en vekt, i en pakke fra utlandet og i en kroppsvekt oppgitt i pounds.",
    [
      "Et avoirdupois-pund er 0,45359237 kg. Ett kilogram er omtrent 2,205 pund. Ti kilo er 22,05 pund. Siden bruker ikke et avrundet «halve kiloet».",
      "En koffertgrense på 50 pund er 22,68 kg, ikke 25 kg. En pose mel på 2 kg er 4,41 pund. Kjøkkenvekten i Norge viser gram eller kilo. En amerikansk viser pund eller unser.",
      "Pund er masse, ikke kraft. Pund-kraft hører hjemme under kraft. Unsen her er vektunsen, en sekstendedel av pundet, ikke den flytende.",
      "Sjekkpunkter: 1 kg ≈ 2,205 lb, 5 kg ≈ 11,02 lb og 70 kg ≈ 154,3 lb."
    ],
    [
      { q: "Er et pund et halvt kilo?", a: "Nesten. Det er 0,454 kg. Ti pund er 4,54 kg, ikke 5." },
      { q: "Er det troy-pund?", a: "Nei. Siden bruker avoirdupois, handels- og kroppsvekten." },
      { q: "Hva med stone?", a: "Stone er 14 pund og har sin egen side." },
      { q: "Hvor mange desimaler til bagasje?", a: "Én i kilo holder mot en grense. Behold flere hvis du ligger tett på." }
    ]
  ),
  "no:lb:kg": piece(
    "Fra pund til kilogram er oversettelsen når en vekt eller en oppskrift står i pounds.",
    [
      "Gang med 0,45359237. To pund er 0,907 kg. Ti pund er 4,536 kg. Et pund er 16 unser, og siden bytter hele pund, ikke unser.",
      "En person på 180 pund veier 81,6 kg. En sekk på 50 pund er 22,7 kg. Ikke trekk fra «omtrent halvparten» hvis grensen er hard.",
      "Gamle norske mål som pund i handelshistorien er ikke denne enheten. Siden bruker det internasjonale avoirdupois-pundet.",
      "Sjekkpunkter: 1 lb = 0,454 kg, 10 lb = 4,536 kg og 200 lb = 90,7 kg."
    ],
    [
      { q: "Kan jeg dele på 2,2?", a: "Til et overslag. 2,20462 er nærmere, og siden bruker 0,45359237 kg per pund." },
      { q: "Er unsen med?", a: "Nei. 8 unser er et halvt pund, 0,227 kg, og må regnes for seg." },
      { q: "Er dette masse eller kraft?", a: "Masse. Pund-kraft er en annen enhet." },
      { q: "Hvor mange desimaler til en person?", a: "Én i kilo er nok. Til en dose, behold flere." }
    ]
  ),
  "no:g:oz": piece(
    "Gram og unse møtes på en kjøkkenvekt og i en pakke merket i ounces.",
    [
      "En unse er 28,3495 gram, en sekstendedel av pundet. Hundre gram er 3,527 unser. Det er vektunsen, ikke fluid ounce, som er volum.",
      "En sjokolade på 100 g er ikke 4 unser. Fire unser er 113,4 g. Forskjellen er et par biter, nok til at en oppskrift flytter seg.",
      "Under et gram bør du bli i milligram. Unsen er for grov der. Til en person eller en pose holder ett desimal i unser, eller heller gram.",
      "Sjekkpunkter: 1 oz = 28,35 g, 4 oz = 113,4 g og 250 g ≈ 8,82 oz."
    ],
    [
      { q: "Er en unse 30 gram?", a: "Den er 28,35 g. 30 g er en runding opp." },
      { q: "Er det flytende unse?", a: "Nei. Flytende unse er milliliter og ligger under volum." },
      { q: "Hvor mange unser er et pund?", a: "Seksten. Siden bytter gram og unser, ikke pund." },
      { q: "Bør jeg veie i gram?", a: "Ja, på et norsk kjøkken. Unsen er til å lese en utenlandsk pakke." }
    ]
  ),
  "no:oz:g": piece(
    "Fra unse til gram er steget når en oppskrift eller en pose står i ounces.",
    [
      "Gang med 28,3495. En unse er 28,35 g. Åtte unser er 226,8 g, et halvt pund. Seksten unser er pundet, 453,6 g.",
      "En oppskrift som sier 6 oz ost mener vekt, omtrent 170 g. Står det fl oz, er det volum, omtrent 177 ml for den amerikanske, og da er du på feil side.",
      "Rund til nærmeste gram på kjøkkenet etter at hele mengden er regnet om. Ikke rund hver unse til 30 g og gang etterpå.",
      "Sjekkpunkter: 1 oz = 28,35 g, 3 oz = 85,05 g og 12 oz = 340,2 g."
    ],
    [
      { q: "Er 1 unse 25 gram?", a: "Nei. Den er 28,35 g." },
      { q: "Er gullunsen den samme?", a: "Nei. Troy-unsen brukes for edelmetall og er ikke med her." },
      { q: "Kan jeg gange med 28?", a: "Til et overslag. Siden bruker 28,3495." },
      { q: "Hva hvis posen sier oz og ml?", a: "Da står både vekt og volum. Denne siden bytter bare vekten." }
    ]
  ),
  "no:kg:st": piece(
    "Kilogram og stone møtes når en britisk vekt oppgir kroppsvekt i stone og pund.",
    [
      "En stone er 14 pund, 6,35029 kg. Ti stone er 63,50 kg. En person på 70 kg er omtrent 11,0 stone.",
      "Stone brukes om kroppsvekt i Storbritannia, sjelden om post eller mel. I Norge er kiloet enheten. Siden bytter kilogram og stone, ikke de løse pundene som ofte står ved siden av.",
      "12 stone 4 pund er 12 × 6,35029 kg pluss 4 × 0,45359 kg. Ikke legg pundene inn i stone-feltet.",
      "Sjekkpunkter: 1 st = 6,350 kg, 10 st = 63,50 kg og 15 st = 95,25 kg."
    ],
    [
      { q: "Er stone et norsk mål?", a: "Nei. Det er britisk kroppsvekt, 14 pund." },
      { q: "Er pundene med?", a: "Nei. Løse pund ved siden av stone må regnes for seg." },
      { q: "Er 11 stone 70 kg?", a: "11 stone er 69,85 kg, så 70 kg er et godt overslag." },
      { q: "Gjelder dette bagasje?", a: "Nei. Bagasje står i pund eller kilo, ikke stone." }
    ]
  ),
  "no:g:kg": piece(
    "Gram og kilogram er samme masse med kommaet flyttet tre plasser.",
    [
      "Tusen gram er ett kilogram. 250 g er 0,25 kg. 1,5 kg er 1 500 g. Det finnes ingen annen faktor.",
      "Feilen er å blande en oppskrift i gram med en pose i kilo. 500 g mel er et halvt kilo, ikke 500 kg og ikke 0,05 kg.",
      "Til en person holder én desimal i kilo. Til krydder, bli i gram. Siden bytter enheten, den veier ikke.",
      "Sjekkpunkter: 1 kg = 1 000 g, 100 g = 0,1 kg og 2 500 g = 2,5 kg."
    ],
    [
      { q: "Er 0,5 kg 500 g?", a: "Ja." },
      { q: "Er milligram med?", a: "Ikke her. 1 g er 1 000 mg, på en annen side." },
      { q: "Trengs avrunding?", a: "Nei, hvis du flytter kommaet og ikke kutter siffer." },
      { q: "Er tonn med?", a: "Nei. Et tonn er 1 000 kg og har sin egen side mot pund." }
    ]
  ),
  "no:t:lb": piece(
    "Tonn og pund møtes når en last i tonn skal leses mot en grense i pounds.",
    [
      "Tonnen på siden er det metriske tonnet, 1 000 kg. Det er 2 204,62 pund. Det er ikke det amerikanske short ton på 2 000 pund, og ikke det britiske long ton på 2 240 pund.",
      "Ett tonn er altså omtrent 2 205 pund, ikke 2 000. Forskjellen er over 90 kg. På en lastebil merkes det.",
      "Ti tonn er 22 046 pund. Rund til nærmeste pund til slutt, ikke per tonn underveis hvis du summerer.",
      "Sjekkpunkter: 1 t = 2 205 lb, 2 t = 4 409 lb og 10 t = 22 046 lb."
    ],
    [
      { q: "Er et tonn 2 000 pund?", a: "Det amerikanske short ton, ja. Det metriske tonnet på denne siden er 2 205 pund." },
      { q: "Er et tonn 1 000 kg?", a: "Ja, her." },
      { q: "Hva er long ton?", a: "2 240 pund. Det er ikke enheten på denne siden." },
      { q: "Hvor mange desimaler?", a: "Til en last holder nærmeste pund, etter at hele tallet er regnet om." }
    ]
  ),
  "no:mg:g": piece(
    "Milligram og gram er samme skala, med kommaet tre plasser unna.",
    [
      "Tusen milligram er ett gram. 500 mg er 0,5 g. 2 g er 2 000 mg. Medisin og kosttilskudd står ofte i milligram, mens kjøkkenet bruker gram.",
      "Ikke flytt kommaet to plasser, som mellom centimeter og meter. Her er det tre. 250 mg er 0,25 g, ikke 2,5 g.",
      "Til en tablett, bli i milligram. Til mel, bli i gram. Siden bytter enheten av tallet du skriver inn.",
      "Sjekkpunkter: 1 g = 1 000 mg, 100 mg = 0,1 g og 5 000 mg = 5 g."
    ],
    [
      { q: "Er 1 mg 0,001 g?", a: "Ja." },
      { q: "Er mikrogram med?", a: "Ikke på denne siden. 1 mg er 1 000 µg." },
      { q: "Kan jeg runde en dose?", a: "Følg pakningen. Siden bytter bare enheten, den doserer ikke." },
      { q: "Hvorfor blir 0,5 g til 500 og ikke 50?", a: "Fordi det er tusen milligram i gramet, ikke hundre." }
    ]
  ),
  "no:C:F": piece(
    "Celsius og Fahrenheit møtes i et værvarsel, en ovn eller en feber målt med et termometer fra USA.",
    [
      "Vann fryser ved 0 °C og 32 °F, og koker ved 100 °C og 212 °F. Formelen er °F = °C × 9/5 + 32. 20 °C er 68 °F, ikke 70. 37 °C er 98,6 °F.",
      "Å doble Celsius og legge til 30 er en huskeregel. Den treffer 10 °C (50 °F) og bommer på 20. Siden bruker formelen.",
      "Til været holder hele grader. Til en ovn, trinnet ovnen har. Til feber, en tidel. Siden vet ikke om termometeret lå i solen.",
      "Sjekkpunkter: 0 °C = 32 °F, 20 °C = 68 °F og 100 °C = 212 °F."
    ],
    [
      { q: "Er 20 grader 70 Fahrenheit?", a: "Nei. 20 °C er 68 °F." },
      { q: "Er minus det samme?", a: "Nei. −10 °C er 14 °F. Nullpunktene ligger ikke likt." },
      { q: "Er kelvin med?", a: "Ikke her. Kelvin har sin egen side." },
      { q: "Hvor mange desimaler til feber?", a: "En tidel. 38,0 °C er ikke det samme som 38,5." }
    ]
  ),
  "no:F:C": piece(
    "Fra Fahrenheit til Celsius er lesingen av et amerikansk værvarsel eller en ovn.",
    [
      "Trekk fra 32 og gang med 5/9. 32 °F er 0 °C. 68 °F er 20 °C. 212 °F er 100 °C. 98,6 °F er 37 °C.",
      "Glemmer du å trekke fra 32, lander en feber på feil sted. 100 °F er 37,8 °C, ikke 100 minus noe tilfeldig. 0 °F er −17,8 °C.",
      "En ovn på 350 °F er 177 °C. 400 °F er 204 °C. Bruk trinnet oppskriften tåler, ikke en grov dobling.",
      "Sjekkpunkter: 32 °F = 0 °C, 50 °F = 10 °C og 212 °F = 100 °C."
    ],
    [
      { q: "Er 70 °F 20 °C?", a: "Nesten. 70 °F er 21,1 °C. 68 °F er 20 °C." },
      { q: "Er 0 °F 0 °C?", a: "Nei. 0 °F er omtrent −17,8 °C." },
      { q: "Må jeg alltid trekke fra 32?", a: "Ja, før du ganger med 5/9." },
      { q: "Gjelder dette ovnen og været likt?", a: "Formelen er den samme. Presisjonen velger du etter bruken." }
    ]
  ),
  "no:C:K": piece(
    "Celsius og kelvin har samme trinn, men kelvin starter ved det absolutte nullpunktet.",
    [
      "Legg til 273,15. 0 °C er 273,15 K. 20 °C er 293,15 K. 100 °C er 373,15 K. −273,15 °C er 0 K.",
      "Kelvin skrives uten gradetegn. Et trinn på skalaen er like stort som en grad Celsius. Du kan ikke bare stryke gradetegnet og beholde tallet.",
      "I en oppskrift eller et værvarsel blir du i Celsius. Kelvin hører til fysikk og datablad. Siden bytter tallet, den måler ikke.",
      "Sjekkpunkter: 0 °C = 273,15 K, 25 °C = 298,15 K og −40 °C = 233,15 K."
    ],
    [
      { q: "Er 0 K lik 0 °C?", a: "Nei. 0 K er −273,15 °C." },
      { q: "Er trinnet det samme?", a: "Ja. Én kelvin opp er én grad Celsius opp." },
      { q: "Skrives det grader kelvin?", a: "Nei. Enheten heter kelvin, uten gradetegn." },
      { q: "Trengs desimalen 15?", a: "Ja, når du skal treffe 0 °C. 273 alene bommer med 0,15." }
    ]
  ),
  "no:K:C": piece(
    "Fra kelvin til Celsius trekker du fra 273,15.",
    [
      "273,15 K er 0 °C. 293,15 K er 20 °C. 373,15 K er 100 °C. 0 K er −273,15 °C, og lavere enn det finnes ikke på skalaen.",
      "Et datablad kan oppgi en temperatur i kelvin der du er vant til Celsius. Trekk fra 273,15 én gang. Ikke del på noe.",
      "Kroppstemperatur omkring 310 K er omtrent 37 °C. 310,15 K er 37,00 °C. De 0,15 gjør hele forskjellen på en tidel.",
      "Sjekkpunkter: 273,15 K = 0 °C, 300 K = 26,85 °C og 373,15 K = 100 °C."
    ],
    [
      { q: "Er 300 K omtrent 27 °C?", a: "Ja. 300 − 273,15 = 26,85 °C." },
      { q: "Kan kelvin være negativ?", a: "Nei. Under 0 K finnes ikke. Celsius kan være negativ." },
      { q: "Er Fahrenheit med?", a: "Ikke på denne siden." },
      { q: "Hvor mange desimaler?", a: "Behold ,15 hvis du skal treffe en celsiusgrad nøyaktig." }
    ]
  ),
  "no:F:K": piece(
    "Fahrenheit og kelvin møtes sjelden i hverdagen, men i et datablad som blander amerikansk og vitenskapelig skala.",
    [
      "Trekk fra 32, gang med 5/9, og legg til 273,15. 32 °F er 273,15 K. 212 °F er 373,15 K. 68 °F er 293,15 K.",
      "Det er to nullpunkter i veien: Fahrenheit sitt 32 og kelvins absolutte null. Hopper du over ett av dem, flytter temperaturen seg med titalls grader.",
      "98,6 °F er 310,15 K, altså 37 °C. Siden gjør hele hoppet. Du trenger ikke gå innom Celsius selv, men det er samme regnestykke.",
      "Sjekkpunkter: 32 °F = 273,15 K, 0 °F = 255,37 K og 212 °F = 373,15 K."
    ],
    [
      { q: "Er 0 °F 0 K?", a: "Nei. 0 °F er omtrent 255,37 K." },
      { q: "Må jeg via Celsius?", a: "Nei. Formelen gjør begge stegene. Via Celsius blir det samme hvis du ikke runder underveis." },
      { q: "Er 70 °F 294 K?", a: "70 °F er 294,26 K. 294 er et avrundet tall." },
      { q: "Hvor brukes dette?", a: "I tekniske tabeller som blander de to skalaene, ikke i et norsk værvarsel." }
    ]
  )
};
