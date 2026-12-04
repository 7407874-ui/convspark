function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const NO_4 = {
  "no:deg:rad": piece(
    "Grader og radianer møtes når en passer skal inn i en formel som vil ha radianer.",
    [
      "En hel runde er 360 grader og 2π radianer. Én grad er π/180 radianer, omtrent 0,01745. 90 grader er π/2, omtrent 1,571. 180 grader er π.",
      "Sinus på en kalkulator i grader og i radianer gir ulike svar på samme tall. Bytt enheten før funksjonen, ikke etter. Siden bytter vinkelen. Den løser ikke en trekant.",
      "I en oppgave, behold π hvis svaret er π/2 eller π. På et kart holder én desimal i grader. 400 gon er en runde, ikke 400 grader.",
      "Sjekkpunkter: 180° = π rad, 90° = π/2 rad og 45° = π/4 rad."
    ],
    [
      { q: "Er 1 grad 1 radian?", a: "Nei. En radian er omtrent 57,3 grader." },
      { q: "Er π radianer 180 grader?", a: "Ja." },
      { q: "Bytter siden kalkulatoren til rad?", a: "Nei. Den bytter tallet. Modusen må du sette selv." },
      { q: "Er gon med?", a: "Ikke her. 100 gon er 90 grader." }
    ]
  ),
  "no:rad:deg": piece(
    "Fra radianer til grader ganger du med 180/π, omtrent 57,30.",
    [
      "Én radian er omtrent 57,30 grader. π radianer er 180 grader. 2π er en hel runde. 0,5 radianer er omtrent 28,65 grader.",
      "En formel som svarer i radianer ser beskjeden ut. 1,2 rad er allerede 68,8 grader, ikke en liten vinkel. Les enheten før du tegner.",
      "Rund til én desimal i grader på et kart. I en konstruksjon, behold flere. Siden bruker den nøyaktige faktoren, ikke 57.",
      "Sjekkpunkter: 1 rad ≈ 57,30°, π rad = 180° og π/2 rad = 90°."
    ],
    [
      { q: "Er 1 radian 60 grader?", a: "Nei. Den er omtrent 57,3 grader." },
      { q: "Er 2π en runde?", a: "Ja, 360 grader." },
      { q: "Kan jeg gange med 57?", a: "Til et overslag. Siden bruker 180/π." },
      { q: "Løser siden en trekant?", a: "Nei. Den bytter enheten på en vinkel." }
    ]
  ),
  "no:grad:deg": piece(
    "Gon og grader møtes i landmåling, der en rett vinkel er 100 gon.",
    [
      "En gon er 0,9 grader. Hundre gon er 90 grader. Fire hundre gon er en hel runde, 360 grader. Gon kalles også nygrader.",
      "Et landmålerinstrument kan stå i gon mens kartet står i grader. 200 gon er en rett linje videre, 180 grader. Ikke les 200 som 200 grader. Det er mer enn en halv runde feil.",
      "Siden bytter gon og grader. Den regner ikke ut en koordinat. Til det trengs avstander i tillegg.",
      "Sjekkpunkter: 100 gon = 90°, 200 gon = 180° og 1 gon = 0,9°."
    ],
    [
      { q: "Er en gon en grad?", a: "Nei. Den er 0,9 grader." },
      { q: "Er 400 gon en runde?", a: "Ja. 400 grader er det ikke." },
      { q: "Hvem bruker gon?", a: "Landmåling i flere europeiske land. Hverdagen bruker grader." },
      { q: "Er radianer med?", a: "Ikke her." }
    ]
  ),
  "no:Hz:kHz": piece(
    "Hertz og kilohertz er faktor tusen, svingninger per sekund.",
    [
      "Tusen hertz er én kilohertz. 440 Hz, kammertonen, er 0,440 kHz. 50 Hz, nettfrekvensen i Norge, er 0,05 kHz. En megahertz er tusen kilohertz og har sin egen side.",
      "Omdreininger per minutt er ikke hertz før du deler på 60. 3 000 rpm er 50 Hz. Den siden finnes for seg.",
      "En oktav er en dobling, ikke et prefiks. Siden bytter enheten. Den stemmer ikke et instrument og regner ikke en bølgelengde.",
      "Sjekkpunkter: 1 kHz = 1 000 Hz, 50 Hz = 0,05 kHz og 440 Hz = 0,44 kHz."
    ],
    [
      { q: "Er 1 kHz 1 000 Hz?", a: "Ja." },
      { q: "Er 50 Hz det norske nettet?", a: "Ja. 0,05 kHz er samme tall." },
      { q: "Er megabit en frekvens?", a: "Nei. Megabit er data." },
      { q: "Regner siden bølgelengde?", a: "Nei. Da trengs lys- eller lydfarten, og de er ikke like." }
    ]
  ),
  "no:rpm:Hz": piece(
    "Omdreininger per minutt og hertz møtes i en motor eller en plate.",
    [
      "Del på 60. 60 rpm er 1 Hz. 3 000 rpm er 50 Hz. 33 og en tredel rpm, en LP, er omtrent 0,556 Hz. En hertz er én gang per sekund.",
      "En motor på 1 500 rpm gjør 25 omdreininger i sekundet. Ikke les rpm som hertz. Tallet er seksti ganger for stort.",
      "Siden bytter frekvensen. Den sier ikke hvor fort du kommer, for det trengs også hjulet. Den blander ikke megahertz fra radioen inn i turtallet.",
      "Sjekkpunkter: 60 rpm = 1 Hz, 1 200 rpm = 20 Hz og 3 000 rpm = 50 Hz."
    ],
    [
      { q: "Er 3 000 rpm 50 Hz?", a: "Ja." },
      { q: "Er rpm det samme som Hz?", a: "Nei. Du må dele på 60." },
      { q: "Er en LP 33 Hz?", a: "Nei. 33 rpm er omtrent 0,56 Hz." },
      { q: "Tar siden turtall og hjul?", a: "Nei. Bare hvor ofte noe går rundt." }
    ]
  ),
  "no:MHz:kHz": piece(
    "Megahertz og kilohertz er faktor tusen, slik FM-radioen er merket.",
    [
      "Én megahertz er 1 000 kilohertz. 100 MHz er 100 000 kHz. 2,4 MHz er 2 400 kHz. FM-båndet oppgis i megahertz. En mellomfrekvens kan stå i kilohertz.",
      "Ikke bland MHz med MB. Det ene er svingninger, det andre er byte. En megabit er heller ikke en megahertz.",
      "Siden bytter prefikset. Den finner ikke en stasjon og regner ikke bølgelengde. Lysfarten måtte vært med, og den er ikke her.",
      "Sjekkpunkter: 1 MHz = 1 000 kHz, 88 MHz = 88 000 kHz og 108 MHz = 108 000 kHz."
    ],
    [
      { q: "Er 1 MHz 1 000 kHz?", a: "Ja." },
      { q: "Er FM i kilohertz?", a: "Den oppgis i megahertz. 100 MHz er 100 000 kHz." },
      { q: "Er dette data?", a: "Nei. Hertz er frekvens." },
      { q: "Kan jeg få bølgelengden?", a: "Ikke her. Da trengs farten til bølgen." }
    ]
  ),
  "no:l100:mpgus": piece(
    "Liter per 100 km og amerikanske miles per gallon går motsatt vei.",
    [
      "Lavere l/100 km er høyere mpg. Du kan ikke gange med ett fast tall og beholde retningen. 6 l/100 km er omtrent 39,2 mpg med amerikansk gallon. 8 l/100 km er omtrent 29,4 mpg.",
      "Faktoren kommer av mila på 1,609344 km og gallonen på 3,785 liter. mpg er omtrent 235,2 delt på l/100 km. Den britiske gallonen gir et høyere mpg-tall for samme bil.",
      "Tallet er kjøringen du målte. By, motorvei og bakker gir ulike tall. Elbiler i miles per kWh er ikke med. Siden sammenligner et drivstoffvolum med en strekning.",
      "Sjekkpunkter: 5 l/100 km ≈ 47,0 mpg, 7 l/100 km ≈ 33,6 mpg og 10 l/100 km ≈ 23,5 mpg."
    ],
    [
      { q: "Er 6 l/100 km 40 mpg?", a: "Nær. Med amerikansk gallon er det omtrent 39,2." },
      { q: "Stiger mpg når forbruket faller?", a: "Ja. Skalaen er omvendt." },
      { q: "Er britisk mpg det samme?", a: "Nei. Samme bil får et høyere tall fordi gallonen er større." },
      { q: "Er km per liter med?", a: "Ikke her. 20 km/l er 5 l/100 km." }
    ]
  ),
  "no:mpgus:l100": piece(
    "Fra amerikanske mpg til liter per 100 km er lesingen av et amerikansk forbrukstall.",
    [
      "Del 235,2 på mpg-tallet. 30 mpg er omtrent 7,84 l/100 km. 40 mpg er omtrent 5,88. 25 mpg er omtrent 9,41. Høyere mpg er lavere liter.",
      "En norsk bil står i l/100 km. Ikke les 35 mpg som 3,5 liter. Det er omtrent 6,7 l/100 km. Gallonen er den amerikanske. Britisk mpg ville gitt et annet liter-tall.",
      "Kjøringen bak tallet følger med. Et laboratorietall og en vintervei i Norge er ikke samme strekning. Siden bytter enheten.",
      "Sjekkpunkter: 20 mpg ≈ 11,8 l/100 km, 30 mpg ≈ 7,84 l/100 km og 50 mpg ≈ 4,70 l/100 km."
    ],
    [
      { q: "Kan jeg dele 235 på mpg?", a: "Ja, til et overslag. Siden bruker forholdet mellom mil og amerikansk gallon." },
      { q: "Er 50 mpg 5 liter?", a: "Nærmere 4,7 l/100 km." },
      { q: "Er dette imperial mpg?", a: "Nei. Den gallonen er større." },
      { q: "Gjelder det en elbil?", a: "Nei. Siden er drivstoffvolum mot strekning." }
    ]
  ),
  "no:l100:mpguk": piece(
    "Liter per 100 km og britiske mpg bruker den større gallonen.",
    [
      "6 l/100 km er omtrent 47,1 mpg imperial. Samme kjøring er omtrent 39,2 mpg amerikansk. Forskjellen er gallonen: 4,546 liter mot 3,785.",
      "Del omtrent 282,5 på l/100 km for å få britiske mpg. 8 l/100 km er omtrent 35,3 mpg UK. 5 l/100 km er omtrent 56,5.",
      "En britisk annonse og en amerikansk for samme bil skal ikke sammenlignes rått. Bytt til l/100 km først, som er det norske tallet.",
      "Sjekkpunkter: 5 l/100 km ≈ 56,5 mpg UK, 6 l/100 km ≈ 47,1 mpg UK og 10 l/100 km ≈ 28,2 mpg UK."
    ],
    [
      { q: "Hvorfor er britisk mpg høyere?", a: "Fordi gallonen er større. Samme liter rekker flere av de mindre amerikanske gallonene, så det tallet blir lavere." },
      { q: "Er 6 l/100 km 47 mpg?", a: "Omtrent, med imperial gallon." },
      { q: "Bruker Norge mpg?", a: "Nei. Bilen står i l/100 km." },
      { q: "Er km/l med?", a: "Ikke her." }
    ]
  ),
  "no:kml:l100": piece(
    "Kilometer per liter og liter per 100 km er omvendte mål på samme kjøring.",
    [
      "Liter per 100 km er 100 delt på km/l. 20 km/l er 5,0 l/100 km. 15 km/l er 6,67 l/100 km. 10 km/l er 10 l/100 km. Høyere km/l er lavere forbruk.",
      "Noen eldre biler og enkelte land bruker km per liter. Norge bruker l/100 km. Ikke legg de to tallene ved siden av hverandre uten å snu.",
      "Siden vet ikke om tallet er by eller motorvei. Den snur enheten. En norsk mil, 10 km, er ikke en faktor her.",
      "Sjekkpunkter: 12 km/l ≈ 8,33 l/100 km, 18 km/l ≈ 5,56 l/100 km og 25 km/l = 4,0 l/100 km."
    ],
    [
      { q: "Er 20 km per liter 5 liter per 100 km?", a: "Ja." },
      { q: "Kan jeg gange med et fast tall?", a: "Nei. Du deler 100 på km/l." },
      { q: "Er mpg med?", a: "Ikke på denne siden." },
      { q: "Er 10 km/l en norsk mil per liter?", a: "Nei. En norsk mil er 10 km, så 10 km/l er én mil per liter, men enheten på siden er km, ikke mil." }
    ]
  ),
  "no:N:lbf": piece(
    "Newton og pund-kraft møtes når en kraft i en tegning står i pounds-force.",
    [
      "Én newton er omtrent 0,2248 pund-kraft. Én pund-kraft er 4,44822 newton. Ti newton er 2,25 lbf. Hundre newton er 22,5 lbf.",
      "Et kilogram på jorden veier 9,81 newton, omtrent 2,20 pund-kraft. Massen er kilogram. Kraften er newton. En vekt som viser kilo, viser ikke newton.",
      "Siden bytter kraft. Den gjør ikke om dreiemoment og ikke trykk. Trykk er kraft per flate og har egne sider.",
      "Sjekkpunkter: 1 N ≈ 0,225 lbf, 10 N ≈ 2,25 lbf og 4,45 N ≈ 1 lbf."
    ],
    [
      { q: "Er newton det samme som kilo?", a: "Nei. Et kilo veier omtrent 9,81 newton på jorden." },
      { q: "Er 1 lbf 4,45 N?", a: "Ja, 4,44822." },
      { q: "Er dette masse?", a: "Nei. Det er kraft." },
      { q: "Er kilopond med?", a: "Ikke her. Et kilopond er 9,80665 newton." }
    ]
  ),
  "no:kgf:N": piece(
    "Kilopond og newton møtes når et eldre datablad sier kgf eller kp.",
    [
      "Ett kilopond er 9,80665 newton, tyngden av ett kilogram ved standardtyngde. Ti kgf er 98,07 N. Et hundre kgf er 981 N, ikke 100 N.",
      "En vekt viser masse i kilogram. Et tau kjenner kraft. 100 kg på et gammelt skjema er ofte 100 kgf. På månen er massen den samme og tyngden mindre. Newton følger den virkelige kraften.",
      "Ikke skriv kilogram rett inn og kall det newton. Du mister nesten en tier. Siden bruker 9,80665.",
      "Sjekkpunkter: 1 kgf = 9,807 N, 5 kgf = 49,03 N og 25 kgf = 245,2 N."
    ],
    [
      { q: "Er 1 kg 9,8 newton?", a: "Tyngden av 1 kg på jorden er 9,80665 N. Massen er fortsatt 1 kg." },
      { q: "Er kgf og kg det samme?", a: "Nei. kgf er kraft. kg er masse." },
      { q: "Er 100 kgf 100 N?", a: "Nei. Det er omtrent 981 N." },
      { q: "Endres tallet på månen?", a: "Massen, nei. Tyngden, ja. Kilopond er knyttet til jordens standardtyngde." }
    ]
  ),
  "no:lbf:N": piece(
    "Fra pund-kraft til newton ganger du med 4,44822.",
    [
      "Én lbf er 4,44822 N. Ti lbf er 44,48 N. Femti lbf er 222,4 N. Det er kraften, ikke massen i pund. Et pund masse veier omtrent 4,45 N på jorden, og tallene ligner fordi pundet er definert slik.",
      "En amerikansk tegning kan si lbf der en norsk sier N. Bytt før du sammenligner med en last i newton. Ikke legg lbf og kg i samme kolonne.",
      "Dreiemoment i lbf·ft er ikke denne siden. Der er det en arm i tillegg. Trykk i psi er heller ikke pund-kraft alene.",
      "Sjekkpunkter: 1 lbf = 4,448 N, 20 lbf = 89,0 N og 100 lbf = 444,8 N."
    ],
    [
      { q: "Er 1 lbf 4,45 N?", a: "Ja, 4,44822." },
      { q: "Er dette pund masse?", a: "Nei. Pund masse er 0,454 kg. Pund-kraft er en kraft." },
      { q: "Hvorfor ligner tallene?", a: "Fordi et pund veier omtrent 4,45 N på jorden." },
      { q: "Er kilonewton med?", a: "Ikke her. 1 kN er 1 000 N." }
    ]
  ),
  "no:kN:N": piece(
    "Kilonewton og newton er faktor tusen.",
    [
      "Ett kilonewton er 1 000 newton. 2,5 kN er 2 500 N. 0,2 kN er 200 N. En bil i et datablad kan stå i kilonewton, en vaier i newton.",
      "Ti kilonewton er omtrent tyngden av ett tonn på jorden, fordi 1 000 kg ganger 9,81 er 9 810 N. Siden gjør ikke den tolkningen. Den flytter kommaet.",
      "Ikke mist tre nuller. 15 kN er 15 000 N, ikke 150. I en konstruksjon er den feilen alvorlig.",
      "Sjekkpunkter: 1 kN = 1 000 N, 0,5 kN = 500 N og 12 kN = 12 000 N."
    ],
    [
      { q: "Er 1 kN 1 000 N?", a: "Ja." },
      { q: "Er 10 kN ett tonn?", a: "Tyngden av ett tonn er omtrent 9,81 kN. Siden bytter bare newton." },
      { q: "Er pund-kraft med?", a: "Ikke her." },
      { q: "Trengs avrunding?", a: "Nei. Det er en flytting av kommaet." }
    ]
  ),
  "no:cup_us:ml": piece(
    "Amerikansk kopp og milliliter møtes i en oppskrift som ikke er skrevet i desiliter.",
    [
      "En amerikansk cup er 236,6 ml. Det er 16 flytende unser. En norsk oppskrift i desiliter bruker 100 ml per dl. Én cup er omtrent 2,4 dl, ikke 2,5 dl og ikke en metrisk kopp på 250 ml.",
      "Tre kopper sukker med feil kopp er flere skjeer for mye eller for lite. Mel bør veies. Samme kopp rommer omtrent 120 gram hvetemel og mer sukker. Siden gir milliliter, ikke gram.",
      "Strøken skje hvis oppskriften ikke sier noe annet. En toppet skje er ikke en definert enhet. Flytende unse er væske. En unse ost er vekt.",
      "Sjekkpunkter: 1 cup = 237 ml, 0,5 cup = 118 ml og 2 cup = 473 ml."
    ],
    [
      { q: "Er en cup 2,5 dl?", a: "Den metriske er 250 ml. Den amerikanske er 237 ml, omtrent 2,4 dl." },
      { q: "Er en kopp det samme i alle land?", a: "Nei. Les hvilken oppskriften mener." },
      { q: "Får jeg gram?", a: "Nei. Siden bytter volum. Mel og sukker veier ulikt i samme kopp." },
      { q: "Er desiliter med som felt?", a: "Nei. 1 dl er 100 ml, så du kan lese milliliteren som desiliter etterpå." }
    ]
  ),
  "no:tbsp_us:ml": piece(
    "Amerikansk spiseskje og milliliter er nesten, men ikke helt, den metriske skjeen.",
    [
      "En amerikansk tablespoon er 14,79 ml. En metrisk spiseskje er 15 ml. Forskjellen er liten i én skje og synlig i ti. Ti amerikanske er 148 ml, ti metriske er 150 ml.",
      "Tre teskjeer er én spiseskje i det amerikanske settet. En norsk oppskrift som sier ss, mener ofte 15 ml. Står det tbsp i en amerikansk tekst, bruk 14,8 ml.",
      "En toppet skje er ikke med. Siden regner strøken skje, definert som volum. Smør og mel i skjeen bør heller veies hvis det skal være nøye.",
      "Sjekkpunkter: 1 tbsp = 14,8 ml, 2 tbsp = 29,6 ml og 4 tbsp = 59,1 ml."
    ],
    [
      { q: "Er en spiseskje 15 ml?", a: "Den metriske, ja. Den amerikanske er 14,8 ml." },
      { q: "Er tre teskjeer en spiseskje?", a: "I det amerikanske settet, ja." },
      { q: "Er dette vekt?", a: "Nei. Det er volum." },
      { q: "Kan jeg bruke en norsk ss?", a: "Til hverdags, ja. Til en stor porsjon, skill 14,8 fra 15." }
    ]
  ),
  "no:tsp_us:ml": piece(
    "Amerikansk teskje og milliliter møtes i en oppskrift merket tsp.",
    [
      "En amerikansk teaspoon er 4,93 ml. En metrisk teskje er 5 ml. Tre amerikanske teskjeer er en amerikansk spiseskje, 14,8 ml.",
      "En halv teskje er 2,46 ml. I en deig merkes det lite. I en gjær- eller saltmengde kan det merkes. Norske oppskrifter sier ofte ts og mener 5 ml.",
      "Siden gir milliliter. Den vet ikke om skjeen var toppet. Krydder som står i gram, hører hjemme på vekten.",
      "Sjekkpunkter: 1 tsp = 4,93 ml, 2 tsp = 9,86 ml og 3 tsp = 14,8 ml."
    ],
    [
      { q: "Er en teskje 5 ml?", a: "Den metriske, ja. Den amerikanske er 4,93 ml." },
      { q: "Er ts og tsp det samme?", a: "Nesten. Skill dem når mengden blir stor." },
      { q: "Er spiseskjeen med?", a: "Ikke som felt. Tre tsp er én tbsp." },
      { q: "Får jeg gram salt?", a: "Nei. Salt veies hvis oppskriften sier gram." }
    ]
  ),
  "no:cup_m:ml": piece(
    "Metrisk kopp og milliliter er 250, tallet norske desiliter kjenner igjen.",
    [
      "En metrisk cup er 250 ml, altså 2,5 dl. En halv er 125 ml. To er 500 ml. Det er ikke den amerikanske koppen på 237 ml.",
      "En norsk oppskrift hopper ofte over koppen og sier desiliter. 2,5 dl er én metrisk kopp. Bruker du en amerikansk cup til en metrisk oppskrift, får du litt for lite.",
      "Volumet er det samme for vann og olje. Vekten er ikke det. Mel i koppen bør veies hvis baksten skal stemme.",
      "Sjekkpunkter: 1 cup = 250 ml, 0,5 cup = 125 ml og 3 cup = 750 ml."
    ],
    [
      { q: "Er en metrisk kopp 2,5 dl?", a: "Ja. 250 ml." },
      { q: "Er den lik den amerikanske?", a: "Nei. Den amerikanske er 237 ml." },
      { q: "Bruker norske oppskrifter kopp?", a: "Noen gjør det. De fleste bruker desiliter." },
      { q: "Er dette gram?", a: "Nei." }
    ]
  ),
  "no:tbsp_m:ml": piece(
    "Metrisk spiseskje og milliliter er nøyaktig 15.",
    [
      "En metrisk spiseskje er 15 ml. To er 30 ml. En desiliter er omtrent 6,7 slike skjeer, fordi 100 ÷ 15 ikke går opp. 100 ml er 6 skjeer og 10 ml.",
      "Den amerikanske skjeen er 14,8 ml. I én skje er forskjellen et par dråper. I en stor gryte blir det en skje over tid. Les hvilken oppskriften bruker.",
      "Siden regner strøken, definert skje. En skje fra skuffen er sjelden kontrollert. Til medisin, bruk måleskjeen i pakken.",
      "Sjekkpunkter: 1 ss = 15 ml, 2 ss = 30 ml og 4 ss = 60 ml."
    ],
    [
      { q: "Er en spiseskje 15 ml?", a: "Den metriske, ja." },
      { q: "Hvor mange ss er en desiliter?", a: "Omtrent 6,7. 100 ml delt på 15." },
      { q: "Er teskjeen en tredel?", a: "Den metriske teskjeen er 5 ml, ja, en tredel av 15." },
      { q: "Kan jeg bruke en vanlig skje?", a: "Til mat, som overslag. Til en dose, bruk et mål." }
    ]
  ),
  "no:floz_us:cup_us": piece(
    "Flytende unse og amerikansk kopp er faktor åtte.",
    [
      "Åtte flytende unser er én amerikansk kopp. Én flytende unse er 0,125 kopp, omtrent 29,6 ml. En kopp er 236,6 ml. Det er volum, ikke vektunse.",
      "En oppskrift som sier 4 fl oz mener en halv kopp. 16 fl oz er to kopper, en pint i det amerikanske settet. Ikke bytt til en metrisk kopp på 250 ml uten å se på milliliteren.",
      "Ost i unser er vekt og hører ikke hjemme her. Olje i flytende unser gjør det. Siden bytter de to volumenhetene.",
      "Sjekkpunkter: 8 fl oz = 1 cup, 4 fl oz = 0,5 cup og 16 fl oz = 2 cup."
    ],
    [
      { q: "Er 8 flytende unser en kopp?", a: "Ja, en amerikansk kopp." },
      { q: "Er det 250 ml?", a: "Nei. Det er omtrent 237 ml." },
      { q: "Er vektunsen med?", a: "Nei. Den er gram." },
      { q: "Er en pint to kopper?", a: "I det amerikanske settet, ja. 16 fl oz." }
    ]
  )
};
