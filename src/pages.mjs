import { ES_PAGES } from "./pages-es.mjs";
import { ZH_PAGES } from "./pages-zh.mjs";
import { HI_PAGES } from "./pages-hi.mjs";
import { NO_PAGES } from "./pages-no.mjs";

/** Extra copy for the home, about and category pages. */
const PAGE_COPY_BASE = {
  "sv:home": [
    "ConvSpark räknar om enheter i webbläsaren. Skriv ett tal, välj från och till, och resultatet uppdateras medan du skriver. Ingenting av det du räknar skickas till en server.",
    "Korten nedan är de sexton områdena: längd, vikt, temperatur, volym, area, fart, tid, data, energi, tryck, effekt, vinkel, frekvens, bränsle, kraft och matlagning. Under korten ligger de omvandlingar som används oftast, till exempel centimeter mot tum och kilogram mot pund.",
    "Faktorerna är de internationella, inte avrundade tumregler. En tum är 2,54 cm och ett pund är 0,45359237 kg. Det du ser i rutan kan vara avrundat för att gå att läsa. Själva omvandlingen använder det exakta talet.",
    "Sökfältet tar både symbol och namn. cm till tum, kg pund och celsius hittar rätt sida. Ord som till och to ignoreras, så ordningen behöver inte vara exakt."
  ],
  "en:home": [
    "ConvSpark converts units in the browser. Type a number, choose from and to, and the result updates as you write. Nothing you calculate is sent to a server.",
    "The cards below are the sixteen areas: length, weight, temperature, volume, area, speed, time, data, energy, pressure, power, angle, frequency, fuel, force and cooking. Under the cards are the conversions people use most, such as centimetres to inches and kilograms to pounds.",
    "The factors are the international ones, not rounded rules of thumb. An inch is 2.54 cm and a pound is 0.45359237 kg. The digits on screen may be rounded so they can be read. The conversion itself uses the exact figure.",
    "The search box takes both the symbol and the name. cm to inches, kg pounds and celsius find the right page. Words such as to are ignored, so the order does not have to be exact."
  ],
  "sv:about": [
    "ConvSpark är en enhetsomvandlare utan konto och utan installation. Sidorna är vanliga HTML-filer. Räkningen sker i din webbläsare med fasta faktorer, inte med ett anrop till en tjänst som kan svara olika från gång till gång.",
    "Längd, massa och volym använder definierade samband. En tum är exakt 2,54 cm, en fot är 0,3048 m och en engelsk mil är 1,609344 km. Ett avoirdupois-pund är 0,45359237 kg. En amerikansk gallon är 3,785411784 liter och en brittisk gallon är 4,54609 liter. Temperatur följer de vanliga skalorna: Fahrenheit har 32 vid fryspunkten och 212 vid kokpunkten, kelvin ligger 273,15 över Celsius.",
    "Data har två räknesätt. kB, MB och GB på den här sajten är potenser av 1 000. KiB, MiB och GiB är potenser av 1 024. Metrisk hästkraft är 735,49875 watt. Mekanisk hästkraft är 745,6998715822702 watt. Ett år, där det används, är 365,25 dygn. Bränsle är omvänt: högre mpg är lägre liter per 100 km.",
    "Sajten omvandlar inte valuta, tidszoner eller skattesatser. Den skiljer på massa och kraft, på fluid ounce och vikt-uns, och på amerikansk och brittisk gallon när enheterna faktiskt skiljer sig. Avrundningen på skärmen är till för läsning. Om du ska såga, dosera eller deklarera, behåll fler siffror än det första talet som syns.",
    "SI-enheterna följer SI-broschyren som BIPM ger ut. Tum, pund och acre följer yard- och pundöverenskommelsen från 1959, samma omräkningar som NIST SP 811 tar upp. När två definitioner finns, som gallon och cup, är de egna enheter.",
    "Svenska och engelska sidor gicks igenom 16 december 2026. Datumet står på omvandlarna och guiderna. Räkningen ändras inte mellan besök: samma faktor, i webbläsaren.",
    "Vad som sparas lokalt, och när analys får laddas, står på sidan Integritet. Adressen till sajten står på sidan Kontakt."
  ],
  "en:about": [
    "ConvSpark is a unit converter without an account and without anything to install. The pages are ordinary HTML. The arithmetic runs in your browser from fixed factors, not from a call to a service that might answer differently next time.",
    "Length, mass and volume use defined relationships. An inch is exactly 2.54 cm, a foot is 0.3048 m and a statute mile is 1.609344 km. An avoirdupois pound is 0.45359237 kg. A US gallon is 3.785411784 litres and an imperial gallon is 4.54609 litres. Temperature follows the usual scales: Fahrenheit has 32 at freezing and 212 at boiling, and kelvin sits 273.15 above Celsius.",
    "Data has two counting systems. kB, MB and GB on this site are powers of 1,000. KiB, MiB and GiB are powers of 1,024. Metric horsepower is 735.49875 watts. Mechanical horsepower is 745.6998715822702 watts. A year, where it is used, is 365.25 days. Fuel runs backwards: a higher mpg is a lower litres per 100 km.",
    "The site does not convert currency, time zones or tax rates. It keeps mass apart from force, fluid ounces apart from weight ounces, and the US gallon apart from the imperial gallon where the units really differ. The rounding on screen is there so the number can be read. If you are cutting, dosing or filing a figure, keep more digits than the first one you see.",
    "SI units follow the SI Brochure published by the BIPM. The inch, the pound and the acre follow the 1959 international yard and pound agreement, the conversions NIST SP 811 tabulates. Where two definitions exist, such as the gallon and the cup, each one is its own unit.",
    "The Swedish and English pages were reviewed on 16 December 2026. That date is printed on the converters and the guides. The arithmetic does not change between visits: the same factor, in the browser.",
    "What is stored locally, and when analytics may load, is on the Privacy page. The address for the site is on the Contact page."
  ],
  "sv:length": [
    "Längd på den här sidan går från nanometer till sjömil. De flesta vardagsfrågor ligger mellan millimeter och engelsk mil. En tum är exakt 25,4 mm, en fot är 0,3048 m och en yard är 0,9144 m. Den engelska milen är 1,609344 km. Sjömilen är 1,852 km och är inte en landsvägsmil.",
    "Mät i den enhet ritningen använder och omvandla en gång på slutet. Att byta varje sida till en annan enhet och avrunda däremellan ger fel area eller fel passform. Skärmtum är diagonalen, inte bredden. Svensk mil, 10 km, ingår inte. När sidan säger mil är det den engelska.",
    "Verktyget ovanför räknar med de exakta faktorerna. Tabellen under visar några vanliga värden. Vill du veta var en enhet används, öppna den enskilda omvandlingen. Där står också vad som är lätt att blanda ihop."
  ],
  "en:length": [
    "Length on this page runs from nanometres to nautical miles. Most everyday questions sit between millimetres and statute miles. An inch is exactly 25.4 mm, a foot is 0.3048 m and a yard is 0.9144 m. The statute mile is 1.609344 km. The nautical mile is 1.852 km and is not a road mile.",
    "Measure in the unit the drawing uses and convert once at the end. Changing every side into another unit and rounding in between produces the wrong area or a poor fit. A screen inch is the diagonal, not the width. A Scandinavian mil, 10 km, is not included. When the page says mile it means the statute mile.",
    "The tool above uses the exact factors. The table below shows a few common values. If you want to know where a unit is used, open the individual conversion. That page also says what is easy to mix up."
  ],
  "sv:mass": [
    "Vikt här är massa: gram, kilogram, ton, pund och uns. Ett avoirdupois-pund är 0,45359237 kg. Ett uns är en sextondels pund, 28,3495 gram. Det är inte fluid ounce och inte troy-uns för guld.",
    "Stone är 14 pund och används för kroppsvikt i Storbritannien. Tonnet på sajten är det metriska, 1 000 kg, inte short ton på 2 000 pund. En våg i köket visar ofta gram. En våg i USA visar ounce eller pound. Byt enhet efter att du vägt, inte genom att gissa 30 gram per uns.",
    "För doser under ett gram, stanna i milligram. För en person, ett decimaltecken i kilo räcker. För frakt, använd hela pundfaktorn och avrunda sist."
  ],
  "en:mass": [
    "Weight here is mass: grams, kilograms, tonnes, pounds and ounces. An avoirdupois pound is 0.45359237 kg. An ounce is one sixteenth of a pound, 28.3495 grams. It is not a fluid ounce and not the troy ounce used for gold.",
    "A stone is 14 pounds and is used for body weight in Britain. The tonne on the site is the metric one, 1,000 kg, not the short ton of 2,000 pounds. A kitchen scale often shows grams. A US scale shows ounces or pounds. Change the unit after you have weighed, not by guessing 30 grams to the ounce.",
    "For doses under a gram, stay in milligrams. For a person, one decimal kilogram is enough. For freight, use the full pound factor and round at the end."
  ],
  "sv:temperature": [
    "Temperatur har tre skalor som inte bara är prefix. Celsius sätter 0 vid vattnets fryspunkt och 100 vid kokpunkten. Fahrenheit sätter 32 och 212 på samma punkter. Kelvin har samma steg som Celsius men noll vid den absoluta nollpunkten, 273,15 under noll grader Celsius.",
    "Att gångra Celsius med två är en minnesregel, inte formeln. 20 °C är 68 °F, inte 70. Glömmer du att dra bort 32 åt andra hållet hamnar febern fel. För väder räcker heltal. För en ugn, närmaste fem grader. För ett laboratorium, behåll tiondelen.",
    "Verktyget räknar om det tal du skriver. Det vet inte om termometern satt i solen eller i skuggan. Enheten är inte en mätning."
  ],
  "en:temperature": [
    "Temperature has three scales that are not just prefixes. Celsius puts 0 at the freezing point of water and 100 at boiling. Fahrenheit puts 32 and 212 on the same points. Kelvin has the same step as Celsius but zero at absolute zero, 273.15 below zero Celsius.",
    "Doubling Celsius is a memory trick, not the formula. 20 °C is 68 °F, not 70. If you forget to subtract 32 in the other direction, a fever lands in the wrong place. For weather, whole numbers are enough. For an oven, the nearest five degrees. For a lab, keep the tenth.",
    "The tool converts the number you type. It does not know whether the thermometer sat in the sun or in the shade. The unit is not a measurement."
  ],
  "sv:volume": [
    "Volym här är liter, milliliter, gallon, fluid ounce och kubik. En liter är en kubikdecimeter. En kubikmeter är 1 000 liter. Den amerikanska gallonen är 3,785411784 liter. Den brittiska är 4,54609 liter. De får inte bytas mot varandra bara för att båda heter gallon.",
    "Fluid ounce är volym. Uns utan fl är vikt. En US fluid ounce är 29,57 ml. En cup i USA är 237 ml. En metric cup är 250 ml. Receptet måste säga vilket. Matolja och vatten har samma volym vid samma streck och olika vikt.",
    "För en dos, behåll millilitern. För en tank, en decimal i liter räcker. För en pool i kubikmeter, tre steg till liter är exakt."
  ],
  "en:volume": [
    "Volume here is litres, millilitres, gallons, fluid ounces and cubes. A litre is a cubic decimetre. A cubic metre is 1,000 litres. The US gallon is 3.785411784 litres. The imperial gallon is 4.54609 litres. They must not be swapped just because both are called a gallon.",
    "A fluid ounce is volume. An ounce without fl is weight. A US fluid ounce is 29.57 ml. A US cup is 237 ml. A metric cup is 250 ml. The recipe has to say which. Cooking oil and water have the same volume at the same line and a different weight.",
    "For a dose, keep the millilitre. For a tank, one decimal litre is enough. For a pool in cubic metres, three steps to litres is exact."
  ],
  "sv:area": [
    "Area är yta, inte längd. En kvadratmeter är en ruta med metersidor. En kvadratfot är mycket mindre, cirka 0,0929 m², så det går ungefär 10,76 kvadratfot på en kvadratmeter. Gångra färdig area, eller omvandla båda sidor utan att avrunda emellan.",
    "Hektar är 10 000 m². Ett acre är 4 046,86 m², ungefär 0,405 hektar. Det är inte ett svenskt tunnland. Kvadratmil på sajten är den engelska square mile, cirka 2,59 km², inte en ruta med sidan en svensk mil.",
    "Golv, åker och karta vill ha olika avrundning. Ett rum tål en decimal. En fastighetsaffär vill ha fler siffror. Spill för golv lägger du på efter omvandlingen."
  ],
  "en:area": [
    "Area is surface, not length. A square metre is a square with metre sides. A square foot is much smaller, about 0.0929 m², so there are about 10.76 square feet in a square metre. Convert a finished area, or convert both sides without rounding in between.",
    "A hectare is 10,000 m². An acre is 4,046.86 m², about 0.405 hectares. It is not an old Scandinavian tunnland. The square mile on the site is the statute square mile, about 2.59 km², not a square ten kilometres on a side.",
    "Floors, fields and maps want different rounding. A room can live with one decimal. A property sale wants more digits. Waste for flooring is added after the conversion."
  ],
  "sv:speed": [
    "Fart är sträcka per tid. En meter per sekund är exakt 3,6 km/h. En mile i timmen är 1,609344 km/h. En knop är en sjömil i timmen, 1,852 km/h. De tre är inte utbytbara bara för att alla låter som hastighet.",
    "100 km/h är 62,1 mph, inte 60. 30 mph är 48,3 km/h, nära en 50-skylt men inte samma gräns. Instrumentet i bilen visar ofta lite högt. Omvandlingen är exakt. Mätaren är det inte.",
    "Sidan ger inte stoppsträcka och inte förbrukning. Tid och friktion saknas för det första. Liter per mil är en annan skala."
  ],
  "en:speed": [
    "Speed is distance per time. One metre per second is exactly 3.6 km/h. One mile per hour is 1.609344 km/h. A knot is one nautical mile per hour, 1.852 km/h. The three are not interchangeable just because they all sound like speed.",
    "100 km/h is 62.1 mph, not 60. 30 mph is 48.3 km/h, close to a 50 sign but not the same limit. A car's speedometer often reads a little high. The conversion is exact. The gauge is not.",
    "The page does not give a stopping distance or fuel use. Time and friction are missing for the first. Litres per distance is another scale."
  ],
  "sv:time": [
    "Tid här är varaktighet: sekunder, minuter, timmar, dygn och veckor. En timme är 60 minuter. En minut är 60 sekunder. Ett dygn i omvandlingen är 24 timmar, även den kalenderdag då klockan ställs om. En vecka är sju dygn, inte en månad.",
    "Decimaler är inte klockslag. 1,5 timmar är 90 minuter, inte en timme och femtio minuter. 3,20 minuter är tre minuter och tolv sekunder, inte 3:20. Den skillnaden är den vanligaste fällan.",
    "Tidszoner och sommartid ingår inte. Sidan säger hur långt ett intervall är, inte vad klockan visar i en annan stad."
  ],
  "en:time": [
    "Time here is duration: seconds, minutes, hours, days and weeks. An hour is 60 minutes. A minute is 60 seconds. A day in the conversion is 24 hours, even on the calendar date when the clocks change. A week is seven days, not a month.",
    "Decimals are not clock times. 1.5 hours is 90 minutes, not one hour and fifty minutes. 3.20 minutes is three minutes and twelve seconds, not 3:20. That mix-up is the most common trap.",
    "Time zones and daylight saving are not included. The page says how long an interval is, not what a clock reads in another city."
  ],
  "sv:data": [
    "Data har två system sida vid sida. kB, MB, GB och TB på sajten är steg om 1 000. KiB, MiB och GiB är steg om 1 024. En förpackning som säger 1 TB menar nästan alltid 1 000 GB. En dator som visar GiB får samma disk att se mindre ut.",
    "Megabit är inte megabyte. En byte är 8 bitar, så 100 Mbit/s är 12,5 MB/s om linan verkligen håller det. Filstorlek och hastighet är olika frågor. Sidan byter enhet på en mängd, den räknar inte hur lång tid en nedladdning tar om du inte själv tar med sekunderna.",
    "Skriv enheten ut när du jämför ett avtal med en skärm. MB och Mb skiljer en faktor åtta. GB och GiB skiljer ungefär sju procent."
  ],
  "en:data": [
    "Data has two systems side by side. kB, MB, GB and TB on the site are steps of 1,000. KiB, MiB and GiB are steps of 1,024. A box that says 1 TB almost always means 1,000 GB. A computer that shows GiB makes the same drive look smaller.",
    "A megabit is not a megabyte. A byte is 8 bits, so 100 Mbit/s is 12.5 MB/s if the line really holds that. File size and speed are different questions. The page changes the unit of an amount. It does not time a download unless you include the seconds yourself.",
    "Write the unit out when you compare a contract with a screen. MB and Mb differ by a factor of eight. GB and GiB differ by about seven percent."
  ],
  "sv:energy": [
    "Energi är mängd. Effekt är hur fort den går åt. En kilowattimme är 3,6 megajoule, exakt, eftersom en kilowatt i 3 600 sekunder är 3,6 miljoner joule. Kalorin på sidan är den lilla, 4,184 joule. Matpaketets kalorier är nästan alltid kilokalorier.",
    "BTU är ungefär 1 055 joule. BTU per timme är effekt och hör hemma under effekt, inte som en energihög. Wattimme är en tusendel av en kilowattimme, 3,6 kilojoule. Amperetimmar blir energi först när spänningen är med.",
    "Verkningsgrad ingår inte. 1 kWh in i en motor är inte 1 kWh arbete ut. Sidan byter enhet på den energi du redan har."
  ],
  "en:energy": [
    "Energy is an amount. Power is how fast it is used. A kilowatt-hour is exactly 3.6 megajoules, because a kilowatt for 3,600 seconds is 3.6 million joules. The calorie on the page is the small one, 4.184 joules. Calories on a food packet are almost always kilocalories.",
    "A BTU is about 1,055 joules. BTU per hour is power and belongs under power, not as a pile of energy. A watt-hour is a thousandth of a kilowatt-hour, 3.6 kilojoules. Ampere-hours become energy only when the voltage is included.",
    "Efficiency is not included. 1 kWh into a motor is not 1 kWh of work out. The page changes the unit of the energy you already have."
  ],
  "sv:pressure": [
    "Tryck är kraft per yta. En bar är 100 000 pascal, 100 kilopascal, och ungefär 14,50 psi. En standardatmosfär är 1,01325 bar, nära en bar men inte samma tal. Millimeter kvicksilver används för blodtryck: 120 mmHg är 16,0 kPa.",
    "En mätare kan visa absolut tryck eller övertryck. Sidan byter enhet på det tal du skriver. Den lägger inte till eller drar ifrån atmosfären. Om däcket säger 2,5 bar och dekalen säger psi, mät kallt om tillverkaren ber om det. Varm luft ger högre visning.",
    "Psi är inte pund. Pascals lilla storlek gör den opraktisk över en bar och tydlig i en ventilationskanal. Välj den enhet specen använder."
  ],
  "en:pressure": [
    "Pressure is force per area. One bar is 100,000 pascals, 100 kilopascals, and about 14.50 psi. One standard atmosphere is 1.01325 bar, close to a bar but not the same number. Millimetres of mercury are used for blood pressure: 120 mmHg is 16.0 kPa.",
    "A gauge can show absolute pressure or pressure above the atmosphere. The page changes the unit of the number you type. It does not add or subtract the atmosphere. If the tyre says 2.5 bar and the sticker says psi, measure cold when the maker asks. Warm air reads higher.",
    "Psi is not pounds. The pascal's small size makes it awkward above a bar and clear in a ventilation duct. Use the unit the spec uses."
  ],
  "sv:power": [
    "Effekt är energi per tid. Tusen watt är en kilowatt. Metrisk hästkraft är 735,49875 watt. Mekanisk horsepower är 745,7 watt. En annons som säger 100 hk och en som säger 100 hp är inte samma motor om orden används noga.",
    "BTU per timme är också effekt. 1 000 BTU/h är 293 watt. En luftkonditionering märkt i BTU/h anger ofta kyleffekt, inte vad den drar ur väggen. Kilowattimme får du när du gångrar kilowatt med timmar. Det är energi och ligger under en annan kategori.",
    "Vridmoment i newtonmeter är inte effekt. Effekten beror på hur fort axeln snurrar. Sidan byter bara enhet på det effekt-tal du har."
  ],
  "en:power": [
    "Power is energy per time. A thousand watts is a kilowatt. Metric horsepower is 735.49875 watts. Mechanical horsepower is 745.7 watts. An advert that says 100 PS and one that says 100 hp are not the same engine if the words are used carefully.",
    "BTU per hour is power as well. 1,000 BTU/h is 293 watts. An air conditioner rated in BTU/h often states cooling power, not what it draws from the wall. Kilowatt-hours appear when you multiply kilowatts by hours. That is energy and lives in another category.",
    "Torque in newton-metres is not power. The power depends on how fast the shaft turns. The page only changes the unit of the power figure you have."
  ],
  "sv:angle": [
    "Vinkel kan delas på flera sätt. Ett varv är 360 grader, 2π radianer eller 400 gon. En grad är π/180 radianer. Ett gon är 0,9 grader, och 100 gon är en rät vinkel.",
    "Matematik och programmering vill ofta ha radianer. En kompass vill ha grader. Ett mätinstrument i Sverige visar ofta gon. Ställ kalkylatorn i rätt läge innan du tar sinus. Sidan byter enhet. Den räknar inte ut sidan i en triangel.",
    "För en skoluppgift, lämna π i svaret om det är π/2 eller π. För en karta, en decimal i grader räcker. 400 gon är ett varv, inte 400 grader."
  ],
  "en:angle": [
    "An angle can be split in several ways. A full turn is 360 degrees, 2π radians or 400 gradians. One degree is π/180 radians. One gradian is 0.9 degrees, and 100 gradians is a right angle.",
    "Mathematics and software often want radians. A compass wants degrees. A survey instrument in some countries shows gradians. Put the calculator in the right mode before you take a sine. The page changes the unit. It does not solve a triangle.",
    "For a school problem, leave π in the answer if it is π/2 or π. For a map, one decimal degree is enough. 400 gradians is a full turn, not 400 degrees."
  ],
  "sv:frequency": [
    "Frekvens är hur ofta något upprepas per sekund. Hertz är en gång per sekund. Kilohertz är tusen, megahertz är en miljon. Varv per minut är inte hertz förrän du delar med 60. 3 000 rpm är 50 Hz.",
    "Nätet i Sverige är 50 Hz, 0,05 kHz. Ettstrukna a är 440 Hz. FM-radio anges i megahertz. En megabit är data, inte en svängning. Blanda inte MHz med MB.",
    "En oktav är en fördubbling, inte ett prefix. Sidan byter enhet. Den stämmer inte instrumentet och den räknar inte våglängd. För våglängd behövs ljushastigheten eller ljudhastigheten, och de är olika."
  ],
  "en:frequency": [
    "Frequency is how often something repeats per second. A hertz is once per second. A kilohertz is a thousand, a megahertz is a million. Revolutions per minute are not hertz until you divide by 60. 3,000 rpm is 50 Hz.",
    "Mains in much of the world is 50 Hz, 0.05 kHz. Concert A is 440 Hz. FM radio is given in megahertz. A megabit is data, not a cycle. Do not mix MHz with MB.",
    "An octave is a doubling, not a prefix. The page changes the unit. It does not tune an instrument and it does not compute a wavelength. Wavelength needs the speed of light or of sound, and those are different."
  ],
  "sv:fuel": [
    "Bränsleförbrukning är omvänd. Liter per 100 km sjunker när bilen blir snålare. Miles per gallon stiger. Därför kan du inte gångra med ett fast tal och behålla riktningen. 6 L/100 km är 39,2 amerikanska mpg och 47,1 brittiska mpg.",
    "Skillnaden kommer av gallonen. Den amerikanska rymmer 3,785 liter, den brittiska 4,546. Samma bil får ett högre mpg-tal i Storbritannien. Km/l är en tredje skala: 20 km/l är 5 L/100 km, via 100 delat med km/l.",
    "Siffran gäller den körning du mätte. Stad, landsväg och motlut är olika. Elbilar i miles per kWh ingår inte. Sidan jämför volym bränsle med sträcka."
  ],
  "en:fuel": [
    "Fuel consumption runs backwards. Litres per 100 km fall as the car gets thriftier. Miles per gallon rise. You cannot multiply by a fixed number and keep the direction. 6 L/100 km is 39.2 US mpg and 47.1 imperial mpg.",
    "The gap comes from the gallon. The US gallon holds 3.785 litres, the imperial gallon 4.546. The same car gets a higher mpg figure in Britain. Km/l is a third scale: 20 km/l is 5 L/100 km, through 100 divided by km/l.",
    "The figure is the driving you measured. City, highway and hills differ. Electric cars in miles per kWh are not included. The page compares a volume of fuel with a distance."
  ],
  "sv:force": [
    "Kraft är inte massa. En newton accelererar ett kilogram med en meter per sekundkvadrat. Tyngden av ett kilo på jorden är 9,80665 newton, ett kilogram-kraft. Ett pundkraft är 4,44822 newton. Ett kilonewton är 1 000 newton.",
    "En våg visar massa i kilogram. En lina känner kraft. 100 kg på en gammal spec är ofta 100 kgf, cirka 981 N, inte 100 newton. På månen är massan densamma och tyngden mindre. Newton följer den verkliga kraften.",
    "Moment är kraft gånger hävarm. Tryck är kraft per yta. Sidan gör inget av det. Den byter enhet på en kraft du redan har."
  ],
  "en:force": [
    "Force is not mass. A newton accelerates one kilogram by one metre per second squared. The weight of a kilogram on earth is 9.80665 newtons, one kilogram-force. A pound-force is 4.44822 newtons. A kilonewton is 1,000 newtons.",
    "A scale shows mass in kilograms. A rope feels force. 100 kg on an old spec is often 100 kgf, about 981 N, not 100 newtons. On the moon the mass is the same and the weight is less. The newton follows the real force.",
    "Torque is force times a lever. Pressure is force per area. The page does neither. It changes the unit of a force you already have."
  ],
  "sv:cooking": [
    "Matlagning här är volym i köket: cup, matsked, tesked och fluid ounce. En amerikansk cup är 237 ml. En metric cup är 250 ml. En amerikansk matsked är 14,8 ml och en metrisch är 15 ml. En amerikansk tesked är 4,93 ml, en metrisch 5 ml.",
    "Receptet måste säga vilket land det kommer från. Tre cup socker fel cup är flera matskedar för mycket eller för lite. Mjöl ska helst vägas. Samma cup rymmer ungefär 120 gram vetemjöl och mer socker. Sidan ger milliliter, inte gram.",
    "Struken sked om inget annat står. Rågad sked är inte en definierad enhet. Fluid ounce är vätska. Uns ost är vikt och hör hemma under vikt, inte här."
  ],
  "en:cooking": [
    "Cooking here is volume in the kitchen: cups, tablespoons, teaspoons and fluid ounces. A US cup is 237 ml. A metric cup is 250 ml. A US tablespoon is 14.8 ml and a metric one is 15 ml. A US teaspoon is 4.93 ml, a metric one is 5 ml.",
    "The recipe has to say which country it comes from. Three cups of sugar in the wrong cup is several tablespoons too much or too little. Flour should preferably be weighed. The same cup holds about 120 grams of wheat flour and more sugar. The page gives millilitres, not grams.",
    "A level spoon unless the recipe says otherwise. A heaped spoon is not a defined unit. A fluid ounce is liquid. An ounce of cheese is weight and belongs under weight, not here."
  ]
};

export const PAGE_COPY = { ...PAGE_COPY_BASE, ...ES_PAGES, ...ZH_PAGES, ...HI_PAGES, ...NO_PAGES };
