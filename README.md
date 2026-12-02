# ConvSpark

Enhetsomvandlare som en statisk sajt: HTML, CSS och vanlig JavaScript. Ingen backend, inget konto och inga anrop till andra servrar. Sajten publicerar samma 39 språk som Tomato25, i samma ordning i språkväljaren. Engelska (en) använder USA-flaggan. Engelska (UK) är ett eget val med koden en-GB. Arabiska, urdu, persiska och västpunjabi (pnb) är höger-till-vänster.

Sajten publiceras på <https://convspark.com/> av Cloudflare Worker `convspark`, med custom domain. Det finns ingen GitHub Pages-publicering och ingen `CNAME`-fil.

## Köra generatorn och testerna

Node 22 räcker. Inga paket behöver installeras.

```bash
node scripts/generate.mjs
node --test test/convert.test.mjs test/site.test.mjs
node scripts/browser-check.mjs
```

Generatorn skriver färdiga sidor i repots rot. Workern bygger inget. `scripts/generate.mjs` läser `ACTIVE_LANGS` i `src/meta.mjs`.

## Lägga till språk, enhet eller omvandling

1. **Språk.** De 21 ursprungliga språken ligger i `src/i18n-a.mjs`, `src/i18n-b.mjs`, `src/i18n-c.mjs` och `src/units-*.mjs`. en-GB skapas från engelskan med brittisk stavning. Övriga språk ligger i `src/i18n-d.mjs`, `src/i18n-e.mjs`, `src/i18n-f.mjs` och `src/names-*.mjs`. Publicerade språk är `ACTIVE_LANGS` i `src/meta.mjs`, i Tomato25-ordning. Lägg en kod där och kör generatorn igen. Språkväljaren visar alla publicerade språk. `RTL_LANGS` sätter `dir="rtl"`.
   `INDEXED_LANGS` i samma fil är språken sökmotorer får indexera, nu `sv`, `en`, `es`, `zh` och `hi`. Övriga språk genereras som vanligt och länkas i väljaren, men får `noindex,follow` och utelämnas ur `sitemap.xml`. `robots.txt` förblir `Allow: /`. hreflang och `x-default` finns bara mellan de indexerade språken, och bara på deras sidor.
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

## Cloudflare Worker

Repot är den färdiga statiska sajten. Worker `convspark` serverar den på custom domain `convspark.com`. `wrangler.jsonc` har ingen Worker-kod och `assets.directory` satt till `./`. `.assetsignore` håller skript, källkod och tester borta från uppladdningen. Push till `main` deployar via Workers Builds.

Build command är tomt. Deploy command är `npx wrangler deploy`. Preview command är `npx wrangler preview`. Ingen output-katalog.

`_headers` sätter säkerhets- och cache-huvuden. `_redirects` kan inte omdirigera på värdnamn. `https://www.convspark.com` svarar 301 till `https://convspark.com` via custom domain, inte via en fil i repot. Canonical-adresser pekar på `https://convspark.com`. Domänen ligger på Cloudflares namnservrar. DNS ändras inte härifrån.

## Vad som finns

Startsida per språk med kategorier och vanliga omvandlingar. Varje kategori har en omvandlare, och varje vanligt par har en egen adress (`/sv/cm-till-tum/`, `/en/cm-to-inches/`). Sök, samtycke, integritetssida, annonsplatser, sitemap, hreflang och en 404-sida ingår. Valuta och tidszoner ingår inte.
