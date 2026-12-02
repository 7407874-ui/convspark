/** Full privacy policy for Swedish and English. Other languages link to the English page. */
export const PRIVACY_LANGS = ["sv", "en", "es", "zh", "hi"];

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
          "Egna annonsytor är avstängda. ads.txt publiceras med utgivar-id pub-5635643956039757. Googles AdSense-skript laddas på svenska och engelska sidor, utom den här sidan. Övriga språk laddar det inte. Sajten har ingen egen CMP-snippet. Google sätter upp sin CMP i AdSense.",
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
          "Our own ad slots are off. ads.txt is published with publisher id pub-5635643956039757. Google's AdSense script loads on Swedish and English pages, except this page. Other languages do not load it. The site has no CMP snippet of its own. Google sets up its CMP in AdSense.",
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
          "Nuestros espacios de anuncios están apagados. ads.txt se publica con el id pub-5635643956039757. El script de Google AdSense se carga en las páginas en sueco y en inglés, salvo la de privacidad. Los demás idiomas no lo cargan. El sitio no incluye su propio fragmento de CMP. Google configura su CMP en AdSense.",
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
  },
  zh: {
    title: "隐私",
    description: "负责人是 Fredrik Nilsson。本页说明浏览器里保存什么、分析何时可以加载，以及将来开启广告时适用什么。",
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
          "我们自己的广告位是关闭的。ads.txt 已发布，发布商 id 为 pub-5635643956039757。Google AdSense 脚本只在瑞典语和英语页面加载，隐私页除外。其他语言不加载它。网站没有自己的 CMP 代码。Google 的 CMP 在 AdSense 里设置。",
          "将来开启时，Google AdSense 及其广告技术供应商可以展示广告。届时会使用经 Google 认证的同意管理平台（CMP），遵循 TCF 和 Google Consent Mode v2，使广告标签只有在有效同意之后才能读取和存储信息。在那之前，这些都不会发生。"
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
          "हमारे अपने विज्ञापन स्थान बंद हैं। ads.txt प्रकाशित है, प्रकाशक id pub-5635643956039757। Google AdSense स्क्रिप्ट केवल स्वीडिश और अंग्रेज़ी पृष्ठों पर लोड होती है, गोपनीयता पृष्ठ को छोड़कर। अन्य भाषाएँ इसे लोड नहीं करतीं। साइट में अपना CMP स्निपेट नहीं है। Google अपना CMP AdSense में सेट करता है।",
          "जब विज्ञापन चालू होंगे, Google AdSense और उसके विज्ञापन-तकनीक प्रदाता विज्ञापन दिखा सकते हैं। तब Google-प्रमाणित सहमति मंच (CMP) TCF और Google Consent Mode v2 के अनुसार इस्तेमाल होगा, ताकि विज्ञापन टैग जानकारी केवल वैध सहमति के बाद पढ़ और सहेज सकें। तब तक इनमें से कुछ नहीं होता।"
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
  }
};
