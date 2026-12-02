function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const ES_1 = {
  "es:cm:in": piece(
    "El centímetro y la pulgada se cruzan en pantallas, tuberías y muebles que llegan con la ficha en pulgadas.",
    [
      "El centímetro es la centésima parte del metro y es la marca de casi cualquier metro de costura o cinta métrica en España y América Latina. La pulgada de esta página es la pulgada internacional: exactamente 2,54 centímetros. No es una pulgada antigua de un oficio local.",
      "Una tarjeta bancaria mide unos 8,56 cm de largo, es decir 8,56 ÷ 2,54 = 3,37 pulgadas. Un monitor de 27 pulgadas mide 68,58 cm en la diagonal, de esquina a esquina, no de lado a lado.",
      "El factor no se redondea. Lo que ves en la caja sí. Para un corte deja al menos dos decimales y no redondees a mitad de camino. Doce pulgadas son un pie: no trates una medida en pulgadas como si ya estuviera en pies.",
      "Referencias: 1 pulgada = 2,54 cm, 30 cm ≈ 11,81 pulgadas y 100 cm ≈ 39,37 pulgadas."
    ],
    [
      { q: "¿La pulgada es siempre 2,54 cm?", a: "En comercio y técnica actuales, sí. Las pulgadas históricas de algunos oficios no entran en esta página." },
      { q: "¿Por qué el ancho del televisor no coincide con las pulgadas?", a: "El número del anuncio es la diagonal. El ancho depende del formato de la imagen." },
      { q: "¿Cuántos decimales hacen falta en el taller?", a: "Dos decimales en pulgadas bastan para un mueble. Para una pieza de máquina es más seguro quedarse en milímetros." },
      { q: "¿Sirve la cinta métrica española?", a: "Si tiene pulgadas al dorso, úsalas. Si no, divide los centímetros entre 2,54." }
    ]
  ),
  "es:in:cm": piece(
    "Pasar de pulgadas a centímetros es el paso cuando un plano estadounidense tiene que cortarse con una sierra graduada en milímetros.",
    [
      "Multiplica por 2,54. Una pulgada es 2,54 cm y doce pulgadas, un pie, son 30,48 cm. Una yarda, 36 pulgadas, son 91,44 cm. La página convierte pulgadas sueltas, no pies ni yardas.",
      "Un tubo de 3/4 de pulgada no es 1,905 cm de paso interior en todos los catálogos: a menudo el nombre comercial no es la medida real. Convierte el número que te den, y comprueba si es diámetro exterior o el nombre de la rosca.",
      "Para un marco de cuadro, dos decimales bastan. Para un ajuste de eje, pasa el resultado a milímetros y no te quedes en 19 mm si el cálculo da 19,05. La diferencia se nota al montar.",
      "Comprobaciones: 1 in = 2,54 cm, 6 in = 15,24 cm y 12 in = 30,48 cm."
    ],
    [
      { q: "¿3/4 de pulgada son 2 cm?", a: "Son 1,905 cm. Decir 2 cm sobra casi un milímetro." },
      { q: "¿La pulgada de pantalla es la misma?", a: "Sí, 2,54 cm, pero solo mide la diagonal del panel." },
      { q: "¿Incluye el pie?", a: "No. Si el plano dice 5 pies 4 pulgadas, convierte los pies aparte y suma las pulgadas." },
      { q: "¿Redondeo para tela?", a: "Al centímetro siguiente hacia arriba si vas a cortar. El factor exacto sigue siendo 2,54." }
    ]
  ),
  "es:km:mi": piece(
    "El kilómetro y la milla aparecen al cruzar un cartel de Estados Unidos o del Reino Unido con el cuentakilómetros en kilómetros.",
    [
      "La milla estatutaria mide 1,609344 km. No es la milla náutica. 100 km son 62,14 millas. 1 km es 0,621 millas. En España y en casi toda América Latina la carretera está en kilómetros; la milla entra por el coche de alquiler o por una ficha técnica.",
      "Un trayecto de 42,195 km, la maratón, son 26,22 millas. Un límite de 70 mph en el Reino Unido no es 70 km/h: son unos 113 km/h. Esta página solo cambia la distancia, no la velocidad.",
      "Para un viaje basta un decimal. Para un odómetro que vas a contrastar, deja tres. No cambies de milla náutica a mitad del cálculo: 1 milla náutica son 1,852 km.",
      "Referencias: 1 km ≈ 0,621 mi, 10 km ≈ 6,21 mi y 50 km ≈ 31,07 mi."
    ],
    [
      { q: "¿Cien kilómetros son 60 millas?", a: "Son 62,1 millas. Sesenta se queda corto si comparas con un límite." },
      { q: "¿Es la milla del mar?", a: "No. La milla náutica es más larga, 1,852 km, y tiene otra página." },
      { q: "¿El cuentakilómetros del coche alquilado ya convierte?", a: "Si lo pones en millas, muestra millas. Esta página sirve para el cartel que sigue en kilómetros." },
      { q: "¿Afecta al consumo?", a: "No por sí sola. Litros a los 100 km y millas por galón son otra escala, y además se invierte." }
    ]
  ),
  "es:mi:km": piece(
    "De millas a kilómetros es la lectura de una guía o de un coche que aún piensa en millas.",
    [
      "Multiplica por 1,609344. Diez millas son 16,09 km. Cincuenta millas son 80,47 km. Una milla no es un kilómetro y medio redondo: 1,5 se pasa de largo en un viaje largo.",
      "En una carretera de Estados Unidos, 100 millas de un punto a otro son 160,9 km. El tiempo depende de la velocidad, que esta página no calcula. Si el texto dice millas náuticas, no uses este factor.",
      "Redondea al kilómetro en un mapa de carretera y a dos decimales si vas a sumar etapas. No mezcles la milla con el kilómetro escandinavo antiguo de 10 km.",
      "Comprobaciones: 1 mi = 1,609 km, 5 mi = 8,047 km y 26,2 mi ≈ 42,16 km."
    ],
    [
      { q: "¿Una milla es 1,6 km?", a: "1,609 km. Para un cartel basta 1,6. Para sumar muchas etapas, usa 1,609." },
      { q: "¿Las millas del Reino Unido son distintas?", a: "La milla estatutaria es la misma. Lo que cambia a menudo es el galón, no la milla." },
      { q: "¿Puedo convertir una velocidad aquí?", a: "No. Millas por hora tienen su propia página. Una distancia no es una velocidad." },
      { q: "¿Qué hago con una fracción, como 3,5 millas?", a: "3,5 × 1,609344 = 5,63 km. La coma es decimal, no separa millas y yardas." }
    ]
  ),
  "es:m:ft": piece(
    "El metro y el pie se encuentran en techos, piscinas y fichas de apartamentos escritas en feet.",
    [
      "Un pie internacional mide 0,3048 m. Un metro son unos 3,281 pies. Tres metros de techo son 9,84 pies. Una persona de 1,80 m mide 5 pies y 10,9 pulgadas, no «6 pies» salvo que redondees de más.",
      "Un piso anunciado con techos de 9 pies tiene 2,74 m. En España eso se entiende mejor en metros. No conviertas cada lado, redondees y luego multipliques si lo que buscas es superficie: el error se eleva al cuadrado.",
      "Para una altura de puerta, dos decimales en metros. Para un andamio, el centímetro. Doce pulgadas hacen un pie; si la ficha mezcla 6' 2\", separa pies y pulgadas antes de pasar a metros.",
      "Referencias: 1 m ≈ 3,281 ft, 2 m ≈ 6,562 ft y 10 m ≈ 32,81 ft."
    ],
    [
      { q: "¿1,80 m son 6 pies?", a: "Son 5,91 pies, unos 5 pies y 11 pulgadas. Seis pies son 1,83 m." },
      { q: "¿El pie de Estados Unidos y el británico coinciden?", a: "El pie internacional, sí: 0,3048 m. Esta página usa ese." },
      { q: "¿Sirve para la superficie del piso?", a: "No directamente. Primero calcula los metros cuadrados o los pies cuadrados y convierte el área al final." },
      { q: "¿Cómo leo 5' 8\"?", a: "Cinco pies y ocho pulgadas: 5 × 0,3048 + 8 × 0,0254 = 1,727 m." }
    ]
  ),
  "es:ft:m": piece(
    "De pies a metros es lo que pide un plano en feet cuando la obra se marca con un metro.",
    [
      "Multiplica por 0,3048. Diez pies son 3,048 m. Cien pies son 30,48 m. Un pie no es 30 cm justos: son 30,48 cm, y en una fachada larga esa diferencia se acumula.",
      "Una habitación de 12 por 15 pies mide 3,66 m por 4,57 m. El área es 16,7 m² si multiplicas después de convertir sin redondear de más. Si redondeas cada lado a 3,7 y 4,6, el área ya no cuadra con el plano.",
      "Deja dos decimales en metros para un replanteo y el centímetro para un mueble. No confundas el pie con el pie cuadrado ni con el pie cúbico.",
      "Comprobaciones: 1 ft = 0,305 m, 6 ft = 1,829 m y 30 ft = 9,144 m."
    ],
    [
      { q: "¿Puedo usar 0,30 m por pie?", a: "Para un vistazo. En una medida de obra usa 0,3048, o te faltan 4,8 mm por pie." },
      { q: "¿Y si el plano dice pies y pulgadas?", a: "Pasa las pulgadas a fracción de pie, o a metros por su lado, y suma. Ocho pulgadas son 0,203 m." },
      { q: "¿El resultado es una altura o un área?", a: "Una longitud. El área pide dos lados. El volumen, tres." },
      { q: "¿Sirve para la profundidad de una piscina?", a: "Sí. Seis pies de agua son 1,83 m. La página no dice si es seguro bucear." }
    ]
  ),
  "es:m:yd": piece(
    "El metro y la yarda salen en campos, telas y reglas antiguas que aún cuentan de tres en tres pies.",
    [
      "Una yarda son exactamente 0,9144 m, tres pies. Un metro son unas 1,094 yardas. No es lo mismo que un metro: se quedan cortos unos 8,6 cm.",
      "Diez metros de tela son 10,94 yardas. Un campo de fútbol americano, 100 yardas entre zonas de anotación, mide 91,44 m. En España la tela se vende por metros; la yarda aparece en patrones estadounidenses.",
      "Para comprar tela, redondea hacia arriba a la décima de yarda o al decímetro, según quién corte. No uses la yarda cuadrada si solo mediste un largo.",
      "Referencias: 1 m ≈ 1,094 yd, 5 m ≈ 5,468 yd y 100 m ≈ 109,4 yd."
    ],
    [
      { q: "¿Una yarda es un metro?", a: "No. Es 91,44 cm. En una cortina de varias piezas se nota." },
      { q: "¿Cuántos pies tiene?", a: "Tres. Y cada pie, doce pulgadas. Esta página no desglosa las pulgadas." },
      { q: "¿Sirve para la superficie de un jardín?", a: "Solo si conviertes el área ya calculada. Una yarda de lado no es una yarda cuadrada convertida con este factor." },
      { q: "¿En América Latina se usa la yarda?", a: "Poco en la calle. Sí en deporte estadounidense y en algunos patrones de costura." }
    ]
  ),
  "es:yd:m": piece(
    "De yardas a metros conviene cuando un patrón o un campo viene contado de a tres pies.",
    [
      "Multiplica por 0,9144. Una yarda es 0,9144 m. Diez yardas son 9,144 m. Cien yardas son 91,44 m. Si alguien dice «casi un metro», se deja 8,6 cm en el camino.",
      "Un rollo de 5 yardas de cinta son 4,57 m. Si el dependiente corta 4,5 m, faltan 7 cm. En un campo, 50 yardas de una banda a otra son 45,72 m.",
      "Dos decimales bastan para tela. Para un replanteo deportivo, el centímetro. No conviertas yardas cuadradas con este número.",
      "Comprobaciones: 1 yd = 0,914 m, 3 yd = 2,743 m y 20 yd = 18,29 m."
    ],
    [
      { q: "¿Puedo restar y decir que la yarda es un metro menos 9 cm?", a: "Casi: faltan 8,56 cm. Para una pieza, mejor 0,9144." },
      { q: "¿La yarda textil es la misma?", a: "La internacional, sí. Algunos oficios antiguos tenían la suya. Esta página no las usa." },
      { q: "¿Cómo paso 2 yardas y 1 pie?", a: "Dos yardas son 1,829 m y un pie son 0,305 m. Juntos, 2,134 m. El pie no es un tercio que puedas ignorar." },
      { q: "¿Sirve para velocidad?", a: "No. Una yarda no es una yarda por segundo." }
    ]
  ),
  "es:mm:in": piece(
    "El milímetro y la pulgada se juntan en tornillos, brocas y planos mecánicos.",
    [
      "Un milímetro es la milésima del metro. Una pulgada son 25,4 mm exactos. Por eso 1 mm es 0,03937 pulgadas. En un taller métrico el milímetro manda; la pulgada entra con la herramienta importada.",
      "Una broca de 10 mm es 0,394 pulgadas, no 3/8. Tres octavos de pulgada son 9,525 mm. Si el agujero es para un tornillo de 10 mm, la broca de 3/8 se queda corta.",
      "En mecánica deja tres decimales en pulgadas o quédate en décimas de milímetro. No llames pulgada a la línea de la regla que en realidad es un centímetro.",
      "Referencias: 1 mm ≈ 0,0394 in, 25,4 mm = 1 in y 5 mm ≈ 0,197 in."
    ],
    [
      { q: "¿10 mm son 3/8 de pulgada?", a: "No. 3/8 son 9,525 mm. Diez milímetros son 0,394 pulgadas." },
      { q: "¿Cuántos milímetros tiene la pulgada?", a: "25,4 exactos. Es el mismo 2,54 cm, escrito en milímetros." },
      { q: "¿Sirve para el paso de una rosca?", a: "Solo si te dan una longitud. El paso métrico y el UNC no se convierten con buena voluntad: hay que leer la norma." },
      { q: "¿Redondeo en chapa?", a: "A la décima de milímetro si la herramienta lo permite. 0,1 mm ya es mucho en un ajuste." }
    ]
  ),
  "es:nmi:km": piece(
    "La milla náutica y el kilómetro se usan en cartas, aviones y partes meteorológicos.",
    [
      "La milla náutica internacional mide 1,852 km exactos. No es la milla de la carretera, que mide 1,609 km. Un nudo es una milla náutica por hora; esta página solo convierte la distancia.",
      "Un tramo de 30 millas náuticas son 55,56 km. Sesenta millas náuticas, un grado de latitud aproximado, son 111,12 km. En un parte de viento, «20 millas» puede ser náutico: léelo antes de usar la milla de coche.",
      "Dos decimales en kilómetros bastan para una derrota. No redondees 1,852 a 2 si vas a sumar muchas horas: el error crece.",
      "Comprobaciones: 1 nmi = 1,852 km, 10 nmi = 18,52 km y 100 nmi = 185,2 km."
    ],
    [
      { q: "¿Por qué 1,852?", a: "Es la longitud acordada de la milla náutica en kilómetros. Viene de un minuto de arco de meridiano, ya fijado en ese número." },
      { q: "¿Es lo mismo que una milla?", a: "No. La de carretera es más corta. Confundirlas desvía una etapa en un 15 %." },
      { q: "¿El resultado es velocidad?", a: "No. Para nudos, la página de velocidad parte de 1,852 km/h por nudo." },
      { q: "¿Sirve en el aire y en el mar?", a: "Sí para la distancia en millas náuticas. No dice si es sobre el suelo o a través del agua." }
    ]
  ),
  "es:cm:m": piece(
    "De centímetros a metros solo se corre la coma. Cien centímetros son un metro.",
    [
      "No hay otro factor. 150 cm son 1,5 m. 80 cm son 0,8 m. 5 cm son 0,05 m. El error típico es mover la coma un sitio de menos y convertir una mesa de 75 cm en 7,5 m.",
      "Una puerta de 203 cm son 2,03 m. Una encimera de 60 cm es 0,60 m. En un plano de arquitectura el metro es la unidad; en la cinta, el centímetro. Es el mismo largo.",
      "No redondees 1,75 m a 2 m si vas a encargar una cortina. El centímetro que tiras son 1 cm de tela, no un detalle.",
      "Referencias: 100 cm = 1 m, 250 cm = 2,5 m y 30 cm = 0,3 m."
    ],
    [
      { q: "¿1,2 m son 120 cm o 12 cm?", a: "120 cm. El metro tiene cien centímetros, no diez." },
      { q: "¿Hace falta redondear?", a: "No, si conservas dos decimales. 175 cm son 1,75 m exactos." },
      { q: "¿Y los milímetros?", a: "Diez milímetros son un centímetro. Para pasar de milímetros a metros mueve la coma tres sitios, no dos." },
      { q: "¿Sirve para un área?", a: "No. Si los dos lados están en centímetros, el área sale en centímetros cuadrados. Esta página solo cambia una longitud." }
    ]
  ),
  "es:kg:lb": piece(
    "El kilogramo y la libra se cruzan en básculas, equipaje y fichas que aún pesan en pounds.",
    [
      "La libra avoirdupois pesa exactamente 0,45359237 kg. Un kilogramo son unas 2,205 libras. No es la libra troy del oro ni la onza fluida, que es volumen.",
      "Una maleta de 23 kg son 50,7 libras. El límite de 50 lb de muchas aerolíneas es 22,7 kg, no 23. Una persona de 70 kg pesa 154 libras. En España y en la mayor parte de América Latina la compra se pesa en kilos; la libra entra por una báscula importada o por una dieta escrita en Estados Unidos.",
      "Para la compra, un decimal en libras. Para una dosis, no pases por libras: quédate en gramos. Stone, la unidad británica de 14 libras, es otra página.",
      "Referencias: 1 kg ≈ 2,20 lb, 5 kg ≈ 11,0 lb y 10 kg ≈ 22,0 lb."
    ],
    [
      { q: "¿Un kilo son dos libras?", a: "Son 2,20 libras. Dos libras son 0,91 kg." },
      { q: "¿La libra del súper en algunos países es esta?", a: "Si es la libra avoirdupois de 453,6 g, sí. Confírmalo en la báscula: a veces «libra» se usa de forma laxa." },
      { q: "¿Incluye la onza?", a: "Dieciséis onzas hacen una libra. Esta página convierte el kilogramo entero, no la onza suelta." },
      { q: "¿Sirve para el peso de un bebé en onzas?", a: "Mejor la página de gramos y onzas. Aquí el salto es grande para una cifra pequeña." }
    ]
  ),
  "es:lb:kg": piece(
    "De libras a kilogramos es la lectura de una báscula o de una ficha que dice lb.",
    [
      "Multiplica por 0,45359237. Diez libras son 4,54 kg. Cien libras son 45,36 kg. Una libra no es medio kilo: es un poco menos, 453,6 g.",
      "Un saco de 50 lb de pienso son 22,7 kg. Si la receta pide 2 lb de harina, son 907 g, no un kilo. En cocina, esa diferencia cambia el pan.",
      "Para una persona, un decimal en kilos. Para una fórmula, quédate en gramos. No uses la libra troy: pesa unos 373 g y no es la de la báscula de baño.",
      "Comprobaciones: 1 lb = 0,454 kg, 5 lb = 2,268 kg y 20 lb = 9,07 kg."
    ],
    [
      { q: "¿Puedo dividir entre 2,2?", a: "Sí para un vistazo. 2,2 libras son casi 1 kg. Para un envío, usa 0,4536." },
      { q: "¿Y las onzas que vienen al lado, como 5 lb 4 oz?", a: "Cuatro onzas son 113 g. Súmalas a los 2,268 kg de las cinco libras: 2,38 kg." },
      { q: "¿La libra de oro es esta?", a: "No. El oro se pesa en onza troy. Esta libra es la del comercio cotidiano." },
      { q: "¿Sirve para el equipaje de mano?", a: "Sí. Ocho libras son 3,6 kg. Mira si la aerolínea habla de lb o de kg antes de hacer la cola." }
    ]
  ),
  "es:g:oz": piece(
    "El gramo y la onza se encuentran en cocina, suplementos y paquetes pequeños.",
    [
      "La onza avoirdupois pesa 28,349523125 g, la dieciseisava parte de la libra. No es la onza fluida, que mide volumen, ni la onza troy.",
      "Cien gramos de queso son 3,53 onzas. Una onza de jamón son 28,3 g, no 30. Cuatro onzas, un cuarto de libra, son 113,4 g. En una receta de Estados Unidos, «4 oz» de sólido es peso; «4 fl oz» es volumen.",
      "En cocina, el gramo entero basta. En joyería no uses esta onza. Para un medicamento, lee si la etiqueta dice g, mg u oz antes de convertir.",
      "Referencias: 1 oz = 28,35 g, 8 oz = 226,8 g y 100 g ≈ 3,53 oz."
    ],
    [
      { q: "¿Una onza son 30 gramos?", a: "28,35 g. Treinta se pasa. En un guiso no importa; en una masa de pan, sí." },
      { q: "¿Es la onza de un vaso?", a: "No. fl oz es volumen, unos 29,6 ml. La etiqueta tiene que decir oz a secas, o weight." },
      { q: "¿Cuántas onzas tiene una libra?", a: "Dieciséis. Media libra son 8 onzas, 227 g." },
      { q: "¿Sirve para el oro?", a: "No. La onza troy pesa 31,1 g. Esta página no la usa." }
    ]
  ),
  "es:oz:g": piece(
    "De onzas a gramos se pasa cuando un paquete o una receta está escrito en oz y la báscula marca gramos.",
    [
      "Multiplica por 28,3495. Dos onzas son 56,7 g. Ocho onzas son 226,8 g. Dieciséis onzas, una libra, son 453,6 g.",
      "Un filete de 6 oz pesa 170 g. Si el carnicero corta 150 g, no es lo mismo. Una tableta que dice 1 oz de chocolate son 28 g, no la onza líquida de una taza.",
      "Redondea al gramo en la cocina. Si la cifra es de laboratorio, conserva el decimal. No interpretes oz como onza fluida solo porque el producto se bebe: lee el símbolo.",
      "Comprobaciones: 1 oz = 28,3 g, 4 oz = 113,4 g y 12 oz = 340,2 g."
    ],
    [
      { q: "¿4 oz de mantequilla son 113 g?", a: "Sí, si es peso. Una barra estadounidense de mantequilla suele ser 4 oz, unos 113 g. Una pastilla europea de 250 g es otra cosa." },
      { q: "¿Y 12 oz de una lata?", a: "Si dice fl oz, son unos 355 ml, no 340 g. El peso solo coincide de cerca con el agua." },
      { q: "¿Puedo usar 28 g?", a: "Para cocinar, sí. El valor definido es 28,3495 g." },
      { q: "¿La onza de perfume es esta?", a: "Casi nunca. El frasco suele estar en mililitros. Si dice oz a secas, confirma si es peso o volumen." }
    ]
  ),
  "es:kg:st": piece(
    "El kilogramo y la stone salen en básculas y fichas clínicas del Reino Unido.",
    [
      "Una stone son 14 libras, exactamente 6,35029318 kg. No se usa en España ni en la mayor parte de América Latina. Una persona de 70 kg pesa 11 stone y 0,3 libras, que en la práctica se dice 11 st 0 lb si se redondea, o 11 st 0,3 lb si no.",
      "80 kg son 12,60 stone, es decir 12 stone y unas 8,3 libras. 50 kg son 7,87 stone. La forma británica parte la cifra: las libras que sobran van al lado, de 0 a 13.",
      "Para una conversación basta una stone entera. Para una historia clínica, conserva la libra. No conviertas stone a toneladas ni la confundas con la piedra de otros oficios.",
      "Referencias: 1 st = 6,35 kg, 10 st = 63,5 kg y 15 st = 95,3 kg."
    ],
    [
      { q: "¿Cómo se escribe 70 kg en stone?", a: "11 stone y 0,3 libras, aproximadamente 11 st. Doce stone serían 76,2 kg." },
      { q: "¿Se usa en España?", a: "No en la vida diaria. Aparece en páginas y básculas británicas." },
      { q: "¿La stone incluye la libra?", a: "Catorce libras justas. Si te dicen 10 st 7 lb, son 10 × 6,35029318 kg más 7 × 0,45359237 kg." },
      { q: "¿Sirve para un paquete?", a: "Sí como peso, pero es una unidad rara fuera del peso corporal en el Reino Unido." }
    ]
  ),
  "es:g:kg": piece(
    "De gramos a kilogramos se corre la coma tres sitios. Mil gramos son un kilogramo.",
    [
      "250 g son 0,25 kg. 750 g son 0,75 kg. 1500 g son 1,5 kg. El fallo habitual es leer 250 g como 2,5 kg, diez veces de más, y encargar de más en el mercado.",
      "Una receta de 200 g de arroz es 0,2 kg. Un paquete de kilo ya trae la cifra. No hace falta convertir si la báscula y la receta están en la misma unidad.",
      "No redondees 0,125 kg a 0,1 kg si estás haciendo repostería: son 25 g de diferencia. El peso no es el volumen: 1 kg de harina no ocupa 1 litro.",
      "Comprobaciones: 100 g = 0,1 kg, 500 g = 0,5 kg y 2000 g = 2 kg."
    ],
    [
      { q: "¿500 g son medio kilo?", a: "Sí, exacto. No hay redondeo." },
      { q: "¿Y 125 g?", a: "0,125 kg. Si tu báscula solo muestra un decimal, verás 0,1 kg y te faltan 25 g." },
      { q: "¿El kilogramo pesa lo mismo en la Luna?", a: "La masa sí. Lo que cambia es el peso. Esta página habla de masa, la que marca una balanza de cocina comparando." },
      { q: "¿Puedo usarlo para mililitros?", a: "Solo con agua, y aun así es otra magnitud. El aceite no pesa 1 g por mililitro." }
    ]
  ),
  "es:t:lb": piece(
    "La tonelada métrica y la libra se cruzan en cargas, pienso y fichas que mezclan t y lb.",
    [
      "La tonelada de esta página es la métrica: 1000 kg, unas 2204,62 libras. No es la tonelada corta de Estados Unidos, 2000 libras, ni la larga británica, 2240 libras. Un camión de 2 t lleva 4409 lb si la tonelada es métrica.",
      "Media tonelada son 1102 lb. Un palé de 0,4 t son 882 lb. Si el albarán estadounidense dice «ton» sin más, pregunta cuál: la diferencia entre 2000 y 2205 libras es un 10 %.",
      "Para un camión, la libra entera sobra; deja el kilo. Para un contrato, escribe «tonelada métrica» al lado del número. No conviertas toneladas cortas con este factor y las des por buenas.",
      "Referencias: 1 t = 2205 lb, 0,5 t = 1102 lb y 0,1 t = 220 lb."
    ],
    [
      { q: "¿Una tonelada son 2000 libras?", a: "La corta estadounidense, sí. La métrica, no: son 2205 libras. Esta página usa la métrica." },
      { q: "¿Y la tonelada larga?", a: "2240 libras, unos 1016 kg. No está en este factor." },
      { q: "¿Sirve para el peso de un coche?", a: "Sí. Un coche de 1,4 t pesa unas 3086 libras." },
      { q: "¿Debo decir toneladas o kg en un albarán europeo?", a: "El kilogramo o la tonelada métrica. La libra se entiende mal en un muelle español." }
    ]
  ),
  "es:mg:g": piece(
    "El miligramo y el gramo son el paso de una dosis a la cifra que cabe en una báscula de cocina, que casi nunca llega tan abajo.",
    [
      "Mil miligramos son un gramo. 500 mg son 0,5 g. 250 mg son 0,25 g. 5 mg son 0,005 g. En un medicamento la coma importa: correrla un sitio multiplica la dosis por diez.",
      "Un comprimido de 400 mg es 0,4 g. No lo peses en una báscula de cocina que salta de gramo en gramo. Para café o harina, el gramo basta y el miligramo es teatro.",
      "La página no dice cómo partir un comprimido ni sustituye el prospecto. Solo cambia el prefijo. Microgramos son otra escala: 1000 µg son 1 mg.",
      "Comprobaciones: 1000 mg = 1 g, 100 mg = 0,1 g y 2500 mg = 2,5 g."
    ],
    [
      { q: "¿500 mg son 5 g?", a: "No. Son 0,5 g. Cinco gramos serían 5000 mg." },
      { q: "¿Puedo medir 50 mg con una cuchara?", a: "No con fiabilidad. Una cucharadita de polvo no es una masa fija." },
      { q: "¿El miligramo del suplemento es peso?", a: "Sí. Si el envase dice ml, es volumen y esta página no sirve." },
      { q: "¿Qué hago con microgramos?", a: "Divide entre mil para pasar a miligramos y, si hace falta, otra vez para llegar a gramos. No lo hagas de un salto sin contar los ceros." }
    ]
  ),
  "es:C:F": piece(
    "Celsius y Fahrenheit se cruzan en el parte, en el horno y en una fiebre contada desde Estados Unidos.",
    [
      "Celsius pone 0 en la congelación del agua y 100 en la ebullición. Fahrenheit pone 32 y 212 en esos mismos puntos. La cuenta es multiplicar por 9/5 y sumar 32. No basta con duplicar.",
      "20 °C son 68 °F, no 70. 37 °C, la fiebre que se vigila, son 98,6 °F. 180 °C de horno son 356 °F. Un día de 0 °C son 32 °F: seguir en manga corta no es lo mismo que un día de 0 °F, que son −18 °C.",
      "Para el tiempo, el grado entero. Para el horno, el paso de 5 °C que tenga el mando. Para un laboratorio, la décima. La página no sabe si el termómetro estaba al sol.",
      "Referencias: 0 °C = 32 °F, 100 °C = 212 °F y −40 °C = −40 °F, el único punto en que coinciden."
    ],
    [
      { q: "¿Por qué no multiplicar por dos?", a: "Porque los grados no tienen el mismo tamaño y el cero no está en el mismo sitio. 20 °C son 68 °F, no 40." },
      { q: "¿37 °C es fiebre en Fahrenheit?", a: "98,6 °F es la cifra clásica de la temperatura corporal media, no un diagnóstico. 38 °C son 100,4 °F." },
      { q: "¿El horno a 180 °C es 350 °F?", a: "356 °F. Muchas recetas redondean a 350. Para un bizcocho fino, la diferencia se nota." },
      { q: "¿Y el kelvin?", a: "Está a 273,15 por encima del Celsius. Tiene su propia página." }
    ]
  ),
  "es:F:C": piece(
    "De Fahrenheit a Celsius se resta 32 y se multiplica por 5/9. El orden importa.",
    [
      "32 °F son 0 °C. 212 °F son 100 °C. 70 °F, un interior templado en Estados Unidos, son 21,1 °C. 100 °F a la sombra son 37,8 °C, calor de verdad, no «casi 40 °C» ni «el doble de 50».",
      "Una fiebre de 102 °F son 38,9 °C. Un horno a 375 °F son 190,6 °C, cerca de 190. Si olvidas restar 32, 70 °F se convierten en 39 °C y el parte parece un agosto.",
      "Para la calle, el grado. Para el horno, acerca al paso del mando. No uses la misma cuenta para kelvin.",
      "Comprobaciones: 50 °F = 10 °C, 68 °F = 20 °C y 0 °F = −17,8 °C."
    ],
    [
      { q: "¿72 °F son 22 °C?", a: "22,2 °C. Decir 22 es razonable en casa. En un protocolo, deja el decimal." },
      { q: "¿Qué pasa si solo resto 32?", a: "Te quedas con la diferencia en grados Fahrenheit, que son más pequeños. Hay que multiplicar por 5/9." },
      { q: "¿−40 existe en las dos escalas?", a: "Sí. −40 °F son −40 °C. Es el cruce, no una regla general." },
      { q: "¿Sirve para la temperatura de un vino?", a: "Sí como número. 55 °F son 12,8 °C, un blanco fresco. La página no dice si esa copa está bien." }
    ]
  ),
  "es:C:K": piece(
    "Celsius y kelvin comparten el tamaño del grado. Solo cambia el cero.",
    [
      "El kelvin empieza en el cero absoluto. 0 °C son 273,15 K. No se dice «grados kelvin». Se suma 273,15. 20 °C son 293,15 K. 100 °C son 373,15 K.",
      "En la cocina nadie usa kelvin. En un dato de física o en una ficha de un sensor, sí. Un cuerpo a 37 °C está a 310,15 K. La diferencia entre 20 °C y 25 °C sigue siendo 5 K, no 5 más 273.",
      "No pongas el símbolo de grado delante de K. Para el tiempo diario, quédate en Celsius. El factor es exacto: no redondees 273,15 a 273 si vas a restar después y te importa la décima.",
      "Referencias: 0 °C = 273,15 K, −273,15 °C = 0 K y 25 °C = 298,15 K."
    ],
    [
      { q: "¿Se dice grados kelvin?", a: "No. Se dice kelvin, símbolo K, sin el circulito del grado." },
      { q: "¿Puedo sumar 273?", a: "Para un vistazo. El valor definido es 273,15. En un cálculo encadenado esa décima cuenta." },
      { q: "¿El tamaño del grado es el mismo?", a: "Sí. Una subida de 1 °C es una subida de 1 K. Lo que no coincide es el cero." },
      { q: "¿Sirve para el color de una lámpara?", a: "El número en kelvin de una bombilla es temperatura de color, una convención. Esta página solo traslada una temperatura termodinámica." }
    ]
  ),
  "es:K:C": piece(
    "De kelvin a Celsius se resta 273,15. El grado mide lo mismo; el cero, no.",
    [
      "273,15 K son 0 °C. 293,15 K son 20 °C. 373,15 K son 100 °C. 0 K son −273,15 °C, y no hay temperatura por debajo en esta escala.",
      "Un sensor que marca 310 K está a 36,85 °C, cerca de la fiebre que se vigila, no a 310 °C. El error de olvidar la resta es enorme. En un horno industrial, 500 K son 226,85 °C.",
      "Para un dato de laboratorio deja dos decimales. Para explicarlo en la calle, el grado Celsius entero. No pongas el símbolo ° delante de la cifra en kelvin.",
      "Comprobaciones: 273 K ≈ −0,15 °C, 300 K = 26,85 °C y 255 K = −18,15 °C."
    ],
    [
      { q: "¿300 K son 27 °C?", a: "26,85 °C. Decir 27 es justo para una habitación. Para un ensayo, no." },
      { q: "¿Puede salir un número negativo?", a: "Sí, siempre que el kelvin sea menor de 273,15. 250 K son −23 °C." },
      { q: "¿El cero absoluto se alcanza?", a: "En esta página es el cero de la escala, no un logro de laboratorio." },
      { q: "¿Y Fahrenheit?", a: "Hay que pasar por Celsius o usar la página que sale de Fahrenheit. No restes 273 a una cifra en °F." }
    ]
  ),
  "es:F:K": piece(
    "Fahrenheit y kelvin no comparten ni el cero ni el tamaño del grado. Hay que hacer las dos cuentas.",
    [
      "Primero se pasa a Celsius, restando 32 y multiplicando por 5/9, y luego se suman 273,15. 32 °F son 273,15 K. 212 °F son 373,15 K. 68 °F son 293,15 K.",
      "Un congelador a 0 °F está a 255,37 K, unos −18 °C. Un día de 100 °F está a 310,93 K. Si solo sumas 273 a los Fahrenheit, el resultado no significa nada.",
      "En la práctica casi nadie salta de °F a K de un tirón, salvo en un ejercicio. Deja un decimal en kelvin si la Fahrenheit de partida tenía uno. La página no convierte «temperatura de color» de una lámpara.",
      "Referencias: 0 °F = 255,37 K, 32 °F = 273,15 K y 98,6 °F = 310,15 K."
    ],
    [
      { q: "¿Hay un atajo fiable?", a: "K = (F − 32) × 5/9 + 273,15. Saltarse uno de los dos pasos desvía cientos de kelvin o unas decenas, según cuál olvides." },
      { q: "¿−40 °F cuántos kelvin son?", a: "233,15 K. Porque −40 °F son −40 °C, y a eso se le suman 273,15." },
      { q: "¿El grado Fahrenheit cabe varias veces en el kelvin?", a: "El kelvin es más grande: 1 K = 1,8 °F. Por eso no se suma a secas." },
      { q: "¿Sirve para una estrella o para una bombilla?", a: "Para una temperatura termodinámica, sí. La cifra en kelvin impresa en una lámpara es otra convención." }
    ]
  )
};
