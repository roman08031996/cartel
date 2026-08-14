// ============================================================
// TEMA 2 — CORRIENTE ALTERNA
// ============================================================
window.TEMAS = window.TEMAS || {};

window.TEMAS.tema2 = {
  id: "tema2",
  numero: 2,
  titulo: "Corriente Alterna",
  icono: "〰️",
  descripcion: "Formas de onda, parámetros temporales, valores característicos y fasores.",
  secciones: [
    // ---------------------------------------------------------
    {
      id: "t2s1",
      titulo: "Importancia de la CA, formas de onda y generador de CA",
      explicacion: "La corriente alterna (CA) es aquella cuya magnitud y sentido varían periódicamente en el tiempo, a diferencia de la corriente continua (CC), que mantiene sentido constante. Se eligió la CA como estándar mundial de distribución de energía porque permite transformar tensión de forma sencilla (subirla para transportarla con pocas pérdidas y bajarla para uso doméstico), algo que la CC no permite hacer de forma simple. La forma de onda más importante es la senoidal, generada naturalmente al girar una espira dentro de un campo magnético uniforme (el mismo principio físico visto en el Tema 1).",
      conceptos: [
        "Corriente alterna (CA): su valor cambia continuamente en magnitud y periódicamente en sentido (positivo y negativo), a diferencia de la CC que es constante o de un solo sentido.",
        "La importancia práctica de la CA radica en que se puede elevar o reducir su tensión fácilmente mediante transformadores (Tema 3), lo que permite transportar energía a largas distancias con bajas pérdidas.",
        "Forma de onda: es la representación gráfica de cómo varía una magnitud (tensión o corriente) en función del tiempo. La más común en el estudio de CA es la senoidal, pero existen otras (triangular, cuadrada, diente de sierra).",
        "El generador de CA (alternador) obtiene la onda senoidal a partir de una bobina que gira con velocidad angular constante dentro de un campo magnético uniforme: es la aplicación directa de la ley de Faraday vista en el Tema 1.",
        "Cuando la bobina gira, el ángulo entre su plano y el campo cambia continuamente, y por lo tanto también cambia el flujo enlazado; esa variación continua de flujo es la que genera una fem que varía senoidalmente."
      ],
      formulas: [
        {
          id: "f_t2s1_1",
          nombre: "Fem instantánea generada por una bobina girando",
          expresion: "e(t) = Emáx · sen(ω·t)",
          calcula: "El valor de la fem generada por un alternador elemental en cualquier instante t.",
          variables: [
            { simbolo: "e(t)", significado: "Fem instantánea (en el instante t)", unidad: "voltio (V)" },
            { simbolo: "Emáx", significado: "Fem máxima (amplitud de la onda)", unidad: "voltio (V)" },
            { simbolo: "ω", significado: "Velocidad angular de giro de la bobina", unidad: "rad/s" },
            { simbolo: "t", significado: "Tiempo transcurrido desde el instante de referencia", unidad: "segundo (s)" }
          ],
          cuandoUsar: "Para modelar matemáticamente la tensión (o corriente) generada por un alternador ideal en función del tiempo.",
          cuandoNoUsar: "No aplica si la fuente no es senoidal (ondas cuadradas, triangulares, etc. tienen otra expresión matemática).",
          ejemplo: "Un alternador con Emáx=311 V y ω=314 rad/s (50 Hz): e(t)=311·sen(314·t); en t=0,001 s, e≈311·sen(0,314 rad)≈95,6 V.",
          importante: true
        }
      ],
      ejemploResuelto: {
        enunciado: "Un alternador elemental gira a una velocidad angular de 314 rad/s y genera una fem máxima de 220 V. Calcular el valor instantáneo de la fem en el instante t = 3 ms, y determinar si en ese instante la fem está creciendo o decreciendo.",
        datos: ["Emáx = 220 V", "ω = 314 rad/s", "t = 3×10⁻³ s"],
        pide: "e(t) en t=3 ms y su tendencia (creciente/decreciente).",
        pasos: [
          {
            titulo: "Calcular el ángulo instantáneo ω·t",
            contenido: "ω·t = 314 × 0,003 = 0,942 rad (equivalente a 54°)",
            porQue: "La función seno necesita un ángulo, no directamente 't'; primero hay que convertir el tiempo en el ángulo 'recorrido' según la velocidad angular."
          },
          {
            titulo: "Aplicar la fórmula e(t)=Emáx·sen(ωt)",
            contenido: "e(t) = 220 × sen(0,942 rad) = 220 × sen(54°) ≈ 220 × 0,809 ≈ 178 V",
            porQue: "Con el ángulo ya calculado, se reemplaza directamente en la fórmula del generador senoidal."
          },
          {
            titulo: "Analizar la tendencia",
            contenido: "Como 54° está entre 0° y 90° (donde el seno todavía está subiendo hacia su máximo en 90°), la fem está CRECIENDO en ese instante.",
            porQue: "Conocer en qué cuarto del ciclo está el ángulo permite predecir si la onda sube o baja sin necesidad de derivar: de 0° a 90° sube, de 90° a 180° baja, y así sucesivamente."
          }
        ],
        resultado: "e(3ms) ≈ 178 V, y la fem está creciendo (se dirige hacia el máximo en 90°)."
      },
      erroresComunes: [
        "Calcular el seno con la calculadora en modo incorrecto (grados vs radianes): ω·t da radianes, así que hay que poner la calculadora en RAD, o convertir a grados antes.",
        "Confundir Emáx (amplitud) con el valor instantáneo e(t): Emáx es constante, e(t) varía con el tiempo.",
        "Pensar que la CA solo puede ser senoidal: la senoidal es la más estudiada e importante, pero 'forma de onda' es un concepto más general.",
        "Olvidar que ω se expresa en rad/s, no en Hz ni en rpm directamente (hay que convertir)."
      ],
      comoPensar: [
        "¿Qué dato tengo: el tiempo t, o directamente el ángulo ωt? Si me dan el tiempo, calculo primero ωt antes de aplicar el seno.",
        "¿La calculadora está en grados o en radianes? Verificarlo siempre antes de calcular funciones trigonométricas.",
        "El valor instantáneo siempre está entre -Emáx y +Emáx: si el resultado se sale de ese rango, hay un error de cálculo.",
        "Pensar en el círculo trigonométrico ayuda a predecir signos y tendencias sin calcular: 0°-90° sube y es positivo, 90°-180° baja pero sigue positivo, 180°-270° baja y es negativo, 270°-360° sube pero sigue negativo."
      ],
      video: null,
      ejercicios: [
        {
          id: "e_t2s1_1", nivel: 1,
          enunciado: "Un generador tiene Emáx = 100 V y ω = 100 rad/s. Calcular la fem instantánea en t = 0 s.",
          datos: ["Emáx = 100 V", "ω = 100 rad/s", "t = 0 s"],
          pide: "e(0)",
          pistas: ["¿Cuánto vale ω·t cuando t=0?", "¿Cuánto vale sen(0)?", "e(t)=Emáx·sen(ωt)"],
          resolucion: ["ωt = 100×0 = 0", "sen(0°) = 0", "e(0) = 100×0 = 0 V"],
          resultado: "e(0) = 0 V",
          explicacion: "Por convención, la onda senoidal parte de cero en t=0: es el punto en que la bobina está justo en el plano paralelo al campo (flujo máximo, pero fem instantánea nula, ya que la fem depende de la RAPIDEZ de cambio del flujo, que en ese instante es mínima)."
        },
        {
          id: "e_t2s1_2", nivel: 2,
          enunciado: "Un generador tiene Emáx = 150 V y ω = 314 rad/s. Calcular la fem instantánea cuando ωt = 90° (un cuarto de vuelta).",
          datos: ["Emáx = 150 V", "ωt = 90°"],
          pide: "e en ese instante",
          pistas: ["¿Cuánto vale sen(90°)?", "En ese ángulo, ¿la fem es máxima, mínima o nula?", "e = Emáx × sen(90°)"],
          resolucion: ["sen(90°) = 1", "e = 150 × 1 = 150 V"],
          resultado: "e = 150 V (coincide con Emáx)",
          explicacion: "En ωt=90°, la onda senoidal alcanza su valor máximo: e(t) = Emáx exactamente."
        },
        {
          id: "e_t2s1_3", nivel: 3,
          enunciado: "Una bobina gira a 3000 rpm dentro de un campo magnético, generando una fem máxima de 180 V. Calcular la velocidad angular en rad/s y el valor instantáneo de la fem 2 milisegundos después de pasar por cero (en sentido creciente).",
          datos: ["n = 3000 rpm", "Emáx = 180 V", "t = 2×10⁻³ s"],
          pide: "ω (rad/s) y e(t)",
          pistas: [
            "Convertí rpm a rad/s: ω = (2π·n)/60, donde n está en rpm.",
            "Con ω ya en rad/s, calculá el ángulo ωt para t=2 ms.",
            "Aplicá e(t) = Emáx·sen(ωt), verificando que la calculadora esté en el modo correcto."
          ],
          resolucion: [
            "ω = (2π×3000)/60 = (2π×50) = 314,16 rad/s",
            "ωt = 314,16 × 0,002 = 0,628 rad ≈ 36°",
            "e(t) = 180 × sen(36°) ≈ 180 × 0,588 ≈ 105,8 V"
          ],
          resultado: "ω ≈ 314,16 rad/s; e(2ms) ≈ 105,8 V",
          explicacion: "Convertir rpm a rad/s es un paso muy frecuente en problemas de generadores y máquinas eléctricas: siempre recordá el factor 2π/60."
        },
        {
          id: "e_t2s1_4", nivel: 4,
          enunciado: "Un alternador genera una fem e(t) = 311·sen(314t) V. Determinar: a) en qué instante (el primero, mayor a 0) la fem vale exactamente 155,5 V y está creciendo; b) en qué instante la fem vuelve a valer 155,5 V pero decreciendo.",
          datos: ["Emáx = 311 V", "ω = 314 rad/s", "e buscado = 155,5 V"],
          pide: "Los dos instantes de tiempo t donde e=155,5 V.",
          pistas: [
            "Primero encontrá el ángulo θ tal que sen(θ) = 155,5/311 = 0,5, usando arcoseno.",
            "Recordá que la función seno toma el mismo valor en dos ángulos dentro de un período: θ y (180°-θ). El primero corresponde a la onda creciendo, el segundo a la onda decreciendo.",
            "Convertí cada ángulo a tiempo despejando t = θ/ω (con θ en radianes)."
          ],
          resolucion: [
            "sen(θ) = 155,5/311 = 0,5 → θ₁ = arcsen(0,5) = 30° (creciente) y θ₂ = 180°-30° = 150° (decreciente)",
            "θ₁ en radianes = 30° × (π/180) = 0,524 rad → t₁ = θ₁/ω = 0,524/314 ≈ 1,67×10⁻³ s",
            "θ₂ en radianes = 150° × (π/180) = 2,618 rad → t₂ = θ₂/ω = 2,618/314 ≈ 8,34×10⁻³ s"
          ],
          resultado: "t₁ ≈ 1,67 ms (fem creciendo), t₂ ≈ 8,34 ms (fem decreciendo)",
          explicacion: "Este tipo de problema aparece en exámenes para verificar que se entiende que una misma magnitud instantánea puede darse en dos momentos distintos del ciclo, con tendencias opuestas: es clave distinguir 'cuánto vale' de 'en qué parte del ciclo está'."
        }
      ]
    },
    // ---------------------------------------------------------
    {
      id: "t2s2",
      titulo: "Período, frecuencia, valores instantáneo, máximo, pico a pico y ángulo de fase",
      explicacion: "Toda onda periódica se repite exactamente igual cada cierto intervalo de tiempo, llamado período. La frecuencia indica cuántas veces se repite ese ciclo en un segundo, y es la inversa del período. El valor instantáneo es el valor de la onda en un momento particular; el valor máximo es el mayor valor que alcanza (la amplitud); el valor pico a pico mide la 'altura total' de la onda, desde el mínimo hasta el máximo. El ángulo de fase permite comparar dos ondas de la misma frecuencia y ver si están 'adelantadas' o 'atrasadas' una respecto de la otra.",
      conceptos: [
        "Período (T): tiempo que tarda la onda en completar un ciclo completo. Se mide en segundos.",
        "Frecuencia (f): cantidad de ciclos completos por segundo. Se mide en hertz (Hz). Es la inversa del período: f=1/T.",
        "Valor instantáneo: el valor que toma la magnitud (tensión o corriente) en un instante particular de tiempo; cambia constantemente.",
        "Valor máximo (o de pico, o amplitud): el mayor valor instantáneo que alcanza la onda durante un ciclo.",
        "Valor pico a pico: la diferencia entre el valor máximo positivo y el valor máximo negativo (mínimo). Para una onda senoidal simétrica, es el doble del valor máximo.",
        "Ángulo de fase (φ): desplazamiento angular entre dos ondas de igual frecuencia, o el desfase de una onda respecto al origen de tiempos. Se expresa como e(t)=Emáx·sen(ωt+φ)."
      ],
      formulas: [
        {
          id: "f_t2s2_1",
          nombre: "Relación entre período y frecuencia",
          expresion: "f = 1 / T",
          calcula: "La frecuencia de una señal periódica a partir de su período, o viceversa.",
          variables: [
            { simbolo: "f", significado: "Frecuencia", unidad: "hertz (Hz)" },
            { simbolo: "T", significado: "Período", unidad: "segundo (s)" }
          ],
          cuandoUsar: "Siempre que se conozca uno de los dos valores (T o f) y se necesite el otro.",
          cuandoNoUsar: "No aplica directamente a señales no periódicas (pulsos únicos, ruido aleatorio).",
          ejemplo: "Con T=0,02 s (típico de la red eléctrica en 50 Hz): f=1/0,02=50 Hz.",
          importante: true
        },
        {
          id: "f_t2s2_2",
          nombre: "Velocidad angular en función de la frecuencia",
          expresion: "ω = 2π · f",
          calcula: "La velocidad angular de la señal senoidal, usada dentro del argumento del seno.",
          variables: [
            { simbolo: "ω", significado: "Velocidad angular (pulsación)", unidad: "rad/s" },
            { simbolo: "f", significado: "Frecuencia", unidad: "hertz (Hz)" }
          ],
          cuandoUsar: "Para pasar de la frecuencia (en Hz, la unidad 'física' habitual) a la velocidad angular (necesaria dentro de sen(ωt)).",
          cuandoNoUsar: "No debe confundirse ω con f: numéricamente son muy distintas (ω es 2π veces mayor).",
          ejemplo: "Con f=50 Hz: ω=2π×50≈314,16 rad/s."
        },
        {
          id: "f_t2s2_3",
          nombre: "Valor pico a pico",
          expresion: "Vpp = 2 · Vmáx",
          calcula: "La amplitud total de la onda, de un extremo al otro.",
          variables: [
            { simbolo: "Vpp", significado: "Valor pico a pico", unidad: "voltio (V) o amperio (A)" },
            { simbolo: "Vmáx", significado: "Valor máximo (de pico)", unidad: "voltio (V) o amperio (A)" }
          ],
          cuandoUsar: "Válida para ondas senoidales simétricas respecto al cero (la mayoría de los casos en esta materia); es lo que se mide directamente en un osciloscopio con el cursor.",
          cuandoNoUsar: "No es válida si la onda tiene una componente de continua superpuesta (offset), donde el pico positivo y el pico negativo no son simétricos respecto a cero.",
          ejemplo: "Con Vmáx=311 V: Vpp=2×311=622 V."
        }
      ],
      ejemploResuelto: {
        enunciado: "La tensión de la red eléctrica domiciliaria tiene una frecuencia de 50 Hz y un valor máximo de 311 V. Calcular: a) el período de la señal, b) la velocidad angular, c) el valor pico a pico.",
        datos: ["f = 50 Hz", "Vmáx = 311 V"],
        pide: "T, ω y Vpp",
        pasos: [
          {
            titulo: "Calcular el período",
            contenido: "T = 1/f = 1/50 = 0,02 s = 20 ms",
            porQue: "El período es la magnitud recíproca de la frecuencia; con f conocida se despeja directamente."
          },
          {
            titulo: "Calcular la velocidad angular",
            contenido: "ω = 2π·f = 2π×50 ≈ 314,16 rad/s",
            porQue: "La velocidad angular es necesaria para escribir la expresión matemática completa de la onda, e(t)=Emáx·sen(ωt)."
          },
          {
            titulo: "Calcular el valor pico a pico",
            contenido: "Vpp = 2×Vmáx = 2×311 = 622 V",
            porQue: "Al ser una onda senoidal simétrica respecto al cero, el pico a pico es simplemente el doble de la amplitud."
          }
        ],
        resultado: "T = 20 ms; ω ≈ 314,16 rad/s; Vpp = 622 V"
      },
      erroresComunes: [
        "Confundir frecuencia (f, en Hz) con velocidad angular (ω, en rad/s): faltan multiplicar o dividir por 2π.",
        "Creer que el valor pico a pico es igual al valor máximo: en realidad es el DOBLE (para ondas simétricas).",
        "Invertir la fórmula f=1/T, calculando T=1/f mal (por ejemplo escribiendo f=T sin invertir).",
        "No expresar el período en segundos cuando se trabaja con milisegundos: hay que ser consistente con las unidades."
      ],
      comoPensar: [
        "¿Qué me dan: T o f? Recordá que son inversos: si tengo uno, obtengo el otro con una simple división.",
        "¿El problema pide ω o f? Si necesito escribir sen(ωt), tengo que usar ω, no f directamente.",
        "El valor pico a pico solo tiene sentido para señales simétricas respecto al cero: preguntate si la onda tiene una componente continua superpuesta antes de aplicar Vpp=2·Vmáx.",
        "Verificá el orden de magnitud: para la red eléctrica, T ronda los 20 ms (50 Hz) o 16,7 ms (60 Hz); si tu resultado da segundos enteros, algo está mal."
      ],
      video: null,
      ejercicios: [
        {
          id: "e_t2s2_1", nivel: 1,
          enunciado: "Una señal tiene un período de 0,01 s. Calcular su frecuencia.",
          datos: ["T = 0,01 s"],
          pide: "f",
          pistas: ["f y T son inversos.", "f = 1/T", "Hacé la división directamente."],
          resolucion: ["f = 1/T = 1/0,01 = 100 Hz"],
          resultado: "f = 100 Hz",
          explicacion: "Cuanto menor es el período, mayor es la frecuencia: son magnitudes inversamente proporcionales."
        },
        {
          id: "e_t2s2_2", nivel: 2,
          enunciado: "Una onda de corriente alterna tiene un valor máximo de 15 A. Calcular su valor pico a pico y su velocidad angular si la frecuencia es 60 Hz.",
          datos: ["Imáx = 15 A", "f = 60 Hz"],
          pide: "Ipp y ω",
          pistas: ["Ipp = 2×Imáx.", "ω = 2π×f.", "Calculá ambos valores por separado."],
          resolucion: ["Ipp = 2×15 = 30 A", "ω = 2π×60 ≈ 376,99 rad/s"],
          resultado: "Ipp = 30 A; ω ≈ 377 rad/s",
          explicacion: "En sistemas de 60 Hz (como EE.UU.), la velocidad angular es mayor que en sistemas de 50 Hz, ya que ω es proporcional a f."
        },
        {
          id: "e_t2s2_3", nivel: 3,
          enunciado: "Una señal senoidal de tensión tiene un valor pico a pico de 340 V y una frecuencia angular de 314 rad/s. Calcular el valor máximo, el período y la frecuencia en Hz.",
          datos: ["Vpp = 340 V", "ω = 314 rad/s"],
          pide: "Vmáx, T y f",
          pistas: [
            "De Vpp despejá Vmáx (dividiendo por 2).",
            "De ω despejá f (dividiendo por 2π).",
            "Con f ya calculada, obtené T como su inversa."
          ],
          resolucion: [
            "Vmáx = Vpp/2 = 340/2 = 170 V",
            "f = ω/(2π) = 314/(2π) ≈ 49,97 ≈ 50 Hz",
            "T = 1/f = 1/50 = 0,02 s"
          ],
          resultado: "Vmáx = 170 V; f ≈ 50 Hz; T = 0,02 s",
          explicacion: "Este ejercicio invierte el proceso habitual: en lugar de partir de f o Vmáx, hay que despejarlos a partir de otros datos relacionados, algo muy común en exámenes."
        },
        {
          id: "e_t2s2_4", nivel: 4,
          enunciado: "En un osciloscopio se observa una señal senoidal y se mide que, entre dos picos máximos consecutivos, transcurren 4 divisiones horizontales, con una escala de tiempo de 5 ms/división. Además, se mide que la altura total de la onda (de pico positivo a pico negativo) ocupa 6,2 divisiones verticales, con una escala de 50 V/división. Calcular el período, la frecuencia, el valor pico a pico, el valor máximo y la velocidad angular de la señal.",
          datos: ["4 divisiones horizontales entre picos, 5 ms/div", "6,2 divisiones verticales de altura total, 50 V/div"],
          pide: "T, f, Vpp, Vmáx y ω",
          pistas: [
            "El período es directamente el tiempo entre dos picos máximos consecutivos: multiplicá divisiones × escala de tiempo.",
            "El valor pico a pico se lee multiplicando las divisiones verticales totales por la escala de tensión.",
            "Con T obtenés f, con Vpp obtenés Vmáx (dividiendo por 2), y con f obtenés ω=2πf."
          ],
          resolucion: [
            "T = 4 div × 5 ms/div = 20 ms = 0,02 s",
            "f = 1/T = 1/0,02 = 50 Hz",
            "Vpp = 6,2 div × 50 V/div = 310 V",
            "Vmáx = Vpp/2 = 310/2 = 155 V",
            "ω = 2π×f = 2π×50 ≈ 314,16 rad/s"
          ],
          resultado: "T = 20 ms; f = 50 Hz; Vpp = 310 V; Vmáx = 155 V; ω ≈ 314,16 rad/s",
          explicacion: "Este ejercicio simula la lectura real de un osciloscopio, una habilidad práctica de laboratorio: todas las magnitudes de la onda se extraen contando divisiones y multiplicando por la escala correspondiente (volts/div y tiempo/div)."
        }
      ]
    },
    // ---------------------------------------------------------
    {
      id: "t2s3",
      titulo: "Valor medio y valor eficaz",
      explicacion: "El valor medio de una señal alterna senoidal pura, calculado sobre un ciclo completo, da cero (porque el semiciclo positivo cancela exactamente al negativo); por eso en la práctica se define el valor medio sobre medio ciclo, que es el que tiene utilidad física (por ejemplo, en rectificación). El valor eficaz (o RMS, root mean square) es el más importante de todos: representa el valor de corriente continua equivalente que produciría el mismo efecto calorífico (misma disipación de potencia) que la corriente alterna sobre una resistencia. Es el valor que indican los instrumentos de medición comunes y el que figura en las etiquetas de los equipos (por ejemplo, '220 V' es un valor eficaz).",
      conceptos: [
        "Valor medio en un ciclo completo de una senoidal pura: es cero, porque las áreas positiva y negativa se cancelan exactamente.",
        "Valor medio en medio ciclo (semiciclo): es el promedio de todos los valores instantáneos considerando solo la mitad positiva (o negativa) de la onda; tiene utilidad práctica, por ejemplo, en circuitos rectificadores.",
        "Valor eficaz (RMS): es el valor que produce el mismo efecto térmico (misma potencia disipada en una resistencia) que tendría una corriente continua de igual valor numérico.",
        "Todos los instrumentos de medición analógicos y digitales comunes (multímetros, pinzas amperométricas) indican el valor EFICAZ, no el valor máximo ni el instantáneo.",
        "Cuando se habla de '220 V' o '380 V' en instalaciones eléctricas, siempre se está hablando del valor eficaz de la tensión."
      ],
      formulas: [
        {
          id: "f_t2s3_1",
          nombre: "Valor eficaz de una senoidal pura",
          expresion: "Vef = Vmáx / √2",
          calcula: "El valor eficaz (RMS) de una tensión o corriente senoidal, a partir de su valor máximo.",
          variables: [
            { simbolo: "Vef", significado: "Valor eficaz (también llamado Vrms)", unidad: "voltio (V) o amperio (A)" },
            { simbolo: "Vmáx", significado: "Valor máximo (de pico)", unidad: "voltio (V) o amperio (A)" }
          ],
          cuandoUsar: "Únicamente para señales senoidales puras; es la fórmula más usada en toda la materia, ya que la mayoría de los cálculos de potencia e impedancia se hacen con valores eficaces.",
          cuandoNoUsar: "No es válida para ondas no senoidales (cuadradas, triangulares, distorsionadas): esas tienen su propia relación entre Vmáx y Vef, distinta de √2.",
          ejemplo: "Con Vmáx=311 V (típico de la red de 220 V eficaces): Vef=311/√2≈220 V.",
          importante: true
        },
        {
          id: "f_t2s3_2",
          nombre: "Valor medio de una senoidal (en medio ciclo)",
          expresion: "Vmed = (2/π) · Vmáx ≈ 0,637 · Vmáx",
          calcula: "El valor medio de una tensión o corriente senoidal, calculado sobre un semiciclo.",
          variables: [
            { simbolo: "Vmed", significado: "Valor medio (en medio ciclo)", unidad: "voltio (V) o amperio (A)" },
            { simbolo: "Vmáx", significado: "Valor máximo (de pico)", unidad: "voltio (V) o amperio (A)" }
          ],
          cuandoUsar: "Cuando se necesita el valor medio de una señal senoidal, típicamente asociado a circuitos rectificadores o instrumentos de bobina móvil (que en realidad miden el valor medio, aunque suelen estar calibrados para indicar el valor eficaz).",
          cuandoNoUsar: "No usar esta fórmula para el valor medio en un ciclo COMPLETO de una senoidal pura, que es cero por simetría.",
          ejemplo: "Con Vmáx=311 V: Vmed=0,637×311≈198 V."
        },
        {
          id: "f_t2s3_3",
          nombre: "Factor de forma",
          expresion: "Kf = Vef / Vmed",
          calcula: "La relación entre el valor eficaz y el valor medio de una onda; caracteriza la 'forma' de la señal.",
          variables: [
            { simbolo: "Kf", significado: "Factor de forma", unidad: "adimensional" },
            { simbolo: "Vef", significado: "Valor eficaz", unidad: "V o A" },
            { simbolo: "Vmed", significado: "Valor medio (en medio ciclo)", unidad: "V o A" }
          ],
          cuandoUsar: "Para caracterizar o identificar el tipo de onda (para una senoidal pura, Kf≈1,11 siempre); útil en instrumentación para corregir lecturas.",
          cuandoNoUsar: "No usar para comparar ondas de distinta naturaleza sin aclarar sobre qué intervalo se calculó el valor medio.",
          ejemplo: "Para cualquier senoidal pura: Kf=Vef/Vmed=(Vmáx/√2)/(0,637·Vmáx)≈1,11."
        }
      ],
      ejemploResuelto: {
        enunciado: "Un multímetro indica que la tensión eficaz de un tomacorriente es 220 V. Calcular el valor máximo (de pico) de esa tensión y su valor medio en medio ciclo.",
        datos: ["Vef = 220 V (dato del instrumento, se asume onda senoidal pura)"],
        pide: "Vmáx y Vmed",
        pasos: [
          {
            titulo: "Despejar Vmáx de la fórmula del valor eficaz",
            contenido: "Vef = Vmáx/√2  →  Vmáx = Vef × √2 = 220 × 1,414 ≈ 311 V",
            porQue: "El instrumento mide directamente el valor eficaz, pero para conocer la tensión de pico real (importante, por ejemplo, para verificar el aislamiento de un cable) hay que despejar de la relación con √2."
          },
          {
            titulo: "Calcular el valor medio usando Vmáx",
            contenido: "Vmed = 0,637 × Vmáx = 0,637 × 311 ≈ 198 V",
            porQue: "Con el valor máximo ya obtenido, se aplica el factor 0,637 (que proviene de 2/π) para obtener el valor medio en medio ciclo."
          }
        ],
        resultado: "Vmáx ≈ 311 V; Vmed ≈ 198 V"
      },
      erroresComunes: [
        "Confundir el valor que mide un multímetro (eficaz) con el valor máximo: son distintos, y la diferencia es un factor √2 (≈1,414).",
        "Aplicar Vmed=0,637·Vmáx a un ciclo completo: esa fórmula es válida solo para MEDIO ciclo; en un ciclo completo el valor medio de una senoidal pura es cero.",
        "Invertir las fórmulas: dividir por √2 cuando había que multiplicar (o viceversa).",
        "Pensar que el valor eficaz es un promedio simple de los valores instantáneos: en realidad es la raíz cuadrada del promedio de los valores AL CUADRADO (de ahí el nombre RMS: root mean square)."
      ],
      comoPensar: [
        "¿El dato que tengo es de un instrumento de medición (multímetro, pinza)? Entonces casi seguro es el valor EFICAZ.",
        "¿Me piden el valor de pico, útil para verificar aislamiento o diseño? Ahí hay que multiplicar el eficaz por √2.",
        "¿El problema habla de un ciclo completo o de medio ciclo? Esto decide si el valor medio es cero o si corresponde usar 0,637·Vmáx.",
        "Como regla rápida de verificación: para la red domiciliaria argentina (220 V eficaces), el valor de pico ronda los 311 V; si tu resultado se aleja mucho de esa proporción (factor ≈1,41), revisá el cálculo."
      ],
      video: {
        titulo: "UPC-DEE EM2: Valores que representan una corriente alterna",
        canal: "Oriol Boix (UPC)",
        url: "https://www.youtube.com/watch?v=Rsm_u4rZXgw",
        ayuda: "Desarrolla en detalle la diferencia entre valor eficaz, valor medio y valor de cresta (pico) de una señal alterna, con las definiciones formales usadas en electrotecnia."
      },
      ejercicios: [
        {
          id: "e_t2s3_1", nivel: 1,
          enunciado: "Una corriente alterna senoidal tiene un valor máximo de 10 A. Calcular su valor eficaz.",
          datos: ["Imáx = 10 A"],
          pide: "Ief",
          pistas: ["¿Qué fórmula vincula Imáx con Ief?", "Dividí por √2 (≈1,414).", "Ief = Imáx/√2"],
          resolucion: ["Ief = 10/√2 = 10/1,414 ≈ 7,07 A"],
          resultado: "Ief ≈ 7,07 A",
          explicacion: "El valor eficaz siempre es menor que el valor máximo, por el factor 1/√2 ≈ 0,707."
        },
        {
          id: "e_t2s3_2", nivel: 2,
          enunciado: "Un voltímetro indica que la tensión eficaz de una fuente es 12 V. Calcular el valor de pico (máximo) de esa tensión.",
          datos: ["Vef = 12 V"],
          pide: "Vmáx",
          pistas: ["¿Qué instrumento mide y qué valor da normalmente?", "Despejá Vmáx de Vef=Vmáx/√2.", "Vmáx = Vef × √2"],
          resolucion: ["Vmáx = Vef × √2 = 12 × 1,414 ≈ 16,97 V"],
          resultado: "Vmáx ≈ 16,97 V",
          explicacion: "Este cálculo es fundamental para verificar, por ejemplo, si un componente electrónico soporta la tensión de pico real, no solo la eficaz indicada por el instrumento."
        },
        {
          id: "e_t2s3_3", nivel: 3,
          enunciado: "Una fuente de CA tiene una tensión de pico de 100 V. Calcular el valor eficaz, el valor medio (en medio ciclo) y el factor de forma de la señal.",
          datos: ["Vmáx = 100 V"],
          pide: "Vef, Vmed y Kf",
          pistas: [
            "Aplicá las tres fórmulas del subtema en orden: eficaz, medio y factor de forma.",
            "Recordá Vef = Vmáx/√2 y Vmed = 0,637×Vmáx.",
            "El factor de forma es simplemente el cociente Vef/Vmed."
          ],
          resolucion: [
            "Vef = 100/√2 ≈ 70,71 V",
            "Vmed = 0,637 × 100 ≈ 63,7 V",
            "Kf = Vef/Vmed = 70,71/63,7 ≈ 1,11"
          ],
          resultado: "Vef ≈ 70,71 V; Vmed ≈ 63,7 V; Kf ≈ 1,11",
          explicacion: "El factor de forma 1,11 es una constante característica de toda onda senoidal pura: si en un problema te da un Kf distinto, es señal de que la onda no es senoidal pura."
        },
        {
          id: "e_t2s3_4", nivel: 4,
          enunciado: "Una resistencia de 50 Ω se conecta a una fuente de corriente alterna senoidal. Un vatímetro indica que la resistencia disipa 968 W. Calcular la corriente eficaz, la corriente máxima y la tensión de pico aplicada sobre la resistencia.",
          datos: ["R = 50 Ω", "P = 968 W (potencia disipada, medida realmente por efecto térmico)"],
          pide: "Ief, Imáx y Vmáx",
          pistas: [
            "La potencia disipada en una resistencia, en CA, se calcula igual que en CC pero usando el valor EFICAZ: P = Ief²·R. Despejá Ief.",
            "Con Ief obtenida, calculá Imáx multiplicando por √2.",
            "Para la tensión de pico, primero obtené Vef con la ley de Ohm (Vef=Ief·R) y luego convertila a Vmáx."
          ],
          resolucion: [
            "P = Ief²·R  →  Ief² = P/R = 968/50 = 19,36  →  Ief = √19,36 ≈ 4,4 A",
            "Imáx = Ief × √2 = 4,4 × 1,414 ≈ 6,22 A",
            "Vef = Ief × R = 4,4 × 50 = 220 V",
            "Vmáx = Vef × √2 = 220 × 1,414 ≈ 311 V"
          ],
          resultado: "Ief ≈ 4,4 A; Imáx ≈ 6,22 A; Vmáx ≈ 311 V",
          explicacion: "Este ejercicio conecta el concepto de valor eficaz con su definición física original: es precisamente el valor que, usado en la fórmula de potencia de CC (P=I²R), da la potencia real disipada en la resistencia. Por eso el valor eficaz también se llama 'valor cuadrático medio'."
        }
      ]
    },
    // ---------------------------------------------------------
    {
      id: "t2s4",
      titulo: "Fasores y diagramas fasoriales",
      explicacion: "Trabajar con funciones senoidales completas (con senos, cosenos y ángulos variando en el tiempo) es engorroso para sumar o comparar señales. Los fasores son una herramienta que representa cada señal senoidal como un vector (número complejo) de longitud igual al valor eficaz (o máximo, según convención) y ángulo igual a la fase inicial, 'congelando' la rotación en el tiempo. Esto permite sumar, restar y comparar tensiones y corrientes de la misma frecuencia usando álgebra vectorial en vez de trigonometría, y es la base de todo el análisis de circuitos de CA que se estudiará en profundidad más adelante en la carrera.",
      conceptos: [
        "Un fasor es un número complejo (o vector) que representa la amplitud y la fase de una señal senoidal, sin mostrar explícitamente el tiempo.",
        "Solo se pueden comparar/sumar fasores de señales que tengan la MISMA frecuencia (si no, la relación de fase entre ellas cambiaría constantemente y no tendría sentido 'congelarla').",
        "El diagrama fasorial es la representación gráfica de uno o varios fasores sobre un plano, mostrando sus módulos y los ángulos entre ellos.",
        "El ángulo entre dos fasores representa el desfase entre las señales que representan: si el ángulo es 0°, están en fase; si es 180°, están en oposición de fase; si es 90°, están en cuadratura.",
        "Convención habitual: el fasor gira en sentido antihorario a velocidad angular ω, pero como todos los fasores de un mismo sistema giran igual, para comparar entre ellos alcanza con mirar sus posiciones relativas (se 'congela' el giro)."
      ],
      formulas: [
        {
          id: "f_t2s4_1",
          nombre: "Representación fasorial de una señal senoidal",
          expresion: "v(t) = Vmáx·sen(ωt+φ)  ⟷  V̄ = Vef ∠φ",
          calcula: "La equivalencia entre la expresión temporal de una señal y su representación fasorial (módulo y ángulo).",
          variables: [
            { simbolo: "V̄", significado: "Fasor de tensión (número complejo)", unidad: "voltio (V), en notación polar" },
            { simbolo: "Vef", significado: "Módulo del fasor (por convención, se usa el valor eficaz)", unidad: "voltio (V)" },
            { simbolo: "φ", significado: "Ángulo de fase de la señal (fase inicial)", unidad: "grados o radianes" }
          ],
          cuandoUsar: "Para pasar del dominio del tiempo (funciones seno/coseno) al dominio fasorial, donde sumar y comparar señales de igual frecuencia es mucho más simple.",
          cuandoNoUsar: "No se puede usar para sumar directamente señales de distinta frecuencia; el fasor no representa componentes de continua ni transitorios.",
          ejemplo: "v(t)=311·sen(314t+30°) V se representa como el fasor V̄=220∠30° V (usando el valor eficaz 311/√2≈220 V como módulo).",
          importante: true
        },
        {
          id: "f_t2s4_2",
          nombre: "Diferencia de fase entre dos señales",
          expresion: "Δφ = φ₁ - φ₂",
          calcula: "El desfase entre dos señales senoidales de igual frecuencia.",
          variables: [
            { simbolo: "Δφ", significado: "Diferencia (desfase) entre las dos señales", unidad: "grados o radianes" },
            { simbolo: "φ₁", significado: "Fase inicial de la señal 1", unidad: "grados o radianes" },
            { simbolo: "φ₂", significado: "Fase inicial de la señal 2", unidad: "grados o radianes" }
          ],
          cuandoUsar: "Para determinar si una señal está adelantada o atrasada respecto de otra (por ejemplo, tensión y corriente en un circuito con bobinas o capacitores).",
          cuandoNoUsar: "No tiene sentido calcularla entre señales de distinta frecuencia.",
          ejemplo: "Si v(t) tiene φ₁=60° e i(t) tiene φ₂=20°: Δφ=60°-20°=40° (la tensión está adelantada 40° respecto a la corriente)."
        }
      ],
      ejemploResuelto: {
        enunciado: "Una tensión está dada por v(t)=170·sen(314t+45°) V y una corriente por i(t)=14,14·sen(314t-15°) A. Representar ambas señales como fasores (usando valor eficaz) y determinar el ángulo de desfase entre tensión y corriente, indicando cuál está adelantada.",
        datos: ["Vmáx = 170 V, φv = 45°", "Imáx = 14,14 A, φi = -15°", "Misma ω = 314 rad/s en ambas señales"],
        pide: "Los fasores V̄ e Ī, y el ángulo de desfase entre ambos.",
        pasos: [
          {
            titulo: "Calcular los valores eficaces (módulos de los fasores)",
            contenido: "Vef = 170/√2 ≈ 120,2 V;  Ief = 14,14/√2 ≈ 10 A",
            porQue: "Por convención, el módulo del fasor se expresa en valor eficaz (aunque algunos textos usan el valor máximo; lo importante es ser consistente)."
          },
          {
            titulo: "Escribir los fasores en notación polar",
            contenido: "V̄ = 120,2 ∠45° V;  Ī = 10 ∠-15° A",
            porQue: "El fasor conserva el módulo (valor eficaz) y el ángulo de fase de cada señal, eliminando la dependencia explícita del tiempo."
          },
          {
            titulo: "Calcular el ángulo de desfase",
            contenido: "Δφ = φv - φi = 45° - (-15°) = 60°",
            porQue: "El desfase es la diferencia entre las fases de ambas señales; como da positivo y se tomó φv-φi, significa que la tensión está adelantada respecto a la corriente."
          }
        ],
        resultado: "V̄ = 120,2∠45° V; Ī = 10∠-15° A; desfase = 60° (la tensión está adelantada 60° respecto a la corriente)."
      },
      erroresComunes: [
        "Sumar o comparar fasores de señales con distinta frecuencia: esto no tiene sentido físico, ya que su desfase relativo cambiaría constantemente.",
        "Confundir el módulo del fasor: algunos ejercicios usan el valor máximo y otros el valor eficaz como módulo; hay que aclarar la convención usada y ser consistente en todo el problema.",
        "Olvidarse del signo del ángulo: una fase negativa indica atraso respecto al origen, no ausencia de fase.",
        "Pensar que el fasor 'es' la señal completa: en realidad es una representación simplificada que oculta la dependencia temporal; para volver a v(t) hay que reintroducir sen(ωt+φ)."
      ],
      comoPensar: [
        "¿Las dos señales que quiero comparar tienen la misma frecuencia? Si no, no se pueden representar en el mismo diagrama fasorial de forma significativa.",
        "¿Qué convención de módulo usa el problema (valor máximo o valor eficaz)? Fijate si lo aclara, y si no, indicá tu elección explícitamente.",
        "Para determinar quién está 'adelantado', restá la fase de la señal de referencia menos la fase de la otra: si el resultado es positivo, la primera está adelantada.",
        "Un diagrama fasorial simple (con flechas desde el origen) suele ayudar más que el álgebra pura para visualizar rápidamente qué señal va 'primero'."
      ],
      video: null,
      ejercicios: [
        {
          id: "e_t2s4_1", nivel: 1,
          enunciado: "Una tensión senoidal tiene una fase inicial de 0° y otra corriente tiene una fase inicial de 90°. ¿Cuál es el ángulo de desfase entre ambas señales?",
          datos: ["φv = 0°", "φi = 90°"],
          pide: "Δφ",
          pistas: ["Δφ = φv - φi", "Es una simple resta.", "Fijate el signo del resultado."],
          resolucion: ["Δφ = 0° - 90° = -90°"],
          resultado: "Δφ = -90° (la tensión está atrasada 90° respecto a la corriente, o equivalentemente, la corriente está adelantada 90°)",
          explicacion: "Un desfase de 90° entre tensión y corriente es característico de circuitos puramente reactivos (solo bobina o solo capacitor), un tema que se profundiza más adelante en la materia."
        },
        {
          id: "e_t2s4_2", nivel: 2,
          enunciado: "Una tensión v(t)=200·sen(ωt+30°) V. Expresarla como fasor usando el valor eficaz como módulo.",
          datos: ["Vmáx = 200 V", "φ = 30°"],
          pide: "V̄",
          pistas: ["Primero calculá Vef=Vmáx/√2.", "El ángulo del fasor es directamente la fase de la señal.", "Escribilo en notación polar: V̄ = Vef∠φ"],
          resolucion: ["Vef = 200/√2 ≈ 141,4 V", "V̄ = 141,4∠30° V"],
          resultado: "V̄ ≈ 141,4∠30° V",
          explicacion: "Convertir una señal temporal a su fasor es simplemente 'leer' la amplitud (convertida a eficaz) y el ángulo directamente de la expresión senoidal."
        },
        {
          id: "e_t2s4_3", nivel: 3,
          enunciado: "En un circuito, la corriente está dada por i(t)=8·sen(314t) A y la tensión por v(t)=100·sen(314t+53°) V. Determinar el desfase entre tensión y corriente, indicar cuál está adelantada, y clasificar el tipo de comportamiento del circuito (si la tensión está adelantada respecto a la corriente, el circuito tiene comportamiento 'inductivo'; si está atrasada, 'capacitivo').",
          datos: ["φi = 0°", "φv = 53°"],
          pide: "Δφ, quién está adelantada y el tipo de comportamiento",
          pistas: [
            "Calculá Δφ = φv - φi.",
            "Un resultado positivo indica que la tensión está adelantada respecto a la corriente.",
            "Relacioná el resultado con la clasificación indicada en el enunciado (inductivo si V adelantada, capacitivo si V atrasada)."
          ],
          resolucion: [
            "Δφ = 53° - 0° = 53°",
            "Como el desfase es positivo, la tensión está adelantada 53° respecto a la corriente.",
            "Según la clasificación dada, esto corresponde a un comportamiento inductivo (típico de circuitos con bobinas, tema que se profundizará en próximos temas)."
          ],
          resultado: "Δφ = 53° (tensión adelantada); comportamiento inductivo",
          explicacion: "Este resultado anticipa lo que se estudiará con impedancias: en un circuito inductivo, la corriente 'llega tarde' respecto a la tensión, porque la bobina se opone a los cambios bruscos de corriente (relacionado con la autoinducción del Tema 1)."
        },
        {
          id: "e_t2s4_4", nivel: 4,
          enunciado: "Tres tensiones de la misma frecuencia están dadas por v₁(t)=100·sen(ωt), v₂(t)=100·sen(ωt-120°) y v₃(t)=100·sen(ωt-240°) (sistema trifásico simétrico). Representar los tres fasores (usando el valor máximo como módulo, por simplicidad) y verificar, mediante suma vectorial (componentes rectangulares), que la suma de los tres fasores es aproximadamente cero.",
          datos: ["V̄₁ = 100∠0°", "V̄₂ = 100∠-120°", "V̄₃ = 100∠-240°"],
          pide: "Verificar que V̄₁+V̄₂+V̄₃ ≈ 0",
          pistas: [
            "Convertí cada fasor a componentes rectangulares: V=Vmáx·cos(φ) + j·Vmáx·sen(φ).",
            "Sumá por separado todas las componentes reales (parte 'cos') y todas las componentes imaginarias (parte 'sen').",
            "Si el sistema está bien planteado (trifásico simétrico), ambas sumas deberían dar un resultado muy cercano a cero (los pequeños errores se deben al redondeo de las funciones trigonométricas)."
          ],
          resolucion: [
            "V̄₁ = 100∠0° = 100·cos(0°) + j·100·sen(0°) = 100 + j0",
            "V̄₂ = 100∠-120° = 100·cos(-120°) + j·100·sen(-120°) = -50 - j86,6",
            "V̄₃ = 100∠-240° = 100·cos(-240°) + j·100·sen(-240°) = -50 + j86,6",
            "Suma parte real: 100 + (-50) + (-50) = 0",
            "Suma parte imaginaria: 0 + (-86,6) + 86,6 = 0",
            "V̄₁+V̄₂+V̄₃ = 0 + j0 = 0"
          ],
          resultado: "La suma fasorial de las tres tensiones es exactamente 0, confirmando la propiedad de simetría del sistema trifásico.",
          explicacion: "Esta propiedad —que la suma de tres fasores iguales en módulo y desfasados 120° entre sí da cero— es la base matemática de los sistemas trifásicos de generación y distribución de energía eléctrica, que se estudiarán en profundidad en materias posteriores."
        }
      ]
    }
  ]
};
