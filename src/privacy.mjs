/** Full privacy policy for Swedish and English. Other languages link to the English page. */
export const PRIVACY_LANGS = ["sv", "en", "es", "zh", "hi", "no"];

export const PRIVACY = {
  sv: {
    title: "Integritet",
    description: "Personuppgiftsansvarig är Fredrik Nilsson. Här står vad som sparas lokalt, när analys får laddas och vad som gäller när annonser aktiveras.",
    updatedLabel: "Senast uppdaterad",
    updated: "2026-12-02",
    sections: [
      {
        h: "Personuppgiftsansvarig",
        paras: [
          "Personuppgiftsansvarig för convspark.com är Fredrik Nilsson. Frågor om personuppgifter skickas till privacy@convspark.com. Allmänna frågor om sajten skickas till error@convspark.com. Det finns inget bolag och inget organisationsnummer kopplat till sidan."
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
          "Google och dess partners kan använda kakor och liknande tekniker för att visa och mäta annonser. Det omfattar personanpassade annonser när samtycke finns. Samtycke hanteras via Googles samtyckesmeddelande (CMP).",
          "Google beskriver hur data används på partnersajter: https://policies.google.com/technologies/partner-sites. Annonsinställningar finns på https://adssettings.google.com.",
          "Annonser visas först när AdSense har godkänt sajten. Egna annonsytor är avstängda."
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
    updatedLabel: "Last updated",
    updated: "2026-12-02",
    sections: [
      {
        h: "Controller",
        paras: [
          "The controller for convspark.com is Fredrik Nilsson. Questions about personal data go to privacy@convspark.com. General questions about the site go to error@convspark.com. There is no company and no organisation number behind the site."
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
          "Google and its partners may use cookies and similar technologies to show and measure ads, including personalised ads where consent has been given. Consent is handled through Google's consent message (CMP).",
          "Google explains how data is used on partner sites: https://policies.google.com/technologies/partner-sites. Ad settings are at https://adssettings.google.com.",
          "Ads are shown only after AdSense has approved the site. Our own ad slots stay off."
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
    updatedLabel: "Última actualización",
    updated: "2026-12-02",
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
          "Google y sus socios pueden usar cookies y tecnologías similares para mostrar y medir anuncios, incluidos los anuncios personalizados cuando hay consentimiento. El consentimiento se gestiona con el mensaje de consentimiento de Google (CMP).",
          "Google explica cómo se usan los datos en sitios de socios: https://policies.google.com/technologies/partner-sites. La configuración de anuncios está en https://adssettings.google.com.",
          "Los anuncios se muestran solo cuando AdSense haya aprobado el sitio. Nuestros propios espacios de anuncios siguen apagados."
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
  },
  zh: {
    title: "隐私",
    description: "负责人是 Fredrik Nilsson。本页说明浏览器里保存什么、分析何时可以加载，以及将来开启广告时适用什么。",
    updatedLabel: "最近更新",
    updated: "2026-12-02",
    sections: [
      {
        h: "负责人",
        paras: [
          "convspark.com 的处理负责人是 Fredrik Nilsson。联系方式是 privacy@convspark.com。网站背后没有公司，也没有组织编号。"
        ]
      },
      {
        h: "网站做什么",
        paras: [
          "ConvSpark 在你的浏览器里换算单位。你不需要注册账号。输入的数字不会发到我们的服务器，我们也没有访客数据库。"
        ]
      },
      {
        h: "保存在设备上的内容",
        paras: [
          "网站不设置自己的 cookie。你的浏览器 localStorage 里可能有三件事："
        ],
        list: [
          "convspark.langChoice，你选择的语言。",
          "convspark.theme，颜色模式：自动、浅色或深色。",
          "convspark.consent，你对必要存储、广告和分析的选择。"
        ]
      },
      {
        h: "分析",
        paras: [
          "Cloudflare Web Analytics 可以统计网站如何被使用。脚本只在你同意分析之后加载，并且只在地址是 convspark.com 或 www.convspark.com 时加载。它不设置 cookie，也不使用 localStorage。",
          "Cloudflare 说明这项测量不会把你的 IP 地址存成标识。一次访问可以包括页面、来源页、大致国家、浏览器和设备类型。不使用 Google Analytics（GA4）。"
        ]
      },
      {
        h: "广告",
        paras: [
          "Google 及其合作伙伴可以使用 cookie 和类似技术来展示和衡量广告，在已有同意时也包括个性化广告。同意通过 Google 的同意提示（CMP）处理。",
          "Google 说明数据在合作网站上如何被使用：https://policies.google.com/technologies/partner-sites。广告设置在 https://adssettings.google.com。",
          "广告只在 AdSense 批准本网站之后展示。我们自己的广告位仍然关闭。"
        ]
      },
      {
        h: "向欧盟以外传输",
        paras: [
          "Cloudflare 可能在欧盟和欧洲经济区以外处理分析信息，包括在美国。开启广告后，Google 及其广告技术供应商也可能在欧盟和欧洲经济区以外处理信息。这些供应商会说明他们使用的保障措施，例如欧盟标准合同条款。"
        ]
      },
      {
        h: "保存期限",
        paras: [
          "语言、主题和同意选择留在你的浏览器里，直到你更改选择或清除网站数据。我们没有自己的访客服务器日志。Cloudflare 保留汇总统计多久，由该服务决定。开启广告后，Google 及其合作方为自己在同意之后设置的 cookie 规定各自的期限。"
        ]
      },
      {
        h: "你的权利",
        paras: [
          "根据 GDPR，你可以要求访问、更正、删除、限制和反对，在某些情况下还可以要求可携带。你可以随时撤回同意。撤回不影响已经发生的处理。",
          "没有账号，所以大部分信息只在你的浏览器里。分析不是为了指出某一个人。要行使权利，请写到 privacy@convspark.com。你可以向瑞典隐私保护机关 IMY（imy.se）投诉，那是负责人所在地的机关；你也可以向自己所在地的监管机关投诉。"
        ]
      },
      {
        h: "更改同意",
        paras: [
          "页脚的 Cookie 设置会再次打开同一组选择。你可以在那里关闭或打开分析，以及在广告存在时关闭或打开广告。保存选择本身是必要的，不能关闭，否则网站无法记住你的回答。"
        ]
      }
    ]
  },
  hi: {
    title: "गोपनीयता",
    description: "ज़िम्मेदार Fredrik Nilsson हैं। यह पृष्ठ बताता है कि ब्राउज़र में क्या रहता है, विश्लेषण कब लोड हो सकता है, और विज्ञापन चालू होने पर क्या लागू होगा।",
    updatedLabel: "अंतिम अपडेट",
    updated: "2026-12-02",
    sections: [
      {
        h: "ज़िम्मेदार",
        paras: [
          "convspark.com के उपचार के ज़िम्मेदार Fredrik Nilsson हैं। संपर्क privacy@convspark.com है। साइट के पीछे कोई कंपनी नहीं और कोई संगठन संख्या नहीं।"
        ]
      },
      {
        h: "साइट क्या करती है",
        paras: [
          "ConvSpark इकाइयाँ आपके ब्राउज़र में बदलता है। आप खाता नहीं बनाते। जो संख्याएँ आप लिखते हैं वे हमारे सर्वर पर नहीं जातीं, और हम आगंतुकों का कोई डेटाबेस नहीं रखते।"
        ]
      },
      {
        h: "डिवाइस पर क्या रहता है",
        paras: [
          "साइट अपनी कोई कुकी सेट नहीं करती। आपके ब्राउज़र के localStorage में तीन चीज़ें रह सकती हैं:"
        ],
        list: [
          "convspark.langChoice, आपकी चुनी भाषा।",
          "convspark.theme, रंग मोड: स्वतः, हल्का या गहरा।",
          "convspark.consent, आवश्यक संग्रह, विज्ञापन और विश्लेषण पर आपकी पसंद।"
        ]
      },
      {
        h: "विश्लेषण",
        paras: [
          "Cloudflare Web Analytics यह माप सकता है कि साइट कैसे इस्तेमाल होती है। स्क्रिप्ट केवल तब लोड होती है जब आप विश्लेषण की अनुमति दें, और केवल जब पता convspark.com या www.convspark.com हो। यह कुकी सेट नहीं करती और localStorage इस्तेमाल नहीं करती।",
          "Cloudflare बताता है कि माप आपके IP पते को पहचान के रूप में नहीं सहेजता। एक विज़िट में पृष्ठ, जिस पृष्ठ से आप आए, अनुमानित देश, ब्राउज़र और डिवाइस का प्रकार आ सकता है। Google Analytics (GA4) इस्तेमाल नहीं होता।"
        ]
      },
      {
        h: "विज्ञापन",
        paras: [
          "Google और उसके साझेदार विज्ञापन दिखाने और मापने के लिए कुकी और समान तकनीकें इस्तेमाल कर सकते हैं, सहमति होने पर वैयक्तिकृत विज्ञापन सहित। सहमति Google के सहमति संदेश (CMP) से संभाली जाती है।",
          "Google बताता है कि साझेदार साइटों पर डेटा कैसे इस्तेमाल होता है: https://policies.google.com/technologies/partner-sites। विज्ञापन सेटिंग यहाँ हैं: https://adssettings.google.com।",
          "विज्ञापन तभी दिखते हैं जब AdSense साइट को मंज़ूरी दे चुका हो। हमारे अपने विज्ञापन स्थान बंद रहते हैं।"
        ]
      },
      {
        h: "यूरोपीय संघ के बाहर स्थानांतरण",
        paras: [
          "Cloudflare विश्लेषण की जानकारी EU/EEA के बाहर भी संसाधित कर सकता है, संयुक्त राज्य सहित। विज्ञापन चालू होने पर Google और उसके प्रदाता भी EU/EEA के बाहर जानकारी संसाधित कर सकते हैं। वे प्रदाता खुद बताते हैं कि वे कौन से सुरक्षा उपाय लेते हैं, जैसे यूरोपीय संघ के मानक अनुबंध खंड।"
        ]
      },
      {
        h: "रखने की अवधि",
        paras: [
          "भाषा, थीम और सहमति आपके ब्राउज़र में तब तक रहती हैं जब तक आप चुनाव न बदलें या साइट डेटा न मिटाएँ। हम आगंतुकों का अपना सर्वर लॉग नहीं रखते। Cloudflare समेकित आँकड़े कितनी देर रखता है, यह उस सेवा पर निर्भर है। विज्ञापन चालू होने पर Google और उसके साझेदार सहमति के बाद लगने वाली कुकी के लिए अपनी अवधि तय करते हैं।"
        ]
      },
      {
        h: "आपके अधिकार",
        paras: [
          "GDPR के तहत आप पहुँच, सुधार, मिटाने, सीमित करने और आपत्ति की माँग कर सकते हैं, और कुछ मामलों में पोर्टेबिलिटी की। सहमति कभी भी वापस ले सकते हैं। वापसी पहले हो चुके उपचार को नहीं मिटाती।",
          "कोई खाता नहीं है, इसलिए ज़्यादातर जानकारी केवल आपके ब्राउज़र में है। विश्लेषण किसी एक व्यक्ति को छाँटने के लिए नहीं बना। अधिकार इस्तेमाल करने के लिए privacy@convspark.com पर लिखें। आप ज़िम्मेदार के देश की स्वीडिश संस्था IMY (imy.se) से शिकायत कर सकते हैं, और भारत में अपने नियामक से भी।"
        ]
      },
      {
        h: "सहमति बदलना",
        paras: [
          "पाद का कुकी सेटिंग लिंक वही चुनाव फिर खोलता है। वहाँ विश्लेषण बंद या चालू कर सकते हैं, और विज्ञापन होने पर विज्ञापन भी। चुनाव को सहेजना आवश्यक है और बंद नहीं किया जा सकता, वरना साइट याद नहीं रख पाती कि आपने क्या कहा।"
        ]
      }
    ]
  },
  no: {
    title: "Personvern",
    description: "Behandlingsansvarlig er Fredrik Nilsson. Siden forklarer hva som lagres i nettleseren, når analyse kan lastes, og hva som gjelder for annonser.",
    updatedLabel: "Sist oppdatert",
    updated: "2026-12-04",
    sections: [
      {
        h: "Behandlingsansvarlig",
        paras: [
          "Behandlingsansvarlig for convspark.com er Fredrik Nilsson. Kontakt er privacy@convspark.com. Det står ikke et selskap og ikke et organisasjonsnummer bak nettstedet."
        ]
      },
      {
        h: "Hva nettstedet gjør",
        paras: [
          "ConvSpark regner om enheter i nettleseren din. Du oppretter ingen konto. Tallene du skriver, sendes ikke til en server hos oss, og vi har ingen database over besøkende."
        ]
      },
      {
        h: "Hva som lagres på enheten",
        paras: [
          "Nettstedet setter ingen egne informasjonskapsler. I localStorage i nettleseren kan tre ting ligge:"
        ],
        list: [
          "convspark.langChoice, språket du valgte.",
          "convspark.theme, fargemodus automatisk, lys eller mørk.",
          "convspark.consent, valget ditt for nødvendig lagring, annonser og analyse."
        ]
      },
      {
        h: "Analyse",
        paras: [
          "Cloudflare Web Analytics kan måle hvordan nettstedet brukes. Skriptet lastes bare etter at du har godtatt analyse, og bare når adressen er convspark.com eller www.convspark.com. Det setter ingen informasjonskapsel og bruker ikke localStorage.",
          "Cloudflare oppgir at målingen ikke lagrer IP-adressen din som en identifikator. Et besøk kan inneholde siden, siden du kom fra, et omtrentlig land, nettleseren og typen enhet. Google Analytics (GA4) brukes ikke."
        ]
      },
      {
        h: "Annonser",
        paras: [
          "Google og partnerne deres kan bruke informasjonskapsler og lignende teknikker for å vise og måle annonser, også personlig tilpassede annonser når det finnes samtykke. Samtykket håndteres i Googles samtykkemelding (CMP).",
          "Google beskriver hvordan data brukes på partnersider: https://policies.google.com/technologies/partner-sites. Annonseinnstillinger finnes på https://adssettings.google.com.",
          "Annonser vises først når AdSense har godkjent nettstedet. Våre egne annonseplasser er slått av."
        ]
      },
      {
        h: "Overføring utenfor EU",
        paras: [
          "Cloudflare kan behandle analyseopplysninger utenfor EU og EØS, også i USA. Når det finnes annonser, kan Google og leverandørene deres også behandle opplysninger utenfor EU og EØS. De beskriver selv hvilke garantier de bruker, for eksempel EUs standardkontraktklausuler."
        ]
      },
      {
        h: "Lagringstid",
        paras: [
          "Språk, tema og samtykke blir liggende i nettleseren til du endrer valget eller sletter nettsteddata. Vi har ingen egen serverlogg over besøkende. Hvor lenge Cloudflare tar vare på samlet statistikk, styrer den tjenesten. Når det finnes annonser, setter Google og partnerne egne frister for informasjonskapslene de legger etter samtykke."
        ]
      },
      {
        h: "Rettighetene dine",
        paras: [
          "Etter personvernforordningen kan du be om innsyn, retting, sletting, begrensning og protest, og i noen tilfeller dataportabilitet. Du kan trekke et samtykke tilbake når som helst. Tilbaketrekkingen gjør ikke om en behandling som allerede er gjort.",
          "Det finnes ingen konto, så det meste ligger bare i nettleseren din. Analysen er ikke laget for å peke ut en enkelt person. Skriv til privacy@convspark.com for å bruke en rettighet. Du kan klage til Datatilsynet og til det svenske Integritetsskyddsmyndigheten (IMY), imy.se, som er tilsynet der den behandlingsansvarlige hører hjemme."
        ]
      },
      {
        h: "Endre samtykke",
        paras: [
          "Lenken Innstillinger for informasjonskapsler i bunnen åpner det samme valget igjen. Der kan du slå analyse av eller på, og annonser når de finnes. Å lagre selve valget er nødvendig og kan ikke slås av. Ellers kan ikke nettstedet huske hva du svarte."
        ]
      }
    ]
  }
};
