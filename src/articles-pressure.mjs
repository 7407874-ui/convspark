function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const PRESSURE = {
  "sv:bar:psi": piece(
    "Bar mot psi används på däck, kompressorer och dykflaskor som blandar europeiska och amerikanska märkningar.",
    [
      "En bar är 100 000 pascal, nära lufttrycket vid havsytan. Psi är pound per square inch. En bar är 14,5038 psi. Två bar är 29,01 psi. Ett bildäck på 2,5 bar är 36,3 psi.",
      "En kompressor märkt 8 bar ger 116 psi. En dykflaska på 200 bar är 2 901 psi. Siffran på flaskan är trycket i gasen, inte hur många liter du andas. Volymen beror på flaskans storlek.",
      "Avrunda till en decimal i psi för ett däck och till heltal för en industrikompressor. Blanda inte bar med barg. Övertryck, barg, är trycket över atmosfären. Sidan räknar absolut tal mot absolut tal. Om mätaren visar övertryck ska du veta det innan du jämför.",
      "Hållpunkter: 1 bar = 14,5 psi, 2,2 bar ≈ 31,9 psi och 10 bar = 145,0 psi."
    ],
    [
      { q: "Är 1 bar samma som 1 atmosfär?", a: "Nästan. En atmosfär är 1,01325 bar. För ett däck är skillnaden mindre än mätarens fel." },
      { q: "Ska däcktrycket vara i kallt däck?", a: "Ja, om tillverkaren säger det. Varm luft ger högre tryck. Sidan byter bara enhet." },
      { q: "Vad betyder 32 psi på en amerikansk dekal?", a: "Ungefär 2,21 bar. Mät i den enhet dekalen använder och omvandla bara för att jämföra." },
      { q: "Ingår djupet i havet?", a: "Nej. Tio meters vattenpelare är ungefär en bar, men sidans tal är tryck, inte djup." }
    ]
  ),
  "en:bar:psi": piece(
    "Bar to psi is for tyres, compressors and dive cylinders that mix European and American markings.",
    [
      "One bar is 100,000 pascals, close to air pressure at sea level. Psi is pounds per square inch. One bar is 14.5038 psi. Two bar is 29.01 psi. A car tyre at 2.5 bar is 36.3 psi.",
      "A compressor marked 8 bar delivers 116 psi. A dive cylinder at 200 bar is 2,901 psi. The figure on the cylinder is the pressure of the gas, not how many litres you breathe. The volume depends on the size of the cylinder.",
      "Round to one decimal psi for a tyre and to a whole number for an industrial compressor. Do not mix bar with barg. Gauge pressure, barg, is the pressure above the atmosphere. This page converts absolute figures to absolute figures. If the gauge shows pressure above atmosphere, know that before you compare.",
      "Checks: 1 bar = 14.5 psi, 2.2 bar ≈ 31.9 psi, and 10 bar = 145.0 psi."
    ],
    [
      { q: "Is 1 bar the same as 1 atmosphere?", a: "Almost. One atmosphere is 1.01325 bar. For a tyre the gap is smaller than the gauge error." },
      { q: "Should tyre pressure be read cold?", a: "Yes, if the maker says so. Warm air reads higher. The page only changes the unit." },
      { q: "What does 32 psi on a US sticker mean?", a: "About 2.21 bar. Measure in the unit on the sticker and convert only to compare." },
      { q: "Is ocean depth included?", a: "No. Ten metres of water is about one bar, but the page's figure is pressure, not depth." }
    ]
  ),
  "sv:psi:bar": piece(
    "Psi till bar behövs när en amerikansk manual ska ställas in på en europeisk manometer.",
    [
      "En psi är 6 894,76 pascal, alltså 0,0689476 bar. Dela psi med 14,5038 för att få bar. 30 psi är 2,07 bar. 90 psi, ett vanligt verkstadstryck, är 6,21 bar.",
      "Ett cykeldäck på 65 psi är 4,48 bar. Ett lastbilsdäck kan ligga över 100 psi, över 6,9 bar. Läs om siffran är kallfyllning. En varm mätning ligger högre utan att du har fyllt på luft.",
      "Två decimaler i bar räcker för ett fordon. För en hydraulslang, behåll tre om specen är snäv. Pound per square inch är inte pund som vikt.",
      "Kontroller: 14,5 psi ≈ 1,00 bar, 32 psi ≈ 2,21 bar och 100 psi ≈ 6,89 bar."
    ],
    [
      { q: "Hur räknar jag 32 psi i huvudet?", a: "32 delat med 14,5 är ungefär 2,2 bar. Den noggrannare kvoten är 2,21." },
      { q: "Är psi och psig samma sak?", a: "Ofta på en mätare. psig är övertryck. Sidan räknar som om båda talen är i samma sorts tryck." },
      { q: "Varför står det 2,2 bar i ena tabellen och 2,21 i den andra?", a: "Avrundning. 32 ÷ 14,5038 är 2,206. En decimal ger 2,2. Två decimaler ger 2,21." },
      { q: "Passar det för blodtryck?", a: "Nej. Blodtryck står i mmHg. Psi är ett verkstadsmått." }
    ]
  ),
  "en:psi:bar": piece(
    "Psi to bar is what you need when an American manual has to be set on a European gauge.",
    [
      "One psi is 6,894.76 pascals, or 0.0689476 bar. Divide psi by 14.5038 to get bar. 30 psi is 2.07 bar. 90 psi, a common shop pressure, is 6.21 bar.",
      "A bicycle tyre at 65 psi is 4.48 bar. A truck tyre can sit above 100 psi, above 6.9 bar. Read whether the figure is a cold fill. A warm reading is higher even if you have not added air.",
      "Two decimal places in bar is enough for a vehicle. For a hydraulic hose, keep three if the spec is tight. Pounds per square inch is not pounds of weight.",
      "Checks: 14.5 psi ≈ 1.00 bar, 32 psi ≈ 2.21 bar, and 100 psi ≈ 6.89 bar."
    ],
    [
      { q: "How do I turn 32 psi into bar in my head?", a: "32 divided by 14.5 is about 2.2 bar. The more precise quotient is 2.21." },
      { q: "Are psi and psig the same?", a: "Often on a gauge. psig is pressure above atmosphere. The page treats both numbers as the same kind of pressure." },
      { q: "Why does one table say 2.2 bar and another 2.21?", a: "Rounding. 32 ÷ 14.5038 is 2.206. One decimal is 2.2. Two decimals is 2.21." },
      { q: "Does this work for blood pressure?", a: "No. Blood pressure is in mmHg. Psi is a workshop measure." }
    ]
  ),
  "sv:atm:bar": piece(
    "Atmosfär till bar jämför det äldre standardtrycket med den enhet de flesta manometrar visar.",
    [
      "En standardatmosfär är exakt 101 325 pascal, alltså 1,01325 bar. Den ligger nära 1 bar men är inte identisk. Skillnaden är 1,325 procent. För ett däck spelar det ingen roll. För en kalibrering gör det det.",
      "2 atm är 2,0265 bar. En kammare på 5 atm är 5,066 bar. Havsytans verkliga tryck varierar med vädret runt 1 atm. Standarden är ett fast tal, inte dagens prognos.",
      "Behåll tre decimaler i bar när underlaget sa atmosfär i ett labb. Avrunda till 1,0 bar om du bara ska förklara att det är ungefär lufttryck. Teknisk atmosfär, at, är 0,980665 bar och är en annan enhet.",
      "Hållpunkter: 1 atm = 1,01325 bar, 10 atm = 10,1325 bar och 0,5 atm = 0,5066 bar."
    ],
    [
      { q: "Kan jag säga att 1 bar är 1 atmosfär?", a: "I dagligt tal, ja. I ett protokoll, nej. Skillnaden är 1,325 procent." },
      { q: "Vad är en teknisk atmosfär?", a: "Ungefär 0,981 bar. Den ingår inte här. Sidan använder standardatmosfären på 101 325 pascal." },
      { q: "Är atmosfären alltid 1 atm utomhus?", a: "Nej. Väder och höjd flyttar trycket. 1 atm är ett definierat värde, inte en mätning just nu." },
      { q: "Hur många meter vatten är 1 atm?", a: "Ungefär 10,3 meter sötvatten. Sidan räknar inte om till djup." }
    ]
  ),
  "en:atm:bar": piece(
    "Atmospheres to bar compares the older standard pressure with the unit most gauges show.",
    [
      "One standard atmosphere is exactly 101,325 pascals, or 1.01325 bar. It sits close to 1 bar but is not identical. The gap is 1.325 percent. For a tyre it does not matter. For a calibration it does.",
      "2 atm is 2.0265 bar. A chamber at 5 atm is 5.066 bar. Real sea-level pressure wanders around 1 atm with the weather. The standard is a fixed number, not today's forecast.",
      "Keep three decimal places in bar when the source quoted atmospheres in a lab. Round to 1.0 bar if you only need to say it is about air pressure. The technical atmosphere, at, is 0.980665 bar and is a different unit.",
      "Checks: 1 atm = 1.01325 bar, 10 atm = 10.1325 bar, and 0.5 atm = 0.5066 bar."
    ],
    [
      { q: "Can I say 1 bar is 1 atmosphere?", a: "In conversation, yes. In a record, no. The gap is 1.325 percent." },
      { q: "What is a technical atmosphere?", a: "About 0.981 bar. It is not on this page. The page uses the standard atmosphere of 101,325 pascals." },
      { q: "Is the air always 1 atm outdoors?", a: "No. Weather and altitude move the pressure. 1 atm is a defined value, not a reading right now." },
      { q: "How many metres of water is 1 atm?", a: "About 10.3 metres of fresh water. The page does not convert to depth." }
    ]
  ),
  "sv:bar:kPa": piece(
    "Bar till kilopascal är ett prefix. En bar är exakt 100 kilopascal.",
    [
      "Pascal är en newton per kvadratmeter. Kilopascal är tusen pascal. Bar infördes för att 100 000 pascal skulle få ett kort namn. 2,5 bar är 250 kPa. 0,3 bar är 30 kPa.",
      "Ett vattenledningsnät kan ligga kring 4 bar, 400 kPa. Ett vakuum på 0,1 bar absolut är 10 kPa, inte minus något, om mätaren visar absolut tryck. Övertryck under atmosfären skrivs ibland negativt. Sidan gör inte om det tecknet.",
      "Ingen avrundning behövs: flytta decimaltecknet två steg. Psi och mmHg kräver andra faktorer. Blanda inte kPa med kg, som är massa.",
      "Hållpunkter: 1 bar = 100 kPa, 1,5 bar = 150 kPa och 0,01 bar = 1 kPa."
    ],
    [
      { q: "Är faktorn exakt 100?", a: "Ja. En bar är definierad som 100 000 pascal, alltså 100 kPa." },
      { q: "Vad är normalt lufttryck i kPa?", a: "Ungefär 101 kPa, en standardatmosfär. En bar är 100 kPa, lite under det." },
      { q: "Kan trycket bli negativt?", a: "Absolut tryck kan inte det. En mätare som visar övertryck kan visa minus när du ligger under atmosfären." },
      { q: "Passar det för däck?", a: "Ja. 2,3 bar är 230 kPa, ett vanligt sätt att skriva samma däcktryck." }
    ]
  ),
  "en:bar:kPa": piece(
    "Bar to kilopascals is a prefix. One bar is exactly 100 kilopascals.",
    [
      "A pascal is one newton per square metre. A kilopascal is a thousand pascals. The bar was introduced so that 100,000 pascals would have a short name. 2.5 bar is 250 kPa. 0.3 bar is 30 kPa.",
      "A water main may sit around 4 bar, 400 kPa. A vacuum of 0.1 bar absolute is 10 kPa, not a negative number, if the gauge reads absolute pressure. Gauge pressure below atmosphere is sometimes written as negative. The page does not flip that sign.",
      "No rounding is needed: move the decimal point two places. Psi and mmHg need other factors. Do not mix kPa with kg, which is mass.",
      "Checks: 1 bar = 100 kPa, 1.5 bar = 150 kPa, and 0.01 bar = 1 kPa."
    ],
    [
      { q: "Is the factor exactly 100?", a: "Yes. One bar is defined as 100,000 pascals, which is 100 kPa." },
      { q: "What is ordinary air pressure in kPa?", a: "About 101 kPa, one standard atmosphere. One bar is 100 kPa, a little under that." },
      { q: "Can pressure be negative?", a: "Absolute pressure cannot. A gauge that reads pressure above atmosphere can show a minus when you are below the atmosphere." },
      { q: "Does this work for tyres?", a: "Yes. 2.3 bar is 230 kPa, a common way to write the same tyre pressure." }
    ]
  ),
  "sv:mmHg:kPa": piece(
    "Millimeter kvicksilver till kilopascal översätter blodtryck och äldre vakuummätare till SI.",
    [
      "En millimeter kvicksilver, mmHg, är trycket av en millimeter kvicksilverpelare. Med standardatmosfären 101 325 pascal delad på 760 blir en mmHg 133,322 pascal, alltså 0,133322 kilopascal. Torr är i praktiken samma steg.",
      "Ett blodtryck på 120 mmHg systoliskt är 16,0 kPa. 80 mmHg är 10,7 kPa. Kliniken säger fortfarande 120 över 80. Omvandlingen är till för en journal som kräver kilopascal, inte för att ändra mätningen.",
      "Behåll en decimal i kPa för blodtryck. För ett labbvakuum, behåll två. Kvicksilvertermometerns höjd är inte samma sak som mmHg i tryck, även om båda nämner kvicksilver.",
      "Hållpunkter: 760 mmHg = 101,325 kPa, 1 mmHg = 0,133 kPa och 100 mmHg = 13,3 kPa."
    ],
    [
      { q: "Är mmHg och torr samma sak?", a: "I praktiken ja. Båda är en 760-del av en standardatmosfär. Skillnaden ligger långt bortom en klinisk mätning." },
      { q: "Hur skriver jag 120/80 i kPa?", a: "16,0 över 10,7. Runda till en decimal. Skriv båda talen, inte bara det övre." },
      { q: "Varför 760?", a: "Därför att en standardatmosfär definierades som 760 mm kvicksilver. Det är ursprunget till talet." },
      { q: "Passar det för en barometer i hemmet?", a: "Ja om den visar mmHg. Många hemmabarometrar visar hPa, som redan är 0,1 kPa." }
    ]
  ),
  "en:mmHg:kPa": piece(
    "Millimetres of mercury to kilopascals translates blood pressure and older vacuum gauges into SI.",
    [
      "One millimetre of mercury, mmHg, is the pressure of a one-millimetre column of mercury. With the standard atmosphere of 101,325 pascals divided by 760, one mmHg is 133.322 pascals, or 0.133322 kilopascals. The torr is in practice the same step.",
      "A systolic blood pressure of 120 mmHg is 16.0 kPa. 80 mmHg is 10.7 kPa. The clinic still says 120 over 80. The conversion is for a record that requires kilopascals, not for changing the measurement.",
      "Keep one decimal kilopascal for blood pressure. For a lab vacuum, keep two. The height of mercury in a thermometer is not the same thing as mmHg of pressure, even though both mention mercury.",
      "Checks: 760 mmHg = 101.325 kPa, 1 mmHg = 0.133 kPa, and 100 mmHg = 13.3 kPa."
    ],
    [
      { q: "Are mmHg and torr the same?", a: "In practice, yes. Both are one 760th of a standard atmosphere. The difference is far beyond a clinical reading." },
      { q: "How do I write 120/80 in kPa?", a: "16.0 over 10.7. Round to one decimal. Write both numbers, not only the upper one." },
      { q: "Why 760?", a: "Because a standard atmosphere was defined as 760 millimetres of mercury. That is where the number comes from." },
      { q: "Does this work for a home barometer?", a: "Yes if it shows mmHg. Many home barometers show hPa, which is already 0.1 kPa." }
    ]
  ),
  "sv:Pa:bar": piece(
    "Pascal till bar tar det lilla SI-trycket upp till den enhet verkstaden säger högt.",
    [
      "En pascal är en newton per kvadratmeter, ett mycket litet tryck. En bar är 100 000 pascal. Dela med 100 000, eller flytta decimaltecknet fem steg. 200 000 Pa är 2 bar. 101 325 Pa är 1,01325 bar, en standardatmosfär.",
      "En fläkt som ger 500 Pa övertryck ger 0,005 bar. Det låter lite i bar och är ändå nog för att kännas i en kanal. Skriv kvar pascal för ventilation och bar för hydraulik, så att nollorna inte försvinner.",
      "Faktorn är exakt. Avrunda bar till tre decimaler under 0,1 bar och till två decimaler över 1 bar. Kilopascal är ett mellanläge: 1 bar är 100 kPa, och 1 kPa är 1 000 Pa.",
      "Hållpunkter: 100 000 Pa = 1 bar, 250 000 Pa = 2,5 bar och 1 000 Pa = 0,01 bar."
    ],
    [
      { q: "Hur många pascal är lufttrycket?", a: "Omkring 101 325 Pa vid standard. Det är 1,013 bar. Dagens väder kan ligga några tusen pascal vid sidan av det." },
      { q: "När är pascal ett dumt tal?", a: "Över ungefär en bar. 500 000 Pa är svårare att säga än 5 bar. Under några kilopascal är pascal tydligare." },
      { q: "Är Pa och bar båda absoluta?", a: "Enheterna är det. En mätare kan ändå vara nollställd mot luften. Då är visningen övertryck oavsett enhet." },
      { q: "Hur går jag via kilopascal?", a: "Dela pascal med 1 000 för kPa, och dela kPa med 100 för bar. Det är samma fem steg." }
    ]
  ),
  "en:Pa:bar": piece(
    "Pascals to bar takes the small SI pressure up to the unit a workshop says out loud.",
    [
      "A pascal is one newton per square metre, a very small pressure. One bar is 100,000 pascals. Divide by 100,000, or move the decimal point five places. 200,000 Pa is 2 bar. 101,325 Pa is 1.01325 bar, one standard atmosphere.",
      "A fan that produces 500 Pa of pressure produces 0.005 bar. That sounds tiny in bar and is still enough to feel in a duct. Keep pascals for ventilation and bar for hydraulics, so the zeros do not disappear.",
      "The factor is exact. Round bar to three decimal places below 0.1 bar and to two decimal places above 1 bar. The kilopascal sits in between: 1 bar is 100 kPa, and 1 kPa is 1,000 Pa.",
      "Checks: 100,000 Pa = 1 bar, 250,000 Pa = 2.5 bar, and 1,000 Pa = 0.01 bar."
    ],
    [
      { q: "How many pascals is air pressure?", a: "About 101,325 Pa at the standard. That is 1.013 bar. Today's weather can sit a few thousand pascals either side." },
      { q: "When is the pascal an awkward number?", a: "Above about one bar. 500,000 Pa is harder to say than 5 bar. Below a few kilopascals, pascals are clearer." },
      { q: "Are Pa and bar both absolute?", a: "The units are. A gauge can still be zeroed against the air. Then the reading is pressure above atmosphere, in either unit." },
      { q: "How do I go through kilopascals?", a: "Divide pascals by 1,000 for kPa, then divide kPa by 100 for bar. That is the same five places." }
    ]
  )
};
