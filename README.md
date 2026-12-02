# ConvSpark

Enhetsomvandlare som en statisk sajt: HTML, CSS och vanlig JavaScript. Ingen backend, inget konto och inga anrop till andra servrar. Sajten publicerar samma 39 språk som Tomato25, i samma ordning i språkväljaren. Engelska (en) använder USA-flaggan. Engelska (UK) är ett eget val med koden en-GB. Arabiska, urdu, persiska och västpunjabi (pnb) är höger-till-vänster.

Sajten publiceras på <https://convspark.com/>. GitHub Pages läser filen `CNAME` i roten. När den är aktiv skickas `https://7407874-ui.github.io/convspark/` vidare till domänen.

## Köra generatorn och testerna

Node 22 räcker. Inga paket behöver installeras.

```bash
node scripts/generate.mjs
node --test test/convert.test.mjs test/site.test.mjs
node scripts/browser-check.mjs
```

Generatorn skriver färdiga sidor i repots rot. GitHub Pages ska inte bygga något. `scripts/generate.mjs` läser `ACTIVE_LANGS` i `src/meta.mjs`.

## Lägga till språk, enhet eller omvandling

1. **Språk.** De 21 ursprungliga språken ligger i `src/i18n-a.mjs`, `src/i18n-b.mjs`, `src/i18n-c.mjs` och `src/units-*.mjs`. en-GB skapas från engelskan med brittisk stavning. Övriga språk ligger i `src/i18n-d.mjs`, `src/i18n-e.mjs`, `src/i18n-f.mjs` och `src/names-*.mjs`. Publicerade språk är `ACTIVE_LANGS` i `src/meta.mjs`, i Tomato25-ordning. Lägg en kod där och kör generatorn igen. Språkväljaren, hreflang och sitemap följer listan. `RTL_LANGS` sätter `dir="rtl"`.
2. **Enhet.** Lägg en post i rätt `src/units-*.mjs` med faktor mot SI-enheten, symbol, namn och slugg på alla förberedda språk. Temperatur använder `affine` (kelvin). Bränsleförbrukning som går åt andra hållet använder `reciprocal`. Lägg id:t i kategorins lista i `src/units.mjs`.
3. **Omvandlingssida.** Lägg ett par i `src/pairs.mjs`. `home: true` visar det på startsidan. Kör sedan generatorn.

Kända faktorer som testerna låser: 1 tum = 2,54 cm, 0 °C = 32 °F, 1 mile = 1,609344 km, 1 pund = 0,45359237 kg, 1 US gallon = 3,785411784 liter.

## Annonser senare

Annonsytorna är avstängda. Flaggan i `assets/config.js` ska vara `ADS_ENABLED: false` tills ett riktigt AdSense-utgivar-id finns. Det finns ingen `ads.txt` och ingen annonstagg i repot. Lägg inte in en platshållare.

Två ytor kan visas, båda i flödet, aldrig klistrade över innehållet: `mid` under omvandlaren och `bottom` efter frågorna. Integritetssidan har ingen yta. Etiketten är ”Annons” eller ”Ad”. Ytorna förblir dolda tills både flaggan är sann och besökaren har godkänt annonser i `window.convsparkConsent`.

När det riktiga id:t finns, i den här ordningen:

1. Skapa `ads.txt` i roten med en rad, där `pub-XXXX` byts mot det riktiga id:t: `google.com, pub-XXXX, DIRECT, f08c47fec0942fa0`
2. Ladda AdSense-skriptet bara efter `convsparkConsent.has("ads")`, och bara om flaggan är sann. Ingen Google-certifierad CMP-snippet ska läggas in förrän den koden har lämnats över.
3. Kör generatorn så att cache-nyckeln byts.

Gör inte steg 1 eller 2 med ett påhittat id.

## Cloudflare Workers

Repot är redan den färdiga statiska sajten. `wrangler.jsonc` pekar på roten och `.assetsignore` håller skript, källkod och GitHub-filer borta från uppladdningen. GitHub Pages läser samma filer tills DNS flyttas. `CNAME` med raden `convspark.com` ska ligga kvar så länge GitHub Pages fortfarande betjänar domänen. GitHub Pages ignorerar `_headers` och `_redirects`. Canonical-adresser pekar redan på `https://convspark.com` och ändras inte.

Workers static assets kan inte omdirigera på värdnamn. Raden `https://www.convspark.com/*` är därför borttagen. www till apex sätts som en omdirigering på custom domain när DNS byts, inte i `_redirects`.

### Projektet

Formuläret Create an app (Workers med static assets, Workers Builds) för `7407874-ui/convspark`:

1. Build command: lämna tomt.
2. Deploy command: `npx wrangler deploy`.
3. Preview command: `npx wrangler preview`.
4. Ingen output-katalog och ingen Worker-kod. `wrangler.jsonc` har `assets.directory` satt till `./`.
5. Vänta tills första deployen är grön. Öppna workers.dev-adressen och kontrollera en omvandling och `/sv/integritet/`. Gör ingen DNS-ändring före det.

### DNS, i den här ordningen

Zonen ligger redan på `jake.ns.cloudflare.com` och `ullis.ns.cloudflare.com`. Ändra bara posterna nedan, och gör det inte förrän workers.dev-adressen är kontrollerad. Apex ska fortsätta peka på GitHub tills www har verifierats.

1. I Worker-projektet: Custom domains → lägg till `www.convspark.com`. Lägg inte in domänen i `wrangler.jsonc`.
2. DNS → ändra bara www: byt CNAME `www` från `7407874-ui.github.io` till det mål Cloudflare visar för Workern. Sätt proxyn till orange moln (Proxied). Låt de fyra A-posterna på `@` (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) vara orörda, grått moln.
3. Vänta tills `https://www.convspark.com` visar Worker-deployen och certifikatet är aktivt. `https://convspark.com` ska under tiden fortfarande gå till GitHub Pages.
4. Lägg till custom domain `convspark.com` i samma Worker.
5. I ett svep: ta bort de fyra A-posterna på `@` och skapa den post Cloudflare anger för apex. Apex ska inte stå utan post.
6. Lägg en omdirigering i zonen, från `www.convspark.com` till `https://convspark.com`, status 301, med sökväg och query bevarade. `_redirects` gör inte det. Kontrollera båda värdnamnen. Först därefter kan GitHub Pages-domänen tas bort. Filen `CNAME` kan ligga kvar tills det är gjort.

## Domänen convspark.com

Domänen ligger redan på Cloudflares namnservrar `jake.ns.cloudflare.com` och `ullis.ns.cloudflare.com`. DNS ändras i Cloudflare, inte hos Hostup. Repot innehåller redan `CNAME` med raden `convspark.com`. Rör inte namnservrarna.

### DNS i Cloudflare

I Cloudflare → DNS → Records för `convspark.com`, med proxystatus **DNS only** (grått moln), inte proxat orange moln:

| Typ | Namn | Värde | Proxy |
| --- | --- | --- | --- |
| A | `@` | `185.199.108.153` | DNS only |
| A | `@` | `185.199.109.153` | DNS only |
| A | `@` | `185.199.110.153` | DNS only |
| A | `@` | `185.199.111.153` | DNS only |
| CNAME | `www` | `7407874-ui.github.io` | DNS only |

Ta bort andra A- eller AAAA-poster på `@` som pekar någon annanstans.

### GitHub Pages

Pages ska deploya från grenen **main** och mappen **/ (root)**. Custom domain är `convspark.com` (samma som `CNAME`).

När DNS svarar och GitHub har utfärdat certifikatet: Settings → Pages → slå på **Enforce HTTPS**.

## Vad som finns

Startsida per språk med kategorier och vanliga omvandlingar. Varje kategori har en omvandlare, och varje vanligt par har en egen adress (`/sv/cm-till-tum/`, `/en/cm-to-inches/`). Sök, samtycke, integritetssida, annonsplatser, sitemap, hreflang och en 404-sida ingår. Valuta och tidszoner ingår inte.
