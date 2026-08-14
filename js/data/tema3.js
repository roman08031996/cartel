// ============================================================
// TEMA 3 — INDUCCIÓN MUTUA Y TRANSFORMADORES
// ============================================================
window.TEMAS = window.TEMAS || {};

window.TEMAS.tema3 = {
  id: "tema3",
  numero: 3,
  titulo: "Transformadores",
  icono: "🔄",
  descripcion: "Inducción mutua, transformador ideal y real, pérdidas, impedancia reflejada y regla de los puntos.",
  secciones: [
    // ---------------------------------------------------------
    {
      id: "t3s1",
      titulo: "Inducción mutua y principio de funcionamiento del transformador",
      explicacion: "Cuando dos bobinas están ubicadas cerca una de la otra, el flujo magnético generado por una de ellas (al circular corriente variable) puede atravesar parcialmente a la otra bobina. Si ese flujo varía en el tiempo, induce una fem en la segunda bobina, aunque no exista ninguna conexión eléctrica directa entre ambas: este fenómeno se llama inducción mutua, y es exactamente el principio físico sobre el que funciona el transformador.",
      conceptos: [
        "Inducción mutua: fenómeno por el cual una bobina induce una fem en otra bobina cercana, debido a que comparten (parcial o totalmente) el flujo magnético.",
        "El transformador consta de dos (o más) bobinas —llamadas devanados— arrolladas sobre un núcleo común, generalmente de hierro, que canaliza el flujo magnético entre ambas.",
        "El devanado primario es el que recibe la energía eléctrica de la fuente; el devanado secundario es el que entrega la energía a la carga.",
        "Solo funciona con corriente ALTERNA (o variable en el tiempo): con corriente continua constante, el flujo no varía y no hay fem inducida en el secundario.",
        "Cuanto mejor 'acoplados' magnéticamente estén los dos devanados (mayor proporción del flujo del primario que efectivamente atraviesa al secundario), más eficiente es la transferencia de energía."
      ],
      formulas: [
        {
          id: "f_t3s1_1",
          nombre: "Fem inducida por inducción mutua",
          expresion: "e₂ = -M · (Δi₁ / Δt)",
          calcula: "La fem inducida en el devanado secundario debido a la variación de corriente en el devanado primario.",
          variables: [
            { simbolo: "e₂", significado: "Fem inducida en el secundario", unidad: "voltio (V)" },
            { simbolo: "M", significado: "Inductancia mutua entre ambos devanados", unidad: "henry (H)" },
            { simbolo: "Δi₁", significado: "Variación de corriente en el devanado primario", unidad: "amperio (A)" },
            { simbolo: "Δt", significado: "Intervalo de tiempo de esa variación", unidad: "segundo (s)" }
          ],
          cuandoUsar: "Cuando se conoce la inductancia mutua M entre dos bobinas y la variación de corriente en el primario, para hallar la fem inducida en el secundario.",
          cuandoNoUsar: "No aplica si la corriente del primario es constante (no varía); tampoco reemplaza la relación de transformación del transformador ideal (que se ve en el siguiente subtema), que es más directa para resolver ejercicios típicos.",
          ejemplo: "Con M=0,2 H y una corriente primaria que varía 3 A en 0,05 s: e₂=-0,2×(3/0,05)=-12 V.",
          importante: false
        }
      ],
      ejemploResuelto: {
        enunciado: "Dos bobinas están acopladas magnéticamente con una inductancia mutua de 0,15 H. La corriente en la bobina primaria varía de 1 A a 5 A en 0,08 s. Calcular la fem inducida en la bobina secundaria.",
        datos: ["M = 0,15 H", "i₁(inicial) = 1 A", "i₁(final) = 5 A", "Δt = 0,08 s"],
        pide: "e₂ (fem inducida en el secundario)",
        pasos: [
          {
            titulo: "Calcular la variación de corriente en el primario",
            contenido: "Δi₁ = 5 - 1 = 4 A",
            porQue: "Igual que en la ley de Faraday, lo relevante es cuánto CAMBIÓ la corriente, no su valor absoluto."
          },
          {
            titulo: "Aplicar la fórmula de inducción mutua",
            contenido: "e₂ = -M·(Δi₁/Δt) = -0,15 × (4/0,08) = -0,15 × 50 = -7,5 V",
            porQue: "Con M conocida y la velocidad de cambio de la corriente primaria (Δi₁/Δt), se obtiene directamente la fem inducida en el secundario, sin necesidad de conocer el flujo explícitamente."
          }
        ],
        resultado: "|e₂| = 7,5 V"
      },
      erroresComunes: [
        "Confundir inductancia mutua (M, entre dos bobinas distintas) con autoinductancia (L, de una sola bobina): son conceptos relacionados pero distintos.",
        "Aplicar esta fórmula cuando el problema en realidad da directamente el número de espiras de ambos devanados y pide relación de tensiones: ahí conviene usar la relación de transformación (ver siguiente subtema), mucho más directa.",
        "Olvidar que sin variación de corriente (CC pura constante) no hay ninguna fem inducida, por más que la corriente sea muy grande."
      ],
      comoPensar: [
        "¿El problema da la inductancia mutua M directamente? Si es así, esta fórmula es el camino más corto.",
        "¿El problema en cambio da el número de espiras de cada bobina? Entonces probablemente el camino más simple sea la relación de transformación del transformador ideal, no esta fórmula.",
        "Recordá que este fenómeno es la base física de TODO transformador: sin inducción mutua, no habría manera de transferir energía de un devanado a otro sin conexión eléctrica directa."
      ],
      video: null,
      ejercicios: [
        {
          id: "e_t3s1_1", nivel: 1,
          enunciado: "Dos bobinas tienen una inductancia mutua de 0,1 H. La corriente del primario varía 2 A en 0,1 s. Calcular la fem inducida en el secundario.",
          datos: ["M = 0,1 H", "Δi₁ = 2 A", "Δt = 0,1 s"],
          pide: "|e₂|",
          pistas: ["¿Qué fórmula vincula M, Δi y Δt?", "e₂ = M·Δi₁/Δt (en módulo)", "Reemplazá directamente."],
          resolucion: ["|e₂| = 0,1 × 2/0,1 = 0,1 × 20 = 2 V"],
          resultado: "|e₂| = 2 V",
          explicacion: "A mayor inductancia mutua, mayor es el acoplamiento entre los devanados y mayor la fem inducida para una misma variación de corriente."
        },
        {
          id: "e_t3s1_2", nivel: 2,
          enunciado: "La fem inducida en el secundario de un par de bobinas acopladas es de 18 V, cuando la corriente del primario varía 6 A en 0,05 s. Calcular la inductancia mutua entre ambas bobinas.",
          datos: ["|e₂| = 18 V", "Δi₁ = 6 A", "Δt = 0,05 s"],
          pide: "M",
          pistas: ["Despejá M de la fórmula e₂=M·Δi₁/Δt.", "M = e₂·Δt/Δi₁", "Reemplazá con cuidado en las unidades."],
          resolucion: ["M = (|e₂|×Δt)/Δi₁ = (18×0,05)/6 = 0,9/6 = 0,15 H"],
          resultado: "M = 0,15 H",
          explicacion: "Este ejercicio invierte el proceso: a partir de una medición experimental de fem inducida, se puede caracterizar el acoplamiento magnético entre dos bobinas."
        },
        {
          id: "e_t3s1_3", nivel: 3,
          enunciado: "Dos bobinas acopladas tienen M=0,25 H. Por el primario circula una corriente i₁(t)=5·sen(314t) A. Estimar el valor máximo aproximado de la fem inducida en el secundario, considerando que la máxima variación de corriente por unidad de tiempo ocurre cuando la corriente pasa por cero, con una pendiente aproximada de Δi₁/Δt ≈ Imáx·ω.",
          datos: ["M = 0,25 H", "Imáx = 5 A", "ω = 314 rad/s"],
          pide: "e₂ máxima aproximada",
          pistas: [
            "La pendiente máxima de una senoidal Imáx·sen(ωt) ocurre en el cruce por cero, y vale aproximadamente Imáx·ω (esto proviene de derivar la función seno).",
            "Usá esa pendiente máxima como el 'Δi₁/Δt' de la fórmula de inducción mutua.",
            "e₂(máx) ≈ M·Imáx·ω"
          ],
          resolucion: [
            "Pendiente máxima ≈ Imáx×ω = 5×314 = 1570 A/s",
            "e₂(máx) ≈ M × 1570 = 0,25 × 1570 = 392,5 V"
          ],
          resultado: "e₂(máx) ≈ 392,5 V",
          explicacion: "Este ejercicio anticipa el concepto de derivada aplicado a señales senoidales: la 'velocidad de cambio' máxima de una onda senoidal es proporcional a su amplitud y a su frecuencia angular, un resultado que reaparece en el estudio de bobinas en corriente alterna."
        },
        {
          id: "e_t3s1_4", nivel: 4,
          enunciado: "En un ensayo de laboratorio, se hace circular por el primario una corriente que varía de 0 a 8 A en 0,02 s, y se mide una fem inducida en el secundario de 60 V. Luego, se repite el ensayo con el mismo par de bobinas pero variando la corriente de 0 a 8 A en 0,04 s (el doble de tiempo). Calcular la inductancia mutua M (a partir del primer ensayo) y predecir la fem inducida esperada en el segundo ensayo, verificando la consistencia física del resultado.",
          datos: ["Ensayo 1: Δi₁=8 A, Δt=0,02 s, |e₂|=60 V", "Ensayo 2: Δi₁=8 A, Δt=0,04 s"],
          pide: "M y la fem esperada en el ensayo 2",
          pistas: [
            "Usá el ensayo 1 (donde conocés todos los datos) para despejar M.",
            "M es una propiedad FÍSICA del acoplamiento entre las bobinas: no cambia entre un ensayo y otro (mientras la geometría y el núcleo sean los mismos).",
            "Con el mismo M, aplicá la fórmula al ensayo 2, notando que ahora Δt es el doble."
          ],
          resolucion: [
            "M = (|e₂|×Δt)/Δi₁ = (60×0,02)/8 = 1,2/8 = 0,15 H",
            "Ensayo 2: |e₂| = M×Δi₁/Δt = 0,15×8/0,04 = 1,2/0,04 = 30 V",
            "Verificación física: al duplicar el tiempo en que ocurre la misma variación de corriente, la 'rapidez' del cambio se reduce a la mitad, por lo que la fem inducida también se reduce a la mitad (de 60 V a 30 V), tal como predice la proporcionalidad de la fórmula."
          ],
          resultado: "M = 0,15 H; fem esperada en ensayo 2 = 30 V (la mitad que en el ensayo 1)",
          explicacion: "Este ejercicio refuerza la idea central del Tema 1 y el Tema 3: lo que importa para la fem inducida es la RAPIDEZ del cambio, no la magnitud total del cambio. Duplicar el tiempo (misma variación, más lenta) reduce la fem inducida a la mitad."
        }
      ]
    },
    // ---------------------------------------------------------
    {
      id: "t3s2",
      titulo: "Transformador ideal: relación de transformación, elevador y reductor",
      explicacion: "El transformador ideal es un modelo simplificado (sin pérdidas) que permite entender la relación fundamental entre tensiones, corrientes y espiras de ambos devanados. La relación de transformación indica cuántas veces mayor (o menor) es la tensión de un devanado respecto al otro, y depende exclusivamente de la relación entre el número de espiras de cada devanado. Un transformador elevador aumenta la tensión del secundario respecto al primario (a costa de disminuir la corriente); un transformador reductor hace lo contrario.",
      conceptos: [
        "En un transformador ideal, la potencia que entra por el primario es igual a la potencia que sale por el secundario (no hay pérdidas): S₁ = S₂.",
        "La relación de transformación (a) es el cociente entre el número de espiras del primario y del secundario, y coincide con la relación entre las tensiones de ambos devanados.",
        "Transformador elevador: N₂>N₁ (más espiras en el secundario), por lo que V₂>V₁ (sube la tensión) e I₂<I₁ (baja la corriente proporcionalmente).",
        "Transformador reductor: N₂<N₁ (menos espiras en el secundario), por lo que V₂<V₁ (baja la tensión) e I₂>I₁ (sube la corriente proporcionalmente).",
        "Como la potencia se conserva (en el modelo ideal), si la tensión sube, la corriente debe bajar en la misma proporción, y viceversa: es un 'intercambio' entre tensión y corriente, no una ganancia de energía."
      ],
      formulas: [
        {
          id: "f_t3s2_1",
          nombre: "Relación de transformación",
          expresion: "a = N₁/N₂ = V₁/V₂ = I₂/I₁",
          calcula: "La relación entre espiras, tensiones y corrientes de los devanados primario y secundario de un transformador ideal.",
          variables: [
            { simbolo: "a", significado: "Relación de transformación", unidad: "adimensional" },
            { simbolo: "N₁, N₂", significado: "Número de espiras del primario y del secundario", unidad: "vueltas" },
            { simbolo: "V₁, V₂", significado: "Tensión eficaz del primario y del secundario", unidad: "voltio (V)" },
            { simbolo: "I₁, I₂", significado: "Corriente eficaz del primario y del secundario", unidad: "amperio (A)" }
          ],
          cuandoUsar: "En cualquier problema de transformador ideal donde se conozcan al menos dos de las cuatro magnitudes (N₁, N₂, V₁ o V₂) para hallar las restantes.",
          cuandoNoUsar: "Ojo: la relación de espiras/tensiones es DIRECTA (N₁/N₂=V₁/V₂), pero con las corrientes es INVERSA (I₂/I₁, no I₁/I₂); no uses la misma proporción para las tres relaciones sin verificar el orden.",
          ejemplo: "Con N₁=1000 y N₂=100 (a=10, reductor): si V₁=220 V, entonces V₂=22 V; si I₁=1 A, entonces I₂=10 A.",
          importante: true
        },
        {
          id: "f_t3s2_2",
          nombre: "Conservación de potencia aparente (transformador ideal)",
          expresion: "S₁ = S₂  →  V₁·I₁ = V₂·I₂",
          calcula: "Verifica o vincula tensiones y corrientes de ambos devanados a través de la igualdad de potencias.",
          variables: [
            { simbolo: "S₁, S₂", significado: "Potencia aparente del primario y del secundario", unidad: "volt-amperio (VA)" },
            { simbolo: "V₁, I₁", significado: "Tensión y corriente del primario", unidad: "V, A" },
            { simbolo: "V₂, I₂", significado: "Tensión y corriente del secundario", unidad: "V, A" }
          ],
          cuandoUsar: "Como verificación cruzada de resultados obtenidos con la relación de transformación, o para resolver directamente si se dan tensión y corriente de un lado y se pide la corriente del otro (conociendo una de las dos tensiones).",
          cuandoNoUsar: "No es exactamente válida en un transformador REAL (donde hay pérdidas); ahí S₂ es ligeramente menor que S₁, y se debe usar el rendimiento (ver el próximo subtema).",
          ejemplo: "Con V₁=220 V, I₁=2 A, V₂=440 V: I₂=(V₁·I₁)/V₂=(220×2)/440=1 A."
        }
      ],
      ejemploResuelto: {
        enunciado: "Un transformador tiene 800 espiras en el primario y 100 espiras en el secundario. Se conecta a una red de 220 V y alimenta una carga que consume 4 A del lado secundario. Calcular: a) la relación de transformación, b) la tensión en el secundario, c) la corriente en el primario, d) indicar si es elevador o reductor.",
        datos: ["N₁ = 800 espiras", "N₂ = 100 espiras", "V₁ = 220 V", "I₂ = 4 A"],
        pide: "a, V₂, I₁ y tipo de transformador",
        pasos: [
          {
            titulo: "Calcular la relación de transformación",
            contenido: "a = N₁/N₂ = 800/100 = 8",
            porQue: "Es el primer dato a obtener, ya que a partir de él se derivan tensiones y corrientes."
          },
          {
            titulo: "Calcular la tensión en el secundario",
            contenido: "a = V₁/V₂  →  V₂ = V₁/a = 220/8 = 27,5 V",
            porQue: "Como a=V₁/V₂, despejamos V₂ dividiendo la tensión del primario por la relación de transformación."
          },
          {
            titulo: "Calcular la corriente en el primario",
            contenido: "a = I₂/I₁  →  I₁ = I₂/a = 4/8 = 0,5 A",
            porQue: "Atención: la relación con las corrientes es inversa a la de tensión/espiras; por eso acá se divide I₂ por a, no se multiplica."
          },
          {
            titulo: "Clasificar el transformador",
            contenido: "Como N₂ < N₁ (y V₂ < V₁), se trata de un transformador REDUCTOR.",
            porQue: "La clasificación depende de si la tensión secundaria es mayor o menor que la primaria: acá bajó de 220 V a 27,5 V, así que reduce tensión."
          }
        ],
        resultado: "a = 8; V₂ = 27,5 V; I₁ = 0,5 A; es un transformador reductor."
      },
      erroresComunes: [
        "Aplicar la misma proporción (directa) a las corrientes que a las tensiones: la relación con la corriente es INVERSA (a=I₂/I₁, no I₁/I₂).",
        "Confundir cuál devanado es '1' (primario, conectado a la fuente) y cuál es '2' (secundario, conectado a la carga): esto invierte todos los resultados.",
        "Pensar que un transformador elevador 'genera' energía extra: en realidad solo intercambia tensión por corriente, manteniendo (en el caso ideal) la potencia constante.",
        "No verificar el resultado con la conservación de potencia (V₁I₁=V₂I₂) como paso de control."
      ],
      comoPensar: [
        "Primero identificá con claridad quién es el primario (conectado a la fuente/red) y quién el secundario (conectado a la carga).",
        "Calculá la relación de transformación a partir de las espiras si las tenés; si no, a partir de las tensiones.",
        "Para las corrientes, recordá que van 'al revés': donde la tensión es alta, la corriente es baja, y viceversa (por conservación de potencia).",
        "Como verificación final, comprobá que V₁·I₁ ≈ V₂·I₂: si no coincide, hay un error en algún paso."
      ],
      video: null,
      ejercicios: [
        {
          id: "e_t3s2_1", nivel: 1,
          enunciado: "Un transformador tiene 200 espiras en el primario y 800 en el secundario. Calcular la relación de transformación e indicar si es elevador o reductor.",
          datos: ["N₁ = 200", "N₂ = 800"],
          pide: "a y tipo",
          pistas: ["a = N₁/N₂", "¿N₂ es mayor o menor que N₁?", "Más espiras en el secundario implica más tensión ahí."],
          resolucion: ["a = 200/800 = 0,25", "Como N₂>N₁, es un transformador ELEVADOR"],
          resultado: "a = 0,25; transformador elevador",
          explicacion: "Cuando a<1 (más espiras en el secundario que en el primario), el transformador eleva la tensión."
        },
        {
          id: "e_t3s2_2", nivel: 2,
          enunciado: "Un transformador reductor tiene una relación de transformación a=10. Si se conecta a 220 V en el primario, ¿qué tensión entrega en el secundario?",
          datos: ["a = 10", "V₁ = 220 V"],
          pide: "V₂",
          pistas: ["a = V₁/V₂", "Despejá V₂.", "V₂ = V₁/a"],
          resolucion: ["V₂ = 220/10 = 22 V"],
          resultado: "V₂ = 22 V",
          explicacion: "Los transformadores reductores con relaciones grandes (como a=10) se usan para bajar tensión de red a valores seguros para electrónica o control."
        },
        {
          id: "e_t3s2_3", nivel: 3,
          enunciado: "Un transformador ideal tiene V₁=6600 V y V₂=220 V. Si la carga conectada al secundario consume una corriente de 50 A, calcular la corriente en el primario y la potencia aparente transferida.",
          datos: ["V₁ = 6600 V", "V₂ = 220 V", "I₂ = 50 A"],
          pide: "I₁ y S",
          pistas: [
            "Calculá primero la relación de transformación a=V₁/V₂.",
            "Usá a=I₂/I₁ para despejar I₁ (recordá que es inversa).",
            "La potencia aparente se puede calcular con cualquiera de los dos lados: S=V₁·I₁=V₂·I₂."
          ],
          resolucion: [
            "a = V₁/V₂ = 6600/220 = 30",
            "I₁ = I₂/a = 50/30 ≈ 1,67 A",
            "S = V₂×I₂ = 220×50 = 11.000 VA = 11 kVA (verificación: V₁×I₁=6600×1,67≈11.022 VA, coincide dentro del redondeo)"
          ],
          resultado: "I₁ ≈ 1,67 A; S = 11 kVA",
          explicacion: "Este es un caso realista de un transformador de distribución (media tensión 6600 V a baja tensión 220 V), donde la relación de transformación es grande y la corriente primaria resulta pequeña en comparación con la secundaria."
        },
        {
          id: "e_t3s2_4", nivel: 4,
          enunciado: "Se dispone de un transformador con N₁=1500 espiras. Se desea que entregue 48 V en el secundario a partir de una red de 240 V, con una carga que consume 240 W. Calcular: a) el número de espiras necesarias en el secundario, b) la corriente en el secundario, c) la corriente en el primario, d) verificar la conservación de potencia.",
          datos: ["N₁ = 1500 espiras", "V₁ = 240 V", "V₂ = 48 V", "P (carga) = 240 W (asumida resistiva, por lo que S=P)"],
          pide: "N₂, I₂, I₁ y verificación",
          pistas: [
            "Primero calculá la relación de transformación con las tensiones: a=V₁/V₂.",
            "Con a y N₁ conocidos, despejá N₂ de a=N₁/N₂.",
            "La corriente del secundario sale de la potencia de la carga: I₂=P/V₂ (asumiendo carga resistiva, factor de potencia 1). Luego usá la relación de transformación para I₁."
          ],
          resolucion: [
            "a = V₁/V₂ = 240/48 = 5",
            "N₂ = N₁/a = 1500/5 = 300 espiras",
            "I₂ = P/V₂ = 240/48 = 5 A",
            "I₁ = I₂/a = 5/5 = 1 A",
            "Verificación: S₁ = V₁×I₁ = 240×1 = 240 VA; S₂ = V₂×I₂ = 48×5 = 240 VA → coinciden, se conserva la potencia."
          ],
          resultado: "N₂ = 300 espiras; I₂ = 5 A; I₁ = 1 A; potencia verificada (240 VA en ambos lados)",
          explicacion: "Este ejercicio integra las tres relaciones del transformador ideal (espiras, tensión y corriente) en un solo problema de diseño, similar a lo que se pediría al dimensionar un transformador de baja potencia (como un cargador o timbre)."
        }
      ]
    },
    // ---------------------------------------------------------
    {
      id: "t3s3",
      titulo: "Transformador real: pérdidas e impedancia reflejada",
      explicacion: "El transformador ideal es una simplificación útil, pero todo transformador real presenta pérdidas de energía, que se dividen en dos grandes grupos: pérdidas en el cobre (por efecto Joule en la resistencia de los devanados, dependientes de la carga) y pérdidas en el hierro (por histéresis y corrientes parásitas en el núcleo, aproximadamente constantes independientemente de la carga). Estas pérdidas hacen que el rendimiento sea siempre menor al 100%. Además, un transformador permite 'adaptar' impedancias: una impedancia de carga conectada en el secundario se ve, desde el primario, multiplicada por el cuadrado de la relación de transformación (impedancia reflejada), una propiedad muy usada para adaptar cargas a fuentes en sistemas de audio y comunicaciones.",
      conceptos: [
        "Pérdidas en el cobre (Pcu): son pérdidas por efecto Joule (calor) en la resistencia interna de los devanados, proporcionales al cuadrado de la corriente que circula. Dependen de la carga: a mayor corriente, mayores pérdidas.",
        "Pérdidas en el hierro (Pfe): ocurren en el núcleo magnético, por dos fenómenos: histéresis (energía consumida al magnetizar y desmagnetizar el material repetidamente) y corrientes parásitas o de Foucault (corrientes inducidas dentro del propio núcleo). Son aproximadamente constantes, independientes de la carga, y dependen de la tensión y la frecuencia.",
        "El rendimiento (η) de un transformador es el cociente entre la potencia útil entregada (en el secundario) y la potencia total absorbida (en el primario), considerando las pérdidas.",
        "La impedancia reflejada es el valor que 've' el circuito primario de una impedancia real conectada en el secundario, transformada por el cuadrado de la relación de transformación.",
        "Esta propiedad de adaptación de impedancias es la razón por la que los transformadores se usan, por ejemplo, para acoplar un amplificador de audio (baja impedancia de salida) a un parlante, o para adaptar líneas de transmisión."
      ],
      formulas: [
        {
          id: "f_t3s3_1",
          nombre: "Rendimiento del transformador",
          expresion: "η = P₂ / P₁ = P₂ / (P₂ + Pcu + Pfe)",
          calcula: "La eficiencia energética del transformador, considerando las pérdidas en el cobre y en el hierro.",
          variables: [
            { simbolo: "η", significado: "Rendimiento (habitualmente expresado en %)", unidad: "adimensional (o %)" },
            { simbolo: "P₂", significado: "Potencia activa entregada a la carga (potencia útil, en el secundario)", unidad: "watt (W)" },
            { simbolo: "P₁", significado: "Potencia activa absorbida de la red (en el primario)", unidad: "watt (W)" },
            { simbolo: "Pcu", significado: "Pérdidas en el cobre (dependen de la carga)", unidad: "watt (W)" },
            { simbolo: "Pfe", significado: "Pérdidas en el hierro (aprox. constantes)", unidad: "watt (W)" }
          ],
          cuandoUsar: "Para evaluar la eficiencia real de un transformador, conocidas la potencia entregada y las pérdidas (o la potencia absorbida).",
          cuandoNoUsar: "No debe aplicarse confundiendo potencia activa (W) con potencia aparente (VA): el rendimiento se calcula siempre con potencias ACTIVAS.",
          ejemplo: "Con P₂=1000 W, Pcu=30 W y Pfe=20 W: η=1000/(1000+30+20)=1000/1050≈0,952 (95,2%).",
          importante: true
        },
        {
          id: "f_t3s3_2",
          nombre: "Impedancia reflejada al primario",
          expresion: "Z₁' = a² · Z₂",
          calcula: "El valor de impedancia que 've' el circuito primario, correspondiente a una impedancia de carga Z₂ conectada en el secundario.",
          variables: [
            { simbolo: "Z₁'", significado: "Impedancia de carga reflejada al primario", unidad: "ohm (Ω)" },
            { simbolo: "a", significado: "Relación de transformación (N₁/N₂)", unidad: "adimensional" },
            { simbolo: "Z₂", significado: "Impedancia de carga real conectada en el secundario", unidad: "ohm (Ω)" }
          ],
          cuandoUsar: "Para calcular cómo 've' el generador (conectado al primario) una carga ubicada del lado del secundario, útil para diseño de circuitos y adaptación de impedancias.",
          cuandoNoUsar: "No debe confundirse el sentido de la reflexión: para reflejar del secundario al primario se multiplica por a², pero para reflejar del primario al secundario se DIVIDE por a² (Z₂'=Z₁/a²).",
          ejemplo: "Con a=5 y Z₂=8 Ω (impedancia de un parlante): Z₁'=25×8=200 Ω (lo que 've' el amplificador).",
          importante: true
        }
      ],
      ejemploResuelto: {
        enunciado: "Un transformador entrega 2000 W a su carga, con pérdidas en el cobre de 60 W y pérdidas en el hierro de 25 W. Calcular la potencia absorbida de la red y el rendimiento del transformador.",
        datos: ["P₂ = 2000 W", "Pcu = 60 W", "Pfe = 25 W"],
        pide: "P₁ y η",
        pasos: [
          {
            titulo: "Calcular la potencia absorbida por el primario",
            contenido: "P₁ = P₂ + Pcu + Pfe = 2000 + 60 + 25 = 2085 W",
            porQue: "Toda la energía que 'entra' por el primario se reparte en tres destinos: la que efectivamente llega a la carga (P₂) y las dos pérdidas internas del transformador."
          },
          {
            titulo: "Calcular el rendimiento",
            contenido: "η = P₂/P₁ = 2000/2085 ≈ 0,9592 → 95,92%",
            porQue: "El rendimiento compara lo 'útil' (P₂) contra lo 'total consumido' (P₁), expresando qué fracción de la energía absorbida se aprovecha realmente."
          }
        ],
        resultado: "P₁ = 2085 W; η ≈ 95,92%"
      },
      erroresComunes: [
        "Confundir potencia activa (W, la que produce trabajo útil o calor) con potencia aparente (VA): el rendimiento se calcula siempre con potencias activas.",
        "Sumar mal las pérdidas: P₁ es la suma de P₂ MÁS las pérdidas (no la resta).",
        "En impedancia reflejada, aplicar a² en el sentido equivocado (multiplicar cuando corresponde dividir, o viceversa).",
        "Pensar que las pérdidas en el hierro dependen fuertemente de la carga: en realidad son casi constantes (dependen de la tensión aplicada, no de la corriente de carga)."
      ],
      comoPensar: [
        "Preguntate: ¿qué potencia es la 'útil' (la que llega a la carga) y cuáles son las pérdidas? El rendimiento siempre es útil/total, nunca al revés.",
        "¿Las pérdidas del cobre cambian si cambia la carga? Sí, son proporcionales a I². ¿Y las del hierro? No, son aproximadamente constantes: esta distinción ayuda a resolver problemas donde se pide el rendimiento a distintos niveles de carga.",
        "Para impedancia reflejada, pensá physically: si a>1 (reductor de tensión), la impedancia reflejada al primario es MAYOR que la del secundario (multiplicada por a²>1); esto tiene sentido, porque el primario 've' menos corriente para la misma potencia, lo que 'parece' una impedancia mayor.",
        "El rendimiento de un buen transformador de potencia suele ser muy alto (90-99%): si tu resultado da un rendimiento muy bajo, revisá si sumaste las pérdidas correctamente."
      ],
      video: null,
      ejercicios: [
        {
          id: "e_t3s3_1", nivel: 1,
          enunciado: "Un transformador entrega 500 W a la carga y tiene pérdidas totales (cobre + hierro) de 25 W. Calcular el rendimiento.",
          datos: ["P₂ = 500 W", "Pérdidas totales = 25 W"],
          pide: "η",
          pistas: ["P₁ = P₂ + pérdidas totales.", "η = P₂/P₁", "Expresalo también en porcentaje."],
          resolucion: ["P₁ = 500 + 25 = 525 W", "η = 500/525 ≈ 0,952 = 95,2%"],
          resultado: "η ≈ 95,2%",
          explicacion: "Un rendimiento del 95% es típico de transformadores de distribución de mediana potencia."
        },
        {
          id: "e_t3s3_2", nivel: 2,
          enunciado: "Un amplificador debe ver una impedancia de 100 Ω en su salida. Se conecta a través de un transformador con relación de transformación a=3,5 a un parlante de 8 Ω. Calcular la impedancia reflejada al primario y evaluar si es adecuada para el amplificador.",
          datos: ["a = 3,5", "Z₂ (parlante) = 8 Ω", "Z requerida por el amplificador ≈ 100 Ω"],
          pide: "Z₁' y evaluación",
          pistas: ["Z₁' = a²·Z₂", "Calculá a² primero.", "Compará el resultado con los 100 Ω requeridos."],
          resolucion: ["a² = 3,5² = 12,25", "Z₁' = 12,25 × 8 = 98 Ω"],
          resultado: "Z₁' = 98 Ω, muy cercana a los 100 Ω requeridos: la relación de transformación es adecuada",
          explicacion: "Este es el principio de los 'transformadores de audio' que se usaban para adaptar amplificadores de válvulas (alta impedancia) a parlantes (baja impedancia), maximizando la transferencia de potencia."
        },
        {
          id: "e_t3s3_3", nivel: 3,
          enunciado: "Un transformador de 5 kVA nominales tiene pérdidas en el hierro de 40 W (constantes) y pérdidas en el cobre a plena carga de 80 W. Si el transformador funciona a media carga (50% de su potencia nominal, con factor de potencia unitario), calcular las pérdidas en el cobre a esa carga (recordar que Pcu es proporcional al cuadrado de la corriente, y la corriente a media carga es la mitad de la nominal) y el rendimiento en esas condiciones.",
          datos: ["Pfe = 40 W (constante)", "Pcu (a plena carga, 100%) = 80 W", "Carga actual = 50% de la nominal (5 kVA → 2,5 kVA), factor de potencia = 1"],
          pide: "Pcu (a 50% de carga) y η",
          pistas: [
            "Si la corriente a media carga es la mitad de la nominal, y Pcu es proporcional a I², ¿por qué factor se reduce Pcu?",
            "Pcu(50%) = Pcu(100%) × (0,5)²",
            "Con factor de potencia unitario, P₂ = potencia activa entregada = 0,5×5000 = 2500 W. Aplicá η=P₂/(P₂+Pcu+Pfe)."
          ],
          resolucion: [
            "Pcu(50%) = 80 × (0,5)² = 80 × 0,25 = 20 W",
            "P₂ = 0,5 × 5000 VA × 1 (fp) = 2500 W",
            "P₁ = P₂ + Pcu + Pfe = 2500 + 20 + 40 = 2560 W",
            "η = 2500/2560 ≈ 0,9766 = 97,66%"
          ],
          resultado: "Pcu(50%) = 20 W; η ≈ 97,66%",
          explicacion: "Este ejercicio muestra por qué el rendimiento de un transformador varía según el nivel de carga: las pérdidas en el cobre caen mucho más rápido (con el cuadrado) que la potencia entregada, por lo que el rendimiento suele ser máximo en algún punto intermedio de carga, no necesariamente a plena carga."
        },
        {
          id: "e_t3s3_4", nivel: 4,
          enunciado: "Un transformador de 10 kVA, 2200/220 V, tiene pérdidas en el hierro de 80 W y pérdidas en el cobre a plena carga de 150 W. a) Calcular el rendimiento a plena carga con factor de potencia 0,8 (inductivo). b) Calcular el rendimiento a 75% de carga con el mismo factor de potencia. c) Comparar ambos resultados y explicar la tendencia.",
          datos: ["Snom = 10 kVA", "Pfe = 80 W", "Pcu(100%) = 150 W", "fp = 0,8 en ambos casos"],
          pide: "η(100%) y η(75%)",
          pistas: [
            "La potencia activa entregada es P₂=S·fp, donde S es la potencia aparente correspondiente al nivel de carga (100% o 75% de 10 kVA).",
            "Las pérdidas en el cobre a 75% de carga son Pcu(75%)=Pcu(100%)×(0,75)², ya que dependen del cuadrado de la corriente (proporcional al % de carga).",
            "Calculá η=P₂/(P₂+Pcu+Pfe) para cada caso, y compará."
          ],
          resolucion: [
            "Caso 100%: S=10.000 VA, P₂=10.000×0,8=8000 W. Pcu=150 W, Pfe=80 W. P₁=8000+150+80=8230 W. η=8000/8230≈0,9721=97,21%",
            "Caso 75%: S=7500 VA, P₂=7500×0,8=6000 W. Pcu(75%)=150×(0,75)²=150×0,5625≈84,4 W. Pfe=80 W (constante). P₁=6000+84,4+80=6164,4 W. η=6000/6164,4≈0,9733=97,33%",
            "Comparación: el rendimiento a 75% de carga (97,33%) es ligeramente MAYOR que a plena carga (97,21%)."
          ],
          resultado: "η(100%) ≈ 97,21%; η(75%) ≈ 97,33%. El rendimiento es levemente superior a 75% de carga.",
          explicacion: "Esto ocurre porque, a menor carga, las pérdidas en el cobre (que dependen de I²) caen más rápido que la potencia entregada (que depende de I de forma lineal), mientras que las pérdidas en el hierro se mantienen fijas. El rendimiento máximo de un transformador suele darse en el punto de carga donde las pérdidas en el cobre igualan a las del hierro, un resultado clásico de diseño de máquinas eléctricas."
        }
      ]
    },
    // ---------------------------------------------------------
    {
      id: "t3s4",
      titulo: "Circuitos acoplados magnéticamente y regla de los puntos",
      explicacion: "Cuando se representa un transformador (o cualquier par de bobinas acopladas) en un esquema eléctrico, es necesario indicar de alguna manera cómo están orientados los arrollamientos entre sí, ya que esto determina si las tensiones inducidas en ambos devanados están en fase o en oposición de fase. La convención universal para esto es la 'regla de los puntos' (dot convention): se coloca un punto en un extremo de cada devanado, de forma que las tensiones tienen la misma polaridad relativa en los terminales marcados con el punto.",
      conceptos: [
        "En un esquema de circuitos acoplados, un punto (•) se dibuja en un extremo de cada bobina para indicar la polaridad relativa de los arrollamientos.",
        "Regla de los puntos: si la corriente entra por el terminal punteado de una bobina, la fem inducida en la otra bobina tiene su polaridad positiva en el terminal también punteado de esa segunda bobina.",
        "Dicho de otra forma: los terminales marcados con punto están 'en fase' entre sí; si la tensión en un punteado sube, la tensión en el otro punteado también sube (en el mismo instante).",
        "Esta convención evita tener que dibujar físicamente el sentido de bobinado de cada devanado sobre el núcleo, simplificando enormemente los esquemas eléctricos.",
        "En el análisis de circuitos con transformadores, la regla de los puntos determina el signo con el que se debe sumar la tensión inducida por inducción mutua en las ecuaciones de malla."
      ],
      formulas: [
        {
          id: "f_t3s4_1",
          nombre: "Tensión en bobinas acopladas (regla de los puntos)",
          expresion: "v₁ = L₁·(di₁/dt) ± M·(di₂/dt)",
          calcula: "La tensión total en un devanado de un circuito magnéticamente acoplado, considerando tanto su propia autoinducción como el efecto de la corriente en el otro devanado (inducción mutua).",
          variables: [
            { simbolo: "v₁", significado: "Tensión en el devanado 1", unidad: "voltio (V)" },
            { simbolo: "L₁", significado: "Autoinductancia del devanado 1", unidad: "henry (H)" },
            { simbolo: "M", significado: "Inductancia mutua entre ambos devanados", unidad: "henry (H)" },
            { simbolo: "di₁/dt, di₂/dt", significado: "Tasa de variación de las corrientes en cada devanado", unidad: "A/s" }
          ],
          cuandoUsar: "Para escribir correctamente las ecuaciones de tensión en circuitos con bobinas acopladas magnéticamente, típico en el análisis formal de transformadores y filtros.",
          cuandoNoUsar: "Este nivel de detalle no suele requerirse para los ejercicios básicos de relación de transformación; se reserva para el análisis completo de circuitos acoplados.",
          ejemplo: "El signo (+ o -) delante de M se determina exclusivamente con la regla de los puntos: si ambas corrientes entran por terminales punteados (o ambas salen), el signo es positivo; si una entra y la otra sale por los puntos, el signo es negativo.",
          importante: false
        }
      ],
      ejemploResuelto: {
        enunciado: "En un esquema de transformador, el primario y el secundario tienen sus puntos de polaridad dibujados en los terminales superiores de ambos devanados. En el primario, la corriente entra por el terminal punteado (superior) y en ese instante la tensión en ese terminal es positiva respecto al otro extremo del primario. Determinar la polaridad de la tensión inducida en el terminal punteado del secundario en ese mismo instante.",
        datos: ["Punto en terminal superior del primario", "Punto en terminal superior del secundario", "Corriente entra por el punto del primario, con tensión positiva en ese terminal"],
        pide: "La polaridad (signo) de la tensión en el terminal punteado del secundario.",
        pasos: [
          {
            titulo: "Recordar el enunciado de la regla de los puntos",
            contenido: "Los terminales marcados con punto están 'en fase': cuando el potencial es positivo en el punto de un devanado (respecto al otro extremo de ese devanado), el potencial también es positivo en el punto del otro devanado (respecto a su otro extremo).",
            porQue: "Es la definición misma de la convención: sirve justamente para no tener que analizar el sentido físico del bobinado en cada problema."
          },
          {
            titulo: "Aplicar la regla al caso planteado",
            contenido: "Como el terminal punteado del primario es positivo, el terminal punteado del secundario también es positivo (respecto al otro extremo del secundario), en ese mismo instante.",
            porQue: "Es la aplicación directa: ambos puntos 'suben y bajan juntos' en polaridad, sin importar los detalles del bobinado físico."
          }
        ],
        resultado: "El terminal punteado del secundario tiene polaridad positiva en ese instante, igual que el terminal punteado del primario."
      },
      erroresComunes: [
        "Pensar que el punto indica dónde 'entra' la corriente siempre: en realidad indica polaridad relativa, no dirección obligatoria de circulación.",
        "Olvidar que la regla de los puntos es una CONVENCIÓN de dibujo, no una ley física adicional: reemplaza la necesidad de dibujar el sentido físico de bobinado.",
        "Aplicar la regla sin fijarse en la posición real de los puntos en el esquema dado (a veces están abajo, a veces arriba, en distintos lados): siempre hay que mirar el esquema específico del problema.",
        "Confundir 'terminales punteados en fase' con 'terminales conectados eléctricamente': los puntos no implican conexión física, el primario y secundario siguen aislados eléctricamente entre sí (solo acoplados magnéticamente)."
      ],
      comoPensar: [
        "La pregunta clave siempre es: ¿los dos puntos están del mismo lado 'relativo' de cada bobina? Si sí, las tensiones en esos terminales están en fase.",
        "Pensalo como una regla de simetría: lo que pasa en un punto, 'se refleja' en el otro punto, en todo instante.",
        "En problemas de suma de tensiones en un circuito con transformador, el signo de la tensión mutua (M) depende de si las corrientes de referencia entran ambas por los puntos o si una entra y la otra sale: dibujar el esquema con flechas de corriente ayuda mucho a no equivocarse.",
        "Esta regla es más conceptual que numérica: en un parcial, probablemente se pida identificar polaridades o dibujar correctamente los puntos, más que hacer cálculos extensos."
      ],
      video: null,
      ejercicios: [
        {
          id: "e_t3s4_1", nivel: 1,
          enunciado: "En un transformador, los puntos están dibujados en los terminales inferiores de ambos devanados. Si el terminal inferior del primario es negativo en cierto instante, ¿qué polaridad tiene el terminal inferior del secundario en ese mismo instante?",
          datos: ["Puntos en terminales inferiores de ambos devanados", "Terminal inferior del primario: negativo"],
          pide: "Polaridad del terminal inferior del secundario",
          pistas: ["¿Qué dice la regla de los puntos sobre terminales punteados?", "Están en fase entre sí.", "Si uno es negativo, el otro también lo es, en ese instante."],
          resolucion: ["Por la regla de los puntos, ambos terminales punteados están en fase.", "Si el punteado del primario es negativo, el punteado del secundario también es negativo."],
          resultado: "El terminal inferior (punteado) del secundario también es negativo en ese instante.",
          explicacion: "La regla de los puntos siempre vincula la polaridad de ambos terminales marcados, sin importar si es positiva o negativa: lo importante es que van 'juntos'."
        },
        {
          id: "e_t3s4_2", nivel: 2,
          enunciado: "Dos bobinas acopladas tienen sus puntos en extremos opuestos entre sí (uno arriba, el otro abajo) en el esquema. Si el terminal punteado del primario (arriba) es positivo en cierto instante, ¿qué polaridad tiene el terminal INFERIOR (no punteado) del secundario, sabiendo que el punto del secundario está abajo?",
          datos: ["Punto del primario: arriba, positivo", "Punto del secundario: abajo"],
          pide: "Polaridad del terminal inferior (punteado) del secundario",
          pistas: [
            "El terminal punteado del secundario, en este caso, ES el terminal inferior (según el dato del problema).",
            "Aplicá directamente la regla de los puntos entre ambos terminales marcados.",
            "No hay truco extra: solo hay que identificar bien cuál terminal tiene el punto en cada bobina."
          ],
          resolucion: [
            "El punto del secundario está en el terminal inferior (dato dado).",
            "Por regla de los puntos, el terminal punteado del secundario tiene la misma polaridad que el terminal punteado del primario: positivo."
          ],
          resultado: "El terminal inferior (punteado) del secundario es positivo en ese instante.",
          explicacion: "Este ejercicio busca remarcar que lo relevante no es la posición física (arriba o abajo) sino cuál terminal tiene el punto dibujado: hay que leer el esquema con cuidado, no asumir por la posición."
        },
        {
          id: "e_t3s4_3", nivel: 3,
          enunciado: "En un circuito con dos bobinas acopladas (L₁=0,4 H, L₂=0,1 H, M=0,15 H), la corriente i₁ entra por el terminal punteado del devanado 1 y está aumentando, mientras que la corriente i₂ SALE por el terminal punteado del devanado 2. Explicar (sin calcular valores numéricos) si el término de inducción mutua se suma o se resta en la ecuación de tensión del devanado 1, y por qué.",
          datos: ["i₁ entra por el punto del devanado 1 (creciente)", "i₂ sale por el punto del devanado 2"],
          pide: "Signo del término mutuo en la ecuación de v₁",
          pistas: [
            "La regla general: si ambas corrientes de referencia entran por los terminales punteados (o ambas salen), el término M se SUMA. Si una entra y la otra sale por los puntos, el término M se RESTA.",
            "En este caso, i₁ entra por el punto de su bobina, pero i₂ SALE por el punto de la suya: son direcciones 'opuestas' respecto a los puntos.",
            "Aplicá la regla general al caso descripto."
          ],
          resolucion: [
            "Como i₁ entra por el punto de su devanado, pero i₂ sale por el punto del suyo (direcciones opuestas respecto a los puntos), el término de inducción mutua M·(di₂/dt) se RESTA en la ecuación de v₁.",
            "La ecuación quedaría de la forma: v₁ = L₁·(di₁/dt) − M·(di₂/dt)"
          ],
          resultado: "El término mutuo se RESTA, porque las corrientes de referencia entran/salen en sentidos opuestos respecto a los terminales punteados.",
          explicacion: "Esta regla de signos es la que se usa formalmente al plantear las ecuaciones de malla en circuitos con transformadores o bobinas acopladas, y es consistente con la idea física de que ambos efectos (autoinducción y mutua) pueden reforzarse o cancelarse parcialmente según cómo estén orientadas las corrientes."
        },
        {
          id: "e_t3s4_4", nivel: 4,
          enunciado: "Un transformador tiene el punto del primario en el terminal superior y el punto del secundario en el terminal superior también. El primario se conecta a una fuente v₁(t) tal que el terminal punteado (superior) es instantáneamente positivo, y esta tensión está en aumento. a) Determinar la polaridad instantánea del terminal punteado del secundario. b) Si en el secundario se conecta una resistencia de carga entre ambos terminales, indicar (de forma conceptual, según la ley de Lenz) hacia dónde circulará la corriente en el secundario, sabiendo que debe oponerse a la causa que la genera. c) Explicar la relevancia práctica de conocer esta polaridad al conectar dos transformadores en paralelo.",
          datos: ["Puntos en terminales superiores de ambos devanados", "Terminal punteado del primario: positivo y en aumento"],
          pide: "Polaridad del secundario, sentido de la corriente inducida y relevancia práctica",
          pistas: [
            "Para la polaridad, aplicá directamente la regla de los puntos (los terminales punteados están en fase).",
            "Para el sentido de la corriente, pensá en términos de Lenz: la corriente en el secundario circulará de manera que, al pasar por la carga, el terminal punteado actúe como el de mayor potencial (saliendo corriente por ahí hacia el circuito externo), entregando energía de forma consistente con una fuente.",
            "Para la relevancia práctica, pensá qué pasaría si se conectaran en paralelo dos transformadores con polaridades invertidas (puntos no coincidentes): se generaría un cortocircuito interno por la diferencia de potencial entre ambos secundarios."
          ],
          resolucion: [
            "a) Por la regla de los puntos, el terminal punteado (superior) del secundario también es positivo e instantáneamente en aumento, igual que en el primario.",
            "b) Como el terminal punteado del secundario es el de mayor potencial en ese instante, la corriente en el circuito externo (la carga) circula saliendo del terminal punteado, atravesando la carga, y regresando por el terminal no punteado: el secundario se comporta como una fuente que entrega corriente por su terminal positivo.",
            "c) En la práctica, conectar transformadores en paralelo (por ejemplo, para sumar su capacidad de corriente) EXIGE verificar que las polaridades (marcadas por los puntos) coincidan correctamente; si se conectan con polaridad invertida, las tensiones de ambos secundarios se oponen y pueden generar corrientes de circulación muy elevadas (cortocircuito) entre los transformadores, dañándolos."
          ],
          resultado: "El punteado del secundario es positivo y en aumento; la corriente sale por ese terminal hacia la carga; la polaridad es crítica para evitar cortocircuitos al conectar transformadores en paralelo.",
          explicacion: "Este ejercicio conecta la regla de los puntos (una convención de esquema) con una consecuencia práctica real y de seguridad en instalaciones eléctricas: el 'paralelo de transformadores' es un procedimiento habitual en subestaciones, y un error de polaridad puede causar fallas graves."
        }
      ]
    }
  ]
};
