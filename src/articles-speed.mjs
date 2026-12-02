function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const SPEED = {
  "sv:mps:kmh": piece(
    "Meter per sekund mot kilometer i timmen används när en fysikuppgift eller en vindmätare ska bli en hastighet på vägen.",
    [
      "En meter per sekund betyder att du hinner en meter varje sekund. På en timme är det 3 600 meter, alltså 3,6 kilometer. Faktorn 3,6 är exakt, eftersom en timme har 3 600 sekunder och en kilometer har 1 000 meter.",
      "Ett fall på 10 m/s är 36 km/h. Vind på 20 m/s är 72 km/h, kuling snarare än en fläkt. En löpare som håller 5 m/s springer 18 km/h, ett hyggligt tempo men inte en sprint.",
      "Avrunda till en decimal i km/h för väder och till heltal för en fartgräns. Blanda inte m/s med km/s. Ljudets hastighet, ungefär 340 m/s, är 1 224 km/h och hör inte hemma i en bil.",
      "Hållpunkter: 1 m/s = 3,6 km/h, 5 m/s = 18 km/h och 25 m/s = 90 km/h."
    ],
    [
      { q: "Varför just 3,6?", a: "3 600 sekunder i en timme delat med 1 000 meter i en kilometer. Inget är avrundat." },
      { q: "Är 10 m/s mycket vind?", a: "36 km/h. Det är frisk vind. Träd börjar röra sig ordentligt först en bit över det." },
      { q: "Kan jag använda talet som en sträcka?", a: "Nej. 25 m/s är en fart. Sträckan beror på hur länge den hålls." },
      { q: "Hur blir 100 km/h i m/s?", a: "Dela med 3,6. Det är 27,8 m/s. Den riktningen har en egen sida om du vill slippa dela." }
    ]
  ),
  "en:mps:kmh": piece(
    "Metres per second to kilometres per hour is how a physics result or a wind reading becomes a road speed.",
    [
      "One metre per second means you cover a metre every second. In an hour that is 3,600 metres, or 3.6 kilometres. The factor 3.6 is exact, because an hour has 3,600 seconds and a kilometre has 1,000 metres.",
      "A drop at 10 m/s is 36 km/h. Wind at 20 m/s is 72 km/h, a gale rather than a breeze. A runner holding 5 m/s is doing 18 km/h, a solid pace but not a sprint.",
      "Round to one decimal km/h for weather and to a whole number for a speed limit. Do not mix m/s with km/s. The speed of sound, about 340 m/s, is 1,224 km/h and does not belong in a car.",
      "Checks: 1 m/s = 3.6 km/h, 5 m/s = 18 km/h, and 25 m/s = 90 km/h."
    ],
    [
      { q: "Why exactly 3.6?", a: "3,600 seconds in an hour divided by 1,000 metres in a kilometre. Nothing is rounded." },
      { q: "Is 10 m/s a strong wind?", a: "36 km/h. That is a fresh breeze. Trees start to move hard a bit above it." },
      { q: "Can I treat the number as a distance?", a: "No. 25 m/s is a speed. The distance depends on how long it is held." },
      { q: "What is 100 km/h in m/s?", a: "Divide by 3.6. That is 27.8 m/s. The other direction has its own page if you would rather not divide." }
    ]
  ),
  "sv:kmh:mph": piece(
    "Kilometer i timmen mot miles per hour behövs vid gränsen, i en hyrbil och när ett brittiskt eller amerikanskt testvärde ska jämföras med en svensk skylt.",
    [
      "En mile är 1,609344 km. Därför är 1 km/h lika med 0,621371 miles per hour. 100 km/h är 62,1 mph. 50 km/h är 31,1 mph. 120 km/h är 74,6 mph.",
      "En skylt med 70 mph i Storbritannien är ungefär 113 km/h, inte 70. Instrumentet i en bil som växlar enhet visar samma fart, bara ett annat tal. Däckets hastighetsindex är en bokstav, inte det här talet.",
      "En decimal i mph räcker på vägen. Avrunda inte 62,1 till 60 om du jämför med en fartgräns på 60 mph: du ligger då något över. Knop hör till sjön och flyget.",
      "Hållpunkter: 30 km/h ≈ 18,6 mph, 80 km/h ≈ 49,7 mph och 110 km/h ≈ 68,4 mph."
    ],
    [
      { q: "Är 100 km/h ungefär 60 mph?", a: "62 mph. Att säga 60 är nära, men du är lite för snabb om gränsen är 60 mph." },
      { q: "Räknar sidan med engelska mil?", a: "Ja, statute mile. Sjömil och knop är en annan fart." },
      { q: "Påverkas förbrukningen?", a: "Inte av själva omvandlingen. Liter per 100 km och mpg är en separat, omvänd skala." },
      { q: "Hur läser jag en bil som visar båda?", a: "Välj den enhet skyltarna använder. Talet på den andra skalan är samma fart." }
    ]
  ),
  "en:kmh:mph": piece(
    "Kilometres per hour to miles per hour is for the border, a hire car and a British or American test figure set against a metric sign.",
    [
      "A mile is 1.609344 km. So 1 km/h equals 0.621371 miles per hour. 100 km/h is 62.1 mph. 50 km/h is 31.1 mph. 120 km/h is 74.6 mph.",
      "A British sign at 70 mph is about 113 km/h, not 70. A car that switches units shows the same speed as a different number. A tyre speed rating is a letter, not this figure.",
      "One decimal place in mph is enough on the road. Do not round 62.1 down to 60 if you are comparing with a 60 mph limit: you would be a little over. Knots belong to boats and aircraft.",
      "Checks: 30 km/h ≈ 18.6 mph, 80 km/h ≈ 49.7 mph, and 110 km/h ≈ 68.4 mph."
    ],
    [
      { q: "Is 100 km/h about 60 mph?", a: "It is 62 mph. Calling it 60 is close, but you are a little fast if the limit is 60 mph." },
      { q: "Which mile does the page use?", a: "The statute mile. Nautical miles and knots are a different speed." },
      { q: "Does this change fuel economy?", a: "Not by itself. Litres per 100 km and mpg are a separate, reversed scale." },
      { q: "How do I read a car that shows both?", a: "Use the unit on the signs. The other scale is the same speed." }
    ]
  ),
  "sv:mph:kmh": piece(
    "Miles per hour till kilometer i timmen är omvandlingen när du kör i ett land med mileskyltar men tänker i km/h, eller tvärtom.",
    [
      "En mile i timmen är 1,609344 km/h. 30 mph är 48,3 km/h, nära en svensk 50-skylt. 60 mph är 96,6 km/h. 70 mph är 112,7 km/h.",
      "I en hyrbil i USA är 25 mph ett bostadsområde, 40 km/h. 55 mph på en äldre landsväg är 88,5 km/h. Instrumentets fel är större än den sista decimalen, så stirra inte på hundradelen.",
      "Avrunda till heltal i km/h när du jämför med en skylt. 48,3 är under 50, men en bil visar ofta lite för högt. Knop är 1,852 km/h och ska inte ersätta mph.",
      "Kontroller: 10 mph = 16,1 km/h, 20 mph = 32,2 km/h och 80 mph = 128,7 km/h."
    ],
    [
      { q: "Vad är 70 mph i km/h?", a: "112,7 km/h. Det är den vanliga motorvägsgränsen i Storbritannien." },
      { q: "Är 30 mph samma som 50 km/h?", a: "Nära. 30 mph är 48,3 km/h. Skyltarna är inte översättningar av varandra." },
      { q: "Ska jag lita på bilens visning?", a: "Den visar oftast något högt. Omvandlingen är exakt. Mätaren är det inte." },
      { q: "Ingår knop?", a: "Nej. En knop är en sjömil i timmen, 1,852 km/h." }
    ]
  ),
  "en:mph:kmh": piece(
    "Miles per hour to kilometres per hour is the conversion when the signs are in miles and you think in km/h, or the other way around.",
    [
      "One mile per hour is 1.609344 km/h. 30 mph is 48.3 km/h, close to a 50 km/h sign. 60 mph is 96.6 km/h. 70 mph is 112.7 km/h.",
      "In a US hire car, 25 mph is a residential street, 40 km/h. 55 mph on an older highway is 88.5 km/h. The speedometer's error is larger than the last decimal, so do not stare at the hundredth.",
      "Round to a whole km/h when you compare with a sign. 48.3 is under 50, but a car often reads a little high. A knot is 1.852 km/h and is not a substitute for mph.",
      "Checks: 10 mph = 16.1 km/h, 20 mph = 32.2 km/h, and 80 mph = 128.7 km/h."
    ],
    [
      { q: "What is 70 mph in km/h?", a: "112.7 km/h. That is the usual motorway limit in Britain." },
      { q: "Is 30 mph the same as 50 km/h?", a: "Close. 30 mph is 48.3 km/h. The signs are not translations of each other." },
      { q: "Should I trust the car's reading?", a: "It usually reads a little high. The conversion is exact. The gauge is not." },
      { q: "Are knots included?", a: "No. A knot is one nautical mile per hour, 1.852 km/h." }
    ]
  ),
  "sv:kn:kmh": piece(
    "Knop till kilometer i timmen används till sjöss och i luften, där farten räknas i sjömil per timme.",
    [
      "En knop är en sjömil i timmen. Sjömilen är 1,852 km, så 1 knop är 1,852 km/h exakt. Det är inte en landsvägsmil i timmen och inte meter per sekund.",
      "En segelbåt i 6 knop gör 11,1 km/h. En färja i 20 knop gör 37,0 km/h. Ett litet flygplan i 100 knop gör 185,2 km/h. Vinden i en prognos till sjöss står ofta i knop eller m/s, sällan i km/h.",
      "En decimal i km/h räcker. Avrunda inte 1,852 till 2 om du räknar ett långt etappseglats: två knop för mycket per timme blir en sjömil fel på trettio timmar. Ström och fart genom vattnet är inte fart över grund.",
      "Hållpunkter: 1 knop = 1,852 km/h, 10 knop = 18,52 km/h och 30 knop = 55,56 km/h."
    ],
    [
      { q: "Varför 1,852?", a: "Det är längden på en sjömil i kilometer. En knop är den sträckan på en timme." },
      { q: "Är knop och mph nära?", a: "En knop är lite snabbare än en mile i timmen. 1 knop är 1,15 mph, eftersom sjömilen är längre än landsvägsmilen." },
      { q: "Gäller talet i luften?", a: "Ja för indicated eller true airspeed som redan är i knop. Det säger inte om det är fart relativt marken." },
      { q: "Hur blir 7 m/s i knop?", a: "Först till km/h, 25,2, sedan dela med 1,852. Det är ungefär 13,6 knop. Sidan här börjar i knop." }
    ]
  ),
  "en:kn:kmh": piece(
    "Knots to kilometres per hour is for boats and aircraft, where speed is counted in nautical miles per hour.",
    [
      "A knot is one nautical mile per hour. The nautical mile is 1.852 km, so 1 knot is exactly 1.852 km/h. It is not a statute mile per hour and not metres per second.",
      "A yacht at 6 knots is making 11.1 km/h. A ferry at 20 knots is making 37.0 km/h. A light aircraft at 100 knots is making 185.2 km/h. A marine forecast often gives wind in knots or m/s, rarely in km/h.",
      "One decimal place in km/h is enough. Do not round 1.852 up to 2 on a long passage: two extra knots for an hour is a nautical mile out after thirty hours. Current and speed through the water are not speed over ground.",
      "Checks: 1 knot = 1.852 km/h, 10 knots = 18.52 km/h, and 30 knots = 55.56 km/h."
    ],
    [
      { q: "Why 1.852?", a: "That is the length of a nautical mile in kilometres. A knot is that distance in one hour." },
      { q: "Are knots and mph close?", a: "A knot is a little faster than a mile per hour. 1 knot is 1.15 mph, because the nautical mile is longer than the statute mile." },
      { q: "Does the figure work in the air?", a: "Yes for an airspeed that is already in knots. It does not say whether that is speed over the ground." },
      { q: "What is 7 m/s in knots?", a: "First to km/h, 25.2, then divide by 1.852. That is about 13.6 knots. This page starts from knots." }
    ]
  ),
  "sv:kmh:mps": piece(
    "Kilometer i timmen till meter per sekund används i skolan, i vindlast och när en kamera räknar i meter.",
    [
      "Dela med 3,6. 36 km/h är 10 m/s. 90 km/h är 25 m/s. 108 km/h är 30 m/s. Delningen är exakt åt andra hållet mot gånger 3,6, så 3,6 m/s kommer tillbaka som 12,96 km/h om du avrundat fel på vägen.",
      "En kastad boll på 20 m/s lämnade handen i 72 km/h. En vindby på 15 m/s är 54 km/h. En bil i 50 km/h rör sig 13,9 meter varje sekund, vilket är bromssträckans början, inte hela stoppet.",
      "Behåll en decimal i m/s. Avrunda inte 13,9 till 14 om du räknar en sträcka sekund för sekund. Farten säger inte hur lång reaktionssträckan är.",
      "Kontroller: 18 km/h = 5 m/s, 72 km/h = 20 m/s och 126 km/h = 35 m/s."
    ],
    [
      { q: "Hur delar jag med 3,6 i huvudet?", a: "Dela med 4 och lägg på en tiondel, ungefär. 36 / 4 är 9, plus 1 är 10. För exakt tal, dela med 3,6." },
      { q: "Är 100 km/h 28 m/s?", a: "27,8 m/s. 28 är nära, men en meter fel varje sekund blir 100 meter på 36 sekunder." },
      { q: "Ingår reaktionstid?", a: "Nej. Sidan byter enhet på farten. Stoppsträckan kräver tid och friktion." },
      { q: "Passar det för ljud?", a: "Bara som en enhetsväxling. 340 m/s är fortfarande ljudfart oavsett om du skriver 1 224 km/h." }
    ]
  ),
  "en:kmh:mps": piece(
    "Kilometres per hour to metres per second is for school problems, wind load and a camera that counts in metres.",
    [
      "Divide by 3.6. 36 km/h is 10 m/s. 90 km/h is 25 m/s. 108 km/h is 30 m/s. The division is the exact reverse of multiplying by 3.6, so 3.6 m/s comes back as 12.96 km/h if you rounded badly on the way.",
      "A ball thrown at 20 m/s left the hand at 72 km/h. A gust at 15 m/s is 54 km/h. A car at 50 km/h covers 13.9 metres every second, which is the start of a stopping distance, not the whole stop.",
      "Keep one decimal in m/s. Do not round 13.9 up to 14 if you are adding a distance second by second. The speed does not say how long the reaction distance is.",
      "Checks: 18 km/h = 5 m/s, 72 km/h = 20 m/s, and 126 km/h = 35 m/s."
    ],
    [
      { q: "How do I divide by 3.6 in my head?", a: "Divide by 4 and add about a tenth. 36 / 4 is 9, plus 1 is 10. For an exact figure, divide by 3.6." },
      { q: "Is 100 km/h 28 m/s?", a: "It is 27.8 m/s. 28 is close, but a metre wrong every second is 100 metres after 36 seconds." },
      { q: "Is reaction time included?", a: "No. The page changes the unit of the speed. Stopping distance needs time and friction." },
      { q: "Does this work for sound?", a: "Only as a change of unit. 340 m/s is still the speed of sound if you write 1,224 km/h." }
    ]
  )
};
