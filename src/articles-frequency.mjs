function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const FREQUENCY = {
  "sv:Hz:kHz": piece(
    "Hertz till kilohertz används för toner, nätfrekvens och långsamma signaler som ska skrivas med färre nollor.",
    [
      "En hertz är en svängning per sekund. Ett kilohertz är tusen sådana. 50 Hz, nätet i Sverige, är 0,05 kHz. 440 Hz, ettstrukna a, är 0,440 kHz. 20 000 Hz, ungefär hörselns övre gräns, är 20 kHz.",
      "Ett brus som sägs ligga vid 1 kHz är 1 000 svängningar per sekund. En ultraljudssändare på 40 kHz är 40 000 Hz, över det de flesta hör. Prefixet ändrar inte tonen, bara hur talet skrivs.",
      "Flytta decimaltecknet tre steg. Avrunda till tre decimaler i kilohertz för en ton och till heltal i hertz om du stämmer ett instrument. Megahertz är tusen kilohertz till och har en egen sida.",
      "Hållpunkter: 1 000 Hz = 1 kHz, 100 Hz = 0,1 kHz och 15 000 Hz = 15 kHz."
    ],
    [
      { q: "Är 50 Hz samma som 50 kHz?", a: "Nej. 50 Hz är 0,05 kHz. 50 kHz är tusen gånger högre och hörs inte som nätbrum." },
      { q: "Hur hög är ettstrukna a?", a: "440 Hz, eller 0,440 kHz. Det är en ton, inte en radiofrekvens." },
      { q: "Ingår oktaven?", a: "Nej. En oktav upp är dubbel frekvens. Sidan byter bara prefix." },
      { q: "Passar det för radio?", a: "Bara längst ner. FM ligger i megahertz. Använd den skalan när talet blir tusentals kilohertz." }
    ]
  ),
  "en:Hz:kHz": piece(
    "Hertz to kilohertz is for tones, mains frequency and slow signals that should be written with fewer zeros.",
    [
      "One hertz is one cycle per second. A kilohertz is a thousand of them. 50 Hz, the mains in much of the world, is 0.05 kHz. 440 Hz, the note A, is 0.440 kHz. 20,000 Hz, about the top of hearing, is 20 kHz.",
      "A noise said to sit at 1 kHz is 1,000 cycles per second. An ultrasonic sender at 40 kHz is 40,000 Hz, above what most people hear. The prefix does not change the tone, only how the number is written.",
      "Move the decimal point three places. Round to three decimal kilohertz for a tone and to a whole hertz if you are tuning an instrument. The megahertz is another thousand kilohertz and has its own page.",
      "Checks: 1,000 Hz = 1 kHz, 100 Hz = 0.1 kHz, and 15,000 Hz = 15 kHz."
    ],
    [
      { q: "Is 50 Hz the same as 50 kHz?", a: "No. 50 Hz is 0.05 kHz. 50 kHz is a thousand times higher and is not heard as mains hum." },
      { q: "How high is concert A?", a: "440 Hz, or 0.440 kHz. That is a tone, not a radio frequency." },
      { q: "Is the octave included?", a: "No. An octave up is double the frequency. The page only changes the prefix." },
      { q: "Does this work for radio?", a: "Only at the bottom. FM sits in megahertz. Use that scale when the number becomes thousands of kilohertz." }
    ]
  ),
  "sv:rpm:Hz": piece(
    "Varv per minut till hertz tar ett maskinvarvtal till svängningar per sekund.",
    [
      "Ett varv per minut är ett varv på 60 sekunder, alltså 1/60 hertz. Dela rpm med 60. 3 000 rpm är 50 Hz. 1 500 rpm är 25 Hz. 60 rpm är 1 Hz, ett varv i sekunden.",
      "En hårddisk som snurrade i 7 200 rpm gjorde 120 varv i sekunden. En bilmotor på 6 000 rpm gör 100 varv i sekunden. Om motorn är fyrtakt tänder varje cylinder varannan varv, så tändfrekvensen är inte samma tal som varvtalet.",
      "Avrunda till en decimal i hertz under 10 Hz och till heltal över det. Blanda inte rpm med radianer per sekund. Ett varv är 2π radianer, så 1 Hz är 6,28 radianer per sekund om någon frågar i den enheten.",
      "Hållpunkter: 60 rpm = 1 Hz, 1 800 rpm = 30 Hz och 3 600 rpm = 60 Hz."
    ],
    [
      { q: "Varför dela med 60?", a: "Därför att minuten har 60 sekunder. Ett varv per minut är ett varv utsmetat på en minut." },
      { q: "Är tändfrekvensen samma som varvtalet?", a: "Inte i en fyrtakt. Cylindern tänder varannan varv. Sidan räknar varven, inte gnistorna." },
      { q: "Hur många rpm är 50 Hz?", a: "3 000, om ett varv är en period. En elmotor kan ha en annan relation mellan nätfrekvens och axel." },
      { q: "Ingår radianer per sekund?", a: "Inte som resultat. Gångra hertz med 2π om du behöver det. 1 Hz är ungefär 6,28 rad/s." }
    ]
  ),
  "en:rpm:Hz": piece(
    "Revolutions per minute to hertz takes a machine speed to cycles per second.",
    [
      "One revolution per minute is one revolution in 60 seconds, or 1/60 hertz. Divide rpm by 60. 3,000 rpm is 50 Hz. 1,500 rpm is 25 Hz. 60 rpm is 1 Hz, one revolution per second.",
      "A hard disk that spun at 7,200 rpm made 120 revolutions per second. A car engine at 6,000 rpm makes 100 revolutions per second. If the engine is four-stroke, each cylinder fires every other revolution, so the firing rate is not the same number as the speed.",
      "Round to one decimal hertz below 10 Hz and to a whole number above that. Do not mix rpm with radians per second. One revolution is 2π radians, so 1 Hz is 6.28 radians per second if someone asks in that unit.",
      "Checks: 60 rpm = 1 Hz, 1,800 rpm = 30 Hz, and 3,600 rpm = 60 Hz."
    ],
    [
      { q: "Why divide by 60?", a: "Because a minute has 60 seconds. One revolution per minute is one revolution spread over a minute." },
      { q: "Is the firing rate the same as the speed?", a: "Not in a four-stroke. The cylinder fires every other revolution. The page counts revolutions, not sparks." },
      { q: "How many rpm is 50 Hz?", a: "3,000, if one revolution is one cycle. An electric motor can have a different link between mains frequency and the shaft." },
      { q: "Are radians per second included?", a: "Not as the result. Multiply hertz by 2π if you need them. 1 Hz is about 6.28 rad/s." }
    ]
  ),
  "sv:MHz:kHz": piece(
    "Megahertz till kilohertz tar en radiofrekvens ner till den skala ett filter eller en mellanfrekvens ofta använder.",
    [
      "En megahertz är tusen kilohertz, en miljon hertz. 100 MHz, mitt i FM-bandet, är 100 000 kHz. 2,4 MHz är 2 400 kHz. Flytta decimaltecknet tre steg åt höger.",
      "En AM-station på 0,774 MHz är 774 kHz, ett vanligt sätt att säga samma kanal. Wifi på 2 400 MHz är 2,4 GHz och ligger ett prefix högre än den här sidan. Blanda inte MHz med MB. Det ena är svängningar, det andra är byte.",
      "Behåll en decimal i megahertz eller hela kilohertz, inte båda avrundade var för sig. 88,5 MHz är 88 500 kHz. Avrunda inte till 89 MHz och sedan till 89 000 om kanalen är 88,5.",
      "Hållpunkter: 1 MHz = 1 000 kHz, 14 MHz = 14 000 kHz och 0,5 MHz = 500 kHz."
    ],
    [
      { q: "Är FM i kilohertz eller megahertz?", a: "Båda skrivs. 100 MHz och 100 000 kHz är samma frekvens. Bandet brukar anges i MHz." },
      { q: "Hur många hertz är 1 MHz?", a: "En miljon. Sidan stannar vid kilohertz, tusen gånger färre nollor." },
      { q: "Ingår våglängden?", a: "Nej. Ljusets hastighet delad med frekvensen ger meter. Det kräver ett steg till." },
      { q: "Kan jag använda sidan för processorns klocka?", a: "Ja som prefix. En klocka på 3 200 MHz är 3 200 000 kHz. Vad den hinner göra per tick är en annan sak." }
    ]
  ),
  "en:MHz:kHz": piece(
    "Megahertz to kilohertz takes a radio frequency down to the scale a filter or an intermediate frequency often uses.",
    [
      "A megahertz is a thousand kilohertz, a million hertz. 100 MHz, the middle of the FM band, is 100,000 kHz. 2.4 MHz is 2,400 kHz. Move the decimal point three places to the right.",
      "An AM station at 0.774 MHz is 774 kHz, a common way to say the same channel. Wifi at 2,400 MHz is 2.4 GHz and sits one prefix above this page. Do not mix MHz with MB. One is cycles, the other is bytes.",
      "Keep one decimal in megahertz or whole kilohertz, not both rounded separately. 88.5 MHz is 88,500 kHz. Do not round to 89 MHz and then to 89,000 if the channel is 88.5.",
      "Checks: 1 MHz = 1,000 kHz, 14 MHz = 14,000 kHz, and 0.5 MHz = 500 kHz."
    ],
    [
      { q: "Is FM in kilohertz or megahertz?", a: "Both are written. 100 MHz and 100,000 kHz are the same frequency. The band is usually given in MHz." },
      { q: "How many hertz is 1 MHz?", a: "A million. The page stops at kilohertz, a thousand times fewer zeros." },
      { q: "Is the wavelength included?", a: "No. The speed of light divided by the frequency gives metres. That is another step." },
      { q: "Can I use this for a processor clock?", a: "Yes as a prefix. A clock at 3,200 MHz is 3,200,000 kHz. What it gets done per tick is a different question." }
    ]
  )
};
