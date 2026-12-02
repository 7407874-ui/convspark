function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const ES_2 = {
  "es:l:gal_us": piece(
    "El litro y el galón estadounidense se cruzan en combustible, pintura y motores con ficha de Estados Unidos.",
    [
      "El galón líquido de Estados Unidos mide exactamente 3,785411784 litros. Es más pequeño que el galón imperial británico, de 4,546 litros. Un bidón marcado «galón» en un supermercado de Miami no es el de una gasolinera del Reino Unido.",
      "Un depósito de 50 litros admite 13,21 galones de Estados Unidos. Una lata de pintura de 1 galón son 3,79 litros, a menudo redondeados a 3,8 en el estante. Cinco galones, un cubo habitual, son 18,93 litros.",
      "Para comparar un precio por litro con un precio por galón bastan dos decimales. Para una mezcla de motor, usa 3,785. No metas el galón imperial en esta casilla.",
      "Referencias: 1 gal US = 3,785 l, 10 l ≈ 2,64 gal y 20 l ≈ 5,28 gal."
    ],
    [
      { q: "¿El galón de Estados Unidos y el británico son iguales?", a: "No. El estadounidense son 3,785 litros. El imperial, 4,546. Hay cerca de un 20 % de diferencia." },
      { q: "¿Cuántos litros tiene un bidón de cinco galones?", a: "18,93 litros si el bidón es estadounidense. Uno británico pasa de 22,7 litros." },
      { q: "¿Me vale 3,8 como factor?", a: "Para un vistazo en la gasolinera. Para una mezcla, usa 3,785." },
      { q: "¿Entra la onza fluida?", a: "No aquí. Un galón de Estados Unidos son 128 onzas fluidas. Eso tiene otra página." }
    ]
  ),
  "es:gal_us:l": piece(
    "De galones estadounidenses a litros hace falta cuando el manual viene de Estados Unidos y el envase está graduado en litros.",
    [
      "El galón líquido son 231 pulgadas cúbicas, 3,785411784 litros. Son 4 cuartos, 8 pintas o 128 onzas fluidas. Ninguna de esas cuentas vale para el galón imperial.",
      "Si el manual pide 2 galones de aceite, son 7,57 litros. Un depósito de 15 galones son 56,78 litros. Si te detienes en 7,5 litros, faltan unas 0,07 litros.",
      "En la cocina, el centilitro. En el taller, el decilitro. No reinterpretes el resultado como galones británicos sin cambiar el factor. El galón seco, de granos, es otra unidad histórica y no se usa aquí.",
      "Comprobaciones: 1 gal = 3,785 l, 5 gal = 18,927 l y 10 gal = 37,854 l."
    ],
    [
      { q: "¿Cuánto vierto por un galón?", a: "3,785 litros. Una jarra de casa cae a menudo en 3,8 litros, 15 mililitros de más." },
      { q: "¿El cuarto y la pinta están dentro?", a: "De forma indirecta. Cuatro cuartos son un galón y un cuarto son 0,946 litros. La página convierte el galón entero." },
      { q: "¿Sirve para la gasolina en el Reino Unido?", a: "No. Allí el galón es imperial, 4,546 litros." },
      { q: "¿Y el líquido del limpiaparabrisas?", a: "Con un decilitro sobra. 3,8 litros en vez de 3,785 no se notan en el depósito." }
    ]
  ),
  "es:ml:l": piece(
    "De mililitros a litros solo se mueve la coma. Mil mililitros son un litro.",
    [
      "Milli significa milésima. Un litro de agua pesa cerca de un kilo, pero esta página habla de volumen, no de masa. Los refrescos, los jarabes y el laboratorio se escriben en mililitros aunque la cantidad sea un litro entero.",
      "750 ml de vino son 0,75 litros. 330 ml son 0,33 litros. 1500 ml son 1,5 litros. Mueve la coma tres sitios a la izquierda. 250 ml no son 2,5 litros ni 0,025 litros.",
      "Si guardas tres decimales no hay que redondear. Una jeringa de 5 ml son 0,005 litros. Por debajo de un decilitro, deja los mililitros: si no, la cifra se pierde entre ceros.",
      "Referencias: 100 ml = 0,1 l, 500 ml = 0,5 l y 2000 ml = 2 l."
    ],
    [
      { q: "¿Un litro son exactamente 1000 ml?", a: "Sí. Es la definición. No hay redondeo." },
      { q: "¿Un mililitro pesa siempre un gramo?", a: "Solo el agua cerca de 4 °C. El aceite y el alcohol pesan distinto. La página no pasa a masa." },
      { q: "¿Cuántos sitios se mueve la coma?", a: "Tres a la izquierda. 1250 ml son 1,250 litros." },
      { q: "¿Cuándo me quedo en mililitros?", a: "Por debajo de unos 100 ml, y siempre en una dosis. 5 ml se lee mejor que 0,005 litros." }
    ]
  ),
  "es:l:ml": piece(
    "De litros a mililitros hace falta cuando la receta está en litros y la jeringa o la jarra, en mililitros.",
    [
      "Multiplica por 1000. Medio litro son 500 ml. 1,5 litros son 1500 ml. 0,02 litros son 20 ml. Ese último número se pierde con facilidad: dos decimales en litros son decenas de mililitros, tres decimales son mililitros sueltos.",
      "Una botella de 1,5 litros llena cinco vasos de 300 ml, sin resto. Una dilución de 0,25 litros de concentrado son 250 ml en la jarra. No escribas 0,25 litros como 25 ml.",
      "El factor es exacto. Redondea solo si el vaso no tiene marcas más finas que 5 ml. El aceite y el agua ocupan el mismo volumen en la misma raya, aunque no pesen igual.",
      "Comprobaciones: 0,1 l = 100 ml, 0,75 l = 750 ml y 2 l = 2000 ml."
    ],
    [
      { q: "¿Cuántos mililitros son 0,33 litros?", a: "330 ml. Es una lata habitual, no 33 ml." },
      { q: "¿Redondeo 1,333 litros?", a: "A 1333 ml si mides con cuidado. A 1330 ml si la jarra va de 10 en 10." },
      { q: "¿Y el centilitro?", a: "Un centilitro son 10 ml y un litro son 100 centilitros. Esta página salta directo al mililitro." },
      { q: "¿Puedo usar el número como peso?", a: "Solo con agua. Un litro de leche pesa un poco más de 1 kg. El volumen sigue siendo 1000 ml." }
    ]
  ),
  "es:gal_uk:l": piece(
    "El galón imperial y el litro se encuentran en gasolineras británicas, manuales viejos y algunas medidas de la Commonwealth.",
    [
      "El galón imperial mide exactamente 4,54609 litros. Son 8 pintas imperiales y cabe cerca de un 20 % más que el galón de Estados Unidos. Está más cerca de 4,5 litros que de 3,8.",
      "Un depósito de 12 galones imperiales admite 54,55 litros. Las millas por galón imperial no son la misma cifra que las millas por galón estadounidense. Un galón imperial de gasolina son 4,546 litros en la lata.",
      "Para un repostaje, dos decimales en litros. Para un impuesto, conserva 4,54609. Diez galones imperiales son 45,46 litros; diez galones de Estados Unidos, 37,85.",
      "Referencias: 1 gal imperial = 4,546 l, 2 gal = 9,092 l y 5 gal = 22,730 l."
    ],
    [
      { q: "¿Cómo distingo el imperial del de Estados Unidos?", a: "El texto dice imperial o UK, o viene de Gran Bretaña. Cerca de 4,5 litros es británico. Cerca de 3,8, estadounidense." },
      { q: "¿Cuántas pintas tiene?", a: "Ocho pintas imperiales. Esa pinta son 568 ml, mayor que la pinta de Estados Unidos." },
      { q: "¿Cambia las millas por galón?", a: "Sí. La misma distancia da un número más alto con el galón más grande. Las páginas de combustible separan US y UK." },
      { q: "¿Me acuerdo de 4,55 litros?", a: "Para el día a día, sí. La cifra definida es 4,54609 litros." }
    ]
  ),
  "es:m3:l": piece(
    "El metro cúbico y el litro sirven para depósitos, piscinas y suministros que vienen en metros cúbicos y el vaso está en litros.",
    [
      "Un metro cúbico es un cubo de un metro de lado y cabe exactamente 1000 litros. Esa cantidad de agua pesa cerca de una tonelada, pero la página convierte volumen. Un camión puede dar la caja en metros cúbicos y la bomba, en litros.",
      "0,3 metros cúbicos son 300 litros. 2,5 metros cúbicos son 2500 litros. Una piscina pequeña de 8 metros cúbicos son 8000 litros. Mueve la coma tres sitios a la derecha.",
      "El factor es exacto. Redondea al litro en un depósito. No pierdas un cero: 0,05 m³ son 50 litros, no 500. El pie cúbico no es este paso.",
      "Referencias: 0,1 m³ = 100 l, 1 m³ = 1000 l y 0,001 m³ = 1 l."
    ],
    [
      { q: "¿Un metro cúbico son siempre 1000 litros?", a: "Sí. Un litro es un decímetro cúbico y caben mil en un metro cúbico." },
      { q: "¿Ese volumen pesa una tonelada?", a: "Aproximadamente, si es agua. El gasóleo pesa menos. La página no habla del peso." },
      { q: "¿Cómo paso 0,75 metros cúbicos?", a: "750 litros. Tres sitios a la derecha desde 0,750." },
      { q: "¿Sirve para una piscina?", a: "Sí para el volumen. La evaporación y el borde libre no están en el número." }
    ]
  ),
  "es:floz_us:ml": piece(
    "La onza fluida estadounidense y el mililitro salen en cócteles, jarabes y botellas marcadas fl oz.",
    [
      "La onza fluida de Estados Unidos es un volumen: la 128.ª parte de un galón, 29,5735 mililitros. No es la onza de peso, de 28,35 g, ni la onza fluida imperial, de 28,41 ml.",
      "Un chupito de 1,5 fl oz son 44,4 ml. Una lata de 12 fl oz, el refresco habitual en Estados Unidos, son 355 ml. Ocho onzas fluidas, una taza, son 236,6 ml.",
      "En un vaso, el mililitro entero. En un jarabe, un decimal. No viertas con la onza de peso: 1 oz de mantequilla es masa, 1 fl oz de leche es volumen. Solo se parecen en el agua.",
      "Referencias: 1 fl oz = 29,57 ml, 2 fl oz = 59,15 ml y 8 fl oz = 236,6 ml."
    ],
    [
      { q: "¿fl oz es lo mismo que oz?", a: "No. fl oz es volumen. oz sin fl es peso, unos 28 g. La etiqueta tiene que decir fluid o fl." },
      { q: "¿Cuánto es una lata estadounidense?", a: "12 fl oz son unos 355 ml. Una lata europea de 33 cl son 330 ml, un poco menos." },
      { q: "¿La onza británica es distinta?", a: "Sí, 28,41 ml. Esta página usa la estadounidense, de 29,57 ml." },
      { q: "¿Cuántas onzas fluidas tiene un litro?", a: "Unas 33,8. Un litro pasa de 34 onzas fluidas de Estados Unidos." }
    ]
  ),
  "es:ft3:l": piece(
    "El pie cúbico y el litro aparecen en neveras, compresores y bodegas de carga medidas en cubic feet.",
    [
      "Un pie cúbico internacional son 28,316846592 litros. Es un pie de lado, 12 × 12 × 12 pulgadas. Un metro cúbico son unos 35,3 pies cúbicos, así que un pie cúbico es una rebanada pequeña.",
      "Una nevera de 15 pies cúbicos tiene 425 litros de hueco, antes de restar baldas. Un compresor de 10 cubic feet per minute habla de caudal, no de un volumen quieto. Esta página convierte volumen, no caudal.",
      "Un decimal en litros para un electrodoméstico y el litro entero para una bodega. No mezcles el pie cúbico con el board foot, que es una medida de madera. Un pie cúbico de agua pesa unos 28,3 kg.",
      "Referencias: 1 ft³ = 28,32 l, 5 ft³ = 141,6 l y 20 ft³ = 566,3 l."
    ],
    [
      { q: "¿El pie cúbico es un pie?", a: "No. El pie es una longitud. El pie cúbico es esa longitud en tres direcciones. Tres pies en fila no son tres pies cúbicos." },
      { q: "¿Cuántos pies cúbicos tiene un metro cúbico?", a: "Unos 35,3. Un metro cúbico son 1000 litros y un pie cúbico, 28,32 litros." },
      { q: "¿Puedo convertir un caudal en cfm?", a: "No con esta página. cfm son pies cúbicos por minuto. Primero multiplica por el tiempo, o usa un cálculo de caudal." },
      { q: "¿Me vale 28,3 litros?", a: "Para un electrodoméstico, sí. La cifra exacta es 28,316846592 litros." }
    ]
  ),
  "es:m2:ft2": piece(
    "El metro cuadrado y el pie cuadrado salen en suelos, papel pintado y anuncios de pisos en Estados Unidos.",
    [
      "Un metro cuadrado es un cuadrado de un metro de lado. Un pie cuadrado mide exactamente 0,09290304 m², así que en un metro cuadrado caben unos 10,764 pies cuadrados. Elevar el lado al cuadrado no es lo mismo que multiplicar una longitud por 10,764.",
      "Una habitación de 20 m² son 215,3 pies cuadrados. Una alfombra de 12 por 15 pies son 180 pies cuadrados, 16,72 m². Calcula el área en la unidad en que mediste y convierte después. Si conviertes cada lado, no redondees antes de multiplicar.",
      "Dos decimales en pies cuadrados bastan para un suelo. Para encargar tarima, suma el desperdicio encima del número. 144 pulgadas cuadradas son un pie cuadrado.",
      "Referencias: 1 m² ≈ 10,76 ft², 10 m² ≈ 107,6 ft² y 50 m² ≈ 538 ft²."
    ],
    [
      { q: "¿Por qué no multiplicar el lado por 3,28 dos veces?", a: "Sirve si no redondeas. 3,2808 × 3,2808 es cerca de 10,764. Si redondeas el lado a 3,3, el área se infla." },
      { q: "¿Cuenta la altura del techo?", a: "No. La página convierte superficie de suelo. El volumen necesita un tercer lado." },
      { q: "¿Cuánto desperdicio añado?", a: "La conversión no lo dice. En un suelo flotante es habitual un 5 o un 10 % encima de los metros." },
      { q: "¿Un pie cuadrado es un pie en el plano?", a: "No. El pie es una longitud. Una habitación de 10 pies de largo no tiene 10 pies cuadrados." }
    ]
  ),
  "es:ft2:m2": piece(
    "De pies cuadrados a metros cuadrados se lee un anuncio estadounidense o un pedido de suelo frente a un plano en metros.",
    [
      "Un pie cuadrado son 0,09290304 m². Diez pies cuadrados no llegan al metro cuadrado. Los apartamentos en Estados Unidos suelen anunciarse en square feet; las oficinas en metros, en metros cuadrados.",
      "Un salón de 200 pies cuadrados son 18,58 m². Una casa de 2000 pies cuadrados son 185,8 m² de planta, antes de preguntar si el garaje entra en la cifra. El anuncio tiene que decir qué cuenta.",
      "Un decimal en metros cuadrados para una visita y dos si encargas el suelo. No multipliques pies por pies cuadrados. Una pared de 8 pies de alto por 10 de largo son 80 pies cuadrados, 7,43 m².",
      "Comprobaciones: 100 ft² = 9,29 m², 500 ft² = 46,45 m² y 1000 ft² = 92,90 m²."
    ],
    [
      { q: "¿El garaje entra en los square feet?", a: "Depende del anuncio, no de la conversión. Pregunta si es superficie habitable o todo lo que hay bajo techo." },
      { q: "¿Cómo de grande es una habitación de 100 pies cuadrados?", a: "Unos 9,3 m², por ejemplo 3 m por 3,1 m." },
      { q: "¿Convierto cada pared por separado?", a: "Sí si vas a pintar. El suelo y la pared son áreas distintas aunque estén en la misma habitación." },
      { q: "¿El factor es exacto?", a: "Sí. Sale del pie de 0,3048 m, elevado al cuadrado." }
    ]
  ),
  "es:ha:acre": piece(
    "La hectárea y el acre se usan en fincas, montes y parcelas que cruzan el sistema métrico y la medida anglosajona.",
    [
      "Una hectárea son 10 000 m², un cuadrado de 100 por 100 metros. Un acre son 4046,8564224 m². Una hectárea son unos 2,471 acres. El acre no es una fanega ni una hectárea con otro nombre.",
      "Un campo de 12 hectáreas son 29,65 acres. Una parcela de 0,5 hectáreas son 1,24 acres. Cien hectáreas, un kilómetro cuadrado, son 247,1 acres.",
      "Dos decimales en acres para una compraventa y el acre entero en un mapa. No mezcles hectárea y kilómetro cuadrado: 100 hectáreas son 1 km².",
      "Referencias: 1 ha ≈ 2,47 acres, 5 ha ≈ 12,36 acres y 40 ha ≈ 98,8 acres."
    ],
    [
      { q: "¿El acre es una medida española antigua?", a: "No. Esta página usa el acre internacional de 4047 m². La fanega y el jornal son otra historia." },
      { q: "¿Cuántos campos de fútbol son una hectárea?", a: "Depende de las líneas. La conversión solo dice 10 000 m², cerca de un campo pequeño y medio." },
      { q: "¿Cuánto son 2,5 acres en hectáreas?", a: "Cerca de 1,01 hectáreas. Invierte el factor: divide los acres entre 2,471." },
      { q: "¿Cuento el monte y los caminos?", a: "Si estaban dentro de la superficie que te dieron. La página cambia la unidad, no juzga si el terreno produce." }
    ]
  ),
  "es:acre:ha": piece(
    "Del acre a la hectárea se escribe una finca británica o estadounidense en la unidad del catastro métrico.",
    [
      "Un acre son 4046,8564224 m², cerca de 0,4047 hectáreas. Se definía como una cadena por un furlong, pero en la práctica manda la cifra en metros cuadrados. Una hectárea son 10 000 m².",
      "Un rancho de 160 acres, un quarter section en la retícula de Estados Unidos, son 64,75 hectáreas. Un acre son 0,4047 hectáreas. Diez acres son 4,047 hectáreas.",
      "Dos decimales en hectáreas para un folleto y tres si la parcela es pequeña, de un par de acres. Section y township son cantidades de acres: no son hectáreas hasta que sabes cuántos acres entran.",
      "Comprobaciones: 1 acre = 0,405 ha, 5 acres = 2,023 ha y 100 acres = 40,47 ha."
    ],
    [
      { q: "¿Qué es un quarter section?", a: "160 acres en el Public Land Survey de Estados Unidos. Son 64,75 hectáreas, un cuarto de milla cuadrada." },
      { q: "¿Un acre es un cuadrado de 63 metros?", a: "Aproximadamente. La raíz de 4047 es cerca de 63,6 m. La forma no tiene que ser cuadrada." },
      { q: "¿El acre británico y el estadounidense difieren?", a: "No en el acre internacional que usa esta página. Los acres locales antiguos sí pueden desviarse." },
      { q: "¿Cuántos metros cuadrados conservo?", a: "El metro cuadrado entero si luego vas a presupuestar un cierre. En hectáreas eso son cuatro decimales." }
    ]
  ),
  "es:km2:mi2": piece(
    "El kilómetro cuadrado y la milla cuadrada sirven para municipios, lagos y mapas de poca escala.",
    [
      "Un kilómetro cuadrado es un millón de metros cuadrados, o 100 hectáreas. Una milla cuadrada estatutaria es una milla inglesa al cuadrado: 2,589988 km². No es un cuadrado de diez kilómetros de lado, que serían 100 km².",
      "Un municipio de 400 km² son 154,4 millas cuadradas. La misma ciudad se da en millas cuadradas en un texto inglés y en kilómetros cuadrados en uno español. Una milla cuadrada son unas 259 hectáreas.",
      "Un decimal en millas cuadradas basta para una comarca. Para un lago, dos. Diez millas de carretera no son diez millas cuadradas.",
      "Referencias: 1 km² ≈ 0,386 mi², 10 km² ≈ 3,86 mi² y 100 km² ≈ 38,6 mi²."
    ],
    [
      { q: "¿Es una milla española al cuadrado?", a: "No. La página usa la milla estatutaria, unos 2,59 km²." },
      { q: "¿Cuántas hectáreas tiene una milla cuadrada?", a: "Unas 259. Un kilómetro cuadrado son 100 hectáreas y una milla cuadrada, 2,59 km²." },
      { q: "¿Puedo convertir una costa?", a: "No. Una costa es una longitud. La página convierte superficie." },
      { q: "¿Cuántos decimales para una provincia?", a: "Uno en millas cuadradas sobra. La generalización del mapa pesa más que la última cifra." }
    ]
  ),
  "es:m2:ha": piece(
    "Del metro cuadrado a la hectárea se cambia de escala: de la parcela al campo.",
    [
      "Una hectárea son 10 000 metros cuadrados. Divide entre 10 000, o mueve la coma cuatro sitios. 2500 m² son 0,25 hectáreas. 10 000 m² son 1 hectárea. 500 m² son 0,05 hectáreas.",
      "Un solar de 800 m² son 0,08 hectáreas. Suena pequeño en hectáreas, y es a propósito: la hectárea es medida de campo. Por debajo de unos miles de metros, deja el metro cuadrado. Un campo de fútbol ronda los 7000 m², 0,7 hectáreas, pero las líneas varían.",
      "El factor es exacto. Dos decimales en hectáreas por encima de una hectárea, y tres o cuatro si la parcela es pequeña. No saltes al acre en el mismo paso.",
      "Referencias: 1000 m² = 0,1 ha, 5000 m² = 0,5 ha y 20 000 m² = 2 ha."
    ],
    [
      { q: "¿Cuántos metros cuadrados son 0,3 hectáreas?", a: "3000 m². Multiplica las hectáreas por 10 000." },
      { q: "¿Una fanega es una hectárea?", a: "No. Esta página solo usa hectárea y metro cuadrado." },
      { q: "¿Cuándo la hectárea se lee mal?", a: "Por debajo de unos 1000 m². 0,08 hectáreas se entiende peor que 800 m²." },
      { q: "¿Cuenta el edificio?", a: "Si está dentro de la superficie que mediste. La página no separa suelo y superficie construida." }
    ]
  ),
  "es:mps:kmh": piece(
    "El metro por segundo y el kilómetro por hora convierten un dato de física o de viento en una velocidad de carretera.",
    [
      "Un metro por segundo es un metro cada segundo. En una hora son 3600 metros, 3,6 kilómetros. El factor 3,6 es exacto: 3600 segundos entre 1000 metros.",
      "Una caída a 10 m/s son 36 km/h. Un viento de 20 m/s son 72 km/h, más temporal que brisa. Quien corre a 5 m/s va a 18 km/h, un ritmo firme, no un esprín.",
      "Un decimal en km/h para el tiempo y el entero para un límite. No mezcles m/s con km/s. El sonido, unos 340 m/s, son 1224 km/h y no caben en un coche.",
      "Referencias: 1 m/s = 3,6 km/h, 5 m/s = 18 km/h y 25 m/s = 90 km/h."
    ],
    [
      { q: "¿Por qué 3,6 justo?", a: "3600 segundos de una hora entre 1000 metros de un kilómetro. No hay redondeo." },
      { q: "¿10 m/s es mucho viento?", a: "36 km/h. Es viento fresco. Los árboles se mueven de verdad un poco por encima." },
      { q: "¿El número es una distancia?", a: "No. 25 m/s es una velocidad. La distancia depende de cuánto tiempo se mantiene." },
      { q: "¿Cuánto son 100 km/h en m/s?", a: "Divide entre 3,6: 27,8 m/s. La otra dirección tiene su página." }
    ]
  ),
  "es:kmh:mph": piece(
    "De kilómetros por hora a millas por hora se lee un límite, un coche de alquiler o un dato de prueba frente a una señal métrica.",
    [
      "Una milla son 1,609344 km, así que 1 km/h son 0,621371 millas por hora. 100 km/h son 62,1 mph. 50 km/h son 31,1 mph. 120 km/h son 74,6 mph.",
      "Una señal británica de 70 mph son unos 113 km/h, no 70. El coche que cambia de unidad muestra la misma velocidad con otro número. La letra del neumático no es esta cifra.",
      "Un decimal en mph basta en carretera. No redondees 62,1 a 60 si el límite es 60 mph: irías un poco pasado. El nudo es cosa del mar y del avión.",
      "Referencias: 30 km/h ≈ 18,6 mph, 80 km/h ≈ 49,7 mph y 110 km/h ≈ 68,4 mph."
    ],
    [
      { q: "¿100 km/h son unos 60 mph?", a: "Son 62 mph. Decir 60 es cercano, pero vas algo rápido si el límite es 60." },
      { q: "¿Qué milla usa la página?", a: "La estatutaria. La náutica y el nudo son otra velocidad." },
      { q: "¿Cambia el consumo?", a: "No por sí solo. Litros a los 100 y millas por galón son otra escala, invertida." },
      { q: "¿Cómo leo un coche que muestra las dos?", a: "Usa la unidad de las señales. La otra escala es la misma velocidad." }
    ]
  ),
  "es:mph:kmh": piece(
    "De millas por hora a kilómetros por hora se conduce donde las señales están en millas y la cabeza, en km/h.",
    [
      "Una milla por hora son 1,609344 km/h. 30 mph son 48,3 km/h, cerca de una señal de 50 pero no la misma. 60 mph son 96,6 km/h. 70 mph son 112,7 km/h.",
      "En un coche de alquiler en Estados Unidos, 25 mph es una calle residencial, 40 km/h. 55 mph en una carretera antigua son 88,5 km/h. El error del velocímetro es mayor que la última décima.",
      "Redondea al km/h entero frente a una señal. 48,3 está por debajo de 50, pero el coche suele marcar de más. Un nudo son 1,852 km/h y no sustituye a mph.",
      "Comprobaciones: 10 mph = 16,1 km/h, 20 mph = 32,2 km/h y 80 mph = 128,7 km/h."
    ],
    [
      { q: "¿Cuánto son 70 mph?", a: "112,7 km/h. Es el límite habitual de autopista en Gran Bretaña." },
      { q: "¿30 mph es lo mismo que 50 km/h?", a: "Cerca. 30 mph son 48,3 km/h. Las señales no son traducciones unas de otras." },
      { q: "¿Me fío del marcador?", a: "Suele ir un poco alto. La conversión es exacta. El reloj, no." },
      { q: "¿Entran los nudos?", a: "No. Un nudo es una milla náutica por hora, 1,852 km/h." }
    ]
  ),
  "es:kn:kmh": piece(
    "El nudo y el kilómetro por hora se usan en el mar y en el aire, donde la velocidad se cuenta en millas náuticas por hora.",
    [
      "Un nudo es una milla náutica por hora. La milla náutica mide 1,852 km, así que 1 nudo son exactamente 1,852 km/h. No es una milla de carretera por hora ni un metro por segundo.",
      "Un velero a 6 nudos hace 11,1 km/h. Un ferry a 20 nudos hace 37,0 km/h. Una avioneta a 100 nudos hace 185,2 km/h. El parte marítimo da el viento en nudos o en m/s, rara vez en km/h.",
      "Un decimal en km/h basta. No redondees 1,852 a 2 en una travesía larga: dos nudos de más durante una hora son una milla náutica de error a las treinta horas. La corriente y la velocidad por el agua no son velocidad sobre el fondo.",
      "Referencias: 1 kn = 1,852 km/h, 10 kn = 18,52 km/h y 30 kn = 55,56 km/h."
    ],
    [
      { q: "¿Por qué 1,852?", a: "Es la longitud de la milla náutica en kilómetros. Un nudo es esa distancia en una hora." },
      { q: "¿El nudo y la mph se parecen?", a: "El nudo es un poco más rápido. 1 nudo son 1,15 mph, porque la milla náutica es más larga." },
      { q: "¿Vale en el aire?", a: "Sí para una velocidad que ya esté en nudos. No dice si es respecto al suelo." },
      { q: "¿Cuánto son 7 m/s en nudos?", a: "Primero a km/h, 25,2, y luego entre 1,852: unos 13,6 nudos. Esta página empieza en nudos." }
    ]
  ),
  "es:kmh:mps": piece(
    "De kilómetros por hora a metros por segundo se pasa en clase, en una carga de viento o cuando una cámara cuenta en metros.",
    [
      "Divide entre 3,6. 36 km/h son 10 m/s. 90 km/h son 25 m/s. 108 km/h son 30 m/s. Es el inverso exacto de multiplicar por 3,6.",
      "Una pelota a 20 m/s salió de la mano a 72 km/h. Una racha de 15 m/s son 54 km/h. Un coche a 50 km/h recorre 13,9 metros cada segundo: es el comienzo de una distancia de parada, no la parada entera.",
      "Deja un decimal en m/s. No redondees 13,9 a 14 si vas sumando metros cada segundo. La velocidad no dice cuánto dura la reacción.",
      "Comprobaciones: 18 km/h = 5 m/s, 72 km/h = 20 m/s y 126 km/h = 35 m/s."
    ],
    [
      { q: "¿Cómo divido entre 3,6 de cabeza?", a: "Divide entre 4 y suma cerca de un décimo. 36 / 4 son 9, más 1 son 10. Para la cifra exacta, divide entre 3,6." },
      { q: "¿100 km/h son 28 m/s?", a: "Son 27,8 m/s. 28 se acerca, pero un metro de error cada segundo son 100 metros a los 36 segundos." },
      { q: "¿Entra el tiempo de reacción?", a: "No. La página cambia la unidad de la velocidad. La distancia de parada pide tiempo y adherencia." },
      { q: "¿Sirve para el sonido?", a: "Solo como cambio de unidad. 340 m/s siguen siendo la velocidad del sonido si escribes 1224 km/h." }
    ]
  ),
  "es:h:min": piece(
    "De horas a minutos se pone un parking, un turno o un horno que está escrito en horas y el temporizador pide minutos.",
    [
      "Una hora son 60 minutos. Media hora son 30 minutos. 1,5 horas son 90 minutos. El decimal no son minutos sueltos: 1,5 no es una hora y cinco minutos.",
      "Un turno de 7,5 horas son 450 minutos. Un asado de 2,25 horas son 135 minutos, o sea 2 horas y 15 minutos. Un parking de 0,75 horas son 45 minutos.",
      "Multiplica las horas enteras por 60 y suma los minutos si el tiempo venía mezclado. No redondees 2,25 a 2 horas si el horno tiene que apagarse a su hora. El día de 24 horas no entra hasta que hay una fecha.",
      "Referencias: 1 hora = 60 min, 3 horas = 180 min y 8 horas = 480 min."
    ],
    [
      { q: "¿1,5 horas son 1 hora y 50 minutos?", a: "No. Media hora son 30 minutos, así que 1,5 horas son 90 minutos, o 1 hora y 30 minutos." },
      { q: "¿Cuánto es 0,1 horas?", a: "Seis minutos. Una décima de hora son 6 minutos, no 10." },
      { q: "¿El descanso entra en el turno?", a: "Solo si ya estaba dentro de las horas que escribiste. La página no alarga la jornada." },
      { q: "¿Pongo 135 minutos o 2:15?", a: "Es el mismo tiempo. El horno suele querer horas y minutos. Un temporizador, minutos." }
    ]
  ),
  "es:min:s": piece(
    "De minutos a segundos se cronometra un deporte, una pieza o una cuenta atrás.",
    [
      "Un minuto son 60 segundos. Dos minutos son 120 segundos. Un minuto y medio son 90 segundos. Las pulsaciones por minuto son una frecuencia, no un tiempo que se multiplique por 60.",
      "Una vuelta de 3 minutos y 20 segundos ya viene mezclada: 3 × 60 + 20 = 200 segundos. No escribas 3,20 minutos si quieres decir 3:20. 3,20 minutos son 3 minutos y 12 segundos, porque 0,20 × 60 = 12.",
      "El segundo entero basta para una carrera. Para un intervalo de cámara, deja la décima si el reloj la tiene. La página no añade tiempo de reacción.",
      "Referencias: 1 min = 60 s, 5 min = 300 s y 10 min = 600 s."
    ],
    [
      { q: "¿3,20 minutos son tres minutos y veinte segundos?", a: "No. La coma es decimal. 0,20 minutos son 12 segundos. Tres minutos y veinte segundos se escriben 3:20 o 200 segundos." },
      { q: "¿Cuánto dura un cuarto de hora?", a: "15 minutos, 900 segundos." },
      { q: "¿Entra el pulso en reposo?", a: "No. Latidos por minuto es un ritmo. La página cuenta cuánto tiempo pasa." },
      { q: "¿Redondeo 90,5 segundos?", a: "A 91 segundos en un reloj normal. Deja la décima si estás editando audio." }
    ]
  ),
  "es:d:h": piece(
    "De días a horas se cuentan plazos, guardias y viajes que cruzan la medianoche.",
    [
      "Un día en esta página son 24 horas, no la fecha de calendario que puede durar 23 o 25 horas cuando se cambia el reloj. Dos días son 48 horas. Medio día, 0,5 días, son 12 horas.",
      "Tres días laborables no son 72 horas si la jornada de oficina es de 8. Escribe 3 × 8 si hablas de tiempo de trabajo. Un ferry de 1,5 días son 36 horas a bordo, digan lo que digan las fechas del billete.",
      "Redondea a la hora en un viaje y deja el decimal si el horario va en décimas de día. El horario de verano no entra. Un año, en otros sitios de la web, son 365,25 días, pero ese factor no se usa aquí.",
      "Referencias: 1 día = 24 h, 7 días = 168 h y 0,25 días = 6 h."
    ],
    [
      { q: "¿Un día son siempre 24 horas?", a: "En esta conversión, sí. El día en que se cambia la hora dura 23 o 25. Eso no se ve aquí." },
      { q: "¿Cuántas horas tiene una semana de cinco jornadas?", a: "40 horas si el día son 8. Cinco días enteros son 120 horas. Son preguntas distintas." },
      { q: "¿Qué son 0,1 días?", a: "2,4 horas, o sea 2 horas y 24 minutos." },
      { q: "¿Entran los husos?", a: "No. La página cuenta una duración, no qué hora es en otra ciudad." }
    ]
  ),
  "es:wk:d": piece(
    "De semanas a días se leen alquileres, cursos y plazos de incubación dados en semanas.",
    [
      "Una semana son siete días, 168 horas. Dos semanas son 14 días. Semana y media son 10,5 días, es decir 10 días y 12 horas. El mes no entra, porque no tiene un número fijo de días.",
      "Comparar un alquiler semanal con uno mensual exige saber cuántos días tiene ese mes. Cuatro semanas son 28 días, menos que la mayoría de los meses. Seis semanas de vacaciones son 42 días.",
      "No redondees 10,5 días a 11 si la hora de salida importa. Un embarazo dicho de 40 semanas son 280 días desde el inicio contado: es un convenio clínico, no un reloj biológico exacto.",
      "Referencias: 1 semana = 7 días, 4 semanas = 28 días y 52 semanas = 364 días."
    ],
    [
      { q: "¿Cuatro semanas son un mes?", a: "No. Son 28 días. Febrero tiene 28 o 29. Los demás, 30 o 31." },
      { q: "¿Cuántos días tienen 52 semanas?", a: "364. Un año común tiene 365, así que sobra un día. El bisiesto tiene 366." },
      { q: "¿Cuentan los festivos?", a: "No. Siete días son siete días aunque uno sea fiesta." },
      { q: "¿Qué es media semana?", a: "3,5 días, o sea tres días y doce horas." }
    ]
  ),
  "es:h:s": piece(
    "De horas a segundos se pasa en física, en una exposición o cuando el registro cuenta segundos y el plan está en horas.",
    [
      "Una hora son 3600 segundos: 60 minutos por 60 segundos. Dos horas son 7200 segundos. Media hora son 1800 segundos. Una décima de hora son 360 segundos, seis minutos.",
      "Una película de 1,75 horas son 6300 segundos. Un ensayo de 0,05 horas son 180 segundos, tres minutos. No escribas 1,75 horas como 1 hora y 75 minutos.",
      "El segundo entero basta para una película. En una carrera a centésimas, convierte primero los minutos y suma las centésimas al final, para no multiplicarlas por 3600 sin querer. La página convierte una duración, no una hora del reloj.",
      "Referencias: 1 h = 3600 s, 0,5 h = 1800 s y 24 h = 86 400 s."
    ],
    [
      { q: "¿Cuántos segundos tiene un día?", a: "86 400, si el día son 24 horas. Desde las horas, aún tienes que multiplicar por 24." },
      { q: "¿1,25 horas son 1 hora y 25 minutos?", a: "No. 0,25 horas son 15 minutos. 1,25 horas son 75 minutos, o 4500 segundos." },
      { q: "¿Sirve para un tiempo de obturación?", a: "Sí si el tiempo viene en horas, que es raro. 1/100 de segundo ya está en segundos." },
      { q: "¿Incluyo el segundo intercalar?", a: "No. 3600 es una hora ordinaria. El segundo intercalar se inserta algunos años en el tiempo atómico y no aparece aquí." }
    ]
  )
};
