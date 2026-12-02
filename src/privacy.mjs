/** Full privacy policy for Swedish and English. Other languages link to the English page. */
export const PRIVACY_LANGS = ["sv", "en", "es"];

export const PRIVACY = {
  sv: {
    title: "Integritet",
    description: "Personuppgiftsansvarig är Fredrik Nilsson. Här står vad som sparas lokalt, när analys får laddas och vad som gäller när annonser aktiveras.",
    sections: [
      {
        h: "Personuppgiftsansvarig",
        paras: [
          "Personuppgiftsansvarig för convspark.com är Fredrik Nilsson. Kontakt är privacy@convspark.com. Det finns inget bolag och inget organisationsnummer kopplat till sidan."
        ]
      },
      {
        h: "Vad sidan gör",
        paras: [
          "ConvSpark omvandlar enheter i din webbläsare. Du skapar inget konto. Talen du skriver in skickas inte till en server hos oss, och vi har ingen egen databas med besökare."
        ]
      },
      {
        h: "Vad som sparas lokalt",
        paras: [
          "Sidan sätter inga egna kakor. Tre saker kan ligga i localStorage på din enhet:"
        ],
        list: [
          "convspark.langChoice, språket du har valt.",
          "convspark.theme, färgläget auto, ljust eller mörkt.",
          "convspark.consent, ditt val för nödvändig lagring, annonser och analys."
        ]
      },
      {
        h: "Analys",
        paras: [
          "Cloudflare Web Analytics kan mäta hur sidan används. Skriptet laddas bara efter att du har godkänt analys, och bara när adressen är convspark.com eller www.convspark.com. Det sätter ingen kaka och använder inte localStorage.",
          "Cloudflare beskriver att mätningen inte sparar din IP-adress som en identifierare. Det som kan ingå är sidvisning, hänvisande sida, ungefärligt land, webbläsare och typ av enhet. Google Analytics (GA4) används inte."
        ]
      },
      {
        h: "Annonser",
        paras: [
          "Annonser är avstängda. Inget annonsskript laddas, och ingen ads.txt publiceras.",
          "När annonser aktiveras kan Google AdSense och dess annonsteknikleverantörer visa annonser. Då används en Google-certifierad samtyckesplattform (CMP) enligt TCF och Google Consent Mode v2, så att annonstaggar bara får läsa och lagra uppgifter efter ett giltigt samtycke. Fram till dess händer inget av det."
        ]
      },
      {
        h: "Överföring utanför EU",
        paras: [
          "Cloudflare kan behandla analysuppgifter utanför EU/EES, bland annat i USA. När annonser aktiveras kan Google och dess annonsteknikleverantörer också behandla uppgifter utanför EU/EES. Leverantörerna beskriver själva vilka skyddsåtgärder de använder, till exempel EU:s standardavtalsklausuler."
        ]
      },
      {
        h: "Lagringstid",
        paras: [
          "Språk, tema och samtycke ligger kvar i din webbläsare tills du ändrar valet eller rensar webbplatsdata. Vi har ingen egen serverlogg över besökare. Hur länge Cloudflare behåller aggregerad statistik styrs av den tjänsten. När annonser aktiveras gäller Google och partnernas egna tider för de kakor de sätter efter samtycke."
        ]
      },
      {
        h: "Dina rättigheter",
        paras: [
          "Enligt dataskyddsförordningen kan du begära tillgång, rättelse, radering, begränsning och invändning, och i vissa fall dataportabilitet. Du kan när som helst ta tillbaka ett samtycke. Det påverkar inte behandling som redan har skett.",
          "Det finns inget konto, så de flesta uppgifterna finns bara i din webbläsare. Analysen är inte byggd för att peka ut en enskild person. Skriv till privacy@convspark.com om du vill utöva en rättighet. Du har rätt att klaga hos Integritetsskyddsmyndigheten (IMY), imy.se."
        ]
      },
      {
        h: "Ändra samtycke",
        paras: [
          "Länken Cookie-inställningar i sidfoten öppnar samma val igen. Där kan du stänga av eller slå på analys och, när annonser finns, annonser. Lagringen av själva valet är nödvändig och kan inte stängas av, annars går det inte att komma ihåg vad du har svarat."
        ]
      }
    ]
  },
  en: {
    title: "Privacy",
    description: "The controller is Fredrik Nilsson. This page explains local storage, when analytics may load, and what applies when ads are switched on.",
    sections: [
      {
        h: "Controller",
        paras: [
          "The controller for convspark.com is Fredrik Nilsson. Contact privacy@convspark.com. There is no company and no organisation number behind the site."
        ]
      },
      {
        h: "What the site does",
        paras: [
          "ConvSpark converts units in your browser. You do not create an account. The numbers you type are not sent to a server of ours, and we do not keep a database of visitors."
        ]
      },
      {
        h: "What is stored locally",
        paras: [
          "The site sets no cookies of its own. Three things may sit in localStorage on your device:"
        ],
        list: [
          "convspark.langChoice, the language you picked.",
          "convspark.theme, the colour mode auto, light or dark.",
          "convspark.consent, your choice for necessary storage, ads and analytics."
        ]
      },
      {
        h: "Analytics",
        paras: [
          "Cloudflare Web Analytics can measure how the site is used. The script loads only after you allow analytics, and only when the address is convspark.com or www.convspark.com. It sets no cookie and does not use localStorage.",
          "Cloudflare states that the measurement does not store your IP address as an identifier. A page view can include the page, the referring page, an approximate country, the browser and the device type. Google Analytics (GA4) is not used."
        ]
      },
      {
        h: "Advertising",
        paras: [
          "Ads are off. No ad script is loaded, and no ads.txt is published.",
          "When ads are switched on, Google AdSense and its ad technology vendors may show ads. A Google-certified consent management platform (CMP) under the TCF and Google Consent Mode v2 will then be used, so ad tags may read and store information only after valid consent. Until then, none of that happens."
        ]
      },
      {
        h: "Transfers outside the EU",
        paras: [
          "Cloudflare may process analytics information outside the EU/EEA, including in the United States. When ads are switched on, Google and its ad technology vendors may also process information outside the EU/EEA. Those providers describe the safeguards they use, such as the EU standard contractual clauses."
        ]
      },
      {
        h: "Retention",
        paras: [
          "Language, theme and consent stay in your browser until you change the choice or clear site data. We do not keep our own server log of visitors. How long Cloudflare keeps aggregated statistics is set by that service. When ads are switched on, Google and its partners set their own periods for cookies they place after consent."
        ]
      },
      {
        h: "Your rights",
        paras: [
          "Under the GDPR you can ask for access, correction, erasure, restriction and objection, and in some cases portability. You can withdraw consent at any time. Withdrawal does not undo processing that has already happened.",
          "There is no account, so most of the information is only in your browser. Analytics is not built to single out a person. Write to privacy@convspark.com to use a right. You may lodge a complaint with the Swedish Authority for Privacy Protection (IMY) at imy.se."
        ]
      },
      {
        h: "Change your consent",
        paras: [
          "The Cookie settings link in the footer opens the same choices again. There you can turn analytics off or on and, when ads exist, ads. Storing the choice itself is necessary and cannot be switched off, because otherwise the site cannot remember what you answered."
        ]
      }
    ]
  },
  es: {
    title: "Privacidad",
    description: "El responsable es Fredrik Nilsson. Esta página explica qué se guarda en el navegador, cuándo puede cargarse el análisis y qué pasa cuando se activen los anuncios.",
    sections: [
      {
        h: "Responsable",
        paras: [
          "El responsable del tratamiento de convspark.com es Fredrik Nilsson. El contacto es privacy@convspark.com. No hay una sociedad ni un número de organización detrás del sitio."
        ]
      },
      {
        h: "Qué hace el sitio",
        paras: [
          "ConvSpark convierte unidades en tu navegador. No creas una cuenta. Los números que escribes no se envían a un servidor nuestro, y no guardamos una base de datos de visitantes."
        ]
      },
      {
        h: "Qué se guarda en el dispositivo",
        paras: [
          "El sitio no instala cookies propias. En localStorage de tu navegador pueden quedar tres cosas:"
        ],
        list: [
          "convspark.langChoice, el idioma que elegiste.",
          "convspark.theme, el modo de color automático, claro u oscuro.",
          "convspark.consent, tu elección sobre el almacenamiento necesario, los anuncios y el análisis."
        ]
      },
      {
        h: "Análisis",
        paras: [
          "Cloudflare Web Analytics puede medir cómo se usa el sitio. El script solo se carga después de que aceptes el análisis, y solo cuando la dirección es convspark.com o www.convspark.com. No instala una cookie y no usa localStorage.",
          "Cloudflare indica que la medición no guarda tu dirección IP como identificador. Una visita puede incluir la página, la página de procedencia, un país aproximado, el navegador y el tipo de dispositivo. No se usa Google Analytics (GA4)."
        ]
      },
      {
        h: "Anuncios",
        paras: [
          "Los anuncios están apagados. No se carga ningún script de anuncios y no se publica un ads.txt.",
          "Cuando se activen, Google AdSense y sus proveedores de tecnología publicitaria podrán mostrar anuncios. Entonces se usará una plataforma de consentimiento certificada por Google (CMP) según el TCF y Google Consent Mode v2, de modo que las etiquetas de anuncios solo puedan leer y almacenar datos tras un consentimiento válido. Hasta ese momento no ocurre nada de eso."
        ]
      },
      {
        h: "Transferencias fuera de la UE",
        paras: [
          "Cloudflare puede tratar datos de análisis fuera de la UE y del EEE, también en Estados Unidos. Cuando haya anuncios, Google y sus proveedores también podrán tratar datos fuera de la UE y del EEE. Esos proveedores describen las garantías que usan, por ejemplo las cláusulas contractuales tipo de la UE."
        ]
      },
      {
        h: "Conservación",
        paras: [
          "El idioma, el tema y el consentimiento permanecen en tu navegador hasta que cambies la elección o borres los datos del sitio. Nosotros no guardamos un registro propio de visitantes. Cuánto tiempo conserva Cloudflare la estadística agregada lo marca ese servicio. Cuando haya anuncios, Google y sus socios fijan sus propios plazos para las cookies que instalen después del consentimiento."
        ]
      },
      {
        h: "Tus derechos",
        paras: [
          "Según el RGPD puedes pedir acceso, rectificación, supresión, limitación y oposición, y en algunos casos la portabilidad. Puedes retirar un consentimiento en cualquier momento. La retirada no deshace un tratamiento ya realizado.",
          "No hay cuenta, así que casi todo está solo en tu navegador. El análisis no está hecho para señalar a una persona. Escribe a privacy@convspark.com para ejercer un derecho. Puedes reclamar ante la Agencia Española de Protección de Datos y ante la autoridad sueca IMY (imy.se), que es la del responsable."
        ]
      },
      {
        h: "Cambiar el consentimiento",
        paras: [
          "El enlace de ajustes de cookies del pie vuelve a abrir la misma elección. Ahí puedes apagar o encender el análisis y, cuando existan, los anuncios. Guardar la propia elección es necesario y no se puede desactivar: si no, el sitio no puede recordar lo que respondiste."
        ]
      }
    ]
  }
};
