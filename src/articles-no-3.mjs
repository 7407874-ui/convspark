function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const NO_3 = {
  "no:MB:GB": piece(
    "Megabyte og gigabyte på denne siden går i tusen, ikke i 1 024.",
    [
      "Tusen megabyte er én gigabyte. 2 500 MB er 2,5 GB. En fil på 750 MB er 0,75 GB. Det er de desimale prefiksene, slik boksen på en disk ofte mener.",
      "En datamaskin som viser gibibyte gjør at samme disk ser mindre ut. 1 GB er 0,931 GiB. Den forskjellen ligger på siden mellom GB og GiB, ikke her.",
      "Skriv enheten når du sammenligner en avtale med en skjerm. MB og Mb skiller med faktor åtte. Denne siden bytter megabyte og gigabyte.",
      "Sjekkpunkter: 1 GB = 1 000 MB, 500 MB = 0,5 GB og 2 GB = 2 000 MB."
    ],
    [
      { q: "Er 1 GB 1 024 MB?", a: "Ikke her. Siden bruker 1 000. 1 024 hører til mebibyte." },
      { q: "Er megabit det samme?", a: "Nei. En byte er 8 bit." },
      { q: "Hvorfor ser disken mindre ut i maskinen?", a: "Maskinen viser ofte GiB. 1 TB desimalt er omtrent 931 GiB." },
      { q: "Runder siden filstørrelsen?", a: "Den bytter enheten. Avrundingen på skjermen er bare for lesing." }
    ]
  ),
  "no:GB:MB": piece(
    "Fra gigabyte til megabyte ganger du med 1 000 på denne siden.",
    [
      "1 GB er 1 000 MB. 1,5 GB er 1 500 MB. 0,2 GB er 200 MB. Det er desimalt, slik nettbutikker merker lagring.",
      "En film på 4 GB er 4 000 MB her. I gibibyte ville 4 GiB vært 4 096 MiB. Ikke bland de to hvis du skal treffe en grense.",
      "Til en e-postgrense holder det å vite hvilken enhet grensen bruker. Mange sier MB og mener 1 000 000 byte. Siden gjør det samme.",
      "Sjekkpunkter: 2 GB = 2 000 MB, 8 GB = 8 000 MB og 0,5 GB = 500 MB."
    ],
    [
      { q: "Ganger siden med 1 024?", a: "Nei. Med 1 000." },
      { q: "Er terabyte med?", a: "Ikke her. 1 TB er 1 000 GB på en annen side." },
      { q: "Er dette hastighet?", a: "Nei. Det er en mengde. Nedlastingstid krever også sekunder." },
      { q: "Hva er en gibibyte?", a: "1 073 741 824 byte, omtrent 1,074 GB. Egen side." }
    ]
  ),
  "no:kB:MB": piece(
    "Kilobyte og megabyte går i tusen på denne siden.",
    [
      "Tusen kilobyte er én megabyte. 2 500 kB er 2,5 MB. 500 kB er 0,5 MB. Et fotografi kan være noen tusen kilobyte, altså noen megabyte.",
      "kB her er 1 000 byte, ikke kibibyte på 1 024. En filutforsker kan vise KiB. Da er 1 024 KiB én MiB, som er litt mer enn én MB.",
      "En tekst på 80 kB er 0,08 MB. Det ser lite ut, og det er riktig. Ikke flytt kommaet to plasser.",
      "Sjekkpunkter: 1 MB = 1 000 kB, 100 kB = 0,1 MB og 10 000 kB = 10 MB."
    ],
    [
      { q: "Er 1 MB 1 024 kB?", a: "Ikke på denne siden. Her er det 1 000." },
      { q: "Er kilobit med?", a: "Nei. Et kilobyte er 8 kilobit." },
      { q: "Hvorfor står det KB med stor K?", a: "Noen menyer gjør det. Siden bruker kB som desimalt kilobyte." },
      { q: "Passer dette til en e-post?", a: "Ja, hvis grensen er i MB eller kB med faktor 1 000." }
    ]
  ),
  "no:MiB:MB": piece(
    "Mebibyte og megabyte skiller lag fordi 1 024 ikke er 1 000.",
    [
      "Én mebibyte er 1,048576 megabyte. Ti MiB er 10,49 MB. En fil på 100 MiB er 104,9 MB. Forskjellen er omtrent 4,9 prosent.",
      "Operativsystemet viser ofte MiB og kaller det MB. En nettbutikk mener nesten alltid desimale MB. Samme fil får to tall. Siden viser hvor stor avstanden er.",
      "Til en liten fil merkes det lite. Til en disk på flere hundre gigabyte blir det en synlig rest. Bytt enheten før du sammenligner.",
      "Sjekkpunkter: 1 MiB = 1,049 MB, 512 MiB = 536,9 MB og 1 024 MiB = 1 073,7 MB."
    ],
    [
      { q: "Er MiB og MB det samme?", a: "Nei. 1 MiB er 1,048576 MB." },
      { q: "Hvorfor finnes begge?", a: "Minne liker potenser av 2. Salgsemballasje liker potenser av 10." },
      { q: "Er GiB med?", a: "Ikke her. 1 GiB er 1 024 MiB." },
      { q: "Kan jeg se bort fra forskjellen?", a: "På en liten fil, ja. På en stor disk, nei." }
    ]
  ),
  "no:Mbit:MB": piece(
    "Megabit og megabyte skiller med faktor åtte, og de ligner for mye i forkortelse.",
    [
      "En byte er 8 bit. 100 Mbit er 12,5 MB. 8 Mbit er 1 MB. En linje på 100 Mbit/s kan i beste fall flytte 12,5 MB per sekund, hvis den virkelig holder den farten.",
      "Avtalen sier ofte megabit. Filen sier megabyte. Del på åtte når du går fra bit til byte. Gang med åtte den andre veien. Siden bytter en mengde, ikke en hastighet, med mindre du selv tar med sekundene.",
      "Mb og MB er ikke en stavemåte. Den store B-en er byte. Skriv den ut når du sammenligner.",
      "Sjekkpunkter: 8 Mbit = 1 MB, 80 Mbit = 10 MB og 100 Mbit = 12,5 MB."
    ],
    [
      { q: "Er 100 Mbit 100 MB?", a: "Nei. Det er 12,5 MB." },
      { q: "Er dette nedlastingstid?", a: "Nei. Du må selv dele mengden på farten." },
      { q: "Hvorfor åtte?", a: "Fordi en byte er åtte bit." },
      { q: "Er gigabit med?", a: "Ikke her. 1 Gbit er 125 MB med samme logikk." }
    ]
  ),
  "no:GB:GiB": piece(
    "Gigabyte og gibibyte er grunnen til at en disk ser mindre ut når den settes i maskinen.",
    [
      "Én gibibyte er 1,073741824 gigabyte. Én gigabyte er 0,931 gibibyte. En disk merket 1 TB, altså 1 000 GB, vises som omtrent 931 GiB.",
      "Butikken bruker nesten alltid desimale GB. Filsystemet bruker ofte GiB og skriver GB likevel. Siden skiller dem. 512 GB er 477 GiB.",
      "Forskjellen er omtrent 7 prosent. Den er ikke svinn og ikke en feil disk. Det er to måter å telle på.",
      "Sjekkpunkter: 1 GB ≈ 0,931 GiB, 256 GB ≈ 238,4 GiB og 1 GiB ≈ 1,074 GB."
    ],
    [
      { q: "Hvorfor er disken mindre enn esken?", a: "Esken sier ofte GB i tusen. Maskinen viser GiB i 1 024." },
      { q: "Er 1 TB 1 024 GB?", a: "Ikke her. 1 TB er 1 000 GB. 1 TiB er 1 024 GiB." },
      { q: "Kan jeg kreve resten?", a: "Nei. Det er to enheter, ikke en manglende bit." },
      { q: "Hvor mange desimaler?", a: "Én holder til å forstå disken. Behold flere i en spesifikasjon." }
    ]
  ),
  "no:TB:GB": piece(
    "Terabyte og gigabyte går i tusen på denne siden.",
    [
      "Én terabyte er 1 000 gigabyte. 2 TB er 2 000 GB. 0,5 TB er 500 GB. En disk merket 4 TB er 4 000 GB her, ikke 4 096.",
      "I maskinen kan 4 TB se ut som omtrent 3,64 TiB. Den sammenligningen er en annen omregning, via 1 024. Ikke bruk den faktoren på denne siden.",
      "Til en sikkerhetskopi holder det å vite at tusen gigabyte er terabyten butikken solgte. Filer du allerede har i GiB, bør byttes før du legger sammen.",
      "Sjekkpunkter: 1 TB = 1 000 GB, 8 TB = 8 000 GB og 1,5 TB = 1 500 GB."
    ],
    [
      { q: "Er 1 TB 1 024 GB?", a: "Ikke på denne siden. Her er det 1 000." },
      { q: "Hvorfor sier folk 1 024?", a: "De blander med tebibyte, som er 1 024 GiB." },
      { q: "Er dette hastighet?", a: "Nei. Det er lagring." },
      { q: "Passer 1 TB til 1 000 filmer?", a: "Bare hvis du vet hvor mange gigabyte hver film er. Siden bytter enheten." }
    ]
  ),
  "no:kWh:MJ": piece(
    "Kilowattime og megajoule er samme energi, fordi en time har 3 600 sekunder.",
    [
      "Én kilowattime er nøyaktig 3,6 megajoule. Ti kWh er 36 MJ. En time med en ovn på 2 kW er 2 kWh, altså 7,2 MJ.",
      "Strømregningen står i kWh. Et fysikkstykke står i joule. Faktoren er ikke en tilnærming. En kilowatt i 3 600 sekunder er 3,6 millioner joule.",
      "Effekten er hvor fort energien brukes. Denne siden bytter energien du allerede har. Den sier ikke hva ovnen trekker fra kontakten.",
      "Sjekkpunkter: 1 kWh = 3,6 MJ, 5 kWh = 18 MJ og 0,5 kWh = 1,8 MJ."
    ],
    [
      { q: "Er 1 kWh 3,6 MJ?", a: "Ja, nøyaktig." },
      { q: "Er kilowatt det samme?", a: "Nei. Kilowatt er effekt. Kilowattime er energi." },
      { q: "Er kalorier med?", a: "Ikke her. 1 kWh er omtrent 860 kcal på en annen side." },
      { q: "Tar siden virkningsgrad?", a: "Nei. 1 kWh inn er ikke alltid 1 kWh ut." }
    ]
  ),
  "no:kWh:kcal": piece(
    "Kilowattime og kilokalorier møtes når strøm og mat skal sammenlignes som energi.",
    [
      "Kalorien på siden er den lille, 4,184 joule. En kilokalori er 4 184 joule. Én kilowattime er 3 600 000 joule, altså omtrent 860,4 kcal.",
      "Kaloriene på en matpakke er nesten alltid kilokalorier, selv om det står cal. 2 000 kcal er omtrent 2,32 kWh. Det er energiinnholdet, ikke det kroppen nyttiggjør seg.",
      "Ikke bytt en ovns kWh rett til «matkalorier du har brukt». Siden bytter enheten på et tall. Den regner ikke kosthold.",
      "Sjekkpunkter: 1 kWh ≈ 860 kcal, 2 kWh ≈ 1 721 kcal og 10 kWh ≈ 8 604 kcal."
    ],
    [
      { q: "Er en kalori på pakken den lille?", a: "Nei. Pakken mener nesten alltid kilokalori, tusen små." },
      { q: "Er 1 kWh 860 kcal?", a: "Omtrent 860,4. Siden bruker 4,184 joule per kalori." },
      { q: "Er dette det kroppen tar opp?", a: "Nei. Det er energien i tallet du skriver." },
      { q: "Er joule med på samme side?", a: "Ikke her. Veien går via definisjonen, men feltet er kWh og kcal." }
    ]
  ),
  "no:cal:J": piece(
    "Kalori og joule møtes i en tabell der den lille kalorien er definert som 4,184 joule.",
    [
      "Én kalori på siden er 4,184 joule. Hundre kalorier er 418,4 joule. Tusen kalorier er en kilokalori, 4 184 joule. Matpakken som sier 100 cal mener nesten alltid 100 kcal, altså hundre tusen av denne kalorien.",
      "Ikke legg matkalorier rett inn i feltet. Da blir energien tusen ganger for liten. Skriv 100 000 cal hvis pakken sier 100 kcal, eller bruk siden for kWh og kcal.",
      "Joule er SI-enheten. Kalorien lever i kjemi og eldre tabeller. Faktoren 4,184 er den termokjemiske.",
      "Sjekkpunkter: 1 cal = 4,184 J, 50 cal = 209,2 J og 1 000 cal = 4 184 J."
    ],
    [
      { q: "Er en kalori 4,2 joule?", a: "Nærmere 4,184. 4,2 er et overslag." },
      { q: "Er kcal det samme som cal?", a: "Nei. En kcal er 1 000 cal." },
      { q: "Hva står på en yoghurtskål?", a: "Nesten alltid kilokalorier, selv om det står kalorier." },
      { q: "Finnes det andre kalorier?", a: "Ja, eldre definisjoner. Siden bruker 4,184 J." }
    ]
  ),
  "no:J:kJ": piece(
    "Joule og kilojoule er samme energi med kommaet tre plasser unna.",
    [
      "Tusen joule er ett kilojoule. 2 500 J er 2,5 kJ. 0,4 kJ er 400 J. En kilowattime er 3 600 kJ, men den omregningen er en annen side.",
      "Næringsinnhold i Europa står ofte i kilojoule ved siden av kilokalorier. 1 kcal er 4,184 kJ. Denne siden bytter bare joule og kilojoule.",
      "Flytt kommaet tre plasser. To plasser gjør en brødskive om til noe annet.",
      "Sjekkpunkter: 1 kJ = 1 000 J, 500 J = 0,5 kJ og 10 kJ = 10 000 J."
    ],
    [
      { q: "Er 1 kJ 1 000 J?", a: "Ja." },
      { q: "Er megajoule med?", a: "Nei. 1 MJ er 1 000 kJ." },
      { q: "Er kalorier med?", a: "Ikke her." },
      { q: "Trengs avrunding?", a: "Nei, hvis kommaet flyttes rett." }
    ]
  ),
  "no:BTU:J": piece(
    "BTU og joule møtes i et amerikansk datablad for varme.",
    [
      "Én BTU på siden er omtrent 1 055,06 joule. Tusen BTU er omtrent 1,055 MJ. Det er en energimengde, ikke BTU per time, som er effekt.",
      "Et klimaanlegg merket i BTU/h skal ikke legges inn her. 12 000 BTU/h er en effekt, omtrent 3,5 kW, og hører hjemme under effekt. Her bytter du en energimengde.",
      "Til et overslag holder 1 055 joule. Siden bruker den mer presise faktoren. Rund én gang til slutt.",
      "Sjekkpunkter: 1 BTU ≈ 1 055 J, 10 BTU ≈ 10 551 J og 100 BTU ≈ 105,5 kJ."
    ],
    [
      { q: "Er BTU det samme som BTU per time?", a: "Nei. Per time er effekt." },
      { q: "Er 1 BTU omtrent 1 kJ?", a: "Litt mer, omtrent 1,055 kJ." },
      { q: "Hvor brukes BTU?", a: "I amerikanske varme- og kjøleanlegg. Norge bruker joule, kWh og watt." },
      { q: "Kan jeg legge inn et klimaanlegg her?", a: "Bare energien, ikke tallet som står per time." }
    ]
  ),
  "no:Wh:kJ": piece(
    "Wattime og kilojoule er en times energi i en mindre enhet enn kilowattimen.",
    [
      "Én wattime er 3,6 kilojoule. Tusen wattimer er én kilowattime, 3 600 kJ. Et batteri på 50 Wh er 180 kJ.",
      "Amperetimer blir energi først når spenningen er med. 2 Ah ved 12 V er 24 Wh, altså 86,4 kJ. Siden tar ikke amperetimer. Den tar wattimer du allerede har.",
      "Et powerbank-tall i Wh kan sammenlignes med et fysikktall i kJ uten å gjette. Faktoren 3,6 er nøyaktig.",
      "Sjekkpunkter: 1 Wh = 3,6 kJ, 10 Wh = 36 kJ og 100 Wh = 360 kJ."
    ],
    [
      { q: "Er 1 Wh 3,6 kJ?", a: "Ja, nøyaktig." },
      { q: "Er watt det samme?", a: "Nei. Watt er effekt. Wattime er energi." },
      { q: "Er amperetimer med?", a: "Nei. Du må gange med volt først." },
      { q: "Er 1 000 Wh en kWh?", a: "Ja, og det er 3 600 kJ." }
    ]
  ),
  "no:bar:psi": piece(
    "Bar og psi møtes på et dekk, en kompressor eller en dykkeflaske.",
    [
      "Én bar er 100 000 pascal og omtrent 14,50 psi. 2,5 bar er 36,3 psi. 32 psi, et vanlig bildekk i USA, er omtrent 2,21 bar.",
      "Norske pumper viser ofte bar. Et amerikansk dekk kan ha psi i siden. Mål kaldt når produsenten ber om det. Varm luft viser mer, og siden legger ikke på den økningen.",
      "Psi er ikke pund. Det er pund per kvadrattomme. Siden bytter trykket du skriver, den vet ikke om måleren viser overtrykk eller absolutt trykk.",
      "Sjekkpunkter: 1 bar ≈ 14,50 psi, 2 bar ≈ 29,01 psi og 2,5 bar ≈ 36,26 psi."
    ],
    [
      { q: "Er 1 bar 14,5 psi?", a: "Ja, omtrent 14,50." },
      { q: "Er 30 psi 2 bar?", a: "Nei. 30 psi er omtrent 2,07 bar. 2 bar er 29,0 psi." },
      { q: "Legger siden til lufttrykket?", a: "Nei. Den bytter enheten på tallet." },
      { q: "Er pascal med?", a: "Ikke her. 1 bar er 100 kPa." }
    ]
  ),
  "no:psi:bar": piece(
    "Fra psi til bar er lesingen av et dekk eller en slange merket i pounds per square inch.",
    [
      "Del på omtrent 14,504, eller gang med 0,06895. 14,5 psi er omtrent 1,00 bar. 40 psi er 2,76 bar. 100 psi er 6,89 bar.",
      "Et sykkeldekk kan stå i psi selv om pumpen i Norge viser bar. Les siden på dekket. For høyt trykk er ikke denne sidens ansvar. Den bytter bare tallet.",
      "Ikke trekk fra 14,7 for å «fjerne atmosfæren» med mindre du vet at det ene tallet er absolutt og det andre er overtrykk. Siden gjør ikke det valget.",
      "Sjekkpunkter: 10 psi ≈ 0,689 bar, 32 psi ≈ 2,21 bar og 50 psi ≈ 3,45 bar."
    ],
    [
      { q: "Er 15 psi 1 bar?", a: "Nesten. 14,5 psi er 1 bar. 15 psi er 1,03 bar." },
      { q: "Er psi pund?", a: "Nei. Det er trykk, kraft per flate." },
      { q: "Skal jeg måle varmt eller kaldt?", a: "Følg dekket. Siden kjenner ikke temperaturen." },
      { q: "Er atmosfæren 1 bar?", a: "Nesten. Standardatmosfæren er 1,01325 bar." }
    ]
  ),
  "no:atm:bar": piece(
    "Atmosfære og bar ligger nær hverandre, men er ikke samme tall.",
    [
      "Én standardatmosfære er 1,01325 bar, eller 101 325 pascal. To atmosfærer er 2,0265 bar. Ti er 10,1325 bar. Én bar er 0,9869 atm.",
      "I dagligtale sier folk «én atmosfære» og mener omtrent én bar. På et datablad er forskjellen 1,325 prosent. På et dekk merkes det lite. I en kalibrering merkes det.",
      "Siden bytter enheten. Den legger ikke én atmosfære oppå et overtrykk. Vet du at måleren viser trykk over lufta, må du selv bestemme om nullpunktet skal flyttes.",
      "Sjekkpunkter: 1 atm = 1,01325 bar, 5 atm = 5,066 bar og 1 bar = 0,987 atm."
    ],
    [
      { q: "Er 1 atm 1 bar?", a: "Nesten. Det er 1,01325 bar." },
      { q: "Er dette høyde over havet?", a: "Nei. Siden bytter et trykktall, den regner ikke vær." },
      { q: "Er psi med?", a: "Ikke her. 1 atm er omtrent 14,70 psi." },
      { q: "Kan jeg se bort fra 0,013?", a: "Til et dekk, ja. Til et instrument, nei." }
    ]
  ),
  "no:bar:kPa": piece(
    "Bar og kilopascal er faktor 100, uten skjulte avrundinger.",
    [
      "Én bar er 100 kilopascal, eller 100 000 pascal. 2,2 bar er 220 kPa. 0,5 bar er 50 kPa. En millibar er 0,1 kPa, men millibar er ikke feltet her.",
      "Dekk og kompressorer i Norge står ofte i bar. Datablad og medisin kan stå i kilopascal. 120 mmHg, et blodtrykk, er omtrent 16,0 kPa og har sin egen side.",
      "Flytt kommaet to plasser fra bar til kPa. Ikke gang med 10. Den feilen gjør 2 bar til 20 i stedet for 200.",
      "Sjekkpunkter: 1 bar = 100 kPa, 1,5 bar = 150 kPa og 10 bar = 1 000 kPa."
    ],
    [
      { q: "Er 1 bar 100 kPa?", a: "Ja, nøyaktig." },
      { q: "Er 1 bar 1 000 kPa?", a: "Nei. Det er 100. 1 000 kPa er 10 bar." },
      { q: "Er pascal for liten til et dekk?", a: "Ja. Derfor bruker dekket bar, og databladet ofte kPa." },
      { q: "Er mmHg med?", a: "Ikke her." }
    ]
  ),
  "no:mmHg:kPa": piece(
    "Millimeter kvikksølv og kilopascal møtes i blodtrykk og i eldre vakuummål.",
    [
      "Én mmHg er omtrent 0,1333 kPa. 120 mmHg er 16,0 kPa. 80 mmHg er 10,7 kPa. 760 mmHg er én standardatmosfære, 101,325 kPa.",
      "Et blodtrykk på 120/80 leses i millimeter kvikksølv selv om apparatet er digitalt. Ikke bytt bare det ene tallet og glem det andre. Siden tar ett tall om gangen.",
      "Torr er praktisk talt det samme som mmHg. Siden bruker mmHg mot kPa. Den legger ikke på lufttrykket.",
      "Sjekkpunkter: 1 mmHg ≈ 0,133 kPa, 120 mmHg ≈ 16,0 kPa og 760 mmHg = 101,3 kPa."
    ],
    [
      { q: "Er 120 mmHg 16 kPa?", a: "Ja, omtrent 16,0." },
      { q: "Er torr det samme?", a: "Nesten. Forskjellen er mindre enn det du ser i et blodtrykk." },
      { q: "Kan jeg legge inn 120/80 i ett felt?", a: "Nei. Regn ett tall om gangen." },
      { q: "Er dette høyden på en kvikksølvsøyle?", a: "Enheten kommer derfra. Siden bytter tallet, den måler ikke." }
    ]
  ),
  "no:Pa:bar": piece(
    "Pascal og bar skiller med faktor 100 000, så pascal blir et stort tall.",
    [
      "Én bar er 100 000 pascal. 250 000 Pa er 2,5 bar. 101 325 Pa er én standardatmosfære, 1,01325 bar. Under én bar blir pascal-tallet fortsatt langt.",
      "Pascal er tydelig i en beregning og upraktisk på et dekk. 2,5 bar er 250 000 Pa. Ikke mist en null. 25 000 Pa er 0,25 bar.",
      "Siden bytter enheten. Overtrykk og absolutt trykk er fortsatt ditt valg. En måler som viser 0 ved friluft, står ikke i samme nullpunkt som pascal fra vakuum.",
      "Sjekkpunkter: 100 000 Pa = 1 bar, 200 000 Pa = 2 bar og 50 000 Pa = 0,5 bar."
    ],
    [
      { q: "Er 1 bar 100 000 Pa?", a: "Ja." },
      { q: "Er kilopascal enklere?", a: "Ofte. 1 bar er 100 kPa. Den siden finnes også." },
      { q: "Er 1 Pa et stort trykk?", a: "Nei. Det er omtrent vekten av et eple fordelt på en kvadratmeter, i størrelsesorden." },
      { q: "Legger siden på atmosfæren?", a: "Nei." }
    ]
  ),
  "no:ps:kW": piece(
    "Metriske hestekrefter og kilowatt møtes i en bilannonse og i et motordatablad.",
    [
      "Én metrisk hestekraft, PS, er 735,49875 watt, altså 0,7355 kW. Hundre PS er 73,55 kW. Det er ikke den mekaniske hestekraften på 745,7 watt.",
      "En annonse som sier 150 hk i Norge mener ofte de metriske. En amerikansk som sier 150 hp mener den mekaniske, omtrent 1,4 prosent mer. Siden skiller dem. Denne veien er PS til kW.",
      "Dreiemoment i newtonmeter er ikke effekt. Effekten avhenger av hvor fort akselen går. Siden bytter bare effektallet.",
      "Sjekkpunkter: 1 PS = 0,735 kW, 100 PS = 73,55 kW og 200 PS = 147,1 kW."
    ],
    [
      { q: "Er hk og hp det samme?", a: "Ikke her. PS er 735,5 W. Mekanisk hp er 745,7 W." },
      { q: "Er 100 hk 100 kW?", a: "Nei. 100 metriske hestekrefter er 73,55 kW." },
      { q: "Er wattime med?", a: "Nei. Det er energi. Her er det effekt." },
      { q: "Hvor mange desimaler?", a: "To i kilowatt holder i en annonse. Behold flere i et datablad." }
    ]
  ),
  "no:hp:kW": piece(
    "Mekanisk hestekraft og kilowatt er paret når databladet sier hp, ikke PS.",
    [
      "Én mekanisk hestekraft er 745,6998715822702 watt, omtrent 0,7457 kW. Hundre hp er 74,57 kW. Forskjellen fra hundre metriske hestekrefter er omtrent 1 kW.",
      "Britisk og amerikansk hp i motorannonser er denne, når ordet brukes nøye. Norske hk er oftere den metriske. Les bokstaven. hp og PS er ikke et synomym på denne siden.",
      "BTU per time er også effekt, men en annen side. Kilowattime kommer når du ganger kilowatt med timer, og da har du forlatt effekt.",
      "Sjekkpunkter: 1 hp = 0,746 kW, 100 hp = 74,57 kW og 250 hp = 186,4 kW."
    ],
    [
      { q: "Er 1 hp 0,736 kW?", a: "Det er den metriske. Mekanisk hp er 0,746 kW." },
      { q: "Hvorfor så mange siffer i faktoren?", a: "Den er definert fra 550 fot-pund per sekund. Siden beholder den." },
      { q: "Er dreiemoment med?", a: "Nei." },
      { q: "Kan jeg bruke 0,75?", a: "Til et overslag. Du bommer med omtrent en halv prosent." }
    ]
  ),
  "no:kW:ps": piece(
    "Fra kilowatt til metriske hestekrefter ganger du med omtrent 1,36.",
    [
      "Én kilowatt er 1,35962 metriske hestekrefter. 50 kW er 68,0 PS. 100 kW er 136,0 PS. En elbil oppgitt i kW blir et høyere tall i hk, og det er samme motor.",
      "Ikke bruk 1,34, som ligger nærmere mekanisk hp. Denne siden er PS, den metriske. 100 kW er 134,1 mekaniske hp og 136,0 PS.",
      "Effekten på skiltet er ikke energien på strømregningen. Minutter og timer må med før det blir kilowattimer.",
      "Sjekkpunkter: 1 kW = 1,360 PS, 10 kW = 13,60 PS og 75 kW = 102,0 PS."
    ],
    [
      { q: "Er 1 kW 1,36 hk?", a: "Ja, metriske. Omtrent 1,3596." },
      { q: "Er det det samme som hp?", a: "Nei. Mekanisk hp gir et litt lavere tall." },
      { q: "Blir bilen sterkere av omregningen?", a: "Nei. Det er samme effekt i en annen enhet." },
      { q: "Er kWh med?", a: "Nei. KWh er energi." }
    ]
  ),
  "no:W:kW": piece(
    "Watt og kilowatt er faktor tusen.",
    [
      "Tusen watt er én kilowatt. En støvsuger på 700 W er 0,7 kW. En kokeplate på 2 kW er 2 000 W. En time med den platen er 2 kWh, men det er energi og ikke denne siden.",
      "En sikring og et apparat bør stå i samme enhet før du legger sammen. Tre apparater på 800 W er 2,4 kW, ikke 2 400 kW.",
      "Flytt kommaet tre plasser. Siden gjør ikke om hestekrefter. Den bytter watt og kilowatt.",
      "Sjekkpunkter: 1 kW = 1 000 W, 1,5 kW = 1 500 W og 500 W = 0,5 kW."
    ],
    [
      { q: "Er 1 kW 1 000 W?", a: "Ja." },
      { q: "Er 2 kW i en time 2 kWh?", a: "Ja, men den utregningen er energi, ikke denne siden." },
      { q: "Er hestekraft med?", a: "Nei." },
      { q: "Kan jeg legge sammen watt og kilowatt direkte?", a: "Nei. Bytt til samme enhet først." }
    ]
  ),
  "no:btuh:W": piece(
    "BTU per time og watt er begge effekt, hvor fort varme flyttes.",
    [
      "Tusen BTU/h er omtrent 293,1 watt. 12 000 BTU/h, et vanlig klimaanlegg, er omtrent 3 517 W, eller 3,5 kW. Det er ofte kjøleeffekt, ikke det apparatet trekker fra kontakten.",
      "Ikke legg BTU uten «per time» inn her. Uten tiden er det energi og hører hjemme under joule. Med tiden er det effekt.",
      "Et norsk datablad i watt og et amerikansk i BTU/h kan sammenlignes etter omregningen. Virkningsgrad og strømforbruk er fortsatt et annet tall enn kjøleeffekten.",
      "Sjekkpunkter: 1 000 BTU/h ≈ 293 W, 5 000 BTU/h ≈ 1 465 W og 12 000 BTU/h ≈ 3 517 W."
    ],
    [
      { q: "Er BTU/h energi?", a: "Nei. Per time gjør det til effekt." },
      { q: "Er 12 000 BTU/h 3,5 kW?", a: "Omtrent 3,52 kW." },
      { q: "Er det strømforbruket?", a: "Ikke nødvendigvis. Tallet er ofte avgitt kjøling eller varme." },
      { q: "Kan jeg bruke 0,3 watt per BTU/h?", a: "Til et overslag. Siden bruker den nøyaktigere faktoren, omtrent 0,293." }
    ]
  )
};
