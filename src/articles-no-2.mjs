function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const NO_2 = {
  "no:l:gal_us": piece(
    "Liter og amerikansk gallon møtes når en tank eller en kanne er merket i gallons.",
    [
      "En amerikansk gallon er 3,785411784 liter. Ti liter er 2,64 slike gallon. Femti liter, en vanlig drivstofftank, er 13,2 gallon. Det er ikke den britiske gallonen.",
      "En kanne merket 1 gal i en amerikansk butikk holder 3,79 liter, ikke 4,55. Blander du de to gallonene, blir blandingsforholdet feil.",
      "Til en tank holder én desimal i gallon. Til en dose, bli i milliliter. Siden bytter volumet, den vet ikke hva som er i kannen.",
      "Sjekkpunkter: 1 l ≈ 0,264 gal, 10 l ≈ 2,64 gal og 20 l ≈ 5,28 gal."
    ],
    [
      { q: "Er en gallon omtrent 4 liter?", a: "Den britiske, ja. Den amerikanske er 3,79 liter." },
      { q: "Er dette imperial gallon?", a: "Nei. Den har sin egen side og er 4,546 liter." },
      { q: "Gjelder det melk og bensin likt?", a: "Volumet er det samme. Vekten er det ikke." },
      { q: "Hvor mange desimaler til en tank?", a: "Én holder. Til kjemi, behold flere." }
    ]
  ),
  "no:gal_us:l": piece(
    "Fra amerikansk gallon til liter er lesingen av en pumpe eller en kanne fra USA.",
    [
      "Gang med 3,785411784. To gallon er 7,57 liter. Ti gallon er 37,85 liter. En gallon er 128 flytende unser, og siden bytter hele gallon.",
      "En tommestokk hjelper ikke her. Gallonen er volum. En «gallon» på en britisk kanne er større, 4,55 liter, og skal ikke ganges med det samme tallet.",
      "Rund til nærmeste desiliter på kjøkkenet etter omregningen. Ikke rund til 4 liter først. Du mister nesten to desiliter per gallon.",
      "Sjekkpunkter: 1 gal = 3,785 l, 5 gal = 18,93 l og 15 gal = 56,78 l."
    ],
    [
      { q: "Kan jeg gange med 3,8?", a: "Til et overslag. Siden bruker 3,785411784." },
      { q: "Er quart med?", a: "Nei. Fire quart er én gallon. Regn quart for seg hvis kannen sier det." },
      { q: "Er britisk gallon det samme?", a: "Nei. Den er 4,546 liter." },
      { q: "Bør jeg bli i liter i Norge?", a: "Ja. Gallonen er til å lese en utenlandsk merking." }
    ]
  ),
  "no:ml:l": piece(
    "Milliliter og liter er samme volum, med kommaet tre plasser unna.",
    [
      "Tusen milliliter er én liter. 750 ml er 0,75 l. 1,5 l er 1 500 ml. En desiliter, som norske oppskrifter bruker, er 100 ml, altså 0,1 l.",
      "Feilen er å flytte kommaet to plasser. 250 ml er 0,25 l, ikke 2,5 l. Det er forskjellen på et glass og en kanne.",
      "Til medisin, bli i milliliter. Til en dunk, liter holder. Siden bytter enheten av tallet du skriver.",
      "Sjekkpunkter: 1 l = 1 000 ml, 100 ml = 0,1 l og 500 ml = 0,5 l."
    ],
    [
      { q: "Er 1 dl 100 ml?", a: "Ja. Desiliteren er tidelen av literen. Siden bytter milliliter og liter." },
      { q: "Er 1 ml 1 cm³?", a: "Ja. En milliliter er en kubikkcentimeter." },
      { q: "Trengs avrunding?", a: "Nei, hvis kommaet flyttes tre plasser." },
      { q: "Er centiliter med?", a: "Ikke på denne siden. 10 ml er 1 cl." }
    ]
  ),
  "no:l:ml": piece(
    "Fra liter til milliliter flytter du kommaet tre plasser mot høyre.",
    [
      "0,2 l er 200 ml. 1,75 l er 1 750 ml. 0,33 l, en liten flaske, er 330 ml. Ingenting annet skal ganges inn.",
      "En oppskrift i desiliter blir milliliter ganget med 100. 2,5 dl er 250 ml. Ikke bland desiliter rett inn i literfeltet.",
      "Til en sprøyte, behold milliliteren hel. Til en bøtte kan du bli i liter. Siden gjør bare flyttingen.",
      "Sjekkpunkter: 0,5 l = 500 ml, 2 l = 2 000 ml og 0,75 l = 750 ml."
    ],
    [
      { q: "Er 1,5 liter 1 500 ml?", a: "Ja." },
      { q: "Er en desiliter en tidel?", a: "Ja, av literen. 1 dl er 100 ml." },
      { q: "Kan jeg miste en null?", a: "Ja, hvis du flytter kommaet to plasser. Det skal tre." },
      { q: "Gjelder det vann og olje likt?", a: "Volumet, ja. Vekten er ulik." }
    ]
  ),
  "no:gal_uk:l": piece(
    "Den britiske gallonen er større enn den amerikanske, og begge kalles gallon.",
    [
      "En imperial gallon er 4,54609 liter. Ti slike er 45,46 liter. En amerikansk gallon er 3,785 liter. Forskjellen er omtrent 0,76 liter per gallon.",
      "Storbritannia bruker fortsatt imperial gallon i noen sammenhenger, særlig eldre mål og drivstofforbruk i mpg. Norge bruker liter. Les hvilken gallon kannen mener før du regner.",
      "Til en tank holder én desimal. Til en blandet kanne, behold tre desimaler i liter så forholdet ikke sklir.",
      "Sjekkpunkter: 1 gal UK = 4,546 l, 2 gal UK = 9,092 l og 5 gal UK = 22,73 l."
    ],
    [
      { q: "Er britisk og amerikansk gallon like?", a: "Nei. Den britiske er 4,546 liter, den amerikanske 3,785." },
      { q: "Hvor brukes imperial gallon?", a: "I eldre britiske mål og i britiske mpg. Ikke på en norsk pumpe." },
      { q: "Kan jeg bruke 4,5?", a: "Til et overslag. Siden bruker 4,54609." },
      { q: "Er pinten med?", a: "Nei. Åtte britiske pints er én imperial gallon." }
    ]
  ),
  "no:m3:l": piece(
    "Kubikkmeter og liter møtes i en tank, et basseng eller en lastebil.",
    [
      "En kubikkmeter er 1 000 liter. Det er en terning på én meter. 2,5 m³ er 2 500 liter. 0,2 m³ er 200 liter.",
      "En vanntank i en hytte kan stå i liter, mens en leverandør oppgir kubikkmeter. Flytt kommaet tre plasser. Ikke gang med 100.",
      "Til et basseng holder kubikkmeteren med én desimal. Til en kanne, bli i liter. Siden bytter volumet du allerede har, den måler ikke karet.",
      "Sjekkpunkter: 1 m³ = 1 000 l, 0,5 m³ = 500 l og 10 m³ = 10 000 l."
    ],
    [
      { q: "Er 1 m³ 1 000 liter?", a: "Ja." },
      { q: "Er kubikkcentimeter det samme som milliliter?", a: "Ja, men den siden er milliliter og liter. 1 m³ er en million milliliter." },
      { q: "Kan jeg regne lengde gange bredde her?", a: "Nei. Siden bytter et ferdig volum. Du må selv ha ganget sidene." },
      { q: "Hvor mange desimaler til en tank?", a: "Én i kubikkmeter, eller hele liter." }
    ]
  ),
  "no:floz_us:ml": piece(
    "Flytende unse og milliliter møtes i en oppskrift eller en flaske merket fl oz.",
    [
      "En amerikansk fluid ounce er 29,5735 ml. Åtte slike er en amerikansk kopp, 236,6 ml. Det er volum, ikke vektunsen på 28,35 g.",
      "En flaske på 12 fl oz er 355 ml, en vanlig brusboks i USA. En norsk boks er ofte 330 ml. De er ikke samme slurp.",
      "Står det bare «oz» ved ost eller mel, er det vekt. Denne siden er for fl oz. Olje og vann har samme volum ved samme strek og ulik vekt.",
      "Sjekkpunkter: 1 fl oz = 29,57 ml, 8 fl oz = 237 ml og 16 fl oz = 473 ml."
    ],
    [
      { q: "Er en flytende unse 30 ml?", a: "Nesten. Den amerikanske er 29,57 ml." },
      { q: "Er det samme som vektunsen?", a: "Nei. Vektunsen er 28,35 gram." },
      { q: "Er britisk fluid ounce med?", a: "Nei. Denne siden bruker den amerikanske." },
      { q: "Hvor mange er en kopp?", a: "Åtte amerikanske flytende unser." }
    ]
  ),
  "no:ft3:l": piece(
    "Kubikkfot og liter møtes når et kjøleskap, et lasterom eller en sekk er oppgitt i cubic feet.",
    [
      "En kubikkfot er 28,3168 liter. Ti kubikkfot er 283,2 liter. En kubikkmeter er omtrent 35,3 kubikkfot.",
      "Et amerikansk kjøleskap merket 18 ft³ er omtrent 510 liter. Det er ikke 18 liter og ikke 180. Tallet ser lite ut fordi foten er en liten terning.",
      "Regn om det ferdige volumet. Ikke gjør hver side om til meter, rund, og gang. Avrundingen underveis spiser liter.",
      "Sjekkpunkter: 1 ft³ = 28,32 l, 5 ft³ = 141,6 l og 20 ft³ = 566,3 l."
    ],
    [
      { q: "Er en kubikkfot 28 liter?", a: "Ja, 28,32 liter." },
      { q: "Er kubikkmeter med?", a: "Ikke her. 1 m³ er omtrent 35,31 ft³." },
      { q: "Gjelder det et lasterom?", a: "Volumet, ja. Formen på rommet kan gjøre at ikke alt kan brukes." },
      { q: "Bør jeg runde per fot?", a: "Nei. Regn hele volumet, og rund én gang." }
    ]
  ),
  "no:m2:ft2": piece(
    "Kvadratmeter og kvadratfot møtes på et gulv, en leilighet eller en amerikansk plantegning.",
    [
      "En kvadratmeter er omtrent 10,764 kvadratfot. En kvadratfot er 0,0929 m². Ti kvadratmeter er 107,6 ft². Du kan ikke gange sideforholdet for lengde én gang til og tro det er areal.",
      "Et rom på 12 m² er omtrent 129 kvadratfot. Et rom oppgitt som 10 ft × 12 ft er 120 ft², altså 11,1 m², ikke 10 × 12 meter.",
      "Mål i enheten tegningen bruker, og bytt arealet til slutt. Bytter du hver vegg og runder, blir gulvet feil. Svinn i gulvbelegg legges på etterpå.",
      "Sjekkpunkter: 1 m² ≈ 10,76 ft², 5 m² ≈ 53,8 ft² og 20 m² ≈ 215 ft²."
    ],
    [
      { q: "Er en kvadratmeter ti kvadratfot?", a: "Nesten. Det er 10,76. Ti er et overslag som blir lite på et stort gulv." },
      { q: "Kan jeg gange lengden to ganger?", a: "Nei. Regn arealet ferdig, eller bytt begge sider uten å runde underveis." },
      { q: "Er fot og kvadratfot det samme tallet?", a: "Nei. En side på 10 fot gir 100 kvadratfot." },
      { q: "Hvor mange desimaler til et rom?", a: "Én i kvadratmeter holder. Til et kjøp, behold flere." }
    ]
  ),
  "no:ft2:m2": piece(
    "Fra kvadratfot til kvadratmeter er lesingen av en boligannonse i USA eller Storbritannia.",
    [
      "Gang med 0,092903. Hundre kvadratfot er 9,29 m². Tusen kvadratfot er 92,9 m². Et hus på 2 000 ft² er omtrent 186 m².",
      "Norske annonser bruker kvadratmeter, ofte primærrom og bruksareal hver for seg. Siden bytter bare tallet. Den vet ikke om arealet er innvendig eller inkluderer vegger.",
      "Et teppe som selges per kvadratfot bør regnes om før du sammenligner med en rull i kvadratmeter. Rund opp hvis du ikke kan kjøpe en rest.",
      "Sjekkpunkter: 1 ft² = 0,0929 m², 100 ft² = 9,29 m² og 500 ft² = 46,5 m²."
    ],
    [
      { q: "Er 100 kvadratfot 10 kvadratmeter?", a: "Nesten. Det er 9,29 m²." },
      { q: "Er dette kvadratyard?", a: "Nei. En kvadratyard er 9 kvadratfot, 0,836 m²." },
      { q: "Tar siden høyde for bruksareal?", a: "Nei. Den bytter enheten på tallet du har." },
      { q: "Hvor mange desimaler?", a: "To i kvadratmeter til et rom. Flere til et kjøp." }
    ]
  ),
  "no:ha:acre": piece(
    "Hektar og acre møtes når et jordstykke i Norge skal leses mot et britisk eller amerikansk mål.",
    [
      "En hektar er 10 000 m², et kvadrat på 100 m. En acre er 4 046,86 m², omtrent 0,405 hektar. Én hektar er omtrent 2,471 acre.",
      "I Norge oppgis tomter og jord i kvadratmeter eller dekar. Et dekar er 1 000 m², en tidel hektar. Acre er ikke et dekar. Et dekar er omtrent 0,247 acre.",
      "Ti hektar er 24,7 acre. Ikke kall det mål eller tønneland. Siden bytter hektar og acre.",
      "Sjekkpunkter: 1 ha ≈ 2,471 acre, 5 ha ≈ 12,36 acre og 10 ha ≈ 24,71 acre."
    ],
    [
      { q: "Er en acre en hektar?", a: "Nei. En acre er omtrent 0,40 hektar." },
      { q: "Er et dekar med?", a: "Nei. Et dekar er 0,1 hektar. Regn det om til hektar først." },
      { q: "Hvor stort er en acre i meter?", a: "Omtrent 4 047 kvadratmeter." },
      { q: "Hvor mange desimaler til et jordstykke?", a: "To i acre holder til et overslag. Til et skjøte, behold flere." }
    ]
  ),
  "no:acre:ha": piece(
    "Fra acre til hektar er oversettelsen av et jordstykke oppgitt på engelsk.",
    [
      "En acre er 0,404686 hektar. Ti acre er 4,047 hektar. Førti acre, en gammel kvartseksjon i USA, er 16,19 hektar.",
      "En acre er ikke et norsk mål. Nærmeste hverdagsmål er dekar: en acre er omtrent 4,05 dekar. Siden gir hektar, og du kan flytte kommaet selv til dekar.",
      "Ikke bytt sidene til meter, rund, og gang. Arealet er allerede gitt. Én omregning holder.",
      "Sjekkpunkter: 1 acre = 0,405 ha, 5 acre = 2,023 ha og 100 acre = 40,47 ha."
    ],
    [
      { q: "Er 2,5 acre én hektar?", a: "Nesten. 2,471 acre er én hektar." },
      { q: "Er dette kvadratmil?", a: "Nei. En engelsk kvadratmil er 640 acre." },
      { q: "Kan jeg bruke 0,4?", a: "Til et overslag. Siden bruker 0,404686 hektar." },
      { q: "Hva er et dekar da?", a: "1 000 m², eller 0,1 hektar. En acre er omtrent 4,05 dekar." }
    ]
  ),
  "no:km2:mi2": piece(
    "Kvadratkilometer og engelsk kvadratmil møtes på et kart over et fylke eller en nasjonalpark.",
    [
      "En kvadratkilometer er 0,386 engelske kvadratmil. En engelsk kvadratmil er 2,590 km². Det er ikke et kvadrat på en norsk mil, som ville vært 100 km².",
      "Oslo kommune er noen hundre kvadratkilometer. Tallet blir mindre i kvadratmil, omtrent 0,39 per km². Ikke del på 1,6. Areal skalerer med kvadratet.",
      "Siden bytter ferdig areal. En kystlinje er lengde og hører ikke hjemme her.",
      "Sjekkpunkter: 1 km² ≈ 0,386 mi², 10 km² ≈ 3,86 mi² og 100 km² ≈ 38,6 mi²."
    ],
    [
      { q: "Er en kvadratmil 1,6 km²?", a: "Nei. Den er omtrent 2,59 km², fordi både lengde og bredde skaleres." },
      { q: "Er norsk mil i kvadrat med?", a: "Nei. En norsk mil er 10 km. Et kvadrat med den siden er 100 km²." },
      { q: "Kan jeg regne om en kyst?", a: "Nei. Kyst er lengde. Siden bytter areal." },
      { q: "Hvor mange desimaler?", a: "To i kvadratmil holder til et kart. Generaliseringen av kartet veier mer enn siste siffer." }
    ]
  ),
  "no:m2:ha": piece(
    "Kvadratmeter og hektar er samme areal med kommaet fire plasser unna.",
    [
      "Ti tusen kvadratmeter er én hektar. 2 500 m² er 0,25 ha. 1,2 ha er 12 000 m². Et dekar er 1 000 m², altså 0,1 hektar, men dekar er ikke en egen enhet her.",
      "En tomt på 800 m² er 0,08 hektar. Det ser lite ut i hektar, og det er riktig. Hektar passer til jorder, kvadratmeter til hager.",
      "Flytt kommaet. Ikke gang med 100. Den feilen gjør en hage til et jorde.",
      "Sjekkpunkter: 1 ha = 10 000 m², 0,5 ha = 5 000 m² og 100 m² = 0,01 ha."
    ],
    [
      { q: "Er 1 hektar 10 000 m²?", a: "Ja." },
      { q: "Er et dekar en hektar?", a: "Nei. Et dekar er 1 000 m², en tidel hektar." },
      { q: "Trengs en faktor til?", a: "Nei. Det er bare kommaet." },
      { q: "Hvor bør jeg bli på en tomt?", a: "I kvadratmeter. Hektar blir et lite desimaltall." }
    ]
  ),
  "no:mps:kmh": piece(
    "Meter per sekund og kilometer i timen er samme fart med faktor 3,6.",
    [
      "Gang med 3,6. Én meter per sekund er 3,6 km/t. Ti m/s er 36 km/t. En frisk gange rundt 1,4 m/s er omtrent 5 km/t.",
      "Vind og kast oppgis noen ganger i m/s i norske værvarsler, mens bilen står i km/t. 20 m/s er 72 km/t. Det er sterk vind, ikke en rolig bris.",
      "Siden bytter farten. Den gir ikke bremselengde. Til det trengs tid og feste.",
      "Sjekkpunkter: 1 m/s = 3,6 km/t, 10 m/s = 36 km/t og 25 m/s = 90 km/t."
    ],
    [
      { q: "Er faktor en nøyaktig 3,6?", a: "Ja. En kilometer er 1 000 m og en time er 3 600 s." },
      { q: "Er knop med?", a: "Nei. Knop er nautiske mil i timen." },
      { q: "Bruker yr m/s?", a: "Vind oppgis ofte i m/s. Bilen gjør det ikke." },
      { q: "Kan jeg gange med 4?", a: "Det blir for mye. Bruk 3,6." }
    ]
  ),
  "no:kmh:mph": piece(
    "Kilometer i timen og miles per hour møtes i en leiebil med mph på speedometeret.",
    [
      "En engelsk mil i timen er 1,609344 km/t. 100 km/t er 62,1 mph, ikke 60. 80 km/t er 49,7 mph. 110 km/t, motorvei i Norge, er 68,4 mph.",
      "Et skilt på 30 mph er 48,3 km/t, nær et norsk 50-skilt, men ikke samme grense. Speedometeret viser ofte litt for mye. Omregningen er nøyaktig. Klokken er det ikke.",
      "Siden bytter fart, ikke forbruk og ikke strekning. Norsk mil, 10 km, har ingenting med mph å gjøre.",
      "Sjekkpunkter: 50 km/t = 31,1 mph, 80 km/t = 49,7 mph og 100 km/t = 62,1 mph."
    ],
    [
      { q: "Er 100 km/t 60 mph?", a: "Nei. Det er 62,1 mph." },
      { q: "Er 30 mph 50 km/t?", a: "Nei. 30 mph er 48,3 km/t." },
      { q: "Gjelder dette knop?", a: "Nei. Knop er 1,852 km/t." },
      { q: "Hvor mange desimaler i en leiebil?", a: "Én holder mot et skilt. Ikke stol på siste tidel i speedometeret." }
    ]
  ),
  "no:mph:kmh": piece(
    "Fra miles per hour til kilometer i timen er lesingen av et amerikansk eller britisk fartsgrenseskilt.",
    [
      "Gang med 1,609344. 30 mph er 48,3 km/t. 55 mph er 88,5 km/t. 70 mph er 112,7 km/t. 60 mph er 96,6 km/t, ikke 100.",
      "I en leiebil i USA er 25 mph en boliggate, 40 km/t. Norske skilt står i km/t. Ikke les mph-tallet som om det var km/t. Du kjører da for sakte, eller for fort den andre veien.",
      "Rund til hele km/t mot et skilt. 48,3 ligger under 50, men bilen viser ofte litt høyt. En knop er 1,852 km/t og erstatter ikke mph.",
      "Sjekkpunkter: 10 mph = 16,1 km/t, 20 mph = 32,2 km/t og 80 mph = 128,7 km/t."
    ],
    [
      { q: "Kan jeg gange med 1,6?", a: "Til et overslag. Siden bruker 1,609344." },
      { q: "Er 70 mph lovlig motorvei i Norge?", a: "70 mph er 113 km/t. Norsk motorvei er skiltet i km/t, ofte 110. Følg skiltet, ikke denne siden." },
      { q: "Er dette nautisk?", a: "Nei. Mph er engelske mil på land." },
      { q: "Hvorfor stemmer ikke speedometeret?", a: "Det viser ofte litt for mye. Omregningen er likevel nøyaktig." }
    ]
  ),
  "no:kn:kmh": piece(
    "Knop og kilometer i timen møtes når en båt oppgir fart og bilen står i km/t.",
    [
      "En knop er én nautisk mil i timen, 1,852 km/t. Ti knop er 18,52 km/t. Tjue knop er 37,0 km/t. Det er ikke engelske mil og ikke meter per sekund.",
      "En fritidsbåt i 15 knop gjør 27,8 km/t. Det kjennes rolig på vannet og ville vært et 30-skilt på veien. Ikke sammenlign knop og km/t uten å bytte.",
      "Siden bytter fart. Den gir ikke distanse. Til det trengs tid, og sjømilen er en annen side.",
      "Sjekkpunkter: 1 kn = 1,852 km/t, 5 kn = 9,26 km/t og 20 kn = 37,04 km/t."
    ],
    [
      { q: "Er en knop en engelsk mil i timen?", a: "Nei. Det er en nautisk mil i timen, 1,852 km/t." },
      { q: "Er 1 knop omtrent 2 km/t?", a: "Nesten. 1,85 er nærmere enn 2." },
      { q: "Brukes knop på land?", a: "Nei. Knop er sjø og luft." },
      { q: "Kan jeg få meter per sekund?", a: "Del km/t på 3,6 etterpå, eller bruk den siden." }
    ]
  ),
  "no:kmh:mps": piece(
    "Fra kilometer i timen til meter per sekund deler du på 3,6.",
    [
      "36 km/t er 10 m/s. 90 km/t er 25 m/s. 108 km/t er 30 m/s. Faktoren er nøyaktig, fordi 3 600 sekunder går med til 1 000 meter når farten er 1 m/s omgjort.",
      "Et værvarsel i m/s og en bil i km/t skal møtes ett sted. 15 m/s er 54 km/t. Sterk kuling kjennes annerledes enn et tall på speedometeret, men enhetene er de samme.",
      "Ikke gang med 3,6 når du går denne veien. Det er den andre siden. Her deler du.",
      "Sjekkpunkter: 18 km/t = 5 m/s, 72 km/t = 20 m/s og 108 km/t = 30 m/s."
    ],
    [
      { q: "Er 100 km/t 28 m/s?", a: "Nesten. 100 ÷ 3,6 = 27,8 m/s." },
      { q: "Er 3,6 nøyaktig?", a: "Ja." },
      { q: "Gjelder det vind og bil likt?", a: "Enheten, ja. Opplevelsen er en annen sak." },
      { q: "Er knop med?", a: "Nei." }
    ]
  ),
  "no:h:min": piece(
    "Timer og minutter er samme varighet, med faktor 60.",
    [
      "Én time er 60 minutter. 1,5 timer er 90 minutter, ikke én time og femti minutter. 0,25 timer er 15 minutter. Desimalene er ikke et klokkeslett.",
      "2,20 timer er to timer og tolv minutter, fordi 0,20 × 60 = 12. Det er ikke 2:20. Den fellen er den vanligste på denne siden.",
      "Siden bytter en varighet. Den vet ikke hvilken tidssone du er i, og den flytter ikke klokken ved sommertid.",
      "Sjekkpunkter: 1 h = 60 min, 2,5 h = 150 min og 0,1 h = 6 min."
    ],
    [
      { q: "Er 1,5 timer 1:50?", a: "Nei. Det er 1:30, altså 90 minutter." },
      { q: "Er 0,1 time 10 minutter?", a: "Nei. Det er 6 minutter." },
      { q: "Er døgn med?", a: "Ikke her. Et døgn er 24 timer på en annen side." },
      { q: "Tar siden sommertid?", a: "Nei. Den sier hvor lang en periode er, ikke hva klokken er." }
    ]
  ),
  "no:min:s": piece(
    "Minutter og sekunder møtes i en oppskrift, en løpstid eller en nedtelling.",
    [
      "Ett minutt er 60 sekunder. 1,5 minutter er 90 sekunder. 2,5 minutter er 150 sekunder. 0,1 minutt er 6 sekunder, ikke 10.",
      "En steketid på 12 minutter er 720 sekunder. Det er sjelden nyttig å bytte den, men en tid i en protokoll kan stå i sekunder og skal tilbake til minutter ved å dele på 60.",
      "3:20 og 3,20 minutter er ikke det samme. 3:20 er 200 sekunder. 3,20 minutter er 3 minutter og 12 sekunder, 192 sekunder.",
      "Sjekkpunkter: 1 min = 60 s, 5 min = 300 s og 0,5 min = 30 s."
    ],
    [
      { q: "Er 1,2 minutter 1 minutt og 20 sekunder?", a: "Nei. 0,2 × 60 er 12 sekunder." },
      { q: "Er 90 sekunder 1,5 minutter?", a: "Ja." },
      { q: "Er timer med?", a: "Nei. Del sekunder på 3 600 hvis du skal til timer." },
      { q: "Runder siden klokken?", a: "Nei. Den bytter en varighet." }
    ]
  ),
  "no:d:h": piece(
    "Døgn og timer er faktor 24, også det døgnet klokken stilles.",
    [
      "Ett døgn i omregningen er 24 timer. To døgn er 48 timer. Et halvt døgn er 12 timer. Siden bruker ikke et kalenderdøgn som kan være 23 eller 25 timer når klokken stilles.",
      "Et arbeidsdøgn er ikke alltid 24 timer. En vakt på 7,5 timer er ikke et døgn. Skriv inn den varigheten du har, ikke et ord fra en turnus.",
      "En uke er sju døgn, ikke med her. En måned er ikke et fast antall døgn.",
      "Sjekkpunkter: 1 d = 24 h, 3 d = 72 h og 0,5 d = 12 h."
    ],
    [
      { q: "Er et døgn alltid 24 timer?", a: "I denne omregningen, ja. Det døgnet klokken stilles, har kalenderen 23 eller 25." },
      { q: "Er en uke sju døgn?", a: "Ja, men uken har sin egen side." },
      { q: "Er et arbeidsdøgn 24 timer?", a: "Ikke nødvendigvis. Siden bytter tallet du skriver, ikke en turnus." },
      { q: "Hva med tidssoner?", a: "De er ikke med. Siden sier hvor lang perioden er." }
    ]
  ),
  "no:wk:d": piece(
    "Uke og døgn er faktor sju, ikke en måned og ikke et år.",
    [
      "Én uke er sju døgn. To uker er 14 døgn. En halv uke er 3,5 døgn. Et år på siden, der det brukes, er 365,25 døgn, ikke 52 uker nøyaktig. 52 uker er 364 døgn.",
      "En kalendermåned er 28, 29, 30 eller 31 døgn. Ikke bytt «en måned» til fire uker og tro det er samme regning. Siden tar uker og døgn.",
      "Desimaluker er uvanlige, men 1,5 uker er 10,5 døgn. Det er ti døgn og tolv timer, ikke ti og en halv arbeidsdager.",
      "Sjekkpunkter: 1 uke = 7 d, 4 uker = 28 d og 52 uker = 364 d."
    ],
    [
      { q: "Er fire uker en måned?", a: "Bare februar, og bare når den ikke er skuddår. Ellers nei." },
      { q: "Er 52 uker et år?", a: "Det er 364 døgn. Et gjennomsnittsår her er 365,25 døgn." },
      { q: "Er arbeidsdager med?", a: "Nei. Uken er sju døgn, helg inkludert." },
      { q: "Kan jeg skrive 0,5?", a: "Ja. En halv uke er 3,5 døgn." }
    ]
  ),
  "no:h:s": piece(
    "Timer og sekunder møtes i en prosedyre, en ladetid eller en fysikkoppgave.",
    [
      "Én time er 3 600 sekunder. Et kvarter er 900 sekunder. 2,5 timer er 9 000 sekunder. 0,1 time er 360 sekunder, ikke 600.",
      "En ladetid på 1,2 timer er 4 320 sekunder. Vil du ha minutter, del på 60 i hodet etterpå, eller bruk siden for timer og minutter. 1,2 timer er 72 minutter.",
      "Ikke les 1:30:00 som 1,30 timer. 1 time og 30 minutter er 5 400 sekunder. 1,30 timer er 1 time og 18 minutter, 4 680 sekunder.",
      "Sjekkpunkter: 1 h = 3 600 s, 0,5 h = 1 800 s og 2 h = 7 200 s."
    ],
    [
      { q: "Er en time 3 600 sekunder?", a: "Ja." },
      { q: "Er 1,5 timer 5 400 sekunder?", a: "Ja. 90 minutter." },
      { q: "Er 1:15 det samme som 1,15 timer?", a: "Nei. 1:15 er 4 500 sekunder. 1,15 timer er 4 140 sekunder." },
      { q: "Er døgn med?", a: "Nei. Et døgn er 86 400 sekunder." }
    ]
  )
};
