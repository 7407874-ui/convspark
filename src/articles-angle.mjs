function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const ANGLE = {
  "sv:deg:rad": piece(
    "Grader till radianer används i matematik, fysik och i program som räknar vinklar i bågmått.",
    [
      "Ett helt varv är 360 grader och samtidigt 2π radianer. En grad är alltså π/180 radianer, ungefär 0,0174533. En rät vinkel, 90 grader, är π/2, ungefär 1,5708 radianer. π är inte 3,14 exakt. För en skoluppgift räcker ofta svaret i π.",
      "30 grader är π/6, cirka 0,5236 radianer. 45 grader är π/4, cirka 0,7854. 180 grader är π, cirka 3,1416. En kompasskurs på 10 grader är 0,1745 radianer, men navigatörer stannar i grader.",
      "Avrunda till fyra decimaler om svaret ska vara ett decimaltal. Lämna π i svaret om nästa steg är en exakt formel. Kalkylatorn måste stå i radianer, annars blir sinus fel utan att omvandlingen ser fel ut.",
      "Hållpunkter: 1 grad ≈ 0,01745 rad, 90 grader ≈ 1,5708 rad och 360 grader ≈ 6,2832 rad."
    ],
    [
      { q: "Varför blanda in π?", a: "Därför att ett varv är cirkelns omkrets delad med radien, 2π. Radianen är den kvoten, inte en godtycklig delning i 360." },
      { q: "Ska jag skriva 3,14 eller π?", a: "π om du räknar vidare exakt. 3,1416 om någon vill ha ett tal. 3,14 är grovt för mer än en enkel överslagsräkning." },
      { q: "Vad händer om kalkylatorn står i grader?", a: "Sinus och cosinus tolkar talet som grader. Omvandla först, eller ställ om läget. Sidan byter bara enhet." },
      { q: "Är 400 gon samma som radianer?", a: "Nej. Gon, eller nygrader, delar varvet i 400. De har en egen sida mot vanliga grader." }
    ]
  ),
  "en:deg:rad": piece(
    "Degrees to radians is for mathematics, physics and software that counts angles in arc measure.",
    [
      "A full turn is 360 degrees and also 2π radians. One degree is therefore π/180 radians, about 0.0174533. A right angle, 90 degrees, is π/2, about 1.5708 radians. π is not exactly 3.14. For a school problem the answer in terms of π is often enough.",
      "30 degrees is π/6, about 0.5236 radians. 45 degrees is π/4, about 0.7854. 180 degrees is π, about 3.1416. A compass course of 10 degrees is 0.1745 radians, but navigators stay in degrees.",
      "Round to four decimal places if the answer has to be a decimal. Leave π in the answer if the next step is an exact formula. The calculator has to be in radians, or sine is wrong even though the conversion looked fine.",
      "Checks: 1 degree ≈ 0.01745 rad, 90 degrees ≈ 1.5708 rad, and 360 degrees ≈ 6.2832 rad."
    ],
    [
      { q: "Why bring in π?", a: "Because a full turn is the circumference divided by the radius, 2π. The radian is that ratio, not an arbitrary split into 360." },
      { q: "Should I write 3.14 or π?", a: "π if you are calculating on exactly. 3.1416 if someone wants a number. 3.14 is rough beyond a quick estimate." },
      { q: "What if the calculator is in degrees?", a: "Sine and cosine will treat the number as degrees. Convert first, or change the mode. The page only changes the unit." },
      { q: "Are 400 gon the same as radians?", a: "No. The gon, or gradian, splits the turn into 400. It has its own page against ordinary degrees." }
    ]
  ),
  "sv:rad:deg": piece(
    "Radianer till grader tar ett resultat från en formel tillbaka till en vinkelskiva.",
    [
      "Gångra med 180/π, ungefär 57,2958. En radian är alltså cirka 57,3 grader. π radianer är 180 grader. π/2 är 90 grader. 2π är ett helt varv, 360 grader.",
      "1,2 radianer är 68,75 grader. En liten vinkel på 0,1 radianer är 5,73 grader. I små vinklar är radianen ungefär lika med sinus, vilket är varför fysiken gillar den. Det gäller inte för 1 radian, där sinus är 0,84.",
      "Avrunda till en decimal i grader för en skiva och till en bågminut bara om instrumentet har den. 0,01 grader är inte samma som 0,01 radianer. En radian är mycket större.",
      "Kontroller: 1 rad ≈ 57,30 grader, π rad = 180 grader och 0,5 rad ≈ 28,65 grader."
    ],
    [
      { q: "Hur många grader är π radianer?", a: "180 exakt. 2π är 360. Du behöver inte decimaler om svaret är ett sådant tal." },
      { q: "Varför är sinus av en liten vinkel ungefär vinkeln?", a: "Bara om vinkeln är i radianer. I grader stämmer det inte. 5 grader är inte sinus 5." },
      { q: "Ska jag använda 57,3 eller 57,2958?", a: "57,3 för en överslagsräkning. 180/π om du räknar vidare." },
      { q: "Ingår varv?", a: "Ett varv är 2π radianer. Sidan ger grader. Dela med 360 om du vill ha andelen av ett varv." }
    ]
  ),
  "en:rad:deg": piece(
    "Radians to degrees takes a result from a formula back to a protractor.",
    [
      "Multiply by 180/π, about 57.2958. One radian is therefore about 57.3 degrees. π radians is 180 degrees. π/2 is 90 degrees. 2π is a full turn, 360 degrees.",
      "1.2 radians is 68.75 degrees. A small angle of 0.1 radians is 5.73 degrees. For small angles the radian is about equal to the sine, which is why physics likes it. That is not true for 1 radian, where the sine is 0.84.",
      "Round to one decimal degree for a protractor and to a minute of arc only if the instrument has it. 0.01 degrees is not the same as 0.01 radians. A radian is much larger.",
      "Checks: 1 rad ≈ 57.30 degrees, π rad = 180 degrees, and 0.5 rad ≈ 28.65 degrees."
    ],
    [
      { q: "How many degrees is π radians?", a: "180 exactly. 2π is 360. You do not need decimals if the answer is one of those." },
      { q: "Why is the sine of a small angle about the angle?", a: "Only if the angle is in radians. In degrees it is not true. Five degrees is not sine of 5." },
      { q: "Should I use 57.3 or 57.2958?", a: "57.3 for a rough check. 180/π if you are calculating on." },
      { q: "Are turns included?", a: "One turn is 2π radians. The page gives degrees. Divide by 360 if you want the share of a turn." }
    ]
  ),
  "sv:grad:deg": piece(
    "Gon till grader översätter nygrader, vanliga i lantmäteri, till den 360-graderscirkel de flesta känner.",
    [
      "Ett gon, också kallat nygrad eller gradian, är en hundradel av en rät vinkel. Hela varvet är 400 gon och samtidigt 360 grader. Ett gon är alltså 0,9 grader. 100 gon är en rät vinkel, 90 grader.",
      "En riktning på 50 gon är 45 grader, nordost om man räknar från norr. 200 gon är 180 grader, rakt motsatt håll. Instrument i Sverige visar ofta gon. En kompass visar grader.",
      "Faktorn 0,9 är exakt. Avrunda till en decimal i grader för en karta och behåll två om du sätter ut en punkt. Blanda inte gon med grader: 100 gon är inte 100 grader.",
      "Hållpunkter: 1 gon = 0,9 grader, 50 gon = 45 grader och 400 gon = 360 grader."
    ],
    [
      { q: "Varför 400 och inte 360?", a: "För att en rät vinkel skulle bli 100, vilket är lättare i decimalräkning ute i fält. Cirkeln blev 400." },
      { q: "Är gon och grader nästan lika?", a: "Nej. Ett gon är 0,9 grader. Hundra gon är en rät vinkel, hundra grader är lite mer." },
      { q: "Använder GPS gon?", a: "Sällan mot användaren. Många mätinstrument gör det. Kontrollera enheten innan du skriver av talet." },
      { q: "Hur blir 90 gon?", a: "81 grader. 90 × 0,9. Det är inte en rät vinkel. Rät vinkel är 100 gon." }
    ]
  ),
  "en:grad:deg": piece(
    "Gradians to degrees translates the surveyor's grad, or gon, into the 360-degree circle most people know.",
    [
      "A gradian, also called a gon, is one hundredth of a right angle. A full turn is 400 gradians and also 360 degrees. One gradian is therefore 0.9 degrees. 100 gradians is a right angle, 90 degrees.",
      "A bearing of 50 gradians is 45 degrees, northeast if you count from north. 200 gradians is 180 degrees, the opposite direction. Instruments in some countries show gradians. A compass shows degrees.",
      "The factor 0.9 is exact. Round to one decimal degree for a map and keep two if you are setting out a point. Do not mix gradians with degrees: 100 gradians is not 100 degrees.",
      "Checks: 1 gradian = 0.9 degrees, 50 gradians = 45 degrees, and 400 gradians = 360 degrees."
    ],
    [
      { q: "Why 400 and not 360?", a: "So that a right angle would be 100, which is easier in decimal arithmetic in the field. The circle became 400." },
      { q: "Are gradians and degrees almost the same?", a: "No. One gradian is 0.9 degrees. A hundred gradians is a right angle. A hundred degrees is a little more." },
      { q: "Does a GPS show gradians?", a: "Rarely to the user. Many survey instruments do. Check the unit before you copy the number." },
      { q: "What is 90 gradians?", a: "81 degrees. 90 × 0.9. That is not a right angle. A right angle is 100 gradians." }
    ]
  )
};
