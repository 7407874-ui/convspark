# ConvSpark

Enhetsomvandlare som en statisk sajt: HTML, CSS och vanlig JavaScript. Ingen backend, inget konto och inga anrop till andra servrar. Just nu publiceras **svenska och engelska**. Översättningar för ytterligare 19 språk ligger redan i `src/`, men de byggs inte förrän de läggs till i listan över aktiva språk.

Förhandsvisning, när GitHub Pages är påslaget: <https://7407874-ui.github.io/convspark/>

Produktionsadress, när DNS pekar hit: <https://convspark.com/>

## Köra generatorn och testerna

Node 22 räcker. Inga paket behöver installeras.

```bash
node scripts/generate.mjs
node --test test/convert.test.mjs test/site.test.mjs
node scripts/browser-check.mjs
```

Generatorn skriver färdiga sidor i repots rot. GitHub Pages ska inte bygga något. `scripts/generate.mjs` läser `ACTIVE_LANGS` i `src/meta.mjs`.

## Lägga till språk, enhet eller omvandling

1. **Språk.** Översättningarna finns redan för 21 språk i `src/i18n-a.mjs`, `src/i18n-b.mjs` och `src/i18n-c.mjs`. Enhetsnamn och sluggar finns i `src/units-a.mjs`, `src/units-b.mjs` och `src/units-c.mjs`. Lägg språkkoden i `ACTIVE_LANGS` i `src/meta.mjs` (till exempel `"de"`) och kör generatorn igen. Språkväxlaren, hreflang och sitemap följer den listan.
2. **Enhet.** Lägg en post i rätt `src/units-*.mjs` med faktor mot SI-enheten, symbol, namn och slugg på alla förberedda språk. Temperatur använder `affine` (kelvin). Bränsleförbrukning som går åt andra hållet använder `reciprocal`. Lägg id:t i kategorins lista i `src/units.mjs`.
3. **Omvandlingssida.** Lägg ett par i `src/pairs.mjs`. `home: true` visar det på startsidan. Kör sedan generatorn.

Kända faktorer som testerna låser: 1 tum = 2,54 cm, 0 °C = 32 °F, 1 mile = 1,609344 km, 1 pund = 0,45359237 kg, 1 US gallon = 3,785411784 liter.

## Annonser senare

Annonsytorna är avstängda. Den enda flaggan finns i `assets/config.js`:

```js
window.CONVSPARK = { ADS_ENABLED: false };
```

Sätt den till `true` och kör generatorn igen, så att `?v=` på skripten byts (GitHub Pages cachar filer). Ytorna har fasta min-höjder: topp 50 px på mobil och 90 px på desktop, mitten 100 px (bara mobil), sidan 250 px (bara desktop) och botten 90 px. Etiketten är översatt (”Annons” / ”Ad”). Inga popup-annonser, inga helsidesannonser och inga klistrade lager.

Lägg inte in ett annonsnätverk förrän besökaren har sagt ja. Sidan exponerar `window.convsparkConsent`:

```html
<script src="assets/consent.js"></script>
<script>
  function loadAds() {
    if (!window.CONVSPARK || window.CONVSPARK.ADS_ENABLED !== true) return;
    if (!window.convsparkConsent.has("ads")) return;
    var slot = document.querySelector('[data-ad-frame="top"]');
    var script = document.createElement("script");
    script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXX";
    script.async = true;
    script.crossOrigin = "anonymous";
    document.head.appendChild(script);
  }
  loadAds();
  window.convsparkConsent.onChange(function (state) {
    if (state.ads) loadAds();
  });
</script>
```

Byt ut exemplet mot nätverkets riktiga kod och lägg själva annonsmärkningen inuti `[data-ad-frame="top"]`, `"mid"`, `"side"` och `"bottom"`. Ingenting av det ska in i repot förrän det är dags. Sidan sätter inga cookies idag.

## Domänen convspark.com

Gör inget av det här i det här repot. Det är inställningar hos Hostup, eller hos Cloudflare om du hellre använder dem, och i GitHub.

### CNAME-filen

`CNAME` med `convspark.com` är **inte** incheckad. Med den filen skickar GitHub Pages besökare från `https://7407874-ui.github.io/convspark/` till domänen. Innan DNS svarar slutar förhandsvisningen att fungera. Lägg till filen först när domänen pekar rätt:

1. Skapa en fil `CNAME` i repots rot med exakt innehållet `convspark.com`.
2. Committa och pusha till `main`.
3. I GitHub: Settings → Pages → Custom domain: `convspark.com`, och slå på **Enforce HTTPS** när certifikatet finns.

### Peka domänen från Hostup

Hos Hostup, DNS för `convspark.com`:

| Typ | Namn | Värde |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `7407874-ui.github.io` |

Ta bort andra A- eller AAAA-poster på roten som pekar någon annanstans. Vänta tills det slår igenom, lägg sedan till `CNAME`-filen och slå på Enforce HTTPS.

### Eller via Cloudflare

1. Skapa ett konto på Cloudflare och lägg till zonen `convspark.com`.
2. Byt namnservrarna hos Hostup till de två som Cloudflare visar.
3. I Cloudflare DNS, samma poster som ovan. Proxyn (orange moln) kan vara på.
4. SSL/TLS-läget ska vara **Full**.
5. Lägg sedan till `CNAME`-filen i repot och slå på Enforce HTTPS hos GitHub.

### GitHub Pages

Pages ska deploya från grenen **main** och mappen **/ (root)**. Om det inte redan är på:

1. Öppna repot på GitHub.
2. Settings → Pages.
3. Build and deployment → Source: **Deploy from a branch**.
4. Branch: **main**, folder: **/ (root)**.
5. Spara.

## Vad som finns

Startsida per språk med kategorier och vanliga omvandlingar. Varje kategori har en omvandlare, och varje vanligt par har en egen adress (`/sv/cm-till-tum/`, `/en/cm-to-inches/`). Sök, samtycke, integritetssida, annonsplatser, sitemap, hreflang och en 404-sida ingår. Valuta och tidszoner ingår inte.
