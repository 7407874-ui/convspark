function piece(lead, body, faqs) {
  return { lead, body, faqs };
}

export const ES_4 = {
  "es:deg:rad": piece(
    "Del grado al radián se pasa en matemáticas, en física y en un programa que cuenta el ángulo en medida de arco.",
    [
      "Una vuelta entera son 360 grados y también 2π radianes. Un grado son por tanto π/180 radianes, unos 0,0174533. Un ángulo recto, 90 grados, es π/2, cerca de 1,5708 radianes. π no es 3,14 exacto. En un ejercicio de clase a menudo basta dejar la respuesta en π.",
      "30 grados son π/6, unos 0,5236 radianes. 45 grados son π/4, unos 0,7854. 180 grados son π, cerca de 3,1416. Un rumbo de 10 grados son 0,1745 radianes, pero quien navega se queda en grados.",
      "Cuatro decimales si la respuesta tiene que ser un decimal. Deja π si el paso siguiente es una fórmula exacta. La calculadora tiene que estar en radianes, o el seno sale mal aunque la conversión parezca bien.",
      "Referencias: 1 grado ≈ 0,01745 rad, 90 grados ≈ 1,5708 rad y 360 grados ≈ 6,2832 rad."
    ],
    [
      { q: "¿Por qué aparece π?", a: "Porque una vuelta es la circunferencia dividida por el radio, 2π. El radián es ese cociente, no un reparto arbitrario en 360." },
      { q: "¿Escribo 3,14 o π?", a: "π si sigues calculando con exactitud. 3,1416 si alguien quiere un número. 3,14 es basto más allá de un vistazo." },
      { q: "¿Y si la calculadora está en grados?", a: "El seno y el coseno leerán el número como grados. Convierte antes, o cambia el modo. La página solo cambia la unidad." },
      { q: "¿400 gon son radianes?", a: "No. El gon, o gradián, parte la vuelta en 400. Tiene su página frente al grado común." }
    ]
  ),
  "es:rad:deg": piece(
    "Del radián al grado se devuelve un resultado de una fórmula a un transportador.",
    [
      "Multiplica por 180/π, unos 57,2958. Un radián son por tanto unos 57,3 grados. π radianes son 180 grados. π/2 son 90 grados. 2π es una vuelta, 360 grados.",
      "1,2 radianes son 68,75 grados. Un ángulo pequeño de 0,1 radianes son 5,73 grados. En ángulos pequeños el radián se parece al seno, y por eso la física lo prefiere. Eso no vale para 1 radián, cuyo seno es 0,84.",
      "Un decimal en grados para un transportador y el minuto de arco solo si el instrumento lo tiene. 0,01 grados no es 0,01 radianes. Un radián es mucho mayor.",
      "Comprobaciones: 1 rad ≈ 57,30 grados, π rad = 180 grados y 0,5 rad ≈ 28,65 grados."
    ],
    [
      { q: "¿Cuántos grados son π radianes?", a: "180 exactos. 2π son 360. No hacen falta decimales si la respuesta es uno de esos." },
      { q: "¿Por qué el seno de un ángulo pequeño se parece al ángulo?", a: "Solo si el ángulo está en radianes. En grados no es cierto. Cinco grados no es el seno de 5." },
      { q: "¿Uso 57,3 o 57,2958?", a: "57,3 para un vistazo. 180/π si sigues calculando." },
      { q: "¿Entran las vueltas?", a: "Una vuelta son 2π radianes. La página da grados. Divide entre 360 si quieres la fracción de vuelta." }
    ]
  ),
  "es:grad:deg": piece(
    "Del gon al grado se traduce la graduación centesimal, habitual en topografía, al círculo de 360 que casi todo el mundo conoce.",
    [
      "Un gon, también llamado grado centesimal o gradián, es la centésima parte de un ángulo recto. La vuelta entera son 400 gon y también 360 grados. Un gon son por tanto 0,9 grados. 100 gon son un ángulo recto, 90 grados.",
      "Una dirección de 50 gon son 45 grados, el noreste si cuentas desde el norte. 200 gon son 180 grados, el sentido contrario. Algunos instrumentos de campo marcan gon. Una brújula marca grados.",
      "El factor 0,9 es exacto. Un decimal en grados para un mapa y dos si estás replanteando un punto. No mezcles gon y grados: 100 gon no son 100 grados.",
      "Referencias: 1 gon = 0,9 grados, 50 gon = 45 grados y 400 gon = 360 grados."
    ],
    [
      { q: "¿Por qué 400 y no 360?", a: "Para que el ángulo recto fuera 100, más cómodo en decimal sobre el terreno. El círculo quedó en 400." },
      { q: "¿El gon y el grado son casi iguales?", a: "No. Un gon son 0,9 grados. Cien gon son un recto. Cien grados son un poco más." },
      { q: "¿El GPS muestra gon?", a: "Casi nunca al usuario. Muchos instrumentos de topografía sí. Mira la unidad antes de copiar el número." },
      { q: "¿Cuánto son 90 gon?", a: "81 grados. 90 × 0,9. Eso no es un ángulo recto. El recto son 100 gon." }
    ]
  ),
  "es:Hz:kHz": piece(
    "Del hercio al kilohercio se escriben tonos, la frecuencia de la red y señales lentas con menos ceros.",
    [
      "Un hercio es una oscilación por segundo. Un kilohercio son mil. 50 Hz, la red en España y en gran parte del mundo, son 0,05 kHz. 440 Hz, el la, son 0,440 kHz. 20 000 Hz, cerca del techo del oído, son 20 kHz.",
      "Un ruido que se dice a 1 kHz son 1000 ciclos por segundo. Un emisor de ultrasonidos a 40 kHz son 40 000 Hz, por encima de lo que casi nadie oye. El prefijo no cambia el tono, solo cómo se escribe el número.",
      "Mueve la coma tres sitios. Tres decimales en kilohercios para un tono y el hercio entero si estás afinando. El megahercio son otros mil kilohercios y tiene su página.",
      "Referencias: 1000 Hz = 1 kHz, 100 Hz = 0,1 kHz y 15 000 Hz = 15 kHz."
    ],
    [
      { q: "¿50 Hz son 50 kHz?", a: "No. 50 Hz son 0,05 kHz. 50 kHz es mil veces más alto y no se oye como zumbido de red." },
      { q: "¿A qué altura está el la?", a: "440 Hz, o 0,440 kHz. Es un tono, no una frecuencia de radio." },
      { q: "¿Entra la octava?", a: "No. Una octava arriba es el doble de frecuencia. La página solo cambia el prefijo." },
      { q: "¿Sirve para la radio?", a: "Solo abajo del todo. La FM está en megahercios. Usa esa escala cuando el número sean miles de kilohercios." }
    ]
  ),
  "es:rpm:Hz": piece(
    "De revoluciones por minuto a hercios se pasa el régimen de una máquina a ciclos por segundo.",
    [
      "Una revolución por minuto es una vuelta en 60 segundos, o 1/60 hercios. Divide las rpm entre 60. 3000 rpm son 50 Hz. 1500 rpm son 25 Hz. 60 rpm son 1 Hz, una vuelta por segundo.",
      "Un disco duro que giraba a 7200 rpm daba 120 vueltas por segundo. Un motor de coche a 6000 rpm da 100 vueltas por segundo. Si el motor es de cuatro tiempos, cada cilindro enciende cada dos vueltas, así que la frecuencia de encendido no es el mismo número que el régimen.",
      "Un decimal en hercios por debajo de 10 Hz y el entero por encima. No mezcles rpm con radianes por segundo. Una vuelta son 2π radianes, así que 1 Hz son unos 6,28 rad/s si alguien lo pide en esa unidad.",
      "Referencias: 60 rpm = 1 Hz, 1800 rpm = 30 Hz y 3600 rpm = 60 Hz."
    ],
    [
      { q: "¿Por qué dividir entre 60?", a: "Porque el minuto tiene 60 segundos. Una vuelta por minuto es una vuelta repartida en un minuto." },
      { q: "¿La frecuencia de encendido es el régimen?", a: "No en un cuatro tiempos. El cilindro enciende cada dos vueltas. La página cuenta vueltas, no chispas." },
      { q: "¿Cuántas rpm son 50 Hz?", a: "3000, si una vuelta es un ciclo. Un motor eléctrico puede relacionar de otro modo la frecuencia de red y el eje." },
      { q: "¿Entran los radianes por segundo?", a: "No como resultado. Multiplica los hercios por 2π si los necesitas. 1 Hz son unos 6,28 rad/s." }
    ]
  ),
  "es:MHz:kHz": piece(
    "Del megahercio al kilohercio se baja una frecuencia de radio a la escala que usan un filtro o una frecuencia intermedia.",
    [
      "Un megahercio son mil kilohercios, un millón de hercios. 100 MHz, en medio de la FM, son 100 000 kHz. 2,4 MHz son 2400 kHz. Mueve la coma tres sitios a la derecha.",
      "Una emisora de AM en 0,774 MHz son 774 kHz, una forma habitual de decir el mismo canal. El wifi en 2400 MHz son 2,4 GHz y está un prefijo por encima de esta página. No mezcles MHz con MB. Uno son ciclos y el otro, bytes.",
      "Deja un decimal en megahercios o el kilohercio entero, no los dos redondeados por separado. 88,5 MHz son 88 500 kHz. No redondees a 89 MHz y luego a 89 000 si el canal es 88,5.",
      "Referencias: 1 MHz = 1000 kHz, 14 MHz = 14 000 kHz y 0,5 MHz = 500 kHz."
    ],
    [
      { q: "¿La FM va en kilohercios o en megahercios?", a: "Se escriben los dos. 100 MHz y 100 000 kHz son la misma frecuencia. La banda suele darse en MHz." },
      { q: "¿Cuántos hercios son 1 MHz?", a: "Un millón. La página se queda en kilohercios, mil veces menos ceros." },
      { q: "¿Entra la longitud de onda?", a: "No. La velocidad de la luz entre la frecuencia da metros. Es otro paso." },
      { q: "¿Sirve para el reloj de un procesador?", a: "Sí como prefijo. Un reloj a 3200 MHz son 3 200 000 kHz. Lo que hace en cada tic es otra pregunta." }
    ]
  ),
  "es:l100:mpgus": piece(
    "De litros a los 100 kilómetros a millas por galón estadounidense se da la vuelta a la escala. Menos litros significa más mpg.",
    [
      "L/100 km dice cuántos litros hacen falta para recorrer 100 kilómetros. El mpg de Estados Unidos dice cuántas millas recorres con un galón estadounidense, de 3,785 litros. Cuanto más sobrio el coche, más bajo el primer número y más alto el segundo. Son inversos, no una proporción recta.",
      "6 L/100 km son 39,2 mpg con galón de Estados Unidos. 8 L/100 km son 29,4 mpg. 5 L/100 km son 47,0 mpg. Un coche sediento a 12 L/100 km son 19,6 mpg. Si doblas los litros, el mpg se parte por la mitad.",
      "Un decimal en mpg para comparar y el entero en un anuncio. No cambies luego al galón imperial. Ese da un mpg más alto para el mismo coche, porque el galón es mayor. La cifra es la conducción que mediste, no una promesa en cuesta.",
      "Referencias: 5 L/100 km = 47,0 mpg, 7 L/100 km = 33,6 mpg y 10 L/100 km = 23,5 mpg."
    ],
    [
      { q: "¿Por qué baja el mpg cuando suben los litros?", a: "Porque el mpg mide cuánto avanzas con una cantidad fija. Más combustible por distancia es menos distancia por combustible." },
      { q: "¿40 mpg son unos 6 litros?", a: "39,2 mpg son 6 L/100 km. 40 mpg son 5,9 L/100 km. Cerca, pero no es lo mismo." },
      { q: "¿El número cubre ciudad y carretera?", a: "Solo el consumo que escribiste. El ciclo mixto es otra medición." },
      { q: "¿Qué galón es?", a: "El de Estados Unidos, 3,785 litros. El mpg imperial queda más alto para los mismos litros a los 100 km." }
    ]
  ),
  "es:mpgus:l100": piece(
    "De millas por galón estadounidense a litros a los 100 se traduce un anuncio de Estados Unidos a la escala de las pruebas métricas.",
    [
      "Cuanto más alto el mpg, menos combustible por distancia. 30 mpg son 7,84 L/100 km. 25 mpg son 9,41 L/100 km. 40 mpg son 5,88 L/100 km. Un coche que pasa de 20 a 40 mpg ha partido por la mitad el consumo en litros, no lo ha bajado en 20 unidades.",
      "La cuenta usa el galón de Estados Unidos. Un anuncio británico con el mismo número de mpg bebe más, porque su galón es mayor. 30 mpg imperiales no son 7,84 L/100 km. Los coches eléctricos en millas por kWh son otro cociente.",
      "Un decimal en L/100 km. La diferencia entre 7,8 y 7,84 es pequeña en un depósito, pero se acumula si comparas diez coches. La cifra no dice el precio del litro.",
      "Referencias: 20 mpg = 11,8 L/100 km, 30 mpg = 7,8 L/100 km y 50 mpg = 4,7 L/100 km."
    ],
    [
      { q: "¿Por qué 20 mpg no es simplemente 20 unidades más sediento que 40?", a: "Es exactamente el doble de sediento. 11,8 es el doble de 5,9. El hueco en los números de mpg, 20, no es una cifra en litros." },
      { q: "¿Puedo escribir mpg imperiales aquí?", a: "No. La página supone galón de Estados Unidos. El mpg imperial tiene su conversión y significa menos litros para el mismo número." },
      { q: "¿Entra la ciudad?", a: "Solo si el mpg que escribiste se midió en ciudad. El ciclo city y el highway de la EPA son pruebas distintas." },
      { q: "¿Cuántos litros son 100 millas?", a: "Es otra pregunta. 30 mpg significan 100/30 galones en 100 millas, unos 12,6 litros, no L/100 km." }
    ]
  ),
  "es:l100:mpguk": piece(
    "De litros a los 100 a millas por galón imperial se usa el galón británico, más grande.",
    [
      "El galón imperial son 4,546 litros. El mismo coche obtiene por tanto un mpg más alto en Gran Bretaña que en Estados Unidos. 6 L/100 km son 47,1 mpg imperiales, frente a 39,2 mpg con galón estadounidense. La escala sigue invertida.",
      "8 L/100 km son 35,3 mpg. 5 L/100 km son 56,5 mpg. Un coche a 10 L/100 km son 28,2 mpg. Las pruebas británicas antiguas imprimían mpg sin decir imperial. Si el texto es de Gran Bretaña antes de las etiquetas métricas, este es el galón.",
      "Un decimal. No lleves el mpg resultante a una web de comparación estadounidense sin volver a los litros. 47 mpg UK no son 47 mpg US.",
      "Referencias: 5 L/100 km = 56,5 mpg, 7 L/100 km = 40,4 mpg y 10 L/100 km = 28,2 mpg."
    ],
    [
      { q: "¿Por qué el mpg británico es más alto?", a: "El galón cabe más. Llegas más lejos con un galón aunque el coche beba los mismos litros por kilómetro." },
      { q: "¿40 mpg UK son unos 7 litros?", a: "40,4 mpg son 7 L/100 km. 40 mpg son 7,06 L/100 km." },
      { q: "¿Trata igual el diésel y la gasolina?", a: "Sí en el volumen. La energía por litro difiere, pero la conversión solo mira litros y millas." },
      { q: "¿Cómo reconozco el imperial?", a: "El texto dice UK o imperial, o viene de una fuente británica. Si no, la página de Estados Unidos es más segura." }
    ]
  ),
  "es:kml:l100": piece(
    "De kilómetros por litro a litros a los 100 se da la vuelta a una cifra de sobriedad hacia la escala oficial europea.",
    [
      "km/l dice cuánto avanzas con un litro. L/100 km dice cuántos litros cuestan 100 kilómetros. El enlace es 100 dividido entre km/l. 20 km/l son 5,00 L/100 km. 15 km/l son 6,67 L/100 km. 10 km/l son 10 L/100 km.",
      "Un coche que hace 18 km/l en carretera gasta 5,56 L/100 km allí, no necesariamente en ciudad. Si doblas los km/l, los L/100 km se parten por la mitad. El hueco entre 12 y 14 km/l son 1,19 L/100 km, no dos litros.",
      "Dos decimales por debajo de 10 L/100 km y uno por encima. El galón no entra. 15 km/l no es una cifra de mpg. Llegar al mpg exige saber qué galón.",
      "Referencias: 25 km/l = 4 L/100 km, 12,5 km/l = 8 L/100 km y 8 km/l = 12,5 L/100 km."
    ],
    [
      { q: "¿Por qué dividir 100 entre km/l?", a: "Porque 100 kilómetros entre los kilómetros que sacas de cada litro es el número de litros." },
      { q: "¿20 km/l es el doble de bueno que 10?", a: "Sí en distancia por litro, y la mitad de litros a los 100 km. 5 frente a 10." },
      { q: "¿Puedo comparar con mpg directamente?", a: "No. Pasa antes a L/100 km, o a mpg con el galón correcto. Las escalas no son lineales entre sí." },
      { q: "¿Entra el ralentí?", a: "Solo si formaba parte del recorrido que dio los km/l. Un coche parado no tiene distancia y por tanto no tiene km/l." }
    ]
  ),
  "es:N:lbf": piece(
    "El newton y la libra-fuerza traducen una fuerza del SI a la unidad que aún usan muelles y fichas estadounidenses.",
    [
      "Un newton es la fuerza que acelera 1 kilogramo a 1 metro por segundo al cuadrado. Una libra-fuerza, lbf, es el peso de una libra avoirdupois en la gravedad estándar: exactamente 4,4482216152605 newton. Un newton son por tanto 0,2248 libras-fuerza.",
      "10 N son 2,25 lbf, cerca del peso de una bolsa pequeña. 100 N son 22,5 lbf. Un cierrapuertas de 40 N tira con 9,0 libras-fuerza. El peso de un objeto en newton es su masa en kilogramos por 9,81, no la masa misma.",
      "Dos decimales en lbf para una ficha y uno en el banco. No mezcles lbf con lb. La libra sin la f es masa. La página convierte fuerza.",
      "Referencias: 1 N = 0,225 lbf, 4,45 N = 1 lbf y 50 N = 11,2 lbf."
    ],
    [
      { q: "¿1 kg son 9,81 N?", a: "Casi, en la superficie de la Tierra. Un kilogramo-fuerza son 9,80665 N. La masa sigue siendo 1 kg en la Luna. La fuerza, no." },
      { q: "¿Por qué 4,45 y no 4,5?", a: "4,44822 es la libra-fuerza definida. 4,5 es un redondeo que se nota en números grandes." },
      { q: "¿Entra el rozamiento?", a: "No. La página cambia la unidad. Lo fuerte que tengas que tirar depende de la superficie." },
      { q: "¿Sirve para una llave dinamométrica?", a: "Solo si la llave está graduada en fuerza. El par es fuerza por un brazo y tiene otra unidad." }
    ]
  ),
  "es:kgf:N": piece(
    "Del kilogramo-fuerza al newton se pasa la unidad antigua, el peso de un kilo, al SI.",
    [
      "Un kilogramo-fuerza son exactamente 9,80665 newton, el peso patrón de una masa de 1 kg. Se escribía a menudo kp o kgf. Un kilo de queso tiene una masa de 1 kg y pesa unos 9,81 N en la Tierra. Una báscula muestra la masa, no la fuerza.",
      "10 kgf son 98,07 N. 0,5 kgf son 4,90 N. Una cuerda que se dice que aguanta 100 kg suele querer decir 100 kgf, 981 N, si es una carga de rotura en un texto antiguo. Las cuerdas modernas citan kilonewton.",
      "Dos decimales en newton por debajo de 10 N y uno por encima. No cambies kgf por kg en una fórmula donde la aceleración no es g. En un coche que frena, la fuerza no es la masa por 9,81.",
      "Referencias: 1 kgf = 9,807 N, 5 kgf = 49,03 N y 25 kgf = 245,2 N."
    ],
    [
      { q: "¿kg y kgf son lo mismo?", a: "No. kg es masa. kgf es la fuerza que esa masa tiene con la gravedad ordinaria. La báscula muestra kg. La cuerda siente la fuerza." },
      { q: "¿Por qué 9,80665 y no 10?", a: "10 es un redondeo de colegio. 9,81 basta en el taller. 9,80665 es el valor patrón." },
      { q: "¿La cifra vale en la Luna?", a: "La masa es la misma. El peso, y por tanto el kgf si significa peso terrestre, no. El newton sigue la fuerza real." },
      { q: "¿Cuántos kgf son 1 kN?", a: "Unos 102. 1000 N entre 9,80665." }
    ]
  ),
  "es:lbf:N": piece(
    "De la libra-fuerza al newton se mete un muelle estadounidense o un ensayo de tracción en un cálculo del SI.",
    [
      "Una lbf son 4,4482216152605 N. Diez lbf son 44,48 N. Cien lbf son 444,8 N, cerca del peso de 45 kg en la Tierra. Una constante de muelle en lbf por pulgada no es el mismo número en newton por metro. También hay que cambiar la longitud.",
      "Un cabrestante marcado 2000 lbf tira con 8896 N, 8,90 kN. Esa es la fuerza en el cable, no los caballos del motor. La potencia depende de lo rápido que tires.",
      "Un decimal en newton por debajo de 100 N y el entero por encima. Escribe lbf, no lb, para que nadie lo lea como masa. Una masa de 1 lb pesa 1 lbf solo en la gravedad estándar.",
      "Comprobaciones: 1 lbf = 4,448 N, 5 lbf = 22,24 N y 50 lbf = 222,4 N."
    ],
    [
      { q: "¿Una libra son 4,45 newton?", a: "Como fuerza, sí, con la gravedad ordinaria. Como masa, una libra son 0,4536 kg. La unidad tiene que decir force o lbf." },
      { q: "¿Cómo se convierte un muelle en lbf por pulgada?", a: "Cambia fuerza y longitud. 1 pulgada son 0,0254 m. 1 lbf/pulgada son unos 175 N/m. Esta página solo hace la fuerza." },
      { q: "¿Entra el coeficiente de seguridad?", a: "No. Una carga de rotura de 1000 lbf son 4448 N. Cuánto puedes cargar el cable está en la ficha." },
      { q: "¿Sirve para presión?", a: "No. El psi es fuerza por superficie. Sin la superficie no hay pascal." }
    ]
  ),
  "es:kN:N": piece(
    "Del kilonewton al newton es un prefijo para fuerzas grandes: pilotes, izados y cargas de rotura.",
    [
      "Un kilonewton son 1000 newton. Una persona de 80 kg pesa unos 0,78 kN. Un palé homologado a 5 kN aguanta 5000 N. No escribas 5 kN como 5000 kg. La masa que tiene ese peso son unos 510 kg.",
      "Una grúa marcada 20 kN iza cerca de 2,0 toneladas con la gravedad ordinaria, si la cifra es fuerza de izado y no otra cosa. 0,1 kN son 100 N. Tres sitios en la coma, nada más.",
      "Redondea al newton. Deja el kilonewton cuando la cifra pasa de 1, para que un plano no se llene de ceros. La aceleración no entra. 2 kN sobre una masa producen una aceleración distinta según la masa.",
      "Referencias: 1 kN = 1000 N, 0,5 kN = 500 N y 10 kN = 10 000 N."
    ],
    [
      { q: "¿Cuántos kilogramos son 1 kN?", a: "Unos 102 kg de peso en la Tierra. La fuerza son 1000 N. La masa es 1000 / 9,80665 kg." },
      { q: "¿Una tonelada son 10 kN?", a: "Cerca. Una tonelada métrica pesa unos 9,81 kN. Diez kilonewton son un poco más de una tonelada." },
      { q: "¿Debo multiplicar por el tiempo?", a: "Solo si quieres impulso o energía. La página se queda en la fuerza." },
      { q: "¿El prefijo sirve para un tornillo?", a: "El pretensado suele ir en kilonewton. El par en newton metro sigue siendo otra unidad." }
    ]
  ),
  "es:cup_us:ml": piece(
    "De la taza estadounidense al mililitro se mide una receta de Estados Unidos con una jarra métrica.",
    [
      "Una taza de Estados Unidos son 8 onzas fluidas, 236,588 mililitros. No es una taza de café ni la taza métrica de 250 ml. La diferencia son 13 ml por taza, cerca de una cucharada. En un bizcocho de tres tazas se nota.",
      "1 taza de harina son 237 ml de volumen, pero pesa unos 120 gramos si es harina de trigo. La página convierte volumen. Una báscula es más segura para la harina, porque la forma de cogerla cambia la cantidad. 1/2 taza son 118 ml. 1/4 de taza son 59 ml.",
      "Redondea al mililitro. No escribas 240 si la receta es sensible al líquido. 250 ml, una taza métrica habitual, son 1,06 tazas de Estados Unidos y sobra si sigues una receta estadounidense al pie de la letra.",
      "Referencias: 1 taza = 237 ml, 2 tazas = 473 ml y 1/3 de taza = 79 ml."
    ],
    [
      { q: "¿Una taza son 250 ml?", a: "La taza de Estados Unidos, no. 250 ml es la taza métrica. La estadounidense son 237 ml." },
      { q: "¿Una taza de harina pesa 237 gramos?", a: "No. 237 son mililitros. La harina de trigo pesa cerca de la mitad. El azúcar pesa más. La página no pasa a gramos." },
      { q: "¿Cuántas cucharadas tiene una taza?", a: "16 cucharadas de Estados Unidos. Una de ellas son 14,8 ml, no 15 ml exactos." },
      { q: "¿Apisono la harina?", a: "Lo tiene que decir la receta. La conversión solo supone el volumen. La harina apretada mete más masa en la misma taza." }
    ]
  ),
  "es:tbsp_us:ml": piece(
    "De la cucharada estadounidense al mililitro se miden salsas y jarabes cuando la cuchara no es la de 15 mililitros.",
    [
      "Una tablespoon de Estados Unidos es media onza fluida, 14,7868 mililitros. Tres de ellas hacen una onza fluida. Dieciséis hacen una taza. La cucharada métrica son 15 ml. La diferencia es 0,2 ml, pequeña en un guiso y visible si cuentas veinte cucharadas.",
      "2 cucharadas de aceite son 29,6 ml. 1 cucharada de vainilla son 14,8 ml. Una cuchara colmada cabe más que la definición. Las recetas suelen querer la cuchara rasa si no dicen otra cosa.",
      "Un decimal para repostería y el mililitro entero para un guiso. No pases a peso. Una cucharada de harina pesa unos 8 gramos, no 15.",
      "Referencias: 1 cucharada = 14,8 ml, 3 cucharadas = 44,4 ml y 8 cucharadas = 118 ml, media taza."
    ],
    [
      { q: "¿Puedo usar una cuchara de 15 ml?", a: "Sí en una salsa. En un bizcocho con muchas cucharadas, cuenta 14,8 si la receta es de Estados Unidos." },
      { q: "¿Cuántas cucharaditas tiene una cucharada?", a: "Tres de Estados Unidos. Cada una son 4,93 ml." },
      { q: "¿Una cuchara colmada es el doble?", a: "No exactamente. Puede ser la mitad más. La receta tiene que decir colmada o rasa." },
      { q: "¿Sirve para un jarabe?", a: "Solo si el frasco dice tablespoon y se refiere a la de Estados Unidos. Muchos quieren decir 15 ml. Lee la etiqueta." }
    ]
  ),
  "es:tsp_us:ml": piece(
    "De la cucharadita estadounidense al mililitro se miden levadura, sal y extractos en recetas de Estados Unidos.",
    [
      "Una teaspoon de Estados Unidos es un tercio de tablespoon, 4,9289 mililitros. La cucharadita métrica son 5 ml. La diferencia son siete centésimas de mililitro. Para la sal de un guiso no importa. Para la levadura de una masa pequeña, sí, si hay muchas cucharaditas.",
      "1 cucharadita de extracto de vainilla son 4,9 ml. 1/2 cucharadita de sal son 2,5 ml. 1/4 son 1,2 ml. Una pizca de medida suele ser 1 ml y no es una cucharadita.",
      "Un decimal. No colmes la cuchara si la receta dice level. Una cucharadita colmada de impulsor puede reventar un bizcocho. La página supone el volumen definido.",
      "Referencias: 1 cdta = 4,93 ml, 3 cdtas = 14,8 ml y 6 cdtas = 29,6 ml, una onza fluida."
    ],
    [
      { q: "¿Una cucharadita son 5 ml?", a: "Casi. La estadounidense son 4,93 ml. La métrica, 5 ml. En una receta de Estados Unidos, 4,93 es la cifra correcta." },
      { q: "¿Cuántas cucharaditas tiene una cucharada?", a: "Tres. Eso vale en la cocina de Estados Unidos y en la métrica, aunque las cucharas difieran un poco." },
      { q: "¿Qué es 1/8 de cucharadita?", a: "0,62 ml. Es difícil de medir. Una pizca no es una medida patrón." },
      { q: "¿Puedo pesar el impulsor?", a: "Sí, y a menudo es mejor. Una cucharadita de impulsor pesa unos 4 gramos. La página solo da el volumen." }
    ]
  ),
  "es:cup_m:ml": piece(
    "De la taza métrica al mililitro se usa la taza fijada en 250 mililitros, habitual en Australia, Nueva Zelanda y algunas recetas europeas.",
    [
      "Una taza métrica son exactamente 250 ml, 2,5 decilitros. Es mayor que la taza de Estados Unidos, de 237 ml. Una receta que dice taza sin país es ambigua. Si viene de Australia, 250 ml es la suposición correcta. Si viene de Estados Unidos, son 237.",
      "1 taza de azúcar son 250 ml de volumen y pesa unos 200 gramos si es azúcar blanquilla. 3/4 de taza son 188 ml, no 187,5 si ya redondeaste la taza. Calcula 0,75 × 250 = 187,5 y redondea al final.",
      "El factor es exacto. No hay motivo para escribir 240 o 250 al tuntún. Media taza son 125 ml. Es un vaso corriente, no una copa de cata.",
      "Referencias: 1 taza = 250 ml, 1/2 taza = 125 ml y 2 tazas = 500 ml."
    ],
    [
      { q: "¿Cómo sé que la taza es métrica?", a: "La receta lo dice, o viene de Australia o Nueva Zelanda. Si no, pueden ser 237 ml." },
      { q: "¿250 ml es una taza de café?", a: "Una grande. Una taza de café corriente anda por 150 a 180 ml. La unidad de medida no es la loza." },
      { q: "¿Cuántas cucharadas tiene una taza métrica?", a: "Unas 16,7 cucharadas métricas de 15 ml. No divide justo. Mejor mide 250 ml." },
      { q: "¿La harina se pesa?", a: "Mejor sí. 250 ml de harina de trigo son unos 130 gramos, según cómo se coja. El volumen sigue siendo 250 ml." }
    ]
  ),
  "es:tbsp_m:ml": piece(
    "De la cucharada métrica al mililitro se usa la medida de cocina de 15 mililitros, no la cuchara estadounidense de 14,8.",
    [
      "Una cucharada métrica son 15 ml, un centilitro y medio. Tres cucharaditas de 5 ml la llenan. Un decilitro son 100 ml, así que son 6 cucharadas y 10 ml de más, no 6 cucharadas justas. 100 ÷ 15 = 6,67.",
      "2 cucharadas de aceite de oliva son 30 ml. 4 cucharadas de salsa de soja son 60 ml. Una salsa que pide una cucharada de miel son 15 ml, unos 21 gramos, porque la miel pesa más que el agua. La página da el volumen.",
      "El factor es exacto. No bajes 15 a 14,8 si la receta es métrica. Esa cifra es la cuchara de Estados Unidos. Cuchara rasa si la receta no dice otra cosa.",
      "Referencias: 1 cucharada = 15 ml, 2 cucharadas = 30 ml y 10 cucharadas = 150 ml."
    ],
    [
      { q: "¿Una cucharada son siempre 15 ml?", a: "En el sistema métrico, sí. En una receta de Estados Unidos son 14,8 ml. La diferencia es pequeña, pero está definida." },
      { q: "¿Cuántas cucharadas tiene un decilitro?", a: "6 y 2/3. 100 ml entre 15. Seis cucharadas son 90 ml." },
      { q: "¿Una cucharada de mantequilla pesa 15 gramos?", a: "Aproximadamente, porque la mantequilla se acerca al agua. El aceite pesa menos y el almíbar, más. El volumen son 15 ml igual." },
      { q: "¿La cuchara va colmada?", a: "No, salvo que la receta lo diga. La definición es rasa." }
    ]
  ),
  "es:floz_us:cup_us": piece(
    "De la onza fluida estadounidense a la taza se lee una receta que mezcla onzas y tazas, las dos de la cocina de Estados Unidos.",
    [
      "Una taza de Estados Unidos son 8 onzas fluidas. Una onza fluida es por tanto un octavo de taza, 0,125 tazas. 4 fl oz son media taza. 16 fl oz son dos tazas, una pinta de Estados Unidos. Pinta y taza van juntas: dos tazas hacen una pinta.",
      "6 fl oz de zumo son 0,75 tazas. 1 fl oz de extracto son 2 cucharadas, no una taza. Es fácil echar de más si piensas que la onza es una cuchara grande. 1 fl oz son 29,6 ml.",
      "El factor es exacto, 8. Redondea la taza a dos decimales, 0,13 en vez de 0,125 si la medida es grosera, pero deja 0,125 si tienes marcas de octavos. La onza de peso no entra. 8 oz de queso son masa, unos 227 gramos, no una taza.",
      "Referencias: 2 fl oz = 0,25 tazas, 8 fl oz = 1 taza y 12 fl oz = 1,5 tazas."
    ],
    [
      { q: "¿Cuántas onzas tiene una taza?", a: "Ocho onzas fluidas. No ocho onzas de peso. La etiqueta tiene que decir fl oz." },
      { q: "¿16 fl oz son una pinta?", a: "Sí, una pinta de Estados Unidos. Son 473 ml, dos tazas. Una pinta imperial son 568 ml." },
      { q: "¿Puedo medir 0,125 tazas?", a: "Son 2 cucharadas. Más fácil que adivinar un octavo de taza." },
      { q: "¿Por qué el queso en onzas no es una taza?", a: "Porque la onza sin fl es peso. Una taza de queso depende de cómo esté rallado. La página convierte volumen de líquido." }
    ]
  )
};
