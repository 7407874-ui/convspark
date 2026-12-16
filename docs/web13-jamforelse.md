# WEB-13: jämförelse med andra omvandlare

Hämtat 16 december 2026 med curl, plus det som Googles svarsruta lyfter för "inches to cm" och "tum till cm". ConvSpark-sidan är den live-version som ligger på main (`en/inches-to-cm/`, 25 kB HTML, cirka 0,4 s). convertunits.com svarade 403 och är inte med.

Jämförda sidor: unitconverters.net (tum och Fahrenheit), rapidtables.com (tum och Fahrenheit), inchcalculator.com (tum och pund), metric-conversions.org (tum), omvandla.nu (start), samt de svenska träffarna raknare.nu, omvandlare.nu, etrender.se och rpc.nu.

Googles svar för båda sökningarna är formeln gånger 2,54 och meningen "1 tum = 2,54 cm", med ett räkneexempel. Den raden kommer från sidor som skriver faktorn före verktyget.

## Vad vi slår

- Varje svensk och engelsk omvandling har egen text, inte samma mall med en utbytt faktor. Gallon, cup och GB/GiB hålls isär när definitionerna skiljer sig.
- Omvandlarsidorna har redan FAQPage och BreadcrumbList. unitconverters.net och metric-conversions.org har inget JSON-LD alls.
- HTML för tum-sidan är 25 kB. inchcalculator.com är 148 kB och metric-conversions.org 87 kB.
- Räkningen sker i webbläsaren. Inget konto, inget anrop som kan svara olika nästa gång.
- Guiderna är långa och räknar med samma faktorer som verktyget, med tabell, exempel och vanliga fel.
- Om, kontakt och integritet finns, och integritetssidan saknar annonsskript.
- Flaggor har bredd och höjd. Stilarna är en enda stilmall, utan webbtypsnitt.
- hreflang och sitemap täcker de indexerade språken. Guiderna har egna adresser.
- unitconverters.net är lättare (16 kB) men stannar vid en definition och en tabell, utan frågor och utan källänk.
- Svensk mil, fluid ounce mot vikt-uns och metrisk hästkraft mot mekanisk står utskrivet. Det gör inte den korta svarsrutan.

## Vad vi saknar

- Direktsvaret "1 tum = 2,54 cm" står inte överst. Rubriken följs av en mening om användningen, sedan formuläret, och formeln kommer under verktyget. Svarsrutan och raknare.nu lägger faktorn först.
- Tabellen är ett urval, inte en lång referenstabell från 1 till 100 som rapidtables och raknare.nu har.
- Guiderna har brödsmulor men ingen FAQPage, och faktorn är inte märkt som ett svar överst.
- Inget synligt "senast uppdaterad", och Om-sidan citerar varken BIPM eller NIST. inchcalculator.com har Organization och Person i JSON-LD.
- Länken från omvandlaren till guiden ligger under frågorna, inte vid svaret.
- Samtyckesrutan är den första texten i HTML. En översikt som läser sidan uppifrån möter kakor före svaret.
- Bråktal och fot-plus-tum, som rapidtables och inchcalculator tar emot, finns inte. Det är en ny inmatning och läggs inte till här.
- Språkmenyn med 39 språk gör varje sida tyngre än unitconverters.net.
- Numrerade HowTo-steg, som Cuemath skriver för "multiplicera med 2,54", finns inte. En omvandling är en formel, inte en procedur med verktyg, så HowTo används inte.
- omvandla.nu är en länkkatalog, inte en räknare. Den egna texten där är kort. Det är inte ett hål i vår matte, men den svenska sökträffen förväntar sig faktorn på första raden.
