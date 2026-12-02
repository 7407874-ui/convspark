function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const ES_3 = {
  "es:MB:GB": piece(
    "De megabyte a gigabyte se usan prefijos decimales. En esta página, mil megabytes son un gigabyte.",
    [
      "MB y GB van de mil en mil. 1 GB son 1000 MB, no 1024. El 1024 pertenece al mebibyte y al gibibyte, que tienen otro nombre. Un disco que dice 1 TB casi siempre usa el mismo paso de mil.",
      "Un archivo de 2500 MB son 2,5 GB. Un juego de 80 GB son 80 000 MB. Un teléfono con 128 GB libres cabe 128 000 MB si el fabricante contó en decimal, que es lo habitual en la caja.",
      "El sistema operativo a menudo enseña gibibytes y escribe GB. Entonces 128 GB se ven como unos 119 GiB. Esta página no cambia a esa cuenta. Un decimal para un archivo y el entero para un disco.",
      "Referencias: 1000 MB = 1 GB, 500 MB = 0,5 GB y 1 MB = 0,001 GB."
    ],
    [
      { q: "¿Por qué 1 GB no son 1024 MB?", a: "Los fabricantes de almacenamiento usan 1000. La memoria y algunos programas usan 1024 y entonces deberían decir MiB y GiB." },
      { q: "¿Por qué el ordenador muestra menos que la caja?", a: "La caja cuenta a menudo en miles de millones de bytes. El ordenador divide entre 1024 varias veces. No falta disco: cambia la unidad." },
      { q: "¿Entra el sistema de archivos?", a: "No. La página cambia el prefijo. El formato y los archivos del sistema ocupan lo suyo." },
      { q: "¿MB y Mb son lo mismo?", a: "No. MB es megabyte. Mb es megabit, ocho veces menos. La velocidad de red suele ir en megabits." }
    ]
  ),
  "es:GB:MB": piece(
    "De gigabyte a megabyte hace falta cuando el límite está en GB y el archivo se informa en MB.",
    [
      "Multiplica por 1000. 1 GB son 1000 MB. 2,5 GB son 2500 MB. 0,2 GB son 200 MB. Un paso de menos deja la décima parte. Un paso de más pide diez veces más sitio.",
      "Un límite de correo de 25 MB son 0,025 GB. Una película de 4 GB son 4000 MB. Una memoria de 64 GB cabe 64 000 MB en cuenta decimal, antes de que el sistema de archivos cobre lo suyo.",
      "Deja el megabyte entero. No redondees 2500 a 3000. Un gibibyte son 1024 MiB y no se multiplica por 1000 si la fuente dijo GiB.",
      "Comprobaciones: 1 GB = 1000 MB, 8 GB = 8000 MB y 0,5 GB = 500 MB."
    ],
    [
      { q: "¿Cuántos MB son 1,5 GB?", a: "1500 MB. Una vez y media mil." },
      { q: "¿Por qué una memoria de 64 GB no admite 64 GB de archivos?", a: "El sistema de archivos, el tamaño de bloque y un ordenador que quizá muestre GiB. La conversión en sí son 64 000 MB exactos." },
      { q: "¿GB y GiB se intercambian?", a: "No. 1 GiB son unos 1,074 GB. Esta página se queda en el gigabyte decimal." },
      { q: "¿Sirve para una velocidad de descarga?", a: "Solo si la velocidad también está en bytes. Megabits por segundo es otra unidad." }
    ]
  ),
  "es:kB:MB": piece(
    "De kilobyte a megabyte se sube de mil en mil, para registros, correo y paquetes pequeños.",
    [
      "1 MB son 1000 kB en esta página. 1 kB son 1000 bytes. El kibibyte, KiB, son 1024 bytes y no es lo mismo. Un texto de unos kilobytes casi no se ve en megabytes.",
      "Un adjunto de 2400 kB son 2,4 MB. Un límite de 10 MB cabe 10 000 kB. 500 kB son 0,5 MB. Mueve la coma tres sitios.",
      "Un decimal en MB para un adjunto. Por debajo de 100 kB, deja los kilobytes o una vista grosera imprime 0,0 MB. El kilobit de red es ocho veces más pequeño como byte.",
      "Referencias: 1000 kB = 1 MB, 100 kB = 0,1 MB y 3500 kB = 3,5 MB."
    ],
    [
      { q: "¿1 MB son 1024 kB?", a: "Aquí no. El megabyte decimal son 1000 kilobytes. 1024 es de KiB a MiB." },
      { q: "¿Cuánto ocupa una página de texto?", a: "A menudo unas decenas de kilobytes, muy por debajo de 0,1 MB. Lo que llena el megabyte son las fotos." },
      { q: "¿El correo usa 1000 o 1024?", a: "Los límites suelen ser megabytes decimales. Usa 1000 si el proveedor no dice otra cosa." },
      { q: "¿En qué se diferencia de kbps?", a: "kbps son kilobits por segundo, una velocidad. kB son kilobytes, un tamaño." }
    ]
  ),
  "es:MiB:MB": piece(
    "Del mebibyte al megabyte se traduce la medida binaria de la memoria a la decimal de la caja.",
    [
      "Un mebibyte son 1024 × 1024 bytes, 1 048 576 bytes. Un megabyte son 1 000 000 bytes. Por eso 1 MiB equivalen a 1,048576 MB. La RAM y algunas herramientas cuentan en MiB y escriben MB.",
      "8 GiB de memoria son 8192 MiB, que son 8590 MB si alguien insiste en megabytes decimales. La diferencia ronda el 4,9 %. Un archivo de 100 MiB son 104,9 MB.",
      "Tres decimales si comparas un archivo pequeño con un límite en MB. Para un disco entero, un decimal. No cambies MiB por MB en un contrato sin decir cuál quieres decir.",
      "Referencias: 1 MiB = 1,049 MB, 512 MiB = 536,9 MB y 1024 MiB = 1073,7 MB, un gibibyte."
    ],
    [
      { q: "¿Por qué el mebibyte es mayor?", a: "Porque 1024 es mayor que 1000, y eso ocurre dos veces, en el paso kilo y en el mega." },
      { q: "¿Windows usa MiB?", a: "A menudo en la cuenta, rara vez en el nombre. Un archivo que Windows llama MB puede ser un mebibyte." },
      { q: "¿Compro el disco en MiB o en MB?", a: "Lee la ficha. El fabricante casi siempre imprime GB decimales. El sistema puede mostrar algo menos." },
      { q: "¿1024 MiB son un GiB?", a: "Sí. Es la definición. En megabytes decimales son unos 1074 MB." }
    ]
  ),
  "es:Mbit:MB": piece(
    "Del megabit al megabyte se pasa cuando una velocidad en Mbit/s tiene que convertirse en un tamaño en MB, o la línea está especificada en bits.",
    [
      "Un byte son 8 bits. Un megabit son 1 000 000 bits, es decir 125 000 bytes, 0,125 MB. Ocho megabits son un megabyte. Mb significa megabit. MB significa megabyte. Los anuncios los mezclan.",
      "Una línea de 100 Mbit/s puede, en teoría, mover 12,5 MB cada segundo. En 8 segundos son 100 MB, si la línea aguanta el pico y ningún protocolo se queda con sitio. Un archivo de 1 MB ocupa 8 Mbit al enviarse.",
      "El tiempo va aparte. La página solo cambia el tamaño, no convierte megabits por segundo en segundos. Un decimal en MB. En una factura de tráfico, tres decimales para que 0,125 no se vuelva 0,13 en cada línea.",
      "Referencias: 8 Mbit = 1 MB, 100 Mbit = 12,5 MB y 1 Mbit = 0,125 MB."
    ],
    [
      { q: "¿Por qué dividir entre 8?", a: "Porque un byte son ocho bits. Una velocidad en megabits es un número ocho veces mayor que el mismo flujo en megabytes." },
      { q: "¿100 Mbit/s son 100 MB/s?", a: "No. 100 Mbit/s son 12,5 MB/s. Cien megabytes por segundo sería una línea mucho más rápida." },
      { q: "¿Entra la sobrecarga de la red?", a: "No. El caudal real es menor. La página solo cambia la unidad." },
      { q: "¿La página usa 1000 o 1024 para el megabit?", a: "1 000 000 bits, el megabit decimal. El mebibit es otra unidad." }
    ]
  ),
  "es:GB:GiB": piece(
    "Del gigabyte al gibibyte se ve la diferencia entre los miles de millones de la caja y las potencias de 1024 del ordenador.",
    [
      "Un gigabyte son 1 000 000 000 bytes. Un gibibyte son 1 073 741 824 bytes, 1024 al cubo. Por eso 1 GB equivalen a 0,9313225746 GiB. Un disco de 1 TB, mil gigabytes, se ve como unos 931 GiB en un sistema que cuenta en binario.",
      "512 GB de almacenamiento son 476,8 GiB. 256 GB son 238,4 GiB. El hueco crece con el tamaño, pero el porcentaje se mantiene: cerca de un 6,9 % menos al pasar de GB a GiB.",
      "Escribe la unidad. Llamar GB a las dos es lo que empieza la discusión en la caja. Un decimal en GiB para un cliente y más cifras si comparas dos fichas.",
      "Referencias: 1 GB ≈ 0,931 GiB, 128 GB ≈ 119,2 GiB y 1000 GB ≈ 931,3 GiB."
    ],
    [
      { q: "¿El disco ha encogido?", a: "No. Los mismos bytes se describen con una unidad más grande. El GiB es mayor que el GB, así que el número baja." },
      { q: "¿Qué unidad usan macOS y Windows?", a: "Han contado de formas distintas según la versión y a menudo imprimen GB igual. Mira si la cifra es bytes entre 1000 o entre 1024." },
      { q: "¿Le pasa lo mismo a la RAM?", a: "La RAM se vende en pasos de gibibyte aunque la caja diga GB. 8 GB de RAM son en la práctica 8 GiB." },
      { q: "¿Qué debo comparar?", a: "Los bytes crudos. 500 000 000 000 bytes son 500 GB y unos 465,7 GiB." }
    ]
  ),
  "es:TB:GB": piece(
    "De terabyte a gigabyte se baja de mil en mil, para discos y copias de seguridad dadas en TB.",
    [
      "1 TB son 1000 GB en esta página, prefijos decimales. No son 1024 GB ni un tebibyte. Un tebibyte son 1024 gibibytes y es mayor. La caja de un disco externo casi siempre quiere decir TB de mil en mil.",
      "Un disco de 2 TB cabe 2000 GB. 4 TB son 4000 GB. 0,5 TB son 500 GB. Una biblioteca de 12 TB son 12 000 GB, antes de quitar el sistema de archivos y las copias extra.",
      "Redondea al gigabyte. No pierdas tres ceros: 1 TB son mil gigabytes, no un millón. Si el programa muestra TiB, la cifra es cerca de un 9 % más alta en ese paso.",
      "Referencias: 1 TB = 1000 GB, 8 TB = 8000 GB y 1 GB = 0,001 TB."
    ],
    [
      { q: "¿1 TB son 1024 GB?", a: "No en la cuenta decimal de esta página. 1024 GiB son 1 TiB. El TB de la caja son 1000 GB." },
      { q: "¿Cuánto se pierde al formatear?", a: "La página no lo sabe. Cuenta con unos puntos para el sistema de archivos, además de la diferencia entre TB y TiB." },
      { q: "¿2 TB bastan para vídeo?", a: "2000 GB. Una hora de vídeo comprimido pueden ser unos pocos GB. El número exacto depende de la calidad, no de la conversión." },
      { q: "¿La copia debe ser igual de grande?", a: "Como mínimo. Una copia ocupa los mismos gigabytes que el original, más el sitio donde se guarda." }
    ]
  ),
  "es:kWh:MJ": piece(
    "El kilovatio hora y el megajulio se encuentran en la factura de la luz y en una ficha técnica de calor.",
    [
      "Un kilovatio hora es la energía que gasta un aparato de 1 kilovatio en una hora. Una hora son 3600 segundos, y 1000 vatios por 3600 segundos son 3 600 000 julios, exactamente 3,6 megajulios. El factor no es un redondeo.",
      "Una secadora que gasta 2,5 kWh consume 9 MJ. Una casa que gasta 15 000 kWh en un año ha usado 54 000 MJ. Es la misma energía con otro nombre. La potencia en kilovatios no dice nada hasta que entra el tiempo.",
      "Un decimal en MJ para la luz de casa y 3,6 exacto si sumas muchas líneas. El poder calorífico de un combustible, a menudo en MJ por kilo, no es una factura eléctrica.",
      "Referencias: 1 kWh = 3,6 MJ, 10 kWh = 36 MJ y 0,5 kWh = 1,8 MJ."
    ],
    [
      { q: "¿Por qué 3,6 y no 3,600?", a: "Es 3,6 exacto. Los decimales de más solo repetirían ceros. 1 kW durante 3600 segundos son 3,6 MJ." },
      { q: "¿El kilovatio y el kilovatio hora son lo mismo?", a: "No. El kilovatio es potencia, lo rápido que se gasta la energía. El kilovatio hora es la cantidad. Un hervidor de 2 kW media hora gasta 1 kWh." },
      { q: "¿Entra el término de potencia de la factura?", a: "No. La página cambia la unidad de la energía. El precio por kWh está en el recibo." },
      { q: "¿Sirve para la gasolina?", a: "Solo si ya tienes la energía en kWh o en MJ. La energía de un litro es otra cifra y no está incluida." }
    ]
  ),
  "es:kWh:kcal": piece(
    "Del kilovatio hora a la kilocaloría se compara la electricidad con la energía impresa en un alimento.",
    [
      "Esta página usa la caloría termoquímica, 4,184 julios. Un kilovatio hora son 3 600 000 julios, así que 3 600 000 ÷ 4184 ≈ 860,6 kilocalorías. Las «calorías» del envase son casi siempre kilocalorías.",
      "Una hora de una placa de 1 kW son unas 861 kcal, más que una comida grande. Un rodaje que el medidor llama 0,3 kWh son unas 258 kcal, si el medidor contó energía mecánica y no el gasto mayor del cuerpo.",
      "Redondea a la kilocaloría entera para la comida y deja un decimal si comparas con un contador. El cuerpo no rinde al cien por cien. 860 kcal de electricidad no son 860 kcal de trabajo en las piernas.",
      "Referencias: 1 kWh ≈ 861 kcal, 0,1 kWh ≈ 86 kcal y 2 kWh ≈ 1721 kcal."
    ],
    [
      { q: "¿La caloría del envase es una kilocaloría?", a: "Casi siempre. La etiqueta dice kcal, o Caloría con mayúscula. La caloría pequeña es mil veces menor." },
      { q: "¿Por qué no 860 justos?", a: "3 600 000 entre 4184 son 860,6. Decir 860 vale para una comida, no para una suma." },
      { q: "¿Puedo convertir el ejercicio así?", a: "Solo a grandes rasgos. Un medidor en el pedal muestra el trabajo en el pedal. El cuerpo gasta más." },
      { q: "¿Entran las grasas y los hidratos?", a: "No. La página cambia la unidad. La composición está en el envase." }
    ]
  ),
  "es:cal:J": piece(
    "De la caloría al julio se usa la caloría pequeña, no la kilocaloría del envase.",
    [
      "Una caloría termoquímica son exactamente 4,184 julios. Mil de ellas son una kilocaloría, 4184 julios. Cuando alguien dice que una manzana tiene 80 calorías, casi siempre quiere decir 80 kilocalorías, 334 720 julios, no 335 julios.",
      "100 calorías en sentido pequeño son 418,4 julios, cerca de la energía para subir un grado 100 gramos de agua. 100 kilocalorías son mil veces más. Mira si la etiqueta dice cal o kcal.",
      "Tres decimales solo en química. En la cocina, comprueba que no se te ha caído la palabra kilo. La página no multiplica por mil por ti.",
      "Referencias: 1 cal = 4,184 J, 100 cal = 418,4 J y 1 kcal = 4184 J."
    ],
    [
      { q: "¿El envase usa esta caloría?", a: "Casi nunca. Las calorías de nutrición son kilocalorías. Esta página convierte la caloría pequeña de 4,184 julios." },
      { q: "¿Por qué 4,184 y no 4,2?", a: "4,184 es la caloría termoquímica definida. 4,2 es un redondeo que se nota al pasar a kilocalorías." },
      { q: "¿Cómo calienta 1 caloría el agua?", a: "Cerca de 1 gramo de agua, un grado, en la definición antigua. El agua real depende de la temperatura." },
      { q: "¿Cómo paso la energía de la comida a julios?", a: "Toma las kilocalorías y multiplica por 4184. O toma la caloría pequeña y multiplica antes por mil." }
    ]
  ),
  "es:J:kJ": piece(
    "Del julio al kilojulio solo cambia el prefijo. Mil julios son un kilojulio.",
    [
      "El julio es la unidad SI de energía, lo mismo que un vatio durante un segundo. El kilojulio aparece en las etiquetas europeas junto a las kilocalorías. 1 kJ son 1000 J. No entra ningún otro número.",
      "Una línea de 880 kJ son 880 000 julios. 4184 julios, una kilocaloría, son 4,184 kJ. Un levantamiento de 100 julios son 0,1 kJ: poco para notarlo como comida y bastante para un problema de física.",
      "Mueve la coma tres sitios. No pierdas un cero entre 500 J y 0,5 kJ. Redondea la nutrición como el envase, a kilojulios enteros, pero calcula con los julios que de verdad tienes.",
      "Referencias: 1000 J = 1 kJ, 4184 J = 4,184 kJ y 1 J = 0,001 kJ."
    ],
    [
      { q: "¿Cuántos kilojulios tiene una kilocaloría?", a: "4,184 kJ. Son los mismos 4,184 julios por caloría, en miles." },
      { q: "¿El julio y el vatio son lo mismo?", a: "No. El vatio son julios por segundo. Una lámpara de 10 vatios entrega 10 julios cada segundo, 36 kJ en una hora." },
      { q: "¿Cuándo me quedo en julios?", a: "En cifras mecánicas pequeñas, por debajo de unos cientos de julios. La comida y la factura se leen mejor en kilojulios o en kilovatios hora." },
      { q: "¿Entra el rendimiento?", a: "No. 1 kJ que entra no es 1 kJ de trabajo útil si la máquina se calienta." }
    ]
  ),
  "es:BTU:J": piece(
    "La BTU y el julio traducen una medida de calor de instalaciones estadounidenses y británicas.",
    [
      "La BTU de esta página son 1055,05585262 julios, la cifra internacional. Una BTU es, en origen, el calor que sube una libra de agua un grado Fahrenheit. No es un kilovatio hora ni una caloría.",
      "100 BTU son 105 506 julios, 105,5 kJ. Un aparato marcado 5000 BTU por hora habla de potencia, no de una cantidad de energía ya hecha. No trates esa cifra como energía pura. Multiplica por las horas si quieres julios.",
      "El julio entero para una cifra suelta y el kilojulio cuando la suma crece. Las definiciones antiguas de la BTU difieren en el cuarto dígito. Para un presupuesto, 1055 julios por BTU bastan.",
      "Referencias: 1 BTU = 1055 J, 10 BTU = 10 551 J y 1 kWh ≈ 3412 BTU."
    ],
    [
      { q: "¿BTU y BTU/h son lo mismo?", a: "No. BTU es energía. BTU por hora es potencia. Un equipo de 5000 BTU/h entrega 5000 BTU solo después de una hora." },
      { q: "¿Cuántas BTU tiene un kilovatio hora?", a: "Unas 3412. Sale de que 1 kWh son 3,6 MJ y 1 BTU son 1055 J." },
      { q: "¿Cuál BTU es esta?", a: "La internacional de 1055,05585262 julios. La diferencia con otras tablas es pequeña en una casa." },
      { q: "¿Sirve para un aire acondicionado?", a: "Sí si la cifra es energía. Si es BTU por hora, no la escribas como BTU sin incluir el tiempo." }
    ]
  ),
  "es:Wh:kJ": piece(
    "El vatio hora y el kilojulio son la misma energía que el kilovatio hora, en una porción más pequeña.",
    [
      "Un vatio hora es un vatio durante una hora: 3600 julios, exactamente 3,6 kilojulios. Mil vatios hora son un kilovatio hora, 3600 kJ o 3,6 MJ. Algunas baterías se especifican en vatios hora.",
      "Una batería externa de 74 Wh almacena 266,4 kJ si se pudiera sacar todo. En la práctica sale menos por el conversor. Una lámpara de 10 W cinco horas gasta 50 Wh, 180 kJ.",
      "El factor 3,6 es exacto. Un decimal en kilojulios para una batería. No mezcles vatio hora con amperio hora: este último necesita el voltaje antes de ser energía.",
      "Referencias: 1 Wh = 3,6 kJ, 10 Wh = 36 kJ y 100 Wh = 360 kJ."
    ],
    [
      { q: "¿Cómo se relacionan Wh y kWh?", a: "1000 Wh son 1 kWh. Los dos llegan al julio por 3600 julios cada vatio hora." },
      { q: "¿74 Wh son 74 vatios?", a: "No. 74 Wh pueden ser 74 vatios durante una hora o 37 vatios durante dos. El vatio sin tiempo es potencia." },
      { q: "¿Por qué no salen todos los kilojulios de la batería?", a: "Cambiar de tensión produce calor. La página cuenta la energía almacenada, no la que llega al teléfono." },
      { q: "¿Entran los amperios hora?", a: "No. Amperios hora por voltios dan vatios hora. Sin los voltios, falta la energía." }
    ]
  ),
  "es:bar:psi": piece(
    "El bar y el psi se encuentran en neumáticos, compresores y botellas de buceo que mezclan marcas europeas y estadounidenses.",
    [
      "Un bar son 100 000 pascales, cerca de la presión del aire al nivel del mar. Psi es libra por pulgada cuadrada. Un bar son 14,5038 psi. Dos bares son 29,01 psi. Un neumático a 2,5 bar son 36,3 psi.",
      "Un compresor marcado a 8 bar da 116 psi. Una botella de buceo a 200 bar son 2901 psi. La cifra de la botella es la presión del gas, no los litros que respiras. El volumen depende del tamaño de la botella.",
      "Un decimal en psi para un neumático y el entero para un compresor industrial. No mezcles bar con barg. El manómetro en barg mide sobre la atmósfera. Esta página convierte cifras del mismo tipo. Si el reloj marca sobrepresión, sépalo antes de comparar.",
      "Referencias: 1 bar = 14,5 psi, 2,2 bar ≈ 31,9 psi y 10 bar = 145,0 psi."
    ],
    [
      { q: "¿1 bar es 1 atmósfera?", a: "Casi. Una atmósfera son 1,01325 bar. En un neumático la diferencia es menor que el error del manómetro." },
      { q: "¿La presión del neumático se mide en frío?", a: "Sí, si el fabricante lo dice. El aire caliente marca más. La página solo cambia la unidad." },
      { q: "¿Qué significan 32 psi en una pegatina de Estados Unidos?", a: "Unos 2,21 bar. Mide en la unidad de la pegatina y convierte solo para comparar." },
      { q: "¿Entra la profundidad del mar?", a: "No. Diez metros de agua son cerca de un bar, pero la cifra de la página es presión, no profundidad." }
    ]
  ),
  "es:psi:bar": piece(
    "De psi a bar se ajusta un manual estadounidense en un manómetro europeo.",
    [
      "Un psi son 6894,76 pascales, o 0,0689476 bar. Divide los psi entre 14,5038. 30 psi son 2,07 bar. 90 psi, una presión de taller habitual, son 6,21 bar.",
      "Un neumático de bici a 65 psi son 4,48 bar. Un camión puede pasar de 100 psi, más de 6,9 bar. Mira si la cifra es en frío. En caliente la lectura sube aunque no hayas metido aire.",
      "Dos decimales en bar bastan para un vehículo. Para un latiguillo hidráulico, tres si la ficha es estrecha. Libra por pulgada cuadrada no es libra de peso.",
      "Comprobaciones: 14,5 psi ≈ 1,00 bar, 32 psi ≈ 2,21 bar y 100 psi ≈ 6,89 bar."
    ],
    [
      { q: "¿Cómo paso 32 psi de cabeza?", a: "32 entre 14,5 son unos 2,2 bar. El cociente más fino es 2,21." },
      { q: "¿psi y psig son lo mismo?", a: "A menudo en un manómetro. psig es presión sobre la atmósfera. La página trata los dos números como el mismo tipo de presión." },
      { q: "¿Por qué una tabla dice 2,2 bar y otra 2,21?", a: "Es el redondeo. 32 ÷ 14,5038 son 2,206. Un decimal da 2,2. Dos decimales, 2,21." },
      { q: "¿Sirve para la tensión arterial?", a: "No. La tensión va en mmHg. El psi es medida de taller." }
    ]
  ),
  "es:atm:bar": piece(
    "La atmósfera y el bar comparan la presión patrón antigua con la unidad que muestran casi todos los manómetros.",
    [
      "Una atmósfera estándar son exactamente 101 325 pascales, o 1,01325 bar. Está cerca de 1 bar pero no es idéntica. La diferencia es el 1,325 %. En un neumático no importa. En un calibrado, sí.",
      "2 atm son 2,0265 bar. Una cámara a 5 atm son 5,066 bar. La presión real al nivel del mar se mueve alrededor de 1 atm con el tiempo. El patrón es un número fijo, no el parte de hoy.",
      "Tres decimales en bar si la fuente hablaba de atmósferas en un laboratorio. Redondea a 1,0 bar si solo quieres decir que es como la presión del aire. La atmósfera técnica, at, son 0,980665 bar y es otra unidad.",
      "Referencias: 1 atm = 1,01325 bar, 10 atm = 10,1325 bar y 0,5 atm = 0,5066 bar."
    ],
    [
      { q: "¿Puedo decir que 1 bar es 1 atmósfera?", a: "En la conversación, sí. En un acta, no. La diferencia es el 1,325 %." },
      { q: "¿Qué es una atmósfera técnica?", a: "Unos 0,981 bar. No está en esta página. Aquí se usa la atmósfera estándar de 101 325 pascales." },
      { q: "¿El aire exterior es siempre 1 atm?", a: "No. El tiempo y la altitud mueven la presión. 1 atm es un valor definido, no la lectura de ahora." },
      { q: "¿Cuántos metros de agua son 1 atm?", a: "Unos 10,3 metros de agua dulce. La página no convierte a profundidad." }
    ]
  ),
  "es:bar:kPa": piece(
    "Del bar al kilopascal solo cambia el prefijo. Un bar son exactamente 100 kilopascales.",
    [
      "El pascal es un newton por metro cuadrado. El kilopascal son mil pascales. El bar se inventó para que 100 000 pascales tuvieran un nombre corto. 2,5 bar son 250 kPa. 0,3 bar son 30 kPa.",
      "Una red de agua puede estar en torno a 4 bar, 400 kPa. Un vacío de 0,1 bar absoluto son 10 kPa, no un número negativo, si el manómetro lee presión absoluta. La presión relativa por debajo de la atmósfera a veces se escribe en negativo. La página no cambia ese signo.",
      "No hace falta redondear: mueve la coma dos sitios. Psi y mmHg piden otros factores. No mezcles kPa con kg, que es masa.",
      "Referencias: 1 bar = 100 kPa, 1,5 bar = 150 kPa y 0,01 bar = 1 kPa."
    ],
    [
      { q: "¿El factor es exactamente 100?", a: "Sí. Un bar se define como 100 000 pascales, o sea 100 kPa." },
      { q: "¿Cuál es la presión del aire en kPa?", a: "Unos 101 kPa, una atmósfera estándar. Un bar son 100 kPa, un poco por debajo." },
      { q: "¿La presión puede ser negativa?", a: "La absoluta, no. Un manómetro de presión relativa puede marcar menos cuando estás por debajo de la atmósfera." },
      { q: "¿Sirve para neumáticos?", a: "Sí. 2,3 bar son 230 kPa, una forma habitual de escribir la misma presión." }
    ]
  ),
  "es:mmHg:kPa": piece(
    "El milímetro de mercurio y el kilopascal traducen la tensión arterial y los vacuómetros antiguos al SI.",
    [
      "Un milímetro de mercurio, mmHg, es la presión de una columna de un milímetro. Con la atmósfera estándar de 101 325 pascales entre 760, un mmHg son 133,322 pascales, o 0,133322 kilopascales. El torr es en la práctica el mismo paso.",
      "Una tensión sistólica de 120 mmHg son 16,0 kPa. 80 mmHg son 10,7 kPa. La consulta sigue diciendo 120 sobre 80. La conversión sirve para una historia que pida kilopascales, no para cambiar la medición.",
      "Un decimal en kPa para la tensión. Para un vacío de laboratorio, dos. La altura del mercurio en un termómetro no es lo mismo que mmHg de presión, aunque los dos hablen de mercurio.",
      "Referencias: 760 mmHg = 101,325 kPa, 1 mmHg = 0,133 kPa y 100 mmHg = 13,3 kPa."
    ],
    [
      { q: "¿mmHg y torr son lo mismo?", a: "En la práctica, sí. Los dos son una 760.ª parte de una atmósfera estándar. La diferencia está muy lejos de una lectura clínica." },
      { q: "¿Cómo escribo 120/80 en kPa?", a: "16,0 sobre 10,7. Redondea a un decimal. Escribe los dos números, no solo el de arriba." },
      { q: "¿Por qué 760?", a: "Porque una atmósfera estándar se definió como 760 milímetros de mercurio. De ahí sale el número." },
      { q: "¿Sirve para un barómetro de casa?", a: "Sí si marca mmHg. Muchos marcan hPa, que ya son 0,1 kPa." }
    ]
  ),
  "es:Pa:bar": piece(
    "Del pascal al bar se sube la presión pequeña del SI a la unidad que el taller dice en voz alta.",
    [
      "Un pascal es un newton por metro cuadrado, una presión muy pequeña. Un bar son 100 000 pascales. Divide entre 100 000, o mueve la coma cinco sitios. 200 000 Pa son 2 bar. 101 325 Pa son 1,01325 bar, una atmósfera estándar.",
      "Un ventilador que da 500 Pa de sobrepresión da 0,005 bar. Suena minúsculo en bar y aun así se nota en un conducto. Deja el pascal para ventilación y el bar para hidráulica, para que los ceros no desaparezcan.",
      "El factor es exacto. Tres decimales en bar por debajo de 0,1 bar y dos por encima de 1 bar. El kilopascal está en medio: 1 bar son 100 kPa y 1 kPa son 1000 Pa.",
      "Referencias: 100 000 Pa = 1 bar, 250 000 Pa = 2,5 bar y 1000 Pa = 0,01 bar."
    ],
    [
      { q: "¿Cuántos pascales tiene el aire?", a: "Unos 101 325 Pa en el patrón. Son 1,013 bar. El tiempo de hoy puede apartarse unos miles de pascales." },
      { q: "¿Cuándo el pascal es un número incómodo?", a: "Por encima de cerca de un bar. 500 000 Pa se dicen peor que 5 bar. Por debajo de unos kilopascales, el pascal se lee mejor." },
      { q: "¿Pa y bar son absolutos?", a: "Las unidades lo son. Un manómetro puede estar puesto a cero contra el aire. Entonces la lectura es sobrepresión, en cualquiera de las dos." },
      { q: "¿Cómo paso por kilopascales?", a: "Divide pascales entre 1000 para kPa y kPa entre 100 para bar. Son los mismos cinco sitios." }
    ]
  ),
  "es:ps:kW": piece(
    "El caballo de vapor métrico y el kilovatio se usan en motores europeos, sobre todo en anuncios antiguos.",
    [
      "El caballo métrico, CV o PS, son exactamente 735,49875 vatios, o 0,73549875 kilovatios. Es un poco más débil que el horsepower mecánico de 745,7 vatios de Estados Unidos y el Reino Unido. Un coche marcado 100 CV no son 100 hp mecánicos.",
      "100 CV son 73,55 kW. 150 CV son 110,32 kW. Un cortacésped de 3 CV son 2,21 kW. La potencia no es energía: 73 kW durante una hora son 73 kWh.",
      "Un decimal en kW para un coche y dos para una herramienta pequeña. No mezcles CV con el caballo fiscal, que era una cifra administrativa. El par en newton metro es otra magnitud.",
      "Referencias: 1 CV = 0,735 kW, 50 CV = 36,8 kW y 200 CV = 147,1 kW."
    ],
    [
      { q: "¿CV y hp son lo mismo?", a: "No. El CV métrico son 735,5 vatios. El hp mecánico, 745,7. La diferencia ronda el 1,4 %." },
      { q: "¿Por qué el permiso pone kW?", a: "Porque el kilovatio es la unidad SI. El caballo sigue en el anuncio. Los dos pueden ir juntos." },
      { q: "¿Entran las pérdidas de la transmisión?", a: "No. Si la fuente dijo CV de motor, es en el motor. Los caballos en rueda son menores y se miden aparte." },
      { q: "¿Cuánto es 1 kW en CV?", a: "Unos 1,36 CV. Esa dirección tiene su página." }
    ]
  ),
  "es:hp:kW": piece(
    "El horsepower mecánico y el kilovatio se usan en motores de Estados Unidos y del Reino Unido.",
    [
      "El horsepower mecánico son 745,6998715822702 vatios, cerca de 0,7457 kilovatios. Viene de la definición de James Watt con pies, libras y un caballo. El caballo métrico son 735,5 vatios. La diferencia se nota al comparar dos anuncios.",
      "Un motor de 300 hp son 223,7 kW. Un fueraborda de 50 hp son 37,3 kW. 1 hp son 0,746 kW si bastan tres decimales. La potencia en el eje no es la potencia en la hélice.",
      "Un decimal en kW. No mezcles brake horsepower con shaft horsepower si no sabes dónde se midió. La página solo cambia la unidad del número que escribes.",
      "Referencias: 1 hp = 0,746 kW, 100 hp = 74,6 kW y 10 hp = 7,46 kW."
    ],
    [
      { q: "¿Qué caballo es hp?", a: "El mecánico, unos 746 vatios. El CV europeo son 735,5 vatios y tiene su página." },
      { q: "¿1 hp son exactamente 746 vatios?", a: "No. La cifra definida es 745,69987 vatios. 746 basta para un vistazo." },
      { q: "¿Entra la pérdida de la hélice?", a: "Solo si el fabricante ya la restó. La página no sabe dónde se midió la potencia." },
      { q: "¿Cómo comparo hp y CV en un anuncio?", a: "Pasa los dos a kilovatios. 100 hp son 74,6 kW. 100 CV son 73,5 kW." }
    ]
  ),
  "es:kW:ps": piece(
    "Del kilovatio al caballo métrico se pasa cuando la ficha está en kW y el anuncio quiere CV.",
    [
      "Divide los kilovatios entre 0,73549875, o multiplica por unos 1,35962. 100 kW son 135,96 CV. 50 kW son 67,98 CV. Un motor eléctrico de 7,5 kW son 10,2 CV.",
      "Escribe CV solo si quien lee espera el caballo métrico. Un lector de Estados Unidos oye horsepower y piensa en 745,7 vatios. 100 kW son 134,1 de esos hp, no 136. La diferencia es pequeña, pero está.",
      "Un decimal en CV basta en un anuncio. En una placa, deja un decimal en kilovatios y convierte a CV al final. La potencia no dice cómo se siente el coche en una cuesta. Eso depende del peso y de las marchas.",
      "Comprobaciones: 1 kW = 1,360 CV, 10 kW = 13,60 CV y 200 kW = 271,9 CV."
    ],
    [
      { q: "¿Por qué 1,36 y no 1,34?", a: "1,36 es para el CV métrico. El hp mecánico da cerca de 1,34 por kilovatio. Elige la unidad del texto." },
      { q: "¿100 kW es un coche fuerte?", a: "Depende del coche. 100 kW son 136 CV. En uno pequeño se nota; en uno pesado, no tanto. La página solo cuenta la potencia." },
      { q: "¿Entra el par?", a: "No. El newton metro es otra magnitud. La potencia es par por régimen, con los factores adecuados." },
      { q: "¿Cómo redondea el registro del vehículo?", a: "A menudo al entero o a un decimal. Si tienes que coincidir con un documento, usa el mismo redondeo." }
    ]
  ),
  "es:W:kW": piece(
    "Del vatio al kilovatio solo cambia el prefijo. Mil vatios son un kilovatio.",
    [
      "El vatio es la potencia que entrega un julio por segundo. Una tostadora de 800 W son 0,8 kW. Una placa de 2000 W son 2 kW. El automático de una casa aguanta unos kilovatios, no un vatio suelto en cada aparato, si están encendidos a la vez.",
      "Mueve la coma tres sitios. 1500 W son 1,5 kW. 450 W son 0,45 kW. 75 W son 0,075 kW. Escribir 75 W como 0,75 kW es diez veces de más y estropea la factura si luego multiplicas por el tiempo.",
      "Deja el vatio por debajo de unos 500 W. Aspiradoras y lámparas se leen mejor así. Motores y bombas de calor, en kilovatios. La energía en kilovatios hora aparece solo cuando cuentas cuánto tiempo está encendido el aparato.",
      "Referencias: 1000 W = 1 kW, 2500 W = 2,5 kW y 100 W = 0,1 kW."
    ],
    [
      { q: "¿Cómo se vuelve el vatio un coste?", a: "Multiplica kilovatios por horas y tienes kilovatios hora. Multiplica por el precio. La página se queda en la potencia." },
      { q: "¿2000 W son siempre 2 kW en el automático?", a: "Como potencia de placa, sí. El arranque y usar varias cosas a la vez pueden cargar más que la suma de las etiquetas." },
      { q: "¿Una lámpara de 100 W gasta 100 W?", a: "Una incandescente, aproximadamente sí. Un LED vendido como sustituto de 100 W gasta mucho menos. Lee los vatios reales." },
      { q: "¿Entra el factor de potencia?", a: "No. El vatio es potencia activa. Un motor puede pedir más corriente de la que sugieren los vatios solos." }
    ]
  ),
  "es:btuh:W": piece(
    "De BTU por hora a vatios se traduce un aparato de calor o de frío estadounidense a una potencia en el SI.",
    [
      "Una BTU son 1055,05585262 julios. Por hora, eso es 1055,05585262 entre 3600, o 0,293071 vatios. Mil BTU/h son 293 vatios. La cifra del aparato es potencia, no un montón de energía que ya esté ahí.",
      "Un equipo de 5000 BTU/h son 1465 W, cerca de 1,47 kW. Un aire acondicionado de 12 000 BTU/h son 3517 W. Esa cifra suele ser la potencia de frío, no lo que el aparato saca del enchufe. El rendimiento, EER o COP, dice cuánta electricidad se gasta.",
      "El vatio entero para un aparato pequeño y el kilovatio con dos decimales para uno grande. No mezcles BTU/h con BTU. Sin el «por hora» es energía, y los vatios salen mal por un factor de 3600.",
      "Referencias: 1000 BTU/h = 293 W, 10 000 BTU/h = 2931 W y 3412 BTU/h ≈ 1000 W."
    ],
    [
      { q: "¿Un aire de 12 000 BTU/h saca 3,5 kW del enchufe?", a: "No. Eso suele ser la potencia de refrigeración. La electricidad es menor si el COP pasa de 1. Lee los amperios o los vatios de la placa." },
      { q: "¿Por qué 3412 BTU/h por kilovatio?", a: "Porque 1 kW son 1000 julios por segundo y una BTU son 1055 julios. En una hora salen unas 3412 BTU." },
      { q: "¿La BTU/h británica y la estadounidense coinciden?", a: "Para una casa, sí. Las definiciones difieren muy al final de los decimales." },
      { q: "¿Debo contar las horas?", a: "Si quieres energía, sí. 1000 BTU/h durante dos horas son 2000 BTU, unos 586 vatios hora." }
    ]
  )
};
