function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const DATA = {
  "sv:MB:GB": piece(
    "Megabyte till gigabyte är decimal prefix. Tusen megabyte är en gigabyte på den här sidan.",
    [
      "MB och GB följer tiopotenser. 1 GB är 1 000 MB, inte 1 024. 1 024 hör till mebibyte och gibibyte, som har egna namn. En hårddisk som säger 1 TB använder nästan alltid samma tusen-steg.",
      "En fil på 2 500 MB är 2,5 GB. Ett spel på 80 GB är 80 000 MB. En telefon med 128 GB ledigt har plats för 128 000 MB om tillverkaren räknar decimalt, vilket de flesta gör på förpackningen.",
      "Operativsystemet visar ofta gibibyte men skriver GB. Då ser 128 GB ut som ungefär 119 GiB. Sidan byter inte till den räkningen. Avrunda till en decimal för en fil och till heltal för en disk.",
      "Hållpunkter: 1 000 MB = 1 GB, 500 MB = 0,5 GB och 1 MB = 0,001 GB."
    ],
    [
      { q: "Varför är inte 1 GB 1 024 MB?", a: "Tillverkare av lagring använder 1 000. Minnesmoduler och en del program använder 1 024 och borde då säga MiB och GiB." },
      { q: "Varför visar datorn mindre än förpackningen?", a: "Förpackningen räknar ofta i miljarder byte. Datorn delar med 1 024 flera gånger. Skillnaden är enheter, inte försvunnen disk." },
      { q: "Ingår filsystemets overhead?", a: "Nej. Sidan byter prefix. Formatering och systemfiler tar egen plats." },
      { q: "Är MB och Mb samma sak?", a: "Nej. MB är megabyte, åtta gånger fler bitar än Mb, megabit. Nätverkshastighet skrivs ofta i megabit." }
    ]
  ),
  "en:MB:GB": piece(
    "Megabytes to gigabytes uses the decimal prefixes. A thousand megabytes is a gigabyte on this page.",
    [
      "MB and GB follow powers of ten. 1 GB is 1,000 MB, not 1,024. 1,024 belongs to mebibytes and gibibytes, which have their own names. A drive that says 1 TB almost always uses the same steps of a thousand.",
      "A file of 2,500 MB is 2.5 GB. A game of 80 GB is 80,000 MB. A phone with 128 GB free holds 128,000 MB if the maker counted in decimal, which most do on the box.",
      "The operating system often shows gibibytes but prints GB. Then 128 GB looks like about 119 GiB. This page does not switch to that count. Round to one decimal for a file and to a whole number for a drive.",
      "Checks: 1,000 MB = 1 GB, 500 MB = 0.5 GB, and 1 MB = 0.001 GB."
    ],
    [
      { q: "Why is 1 GB not 1,024 MB?", a: "Storage makers use 1,000. Memory modules and some software use 1,024 and should then say MiB and GiB." },
      { q: "Why does the computer show less than the box?", a: "The box often counts in billions of bytes. The computer divides by 1,024 several times. The gap is units, not a missing disk." },
      { q: "Is filesystem overhead included?", a: "No. The page changes the prefix. Formatting and system files take their own space." },
      { q: "Are MB and Mb the same?", a: "No. MB is megabytes, eight times as many bits as Mb, megabits. Network speed is often written in megabits." }
    ]
  ),
  "sv:GB:MB": piece(
    "Gigabyte till megabyte behövs när en gräns står i GB men filen rapporteras i MB.",
    [
      "Gångra med 1 000. 1 GB är 1 000 MB. 2,5 GB är 2 500 MB. 0,2 GB är 200 MB. Ett steg för lite ger en tiondel av filen, ett steg för mycket tio gånger för stor plats.",
      "En mejlgräns på 25 MB är 0,025 GB. En film på 4 GB är 4 000 MB. Ett USB-minne på 64 GB rymmer 64 000 MB i decimal räkning, innan filsystemet tar sitt.",
      "Behåll hela megabyten. Avrunda inte 2 500 till 3 000. Gibibyte är 1 024 MiB och ska inte gångras med 1 000 om källan sa GiB.",
      "Kontroller: 1 GB = 1 000 MB, 8 GB = 8 000 MB och 0,5 GB = 500 MB."
    ],
    [
      { q: "Hur många MB är 1,5 GB?", a: "1 500 MB. En och en halv gånger tusen." },
      { q: "Varför räcker inte ett 64 GB-minne till 64 GB filer?", a: "Filsystem, blockstorlek och att datorn kan visa GiB. Omvandlingen själv är exakt 64 000 MB." },
      { q: "Är GB och GiB utbytbara?", a: "Nej. 1 GiB är cirka 1,074 GB. Sidan stannar vid den decimala gigabyten." },
      { q: "Passar talet för nedladdningshastighet?", a: "Bara om hastigheten också är i byte. Megabit per sekund är en annan enhet." }
    ]
  ),
  "en:GB:MB": piece(
    "Gigabytes to megabytes is what you need when a limit is in GB but the file is reported in MB.",
    [
      "Multiply by 1,000. 1 GB is 1,000 MB. 2.5 GB is 2,500 MB. 0.2 GB is 200 MB. One step too few is a tenth of the file. One step too many is ten times too much space.",
      "A mail limit of 25 MB is 0.025 GB. A film of 4 GB is 4,000 MB. A 64 GB stick holds 64,000 MB in decimal counting, before the filesystem takes its share.",
      "Keep the whole megabyte. Do not round 2,500 up to 3,000. A gibibyte is 1,024 MiB and should not be multiplied by 1,000 if the source said GiB.",
      "Checks: 1 GB = 1,000 MB, 8 GB = 8,000 MB, and 0.5 GB = 500 MB."
    ],
    [
      { q: "How many MB are in 1.5 GB?", a: "1,500 MB. One and a half times a thousand." },
      { q: "Why will a 64 GB stick not hold 64 GB of files?", a: "The filesystem, the block size, and a computer that may display GiB. The conversion itself is exactly 64,000 MB." },
      { q: "Are GB and GiB interchangeable?", a: "No. 1 GiB is about 1.074 GB. This page stays with the decimal gigabyte." },
      { q: "Does the number work for a download speed?", a: "Only if the speed is also in bytes. Megabits per second is another unit." }
    ]
  ),
  "sv:kB:MB": piece(
    "Kilobyte till megabyte är tusen steg upp, för loggar, mejl och små paket.",
    [
      "1 MB är 1 000 kB på den här sidan. 1 kB är 1 000 byte. Kibibyte, KiB, är 1 024 byte och är inte samma sak. En textfil på några kilobyte märks knappt i megabyte.",
      "En bilaga på 2 400 kB är 2,4 MB. En gräns på 10 MB rymmer 10 000 kB. 500 kB är 0,5 MB. Flytta decimaltecknet tre steg.",
      "Avrunda till en decimal i MB för en bilaga. Behåll kilobyte när filen är under 100 kB, annars blir det 0,0 MB på en grov visning. Nätverkets kilobit är åtta gånger mindre som byte.",
      "Hållpunkter: 1 000 kB = 1 MB, 100 kB = 0,1 MB och 3 500 kB = 3,5 MB."
    ],
    [
      { q: "Är 1 MB 1 024 kB?", a: "Inte här. Decimal megabyte är 1 000 kilobyte. 1 024 är KiB till MiB." },
      { q: "Hur stor är en sida text?", a: "Ofta några tiotals kilobyte, långt under 0,1 MB. Bilder är det som fyller megabyten." },
      { q: "Ska jag räkna med 1 000 eller 1 024 för ett mejl?", a: "Mejlgränser är oftast decimala megabyte. Använd 1 000 om leverantören inte säger något annat." },
      { q: "Vad är skillnaden mot kbps?", a: "kbps är kilobit per sekund, en hastighet. kB är kilobyte, en storlek." }
    ]
  ),
  "en:kB:MB": piece(
    "Kilobytes to megabytes is a thousand steps up, for logs, mail and small packages.",
    [
      "1 MB is 1,000 kB on this page. 1 kB is 1,000 bytes. A kibibyte, KiB, is 1,024 bytes and is not the same thing. A text file of a few kilobytes barely shows up in megabytes.",
      "An attachment of 2,400 kB is 2.4 MB. A limit of 10 MB holds 10,000 kB. 500 kB is 0.5 MB. Move the decimal point three places.",
      "Round to one decimal megabyte for an attachment. Keep kilobytes when the file is under 100 kB, or a coarse display prints 0.0 MB. A network kilobit is eight times smaller as a byte.",
      "Checks: 1,000 kB = 1 MB, 100 kB = 0.1 MB, and 3,500 kB = 3.5 MB."
    ],
    [
      { q: "Is 1 MB 1,024 kB?", a: "Not here. A decimal megabyte is 1,000 kilobytes. 1,024 is KiB into MiB." },
      { q: "How big is a page of text?", a: "Often a few tens of kilobytes, well under 0.1 MB. Pictures are what fill a megabyte." },
      { q: "Should mail use 1,000 or 1,024?", a: "Mail limits are usually decimal megabytes. Use 1,000 unless the provider says otherwise." },
      { q: "What is the difference from kbps?", a: "kbps is kilobits per second, a speed. kB is kilobytes, a size." }
    ]
  ),
  "sv:MiB:MB": piece(
    "Mebibyte till megabyte översätter det binära minnesmåttet till det decimala som står på förpackningen.",
    [
      "En mebibyte är 1 024 × 1 024 byte, 1 048 576 byte. En megabyte är 1 000 000 byte. Därför är 1 MiB lika med 1,048576 MB. RAM-moduler och en del diskverktyg räknar i MiB men skriver MB.",
      "8 GiB minne är 8 192 MiB, vilket är 8 590 MB om någon envisas med decimala megabyte. Skillnaden är ungefär 4,9 procent. En fil på 100 MiB är 104,9 MB.",
      "Behåll tre decimaler om du jämför en liten fil med en gräns i MB. För en hel disk räcker en decimal. Byt inte MiB mot MB utan att säga vilken du menar, särskilt i ett avtal.",
      "Hållpunkter: 1 MiB = 1,049 MB, 512 MiB = 536,9 MB och 1 024 MiB = 1 073,7 MB, en gibibyte."
    ],
    [
      { q: "Varför är mebibyte större än megabyte?", a: "1 024 är större än 1 000, och det gäller två gånger, för både kilo- och megasteget." },
      { q: "Använder Windows MiB?", a: "Ofta i räkningen, sällan i namnet. En fil som Windows kallar MB kan vara en mebibyte." },
      { q: "Ska jag köpa disk efter MiB eller MB?", a: "Läs specen. Tillverkaren skriver nästan alltid decimala GB. Operativsystemet kan visa något mindre." },
      { q: "Är 1 024 MiB en GiB?", a: "Ja. Det är definitionen. I decimala megabyte är det cirka 1 074 MB." }
    ]
  ),
  "en:MiB:MB": piece(
    "Mebibytes to megabytes translates the binary memory measure into the decimal one printed on the box.",
    [
      "A mebibyte is 1,024 × 1,024 bytes, 1,048,576 bytes. A megabyte is 1,000,000 bytes. So 1 MiB equals 1.048576 MB. RAM and some disk tools count in MiB but print MB.",
      "8 GiB of memory is 8,192 MiB, which is 8,590 MB if someone insists on decimal megabytes. The gap is about 4.9 percent. A file of 100 MiB is 104.9 MB.",
      "Keep three decimal places if you are comparing a small file with a limit in MB. For a whole drive, one decimal is enough. Do not swap MiB and MB without saying which you mean, especially in a contract.",
      "Checks: 1 MiB = 1.049 MB, 512 MiB = 536.9 MB, and 1,024 MiB = 1,073.7 MB, one gibibyte."
    ],
    [
      { q: "Why is a mebibyte larger than a megabyte?", a: "1,024 is larger than 1,000, and that happens twice, at both the kilo and the mega step." },
      { q: "Does Windows use MiB?", a: "Often in the arithmetic, rarely in the name. A file Windows calls MB may be a mebibyte." },
      { q: "Should I buy a drive by MiB or MB?", a: "Read the spec. The maker almost always prints decimal GB. The operating system may show something smaller." },
      { q: "Is 1,024 MiB one GiB?", a: "Yes. That is the definition. In decimal megabytes it is about 1,074 MB." }
    ]
  ),
  "sv:Mbit:MB": piece(
    "Megabit till megabyte behövs när en hastighet i Mbit/s ska bli en filstorlek i MB, eller när en lina är specad i bit.",
    [
      "En byte är 8 bitar. En megabit är 1 000 000 bitar, alltså 125 000 byte, 0,125 MB. Åtta megabit är en megabyte. Förkortningen Mb betyder megabit. MB betyder megabyte. De blandas ihop i annonser.",
      "En lina på 100 Mbit/s kan i teorin flytta 12,5 MB varje sekund. På 8 sekunder är det 100 MB, om linan verkligen håller toppen och inget protokoll tar plats. En fil på 1 MB tar 8 Mbit att skicka.",
      "Räkna tiden separat. Sidan byter bara storlek, inte megabit per sekund till sekunder. Avrunda till en decimal i MB. För en faktura i trafik, behåll tre decimaler så att 0,125 inte blir 0,13 i varje rad.",
      "Hållpunkter: 8 Mbit = 1 MB, 100 Mbit = 12,5 MB och 1 Mbit = 0,125 MB."
    ],
    [
      { q: "Varför dela med 8?", a: "Därför att en byte är åtta bitar. Hastigheten i megabit blir åtta gånger större som tal än samma flöde i megabyte." },
      { q: "Är 100 Mbit/s samma som 100 MB/s?", a: "Nej. 100 Mbit/s är 12,5 MB/s. Hundra megabyte per sekund vore en mycket snabbare lina." },
      { q: "Ingår overhead i nätet?", a: "Nej. Verklig genomströmning är lägre. Sidan räknar bara om enheten." },
      { q: "Använder sidan 1 000 eller 1 024 för megabit?", a: "1 000 000 bitar, den decimala megabiten. Mebibit är en annan enhet." }
    ]
  ),
  "en:Mbit:MB": piece(
    "Megabits to megabytes is what you need when a speed in Mbit/s has to become a file size in MB, or a line is specified in bits.",
    [
      "A byte is 8 bits. A megabit is 1,000,000 bits, which is 125,000 bytes, 0.125 MB. Eight megabits is one megabyte. The abbreviation Mb means megabit. MB means megabyte. Adverts mix them up.",
      "A 100 Mbit/s line can in theory move 12.5 MB every second. In 8 seconds that is 100 MB, if the line really holds the peak and no protocol takes space. A 1 MB file takes 8 Mbit to send.",
      "Count the time separately. The page only changes the size, not megabits per second into seconds. Round to one decimal megabyte. For a traffic invoice, keep three decimal places so that 0.125 does not become 0.13 on every line.",
      "Checks: 8 Mbit = 1 MB, 100 Mbit = 12.5 MB, and 1 Mbit = 0.125 MB."
    ],
    [
      { q: "Why divide by 8?", a: "Because a byte is eight bits. A speed in megabits is an eight times larger number than the same flow in megabytes." },
      { q: "Is 100 Mbit/s the same as 100 MB/s?", a: "No. 100 Mbit/s is 12.5 MB/s. A hundred megabytes per second would be a much faster line." },
      { q: "Is network overhead included?", a: "No. Real throughput is lower. The page only changes the unit." },
      { q: "Does the page use 1,000 or 1,024 for a megabit?", a: "1,000,000 bits, the decimal megabit. A mebibit is a different unit." }
    ]
  ),
  "sv:GB:GiB": piece(
    "Gigabyte till gibibyte visar skillnaden mellan förpackningens miljarder och datorns potenser av 1 024.",
    [
      "En gigabyte är 1 000 000 000 byte. En gibibyte är 1 073 741 824 byte, 1 024 upphöjt till 3. Därför är 1 GB lika med 0,9313225746 GiB. En disk på 1 TB, tusen gigabyte, ser ut som ungefär 931 GiB i ett system som räknar binärt.",
      "512 GB lagring är 476,8 GiB. 256 GB är 238,4 GiB. Skillnaden växer med storleken men procenten är densamma, ungefär 6,9 procent mindre när du går från GB till GiB.",
      "Skriv enheten ut. Att kalla båda GB är det som skapar grälet vid köpet. Avrunda till en decimal i GiB för en kund och behåll mer om du jämför två specar.",
      "Hållpunkter: 1 GB ≈ 0,931 GiB, 128 GB ≈ 119,2 GiB och 1 000 GB ≈ 931,3 GiB."
    ],
    [
      { q: "Har disken krympt?", a: "Nej. Samma antal byte beskrivs med en större enhet. GiB är större än GB, så talet blir mindre." },
      { q: "Vilken enhet använder macOS och Windows?", a: "De har räknat olika genom åren och skriver ofta GB oavsett. Läs om siffran är byte delat med 1 000 eller 1 024." },
      { q: "Är RAM också drabbat?", a: "RAM säljs i gibibyte-steg, även när kartongen säger GB. 8 GB RAM är i praktiken 8 GiB." },
      { q: "Hur många byte ska jag jämföra?", a: "De råa byten. 500 000 000 000 byte är 500 GB och cirka 465,7 GiB." }
    ]
  ),
  "en:GB:GiB": piece(
    "Gigabytes to gibibytes shows the gap between the box's billions and the computer's powers of 1,024.",
    [
      "A gigabyte is 1,000,000,000 bytes. A gibibyte is 1,073,741,824 bytes, 1,024 cubed. So 1 GB equals 0.9313225746 GiB. A 1 TB drive, a thousand gigabytes, looks like about 931 GiB on a system that counts in binary.",
      "512 GB of storage is 476.8 GiB. 256 GB is 238.4 GiB. The gap grows with the size, but the percentage stays the same, about 6.9 percent smaller when you go from GB to GiB.",
      "Write the unit out. Calling both GB is what starts the argument at the till. Round to one decimal gibibyte for a customer and keep more if you are comparing two specs.",
      "Checks: 1 GB ≈ 0.931 GiB, 128 GB ≈ 119.2 GiB, and 1,000 GB ≈ 931.3 GiB."
    ],
    [
      { q: "Did the drive shrink?", a: "No. The same number of bytes is described with a larger unit. A GiB is bigger than a GB, so the figure gets smaller." },
      { q: "Which unit do macOS and Windows use?", a: "They have counted differently over the years and often print GB either way. Check whether the figure is bytes divided by 1,000 or by 1,024." },
      { q: "Does this hit RAM as well?", a: "RAM is sold in gibibyte steps even when the box says GB. 8 GB of RAM is in practice 8 GiB." },
      { q: "What should I compare?", a: "The raw bytes. 500,000,000,000 bytes is 500 GB and about 465.7 GiB." }
    ]
  ),
  "sv:TB:GB": piece(
    "Terabyte till gigabyte är tusen steg ned, för diskar och backup som anges i TB.",
    [
      "1 TB är 1 000 GB på den här sidan, decimala prefix. Det är inte 1 024 GB och inte 1 tebibyte. En tebibyte är 1 024 gibibyte och är större. Förpackningen på en extern disk säger nästan alltid TB i tusental.",
      "En disk på 2 TB rymmer 2 000 GB. 4 TB är 4 000 GB. 0,5 TB är 500 GB. Ett bibliotek på 12 TB är 12 000 GB, innan filsystem och backupkopior räknas bort.",
      "Avrunda till hela gigabyte. Tappa inte tre nollor: 1 TB är tusen gigabyte, inte en miljon. Om programmet visar TiB är talet ungefär 9 procent högre per steg.",
      "Hållpunkter: 1 TB = 1 000 GB, 8 TB = 8 000 GB och 1 GB = 0,001 TB."
    ],
    [
      { q: "Är 1 TB 1 024 GB?", a: "Inte i den decimala räkning sidan använder. 1 024 GiB är 1 TiB. Förpackningens TB är 1 000 GB." },
      { q: "Hur mycket försvinner vid formatering?", a: "Sidan vet det inte. Räkna med några procent till filsystemet, utöver skillnaden mellan TB och TiB." },
      { q: "Räcker 2 TB för film?", a: "2 000 GB. En timme komprimerad video kan vara några GB. Exakt antal beror på kvaliteten, inte på omvandlingen." },
      { q: "Ska backupen vara lika stor?", a: "Minst. En kopia tar samma antal gigabyte som originalet, plus platsen den står på." }
    ]
  ),
  "en:TB:GB": piece(
    "Terabytes to gigabytes is a thousand steps down, for drives and backups quoted in TB.",
    [
      "1 TB is 1,000 GB on this page, the decimal prefixes. It is not 1,024 GB and not one tebibyte. A tebibyte is 1,024 gibibytes and is larger. The box on an external drive almost always means TB in thousands.",
      "A 2 TB drive holds 2,000 GB. 4 TB is 4,000 GB. 0.5 TB is 500 GB. A library of 12 TB is 12,000 GB, before the filesystem and extra backup copies are removed.",
      "Round to the nearest gigabyte. Do not drop three zeros: 1 TB is a thousand gigabytes, not a million. If the software shows TiB, the figure is about 9 percent higher at that step.",
      "Checks: 1 TB = 1,000 GB, 8 TB = 8,000 GB, and 1 GB = 0.001 TB."
    ],
    [
      { q: "Is 1 TB 1,024 GB?", a: "Not in the decimal count this page uses. 1,024 GiB is 1 TiB. The TB on the box is 1,000 GB." },
      { q: "How much disappears in formatting?", a: "The page does not know. Allow a few percent for the filesystem, on top of the gap between TB and TiB." },
      { q: "Is 2 TB enough for video?", a: "2,000 GB. An hour of compressed video can be a few GB. The exact count depends on the quality, not on the conversion." },
      { q: "Should the backup be the same size?", a: "At least. A copy takes the same number of gigabytes as the original, plus the space it sits on." }
    ]
  )
};
