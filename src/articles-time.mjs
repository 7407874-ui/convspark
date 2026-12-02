function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const TIME = {
  "sv:h:min": piece(
    "Timmar till minuter används för parkering, arbetspass och tillagningstid som står i timmar men ska ställas in i minuter.",
    [
      "En timme är 60 minuter, inget annat. En halvtimme är 30 minuter. 1,5 timmar är 90 minuter. Decimaler i timmar är tiondelar, inte minuter: 1,5 är inte en timme och fem minuter.",
      "Ett pass på 7,5 timmar är 450 minuter. En stek på 2,25 timmar är 135 minuter, alltså 2 timmar och 15 minuter. Parkering i 0,75 timmar är 45 minuter.",
      "Gångra hela timmar med 60 och lägg minuterna separat om tiden var blandad. Avrunda inte 2,25 till 2 timmar om ugnen ska stängas i tid. Dygn är 24 timmar och hör inte hemma förrän du har ett datum.",
      "Hållpunkter: 1 timme = 60 minuter, 3 timmar = 180 minuter och 8 timmar = 480 minuter."
    ],
    [
      { q: "Är 1,5 timmar 1 timme och 50 minuter?", a: "Nej. En halvtimme är 30 minuter, så 1,5 timmar är 90 minuter, eller 1 timme och 30 minuter." },
      { q: "Hur blir 0,1 timme?", a: "Sex minuter. En tiondels timme är 6 minuter, inte 10." },
      { q: "Ingår rast i arbetstiden?", a: "Bara om den ingick i timmarna du skrev in. Sidan förlänger inte passet." },
      { q: "Ska jag ställa in 135 minuter eller 2:15?", a: "Det är samma tid. Ugnen vill ofta ha timmar och minuter, en timer vill ha minuter." }
    ]
  ),
  "en:h:min": piece(
    "Hours to minutes is for parking, shifts and a cooking time written in hours that has to be set in minutes.",
    [
      "One hour is 60 minutes, nothing else. Half an hour is 30 minutes. 1.5 hours is 90 minutes. Decimals of an hour are tenths, not minutes: 1.5 is not one hour and five minutes.",
      "A shift of 7.5 hours is 450 minutes. A roast of 2.25 hours is 135 minutes, which is 2 hours and 15 minutes. Parking for 0.75 hours is 45 minutes.",
      "Multiply the whole hours by 60 and add the minutes separately if the time was mixed. Do not round 2.25 down to 2 hours if the oven has to go off on time. A day is 24 hours and does not enter until you have a date.",
      "Checks: 1 hour = 60 minutes, 3 hours = 180 minutes, and 8 hours = 480 minutes."
    ],
    [
      { q: "Is 1.5 hours 1 hour and 50 minutes?", a: "No. Half an hour is 30 minutes, so 1.5 hours is 90 minutes, or 1 hour and 30 minutes." },
      { q: "What is 0.1 hours?", a: "Six minutes. A tenth of an hour is 6 minutes, not 10." },
      { q: "Does a break count in the shift?", a: "Only if it was inside the hours you typed. The page does not extend the shift." },
      { q: "Should I set 135 minutes or 2:15?", a: "They are the same time. An oven often wants hours and minutes. A timer wants minutes." }
    ]
  ),
  "sv:min:s": piece(
    "Minuter till sekunder används i idrott, musik och när en klocka räknar ner i sekunder.",
    [
      "En minut är 60 sekunder. Två minuter är 120 sekunder. En och en halv minut är 90 sekunder. Pulser och tempon säger ibland slag per minut, vilket är en frekvens, inte en tid att gångra med 60.",
      "Ett varv på 3 minuter och 20 sekunder är redan blandat: 3 × 60 + 20 = 200 sekunder. Skriv inte 3,20 minuter om du menar 3 minuter och 20 sekunder. 3,20 minuter är 3 minuter och 12 sekunder, eftersom 0,20 × 60 = 12.",
      "Hela sekunder räcker för en löprunda. För ett kameraintervall, behåll tiondelen om klockan har den. Sidan lägger inte till reaktionstid.",
      "Hållpunkter: 1 minut = 60 sekunder, 5 minuter = 300 sekunder och 10 minuter = 600 sekunder."
    ],
    [
      { q: "Är 3,20 minuter tre minuter och tjugo sekunder?", a: "Nej. Kommatecknet är decimaler. 0,20 minuter är 12 sekunder. Tre minuter och tjugo sekunder skrivs 3:20 eller 200 sekunder." },
      { q: "Hur lång är en kvart?", a: "15 minuter, 900 sekunder." },
      { q: "Ingår vilopulsen?", a: "Nej. Slag per minut är en takt. Sidan räknar hur lång tid som går." },
      { q: "Ska jag avrunda 90,5 sekunder?", a: "Till 91 sekunder på en vanlig klocka. Behåll tiondelen om du klipper ljud." }
    ]
  ),
  "en:min:s": piece(
    "Minutes to seconds is for sport, music and a clock that counts down in seconds.",
    [
      "One minute is 60 seconds. Two minutes is 120 seconds. A minute and a half is 90 seconds. A heart rate or a tempo in beats per minute is a frequency, not a duration to multiply by 60.",
      "A lap of 3 minutes and 20 seconds is already mixed: 3 × 60 + 20 = 200 seconds. Do not write 3.20 minutes if you mean 3 minutes and 20 seconds. 3.20 minutes is 3 minutes and 12 seconds, because 0.20 × 60 = 12.",
      "Whole seconds are enough for a run. For a camera interval, keep the tenth if the clock has it. The page does not add reaction time.",
      "Checks: 1 minute = 60 seconds, 5 minutes = 300 seconds, and 10 minutes = 600 seconds."
    ],
    [
      { q: "Is 3.20 minutes three minutes and twenty seconds?", a: "No. The point is a decimal. 0.20 minutes is 12 seconds. Three minutes and twenty seconds is written 3:20 or 200 seconds." },
      { q: "How long is a quarter of an hour?", a: "15 minutes, 900 seconds." },
      { q: "Does resting heart rate belong here?", a: "No. Beats per minute is a rate. The page counts how much time passes." },
      { q: "Should I round 90.5 seconds?", a: "To 91 seconds on an ordinary clock. Keep the tenth if you are editing audio." }
    ]
  ),
  "sv:d:h": piece(
    "Dygn till timmar används för deadlines, jour och resor som korsar midnatt.",
    [
      "Ett dygn på den här sidan är 24 timmar, inte en kalenderdag som kan vara 23 eller 25 timmar när klockan ställs om. 2 dygn är 48 timmar. En halv dag, 0,5 dygn, är 12 timmar.",
      "Tre arbetsdagar är inte 72 timmar om dagen är 8 timmar på kontoret. Skriv 3 × 8 om du menar arbetstid. En färja som tar 1,5 dygn är 36 timmar ombord, oavsett vilka datum som står på biljetten.",
      "Avrunda till hel timme för en resa och behåll decimalen om schemat är i tiondels dygn. Sommartid ingår inte. Ett år på sajten i andra sammanhang är 365,25 dygn, men den faktorn används inte här.",
      "Hållpunkter: 1 dygn = 24 timmar, 7 dygn = 168 timmar och 0,25 dygn = 6 timmar."
    ],
    [
      { q: "Är ett dygn alltid 24 timmar?", a: "I den här omvandlingen, ja. Den kalenderdag då klockan ställs om är 23 eller 25 timmar. Det syns inte här." },
      { q: "Hur många timmar är en arbetsvecka på fem dagar?", a: "40 timmar om dagen är 8 timmar. Fem dygn är 120 timmar. Det är olika frågor." },
      { q: "Vad är 0,1 dygn?", a: "2,4 timmar, alltså 2 timmar och 24 minuter." },
      { q: "Ingår tidszoner?", a: "Nej. Sidan räknar varaktighet, inte vad klockan visar på en annan ort." }
    ]
  ),
  "en:d:h": piece(
    "Days to hours is for deadlines, shifts and journeys that cross midnight.",
    [
      "A day on this page is 24 hours, not a calendar date that can be 23 or 25 hours when the clocks change. Two days is 48 hours. Half a day, 0.5 days, is 12 hours.",
      "Three working days are not 72 hours if the office day is 8 hours. Write 3 × 8 if you mean time at work. A ferry that takes 1.5 days is 36 hours on board, whatever dates are printed on the ticket.",
      "Round to a whole hour for a trip and keep the decimal if the schedule is in tenths of a day. Daylight saving is not included. A year elsewhere on the site is 365.25 days, but that factor is not used here.",
      "Checks: 1 day = 24 hours, 7 days = 168 hours, and 0.25 days = 6 hours."
    ],
    [
      { q: "Is a day always 24 hours?", a: "In this conversion, yes. The calendar date when the clocks change is 23 or 25 hours. That does not show here." },
      { q: "How many hours is a five-day working week?", a: "40 hours if the day is 8 hours. Five full days is 120 hours. Those are different questions." },
      { q: "What is 0.1 days?", a: "2.4 hours, which is 2 hours and 24 minutes." },
      { q: "Are time zones included?", a: "No. The page counts duration, not what a clock reads in another place." }
    ]
  ),
  "sv:wk:d": piece(
    "Veckor till dygn används för hyra, kurer och inkubationstid som anges i veckor.",
    [
      "En vecka är sju dygn, 168 timmar. Två veckor är 14 dygn. En och en halv vecka är 10,5 dygn, alltså 10 dygn och 12 timmar. Månader ingår inte, eftersom en månad inte har ett fast antal dygn.",
      "En hyra per vecka som jämförs med en månadshyra kräver att du vet hur många dagar månaden har. Fyra veckor är 28 dygn, kortare än de flesta månader. Sex veckors semester är 42 dygn.",
      "Avrunda inte 10,5 dygn till 11 om sluttiden spelar roll. En graviditet som sägs vara 40 veckor är 280 dygn från den räknade starten, vilket är en medicinsk konvention, inte en exakt biologisk klocka.",
      "Hållpunkter: 1 vecka = 7 dygn, 4 veckor = 28 dygn och 52 veckor = 364 dygn."
    ],
    [
      { q: "Är fyra veckor en månad?", a: "Nej. Fyra veckor är 28 dygn. Februari har 28 eller 29, övriga månader 30 eller 31." },
      { q: "Hur många dygn är 52 veckor?", a: "364. Ett vanligt år har 365 dygn, så en vecka blir över. Skottår har 366." },
      { q: "Ingår helgdagar?", a: "Nej. Sju dygn är sju dygn oavsett om ett av dem är en röd dag." },
      { q: "Vad är en halv vecka?", a: "3,5 dygn, alltså tre dygn och tolv timmar." }
    ]
  ),
  "en:wk:d": piece(
    "Weeks to days is for rent, courses and incubation times given in weeks.",
    [
      "One week is seven days, 168 hours. Two weeks is 14 days. A week and a half is 10.5 days, which is 10 days and 12 hours. Months are not included, because a month has no fixed number of days.",
      "A weekly rent compared with a monthly rent needs the length of that month. Four weeks is 28 days, shorter than most months. Six weeks of leave is 42 days.",
      "Do not round 10.5 days up to 11 if the end time matters. A pregnancy quoted as 40 weeks is 280 days from the counted start, which is a medical convention, not an exact biological clock.",
      "Checks: 1 week = 7 days, 4 weeks = 28 days, and 52 weeks = 364 days."
    ],
    [
      { q: "Are four weeks a month?", a: "No. Four weeks is 28 days. February has 28 or 29. Other months have 30 or 31." },
      { q: "How many days are in 52 weeks?", a: "364. A common year has 365 days, so a week is left over. A leap year has 366." },
      { q: "Do public holidays count?", a: "No. Seven days is seven days whether or not one of them is a holiday." },
      { q: "What is half a week?", a: "3.5 days, which is three days and twelve hours." }
    ]
  ),
  "sv:h:s": piece(
    "Timmar till sekunder används i fysik, exponering och när en logg räknar i sekunder men planen är skriven i timmar.",
    [
      "En timme är 3 600 sekunder. Det är 60 minuter gånger 60 sekunder. Två timmar är 7 200 sekunder. En halvtimme är 1 800 sekunder. En tiondels timme är 360 sekunder, sex minuter.",
      "En film på 1,75 timmar är 6 300 sekunder. Ett laboratorieförsök på 0,05 timmar är 180 sekunder, tre minuter. Skriv inte 1,75 timmar som 1 timme och 75 minuter.",
      "Hela sekunder räcker för en film. För en tävling med hundradelar, räkna minuterna först och lägg hundradelarna sist, så att de inte gångras med 3 600 av misstag. Sidan gör om varaktighet, inte klockslag.",
      "Hållpunkter: 1 timme = 3 600 sekunder, 0,5 timmar = 1 800 sekunder och 24 timmar = 86 400 sekunder."
    ],
    [
      { q: "Hur många sekunder är ett dygn?", a: "86 400, om dygnet är 24 timmar. Sidan från timmar dit kräver att du själv gångrar med 24." },
      { q: "Är 1,25 timmar 1 timme och 25 minuter?", a: "Nej. 0,25 timmar är 15 minuter. 1,25 timmar är 75 minuter, eller 4 500 sekunder." },
      { q: "Passar det för en slutartid?", a: "Ja om tiden är given i timmar, vilket är ovanligt. En slutartid på 1/100 sekund är redan sekunder." },
      { q: "Ska jag ta med skottsekunden?", a: "Nej. 3 600 är en vanlig timme. Skottsekunder läggs i vissa år på atomtiden och syns inte här." }
    ]
  ),
  "en:h:s": piece(
    "Hours to seconds is for physics, exposure and a log that counts in seconds while the plan is written in hours.",
    [
      "One hour is 3,600 seconds. That is 60 minutes times 60 seconds. Two hours is 7,200 seconds. Half an hour is 1,800 seconds. A tenth of an hour is 360 seconds, six minutes.",
      "A film of 1.75 hours is 6,300 seconds. A lab run of 0.05 hours is 180 seconds, three minutes. Do not write 1.75 hours as 1 hour and 75 minutes.",
      "Whole seconds are enough for a film. For a race timed to hundredths, convert the minutes first and add the hundredths at the end, so they are not multiplied by 3,600 by mistake. The page converts a duration, not a clock time.",
      "Checks: 1 hour = 3,600 seconds, 0.5 hours = 1,800 seconds, and 24 hours = 86,400 seconds."
    ],
    [
      { q: "How many seconds are in a day?", a: "86,400, if the day is 24 hours. Starting from hours, you still multiply by 24 yourself." },
      { q: "Is 1.25 hours 1 hour and 25 minutes?", a: "No. 0.25 hours is 15 minutes. 1.25 hours is 75 minutes, or 4,500 seconds." },
      { q: "Does this work for a shutter speed?", a: "Yes if the time is given in hours, which is rare. A shutter of 1/100 second is already in seconds." },
      { q: "Should I include a leap second?", a: "No. 3,600 is an ordinary hour. Leap seconds are inserted in some years on atomic time and do not show here." }
    ]
  )
};
