function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const FORCE = {
  "sv:N:lbf": piece(
    "Newton till pundkraft översätter en SI-kraft till den enhet amerikanska fjädrar och specar fortfarande använder.",
    [
      "En newton är den kraft som ger 1 kilogram accelerationen 1 meter per sekundkvadrat. En pundkraft, lbf, är tyngden av ett avoirdupois-pund i standardgravitation, exakt 4,4482216152605 newton. En newton är alltså 0,2248 pundkraft.",
      "10 N är 2,25 lbf, ungefär tyngden av en liten påse. 100 N är 22,5 lbf. En dörrstängare på 40 N drar med 9,0 pundkraft. Vikten av ett föremål i newton är massan i kilogram gånger 9,81, inte massan själv.",
      "Avrunda till två decimaler i lbf för en spec och till en decimal i verkstaden. Blanda inte lbf med lb. Pundet utan f är massa. Sidan räknar kraft.",
      "Hållpunkter: 1 N = 0,225 lbf, 4,45 N = 1 lbf och 50 N = 11,2 lbf."
    ],
    [
      { q: "Är 1 kg samma sak som 9,81 N?", a: "Nästan, vid jordens yta. 1 kilogram-kraft är 9,80665 N. Massan är fortfarande 1 kg på månen. Kraften är det inte." },
      { q: "Varför 4,45 och inte 4,5?", a: "4,44822 är den definierade pundkraften. 4,5 är en avrundning som märks vid stora tal." },
      { q: "Ingår friktion?", a: "Nej. Sidan byter enhet. Hur hårt du måste dra beror på underlaget." },
      { q: "Passar det för en momentnyckel?", a: "Bara om nyckeln är graderad i kraft. Moment är kraft gånger hävarm och har en annan enhet." }
    ]
  ),
  "en:N:lbf": piece(
    "Newtons to pound-force translates an SI force into the unit American springs and specs still use.",
    [
      "A newton is the force that accelerates 1 kilogram at 1 metre per second squared. A pound-force, lbf, is the weight of an avoirdupois pound in standard gravity, exactly 4.4482216152605 newtons. One newton is therefore 0.2248 pound-force.",
      "10 N is 2.25 lbf, about the weight of a small bag. 100 N is 22.5 lbf. A door closer at 40 N pulls with 9.0 pound-force. The weight of an object in newtons is its mass in kilograms times 9.81, not the mass itself.",
      "Round to two decimal lbf for a spec and to one decimal on the bench. Do not mix lbf with lb. The pound without the f is mass. The page converts force.",
      "Checks: 1 N = 0.225 lbf, 4.45 N = 1 lbf, and 50 N = 11.2 lbf."
    ],
    [
      { q: "Is 1 kg the same as 9.81 N?", a: "Nearly, at the earth's surface. One kilogram-force is 9.80665 N. The mass is still 1 kg on the moon. The force is not." },
      { q: "Why 4.45 and not 4.5?", a: "4.44822 is the defined pound-force. 4.5 is a rounding that shows up at large numbers." },
      { q: "Is friction included?", a: "No. The page changes the unit. How hard you have to pull depends on the surface." },
      { q: "Does this work for a torque wrench?", a: "Only if the wrench is marked in force. Torque is force times a lever and has another unit." }
    ]
  ),
  "sv:kgf:N": piece(
    "Kilogram-kraft till newton tar den gamla kraftenheten, tyngden av ett kilo, till SI.",
    [
      "Ett kilogram-kraft är exakt 9,80665 newton, standardtyngden av massan 1 kg. Det skrevs ofta kp eller kgf. Ett kilo ost har massan 1 kg och tynger ungefär 9,81 N på jorden. På en våg ser du massan, inte kraften.",
      "10 kgf är 98,07 N. 0,5 kgf är 4,90 N. En lina som sägs hålla 100 kg menar oftast 100 kgf, 981 N, om det är en brottlast i äldre text. Moderna linor anger kilonewton.",
      "Behåll två decimaler i newton under 10 N och en decimal över. Byt inte kgf mot kg i en formel där accelerationen inte är g. I en bil som bromsar är kraften inte massan gånger 9,81.",
      "Hållpunkter: 1 kgf = 9,807 N, 5 kgf = 49,03 N och 25 kgf = 245,2 N."
    ],
    [
      { q: "Är kg och kgf samma sak?", a: "Nej. kg är massa. kgf är den kraft massan har i vanlig tyngd. Vågen visar kg. Linan känner kraften." },
      { q: "Varför 9,80665 och inte 10?", a: "10 är en skolavrundning. 9,81 räcker i verkstaden. 9,80665 är standardvärdet." },
      { q: "Gäller talet på månen?", a: "Massan är densamma. Tyngden, och alltså kgf om det betyder jordtyngd, är det inte. Newton följer den verkliga kraften." },
      { q: "Hur många kgf är 1 kN?", a: "Ungefär 102. 1 000 N delat med 9,80665." }
    ]
  ),
  "en:kgf:N": piece(
    "Kilogram-force to newtons takes the older force unit, the weight of a kilogram, into SI.",
    [
      "One kilogram-force is exactly 9.80665 newtons, the standard weight of a mass of 1 kg. It was often written kp or kgf. A kilogram of cheese has a mass of 1 kg and weighs about 9.81 N on earth. A scale shows the mass, not the force.",
      "10 kgf is 98.07 N. 0.5 kgf is 4.90 N. A rope said to hold 100 kg usually means 100 kgf, 981 N, if it is a breaking load in an older text. Modern ropes quote kilonewtons.",
      "Keep two decimal newtons below 10 N and one decimal above. Do not swap kgf for kg in a formula where the acceleration is not g. In a car that is braking, the force is not the mass times 9.81.",
      "Checks: 1 kgf = 9.807 N, 5 kgf = 49.03 N, and 25 kgf = 245.2 N."
    ],
    [
      { q: "Are kg and kgf the same?", a: "No. kg is mass. kgf is the force that mass has in ordinary gravity. The scale shows kg. The rope feels the force." },
      { q: "Why 9.80665 and not 10?", a: "10 is a school rounding. 9.81 is enough in a workshop. 9.80665 is the standard value." },
      { q: "Does the figure work on the moon?", a: "The mass is the same. The weight, and therefore kgf if it means earth weight, is not. The newton follows the real force." },
      { q: "How many kgf is 1 kN?", a: "About 102. 1,000 N divided by 9.80665." }
    ]
  ),
  "sv:lbf:N": piece(
    "Pundkraft till newton behövs när en amerikansk fjäder eller en dragprovning ska in i en SI-beräkning.",
    [
      "En lbf är 4,4482216152605 N. Tio lbf är 44,48 N. Hundra lbf är 444,8 N, ungefär tyngden av 45 kg på jorden. Fjäderkonstanten i lbf per tum är inte samma tal i newton per meter. Då ska längden också bytas.",
      "En vinsch märkt 2 000 lbf drar med 8 896 N, 8,90 kN. Det är kraften i linan, inte motorns hästkrafter. Effekten beror på hur fort du drar.",
      "Avrunda till en decimal i newton under 100 N och till heltal över. Skriv lbf, inte lb, så att ingen läser det som massa. 1 lb massa väger 1 lbf bara i standardgravitation.",
      "Kontroller: 1 lbf = 4,448 N, 5 lbf = 22,24 N och 50 lbf = 222,4 N."
    ],
    [
      { q: "Är 1 pound 4,45 newton?", a: "Som kraft, ja, i vanlig tyngd. Som massa är ett pund 0,4536 kg. Enheten måste säga force eller lbf." },
      { q: "Hur blir en fjäder i lbf per tum?", a: "Byt både kraft och längd. 1 tum är 0,0254 m. 1 lbf/tum är cirka 175 N/m. Sidan gör bara kraften." },
      { q: "Ingår säkerhetsfaktorn?", a: "Nej. En brottlast på 1 000 lbf är 4 448 N. Hur mycket du får belasta linan med står i specen." },
      { q: "Passar det för tryck?", a: "Nej. Psi är kraft per yta. Utan ytan blir det ingen pascal." }
    ]
  ),
  "en:lbf:N": piece(
    "Pound-force to newtons is what you need when an American spring or a pull test has to enter an SI calculation.",
    [
      "One lbf is 4.4482216152605 N. Ten lbf is 44.48 N. One hundred lbf is 444.8 N, about the weight of 45 kg on earth. A spring rate in lbf per inch is not the same number in newtons per metre. The length has to change as well.",
      "A winch marked 2,000 lbf pulls with 8,896 N, 8.90 kN. That is the force in the line, not the motor's horsepower. The power depends on how fast you pull.",
      "Round to one decimal newton below 100 N and to a whole number above. Write lbf, not lb, so nobody reads it as mass. A mass of 1 lb weighs 1 lbf only in standard gravity.",
      "Checks: 1 lbf = 4.448 N, 5 lbf = 22.24 N, and 50 lbf = 222.4 N."
    ],
    [
      { q: "Is 1 pound 4.45 newtons?", a: "As a force, yes, in ordinary gravity. As a mass, a pound is 0.4536 kg. The unit has to say force or lbf." },
      { q: "How does a spring in lbf per inch convert?", a: "Change both force and length. 1 inch is 0.0254 m. 1 lbf/inch is about 175 N/m. This page does only the force." },
      { q: "Is a safety factor included?", a: "No. A breaking load of 1,000 lbf is 4,448 N. How much you may load the line is in the spec." },
      { q: "Does this work for pressure?", a: "No. Psi is force per area. Without the area there is no pascal." }
    ]
  ),
  "sv:kN:N": piece(
    "Kilonewton till newton är ett prefix för stora krafter: pålar, lyft och brottgränser.",
    [
      "Ett kilonewton är 1 000 newton. En person på 80 kg tynger ungefär 0,78 kN. En pall som tål 5 kN tål 5 000 N. Skriv inte 5 kN som 5 000 kg. Massan som har den tyngden är ungefär 510 kg.",
      "En kran märkt 20 kN lyfter ungefär 2,0 ton i vanlig tyngd, om märkningen är lyftkraft och inte något annat. 0,1 kN är 100 N. Tre steg i decimalen, inget annat.",
      "Avrunda till hela newton. Behåll kilonewton när talet är över 1, så att en ritning inte fylls av nollor. Accelerationen ingår inte. 2 kN på en massa ger olika fart beroende på massan.",
      "Hållpunkter: 1 kN = 1 000 N, 0,5 kN = 500 N och 10 kN = 10 000 N."
    ],
    [
      { q: "Hur många kilo är 1 kN?", a: "Ungefär 102 kg i tyngd på jorden. Kraften är 1 000 N. Massan är 1 000 / 9,80665 kg." },
      { q: "Är ett ton 10 kN?", a: "Nära. Ett metriskt ton tynger cirka 9,81 kN. Tio kilonewton är lite mer än ett ton." },
      { q: "Ska jag gångra med tiden?", a: "Bara om du vill ha impuls eller energi. Sidan stannar vid kraften." },
      { q: "Passar prefixet för en skruv?", a: "Ofta är förspänningen i kilonewton. Momentet i newtonmeter är fortfarande en annan enhet." }
    ]
  ),
  "en:kN:N": piece(
    "Kilonewtons to newtons is a prefix for large forces: piles, lifts and breaking loads.",
    [
      "One kilonewton is 1,000 newtons. A person of 80 kg weighs about 0.78 kN. A pallet rated at 5 kN holds 5,000 N. Do not write 5 kN as 5,000 kg. The mass that has that weight is about 510 kg.",
      "A crane marked 20 kN lifts about 2.0 tonnes in ordinary gravity, if the rating is lifting force and not something else. 0.1 kN is 100 N. Three decimal places, nothing else.",
      "Round to the nearest newton. Keep kilonewtons when the figure is above 1, so a drawing is not full of zeros. Acceleration is not included. 2 kN on a mass produces a different acceleration depending on the mass.",
      "Checks: 1 kN = 1,000 N, 0.5 kN = 500 N, and 10 kN = 10,000 N."
    ],
    [
      { q: "How many kilograms is 1 kN?", a: "About 102 kg of weight on earth. The force is 1,000 N. The mass is 1,000 / 9.80665 kg." },
      { q: "Is a tonne 10 kN?", a: "Close. A metric tonne weighs about 9.81 kN. Ten kilonewtons is a little more than a tonne." },
      { q: "Should I multiply by time?", a: "Only if you want impulse or energy. The page stops at the force." },
      { q: "Does the prefix work for a bolt?", a: "Preload is often in kilonewtons. The torque in newton-metres is still another unit." }
    ]
  )
};
