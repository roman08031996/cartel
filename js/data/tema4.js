// ============================================================
// TEMA 4 — COMPONENTES DE UN CIRCUITO
// ============================================================
window.TEMAS = window.TEMAS || {};

window.TEMAS.tema4 = {
  id: "tema4",
  numero: 4,
  titulo: "Componentes",
  icono: "🔌",
  descripcion: "Elementos activos y pasivos, resistores, capacitores e inductores.",
  secciones: [
    // ---------------------------------------------------------
    {
      id: "t4s1",
      titulo: "Elementos activos y pasivos, dependientes e independientes",
      explicacion: "Todo circuito eléctrico está compuesto por elementos que se pueden clasificar según si entregan o consumen energía neta. Los elementos activos son capaces de entregar energía al circuito (como una fuente de tensión o de corriente); los elementos pasivos solo pueden consumir o almacenar la energía que reciben, nunca generarla por sí mismos (resistores, capacitores, inductores). Además, las fuentes se dividen en independientes (su valor no depende de ninguna otra variable del circuito) y dependientes (su valor está controlado por una tensión o corriente de otra parte del circuito).",
      conceptos: [
        "Elemento activo: es capaz de entregar energía eléctrica neta al circuito (generar potencia). Ejemplos: pilas, baterías, generadores, fuentes de tensión y de corriente.",
        "Elemento pasivo: solo consume o almacena energía (nunca la genera de forma neta); con el tiempo, toda la energía que recibe se disipa (resistor) o se devuelve al circuito (capacitor, inductor). Ejemplos: resistores, capacitores, inductores.",
        "Fuente independiente: su valor (de tensión o corriente) es fijo o varía según su propia ley temporal, sin depender de ninguna otra magnitud del circuito. Ejemplo: una pila de 9 V, una fuente senoidal de 220 V y 50 Hz.",
        "Fuente dependiente (o controlada): su valor de tensión o corriente está determinado por una tensión o corriente que existe en OTRA parte del circuito. Se usan para modelar el comportamiento de transistores, amplificadores operacionales y otros dispositivos activos electrónicos.",
        "Existen cuatro tipos de fuentes dependientes según qué controla y qué produce: fuente de tensión controlada por tensión (VCVS), por corriente (CCVS), y fuente de corriente controlada por tensión (VCCS) o por corriente (CCCS)."
      ],
      formulas: [],
      ejemploResuelto: {
        enunciado: "Clasificar los siguientes elementos de un circuito según sean activos o pasivos, y si corresponde, independientes o dependientes: a) una pila de 9 V; b) una resistencia de 100 Ω; c) una fuente de tensión cuyo valor es 5 veces la corriente que circula por otra rama del circuito; d) un capacitor de 100 µF.",
        datos: ["a) pila de 9 V", "b) resistencia de 100 Ω", "c) fuente de tensión = 5×i (donde i es una corriente de otra rama)", "d) capacitor de 100 µF"],
        pide: "Clasificación de cada elemento.",
        pasos: [
          {
            titulo: "Analizar el elemento (a): pila de 9 V",
            contenido: "Es un elemento ACTIVO (entrega energía al circuito) e INDEPENDIENTE (su valor, 9 V, no depende de ninguna otra variable del circuito).",
            porQue: "Una pila mantiene su tensión nominal sin importar qué pase en el resto del circuito (dentro de sus límites de funcionamiento), por eso es independiente."
          },
          {
            titulo: "Analizar el elemento (b): resistencia de 100 Ω",
            contenido: "Es un elemento PASIVO: solo disipa energía en forma de calor, nunca la entrega netamente al circuito.",
            porQue: "Un resistor no tiene forma de generar energía eléctrica por sí mismo; siempre consume la energía que recibe."
          },
          {
            titulo: "Analizar el elemento (c): fuente de tensión = 5×i",
            contenido: "Es un elemento ACTIVO (es una fuente, entrega energía) pero DEPENDIENTE (o controlada), porque su valor de 5 V por cada amperio depende de la corriente 'i' de otra rama del circuito.",
            porQue: "La clave está en identificar que el valor de la fuente no es fijo, sino que varía según lo que ocurre en otra parte del circuito: eso la hace 'controlada' o dependiente."
          },
          {
            titulo: "Analizar el elemento (d): capacitor de 100 µF",
            contenido: "Es un elemento PASIVO: almacena energía en forma de campo eléctrico, pero no la genera; toda la energía almacenada proviene del circuito.",
            porQue: "Aunque un capacitor puede 'devolver' energía al circuito (a diferencia de un resistor, que solo la disipa), esa energía siempre proviene de una carga previa, nunca la genera él mismo: sigue siendo pasivo."
          }
        ],
        resultado: "(a) activo e independiente; (b) pasivo; (c) activo y dependiente; (d) pasivo."
      },
      erroresComunes: [
        "Pensar que un capacitor o inductor son elementos activos porque 'devuelven' energía: la diferencia clave es que ellos nunca GENERAN energía neta, solo almacenan la que reciben y luego la liberan.",
        "Confundir 'fuente dependiente' con 'fuente que varía en el tiempo': una fuente senoidal v(t)=Vmáx·sen(ωt) VARÍA en el tiempo pero sigue siendo INDEPENDIENTE, porque su ley de variación no depende de otras variables del circuito, sino solo del tiempo.",
        "Creer que todos los elementos pasivos consumen energía de la misma manera: el resistor la disipa (irreversible), mientras que el capacitor y el inductor la almacenan y la pueden devolver (reversible, en el caso ideal)."
      ],
      comoPensar: [
        "Preguntate: ¿este elemento puede, en algún momento, entregar más energía de la que en algún momento recibió, sin que provenga de otra fuente? Si la respuesta es no, es pasivo.",
        "Para diferenciar independiente de dependiente: ¿el valor de la fuente depende del TIEMPO solamente, o depende de otra tensión/corriente que existe en OTRA parte del circuito? Solo en el segundo caso es dependiente.",
        "Las fuentes dependientes suelen aparecer al modelar componentes electrónicos activos (transistores, amplificadores operacionales): son una herramienta de modelado, no un componente físico que se compre por separado."
      ],
      video: null,
      ejercicios: [
        {
          id: "e_t4s1_1", nivel: 1,
          enunciado: "Clasificar como activo o pasivo: un inductor de 50 mH.",
          datos: ["Inductor de 50 mH"],
          pide: "Clasificación",
          pistas: ["¿Un inductor genera energía por sí mismo?", "Solo almacena energía en forma de campo magnético.", "Es pasivo."],
          resolucion: ["Un inductor almacena energía en su campo magnético pero no la genera: es un elemento PASIVO."],
          resultado: "Pasivo",
          explicacion: "Los tres elementos pasivos fundamentales de un circuito son resistor, capacitor e inductor."
        },
        {
          id: "e_t4s1_2", nivel: 2,
          enunciado: "Una fuente de tensión mantiene siempre 12 V, sin importar qué carga se le conecte. Clasificarla completamente (activa/pasiva, independiente/dependiente).",
          datos: ["Fuente de 12 V, constante, sin depender de otras variables"],
          pide: "Clasificación completa",
          pistas: ["¿Entrega o consume energía neta?", "¿Su valor depende de otra variable del circuito?", "Combiná ambas respuestas."],
          resolucion: ["Es activa (entrega energía) e independiente (su valor de 12 V no depende de ninguna otra magnitud del circuito)."],
          resultado: "Activa e independiente",
          explicacion: "Este es el caso más común de fuente en circuitos básicos: una pila o fuente de laboratorio con tensión fija."
        },
        {
          id: "e_t4s1_3", nivel: 3,
          enunciado: "En un modelo simplificado de un transistor, aparece una fuente de corriente cuyo valor es igual a 50 veces la corriente de base (i_C = 50·i_B). Clasificar esta fuente y explicar por qué se usa este tipo de modelo en electrónica.",
          datos: ["Fuente de corriente: i_C = 50 × i_B (i_B es una corriente de otra rama del circuito)"],
          pide: "Clasificación y justificación",
          pistas: [
            "¿El valor de esta fuente depende del tiempo solamente, o de otra corriente del circuito?",
            "Como depende de una corriente (i_B) de otra parte del circuito, es una fuente controlada.",
            "Específicamente, es una fuente de CORRIENTE controlada por CORRIENTE (CCCS, por sus siglas en inglés)."
          ],
          resolucion: [
            "Es un elemento activo (es una fuente) y dependiente/controlado (su valor depende de i_B, una corriente de otra rama).",
            "Específicamente, es una fuente de corriente controlada por corriente (CCCS).",
            "Este tipo de modelo se usa para representar el comportamiento amplificador de un transistor: una pequeña corriente de base controla una corriente mucho mayor de colector, sin que el transistor sea, en sí mismo, una fuente de energía primaria."
          ],
          resultado: "Fuente activa y dependiente (controlada por corriente): modela el efecto amplificador del transistor.",
          explicacion: "Las fuentes dependientes son la herramienta central para poder analizar circuitos con transistores y amplificadores operacionales usando las mismas leyes (Kirchhoff, Ohm) que se usan en circuitos con fuentes independientes."
        },
        {
          id: "e_t4s1_4", nivel: 4,
          enunciado: "Un circuito contiene: una batería de 9 V, dos resistores, un capacitor, un inductor, y una fuente de tensión cuyo valor es el doble de la caída de tensión en uno de los resistores. Se pide: a) clasificar cada elemento (activo/pasivo, y si corresponde independiente/dependiente); b) explicar qué pasaría si, en el análisis del circuito, se ignorara por error que la última fuente es dependiente y se la tratara como si fuera independiente.",
          datos: ["Batería de 9 V", "2 resistores", "1 capacitor", "1 inductor", "Fuente de tensión = 2 × V(resistor)"],
          pide: "Clasificación completa y análisis del error conceptual",
          pistas: [
            "Repasá cada elemento uno por uno, aplicando los criterios de activo/pasivo e independiente/dependiente.",
            "Para el análisis del error: pensá qué pasaría si tratás una incógnita (la fuente dependiente) como un dato fijo cuando en realidad depende de otra incógnita del propio circuito (la tensión del resistor).",
            "Relacioná esto con el método de resolución de circuitos con fuentes controladas: generalmente requieren una ecuación adicional que vincule la fuente con la variable que la controla."
          ],
          resolucion: [
            "Batería de 9 V: activa, independiente.",
            "Los dos resistores: pasivos.",
            "El capacitor: pasivo.",
            "El inductor: pasivo.",
            "La fuente de tensión = 2×V(resistor): activa, dependiente (controlada por tensión, VCVS).",
            "Si se ignora que la última fuente es dependiente y se la trata como si fuera un valor fijo conocido, se estaría perdiendo la relación matemática real entre esa fuente y la tensión del resistor, lo que llevaría a un sistema de ecuaciones incompleto o incorrecto: el análisis del circuito daría un resultado erróneo, porque en realidad el valor de esa fuente NO se puede fijar de antemano, sino que debe resolverse simultáneamente con el resto de las incógnitas del circuito (usando, por ejemplo, la ecuación de restricción V_fuente=2·V_resistor junto con las leyes de Kirchhoff)."
          ],
          resultado: "Clasificación detallada arriba; tratar una fuente dependiente como independiente lleva a un sistema de ecuaciones mal planteado y a resultados incorrectos.",
          explicacion: "Este ejercicio conceptual es importante porque en cursos posteriores (electrónica, teoría de circuitos) las fuentes dependientes aparecen constantemente al modelar dispositivos activos, y reconocerlas correctamente desde el principio evita errores metodológicos graves en el análisis de circuitos."
        }
      ]
    },
    // ---------------------------------------------------------
    {
      id: "t4s2",
      titulo: "Resistores: asociación, tipos y comportamiento V-I-P-E",
      explicacion: "El resistor es el elemento pasivo más simple: se opone al paso de la corriente eléctrica, disipando la energía recibida en forma de calor (efecto Joule). Su comportamiento está regido por la ley de Ohm, y a diferencia del capacitor o el inductor, no introduce ningún desfase entre tensión y corriente: ambas están siempre en fase. Los resistores se pueden combinar en serie (sumando sus valores) o en paralelo (sumando sus inversos), y existen distintos tipos según su tecnología de fabricación (de carbón, de película metálica, de alambre, variables como potenciómetros, etc.).",
      conceptos: [
        "La resistencia (R) mide la oposición de un material al paso de la corriente eléctrica; depende del material, la longitud y la sección del conductor.",
        "En un resistor, la tensión y la corriente están siempre EN FASE (ángulo de fase 0°): cuando una sube, la otra sube simultáneamente, sin retraso.",
        "Asociación en serie: la resistencia equivalente es la SUMA de las resistencias individuales; la corriente es la misma en todos los resistores serie, pero la tensión se reparte.",
        "Asociación en paralelo: la INVERSA de la resistencia equivalente es la suma de las inversas de cada resistencia; la tensión es la misma en todos los resistores paralelo, pero la corriente se reparte.",
        "Tipos comunes: resistores de carbón (económicos, uso general), de película metálica (mayor precisión y estabilidad), de alambre (para altas potencias), y resistores variables como potenciómetros y reóstatos.",
        "Toda la energía eléctrica que un resistor recibe se convierte en calor (efecto Joule): es un proceso irreversible, a diferencia de lo que ocurre en capacitores e inductores."
      ],
      formulas: [
        {
          id: "f_t4s2_1",
          nombre: "Ley de Ohm",
          expresion: "V = I · R",
          calcula: "La relación entre tensión, corriente y resistencia en un resistor.",
          variables: [
            { simbolo: "V", significado: "Tensión (caída de potencial) en el resistor", unidad: "voltio (V)" },
            { simbolo: "I", significado: "Corriente que circula por el resistor", unidad: "amperio (A)" },
            { simbolo: "R", significado: "Resistencia", unidad: "ohm (Ω)" }
          ],
          cuandoUsar: "En cualquier resistor lineal (óhmico), para relacionar dos de las tres magnitudes conocidas y hallar la tercera.",
          cuandoNoUsar: "No es válida para dispositivos no lineales (diodos, algunos tipos de resistores especiales) donde V e I no guardan una relación proporcional constante.",
          ejemplo: "Con I=2 A y R=10 Ω: V=2×10=20 V.",
          importante: true
        },
        {
          id: "f_t4s2_2",
          nombre: "Resistencia equivalente en serie",
          expresion: "Req = R₁ + R₂ + ... + Rn",
          calcula: "La resistencia total de varios resistores conectados en serie (uno a continuación del otro, mismo camino de corriente).",
          variables: [
            { simbolo: "Req", significado: "Resistencia equivalente total", unidad: "ohm (Ω)" },
            { simbolo: "R₁, R₂, ..., Rn", significado: "Resistencias individuales conectadas en serie", unidad: "ohm (Ω)" }
          ],
          cuandoUsar: "Cuando los resistores están conectados uno tras otro, de forma que la misma corriente atraviesa a todos ellos.",
          cuandoNoUsar: "No aplica si los resistores comparten los mismos dos nodos (eso sería paralelo, no serie).",
          ejemplo: "Con R₁=10 Ω y R₂=15 Ω en serie: Req=10+15=25 Ω.",
          importante: true
        },
        {
          id: "f_t4s2_3",
          nombre: "Resistencia equivalente en paralelo",
          expresion: "1/Req = 1/R₁ + 1/R₂ + ... + 1/Rn",
          calcula: "La resistencia total de varios resistores conectados en paralelo (comparten los mismos dos nodos).",
          variables: [
            { simbolo: "Req", significado: "Resistencia equivalente total", unidad: "ohm (Ω)" },
            { simbolo: "R₁, R₂, ..., Rn", significado: "Resistencias individuales conectadas en paralelo", unidad: "ohm (Ω)" }
          ],
          cuandoUsar: "Cuando los resistores están conectados entre los mismos dos nodos, compartiendo la misma tensión.",
          cuandoNoUsar: "No olvidar invertir el resultado final: la fórmula da 1/Req, no Req directamente. Para el caso particular de solo DOS resistores en paralelo, existe el atajo Req=(R₁×R₂)/(R₁+R₂).",
          ejemplo: "Con R₁=10 Ω y R₂=15 Ω en paralelo: Req=(10×15)/(10+15)=150/25=6 Ω.",
          importante: true
        },
        {
          id: "f_t4s2_4",
          nombre: "Potencia disipada en un resistor",
          expresion: "P = V·I = I²·R = V²/R",
          calcula: "La potencia (energía por unidad de tiempo) disipada en forma de calor por un resistor.",
          variables: [
            { simbolo: "P", significado: "Potencia disipada", unidad: "watt (W)" },
            { simbolo: "V", significado: "Tensión en el resistor", unidad: "voltio (V)" },
            { simbolo: "I", significado: "Corriente en el resistor", unidad: "amperio (A)" },
            { simbolo: "R", significado: "Resistencia", unidad: "ohm (Ω)" }
          ],
          cuandoUsar: "Para calcular la potencia disipada, eligiendo la variante de la fórmula según los datos disponibles (si tenés V e I, usá P=VI; si solo tenés I y R, usá P=I²R; si solo tenés V y R, usá P=V²/R).",
          cuandoNoUsar: "En corriente alterna, se debe usar el valor EFICAZ de V e I, no el valor máximo, para obtener la potencia media real disipada.",
          ejemplo: "Con V=10 V e I=2 A: P=10×2=20 W (equivalente a I²R=4×5=20 W si R=5 Ω).",
          importante: true
        }
      ],
      ejemploResuelto: {
        enunciado: "Se conectan tres resistores: R₁=20 Ω y R₂=30 Ω en paralelo entre sí, y esa combinación en serie con R₃=15 Ω. El conjunto se alimenta con una fuente de 24 V. Calcular la resistencia equivalente total, la corriente total entregada por la fuente, y la potencia total disipada por el circuito.",
        datos: ["R₁ = 20 Ω, R₂ = 30 Ω (en paralelo entre sí)", "R₃ = 15 Ω (en serie con el paralelo anterior)", "V = 24 V (fuente total)"],
        pide: "Req total, I total y P total",
        pasos: [
          {
            titulo: "Calcular la resistencia equivalente del paralelo R₁-R₂",
            contenido: "Rp = (R₁×R₂)/(R₁+R₂) = (20×30)/(20+30) = 600/50 = 12 Ω",
            porQue: "Antes de combinar con R₃ (que está en serie con todo el paralelo), primero hay que reducir el paralelo a un único valor equivalente."
          },
          {
            titulo: "Calcular la resistencia equivalente total (serie)",
            contenido: "Req = Rp + R₃ = 12 + 15 = 27 Ω",
            porQue: "Como Rp y R₃ están en serie (la corriente total atraviesa a ambos), sus valores se suman directamente."
          },
          {
            titulo: "Calcular la corriente total con la ley de Ohm",
            contenido: "I = V/Req = 24/27 ≈ 0,889 A",
            porQue: "Con la resistencia equivalente TOTAL del circuito y la tensión de la fuente, se obtiene la corriente que realmente entrega la fuente."
          },
          {
            titulo: "Calcular la potencia total disipada",
            contenido: "P = V·I = 24 × 0,889 ≈ 21,3 W",
            porQue: "La potencia total que entrega la fuente es igual a la que se disipa en el conjunto de resistores (toda la energía se convierte en calor)."
          }
        ],
        resultado: "Req = 27 Ω; I ≈ 0,889 A; P ≈ 21,3 W"
      },
      erroresComunes: [
        "Olvidar invertir el resultado en la fórmula de paralelo: calcular 1/Req y quedarse ahí, sin invertir para obtener Req.",
        "Sumar resistencias en paralelo como si fueran serie (o viceversa): siempre verificar si comparten nodos (paralelo, misma tensión) o si están una atrás de otra (serie, misma corriente).",
        "En circuitos mixtos (serie y paralelo combinados), intentar resolver todo de una vez sin ir reduciendo por partes: conviene simplificar primero las combinaciones más internas.",
        "Confundir P=I²R con P=V²/R: ambas son válidas, pero cada una requiere datos distintos; usar la incorrecta lleva a resultados erróneos si se mezclan mal las variables."
      ],
      comoPensar: [
        "En un circuito mixto, identificá primero las combinaciones 'puras' (elementos que están claramente en serie o en paralelo entre sí) y reducilas paso a paso, de adentro hacia afuera.",
        "Para decidir serie o paralelo: ¿los dos elementos comparten exactamente los mismos dos nodos (mismo par de puntos de conexión)? Si sí, es paralelo. ¿Están conectados uno después del otro, sin ninguna otra rama saliendo del punto de unión? Si sí, es serie.",
        "Antes de calcular potencia, fijate qué datos tenés disponibles (V, I, o ambos) y elegí la variante de la fórmula que evite pasos innecesarios.",
        "Como verificación: en un paralelo, Req siempre es MENOR que la más chica de las resistencias individuales; en una serie, Req siempre es MAYOR que la más grande. Si tu resultado no cumple esto, hay un error."
      ],
      video: null,
      ejercicios: [
        {
          id: "e_t4s2_1", nivel: 1,
          enunciado: "Un resistor de 50 Ω tiene una corriente de 0,4 A. Calcular la tensión en sus extremos.",
          datos: ["R = 50 Ω", "I = 0,4 A"],
          pide: "V",
          pistas: ["¿Qué ley vincula V, I y R?", "V = I·R", "Multiplicá directamente."],
          resolucion: ["V = I×R = 0,4×50 = 20 V"],
          resultado: "V = 20 V",
          explicacion: "Aplicación directa de la ley de Ohm."
        },
        {
          id: "e_t4s2_2", nivel: 2,
          enunciado: "Dos resistores de 12 Ω y 6 Ω están conectados en paralelo. Calcular la resistencia equivalente.",
          datos: ["R₁ = 12 Ω", "R₂ = 6 Ω", "Conexión: paralelo"],
          pide: "Req",
          pistas: ["Con solo dos resistores en paralelo, hay un atajo: producto sobre suma.", "Req = (R₁×R₂)/(R₁+R₂)", "Calculá numerador y denominador por separado."],
          resolucion: ["Req = (12×6)/(12+6) = 72/18 = 4 Ω"],
          resultado: "Req = 4 Ω",
          explicacion: "En paralelo, la resistencia equivalente siempre es menor que la menor de las resistencias individuales (acá, menor que 6 Ω): es una buena verificación rápida."
        },
        {
          id: "e_t4s2_3", nivel: 3,
          enunciado: "Un circuito tiene R₁=10 Ω en serie con el paralelo de R₂=20 Ω y R₃=20 Ω. Se alimenta con 30 V. Calcular la corriente total, la corriente que circula por R₂ y la potencia disipada en R₁.",
          datos: ["R₁ = 10 Ω (serie)", "R₂ = R₃ = 20 Ω (paralelo entre sí)", "V = 30 V"],
          pide: "I total, I(R₂) y P(R₁)",
          pistas: [
            "Reducí primero el paralelo R₂-R₃ a un único valor equivalente.",
            "Sumá ese equivalente con R₁ para obtener Req total, y calculá la corriente total con la ley de Ohm.",
            "Para I(R₂): como R₂=R₃, la corriente total del paralelo se reparte EN PARTES IGUALES entre ambos (por simetría)."
          ],
          resolucion: [
            "Rp(R₂-R₃) = (20×20)/(20+20) = 400/40 = 10 Ω",
            "Req = R₁ + Rp = 10 + 10 = 20 Ω",
            "I total = V/Req = 30/20 = 1,5 A",
            "Como R₂=R₃, la corriente se reparte igual: I(R₂) = I total/2 = 1,5/2 = 0,75 A",
            "P(R₁) = I total² × R₁ = 1,5² × 10 = 2,25 × 10 = 22,5 W"
          ],
          resultado: "I total = 1,5 A; I(R₂) = 0,75 A; P(R₁) = 22,5 W",
          explicacion: "Cuando dos resistores en paralelo son iguales, la corriente se reparte exactamente por la mitad entre ambos: un atajo útil para verificar resultados rápidamente."
        },
        {
          id: "e_t4s2_4", nivel: 4,
          enunciado: "Un circuito está formado por R₁=8 Ω en serie con la combinación paralela de [R₂=12 Ω en serie con R₃=6 Ω] y [R₄=9 Ω], alimentado con una fuente de 45 V. Calcular la resistencia equivalente total, la corriente total, y la potencia disipada en R₃.",
          datos: ["R₁ = 8 Ω (serie, rama principal)", "Rama A: R₂=12 Ω en serie con R₃=6 Ω", "Rama B: R₄=9 Ω", "Ramas A y B en paralelo entre sí", "V = 45 V"],
          pide: "Req total, I total y P(R₃)",
          pistas: [
            "Primero reducí la rama A (R₂ en serie con R₃) a un único valor.",
            "Luego calculá el paralelo entre esa rama A reducida y la rama B (R₄).",
            "Sumá ese resultado con R₁ para obtener Req total. Con la corriente total, hallá la tensión sobre el bloque paralelo, y de ahí la corriente que circula específicamente por la rama A (R₂-R₃) para calcular la potencia en R₃."
          ],
          resolucion: [
            "Rama A: R₂+R₃ = 12+6 = 18 Ω",
            "Paralelo entre rama A (18 Ω) y rama B (9 Ω): Rp = (18×9)/(18+9) = 162/27 = 6 Ω",
            "Req total = R₁ + Rp = 8 + 6 = 14 Ω",
            "I total = V/Req = 45/14 ≈ 3,214 A",
            "Tensión sobre el bloque paralelo: V(paralelo) = I total × Rp = 3,214 × 6 ≈ 19,29 V",
            "Corriente por la rama A (R₂-R₃): I(A) = V(paralelo)/18 = 19,29/18 ≈ 1,072 A (esta es la misma corriente que atraviesa R₃, por estar en serie con R₂)",
            "P(R₃) = I(A)² × R₃ = (1,072)² × 6 ≈ 1,149 × 6 ≈ 6,89 W"
          ],
          resultado: "Req total = 14 Ω; I total ≈ 3,214 A; P(R₃) ≈ 6,89 W",
          explicacion: "Este ejercicio de nivel examen combina series y paralelos anidados, un procedimiento típico de parcial: la estrategia siempre es reducir de adentro hacia afuera, y luego 'devolverse' calculando tensiones y corrientes intermedias hasta llegar al elemento pedido."
        }
      ]
    },
    // ---------------------------------------------------------
    {
      id: "t4s3",
      titulo: "Capacitores: capacidad, asociación, tipos y comportamiento V-I-P-E",
      explicacion: "El capacitor (o condensador) es un elemento pasivo que almacena energía en forma de campo eléctrico, gracias a la acumulación de cargas de signo opuesto en dos placas conductoras separadas por un material aislante (dieléctrico). A diferencia del resistor, en el capacitor la corriente NO está en fase con la tensión: la corriente se ADELANTA 90° respecto a la tensión, porque la corriente depende de la rapidez con que cambia la tensión, no de su valor instantáneo. Esta propiedad lo hace fundamental en filtros, fuentes de alimentación y circuitos de temporización.",
      conceptos: [
        "La capacidad (C) mide cuánta carga eléctrica puede almacenar un capacitor por cada voltio de tensión aplicada entre sus placas.",
        "En un capacitor ideal en corriente alterna, la corriente está ADELANTADA 90° respecto a la tensión (o, equivalentemente, la tensión está atrasada 90° respecto a la corriente).",
        "Esto ocurre porque la corriente en un capacitor es proporcional a la velocidad de cambio de la tensión (i=C·dv/dt): cuando la tensión pasa por su valor máximo (donde momentáneamente no cambia), la corriente es cero; cuando la tensión cruza por cero (donde cambia más rápido), la corriente es máxima.",
        "Asociación en paralelo: la capacidad equivalente es la SUMA de las capacidades individuales (al contrario que en resistores).",
        "Asociación en serie: la INVERSA de la capacidad equivalente es la suma de las inversas de cada capacidad (también al contrario que en resistores).",
        "Tipos comunes: capacitores cerámicos (pequeña capacidad, uso general), electrolíticos (gran capacidad, tienen polaridad, no se pueden invertir), de película (buena estabilidad), variables (usados en sintonía de radio)."
      ],
      formulas: [
        {
          id: "f_t4s3_1",
          nombre: "Capacidad (relación carga-tensión)",
          expresion: "C = Q / V",
          calcula: "La capacidad de un capacitor a partir de la carga almacenada y la tensión aplicada.",
          variables: [
            { simbolo: "C", significado: "Capacidad", unidad: "farad (F)" },
            { simbolo: "Q", significado: "Carga eléctrica almacenada en cada placa", unidad: "coulomb (C)" },
            { simbolo: "V", significado: "Tensión entre las placas del capacitor", unidad: "voltio (V)" }
          ],
          cuandoUsar: "Para relacionar carga, capacidad y tensión en cualquier capacitor, en condiciones estáticas (tensión constante) o como definición fundamental.",
          cuandoNoUsar: "No brinda directamente la corriente instantánea en CA; para eso se usa i=C·dv/dt.",
          ejemplo: "Un capacitor de 100 µF cargado a 12 V almacena Q=100×10⁻⁶×12=1,2×10⁻³ C = 1,2 mC.",
          importante: true
        },
        {
          id: "f_t4s3_2",
          nombre: "Capacidad equivalente en paralelo",
          expresion: "Ceq = C₁ + C₂ + ... + Cn",
          calcula: "La capacidad total de varios capacitores conectados en paralelo.",
          variables: [
            { simbolo: "Ceq", significado: "Capacidad equivalente total", unidad: "farad (F)" },
            { simbolo: "C₁, C₂, ..., Cn", significado: "Capacidades individuales en paralelo", unidad: "farad (F)" }
          ],
          cuandoUsar: "Cuando los capacitores comparten los mismos dos nodos (misma tensión entre placas).",
          cuandoNoUsar: "Ojo: esta es la fórmula 'suma directa', al contrario que en resistores paralelo; no confundir con la fórmula de serie.",
          ejemplo: "Con C₁=10 µF y C₂=22 µF en paralelo: Ceq=10+22=32 µF.",
          importante: true
        },
        {
          id: "f_t4s3_3",
          nombre: "Capacidad equivalente en serie",
          expresion: "1/Ceq = 1/C₁ + 1/C₂ + ... + 1/Cn",
          calcula: "La capacidad total de varios capacitores conectados en serie.",
          variables: [
            { simbolo: "Ceq", significado: "Capacidad equivalente total", unidad: "farad (F)" },
            { simbolo: "C₁, C₂, ..., Cn", significado: "Capacidades individuales en serie", unidad: "farad (F)" }
          ],
          cuandoUsar: "Cuando los capacitores están conectados uno a continuación del otro (comparten la misma carga acumulada).",
          cuandoNoUsar: "Ojo: al contrario que en resistores, esta es la fórmula de las inversas para SERIE, no para paralelo; para dos capacitores en serie existe el atajo Ceq=(C₁×C₂)/(C₁+C₂).",
          ejemplo: "Con C₁=10 µF y C₂=15 µF en serie: Ceq=(10×15)/(10+15)=150/25=6 µF.",
          importante: true
        },
        {
          id: "f_t4s3_4",
          nombre: "Energía almacenada en un capacitor",
          expresion: "W = ½ · C · V²",
          calcula: "La energía eléctrica almacenada en el campo eléctrico de un capacitor cargado a una tensión V.",
          variables: [
            { simbolo: "W", significado: "Energía almacenada", unidad: "joule (J)" },
            { simbolo: "C", significado: "Capacidad", unidad: "farad (F)" },
            { simbolo: "V", significado: "Tensión entre placas", unidad: "voltio (V)" }
          ],
          cuandoUsar: "Para calcular cuánta energía puede entregar (o almacenó) un capacitor, útil en aplicaciones de respaldo de energía o flashes fotográficos.",
          cuandoNoUsar: "No confundir con la potencia instantánea (que varía en el tiempo en CA); esta fórmula da la energía total almacenada en un instante dado, con esa tensión.",
          ejemplo: "Un capacitor de 1000 µF cargado a 25 V almacena W=0,5×1000×10⁻⁶×25²=0,5×10⁻³×625≈0,3125 J."
        }
      ],
      ejemploResuelto: {
        enunciado: "Se conectan dos capacitores en serie: C₁=6 µF y C₂=3 µF, alimentados con una fuente de 18 V. Calcular la capacidad equivalente, la carga acumulada en cada capacitor y la tensión en cada uno.",
        datos: ["C₁ = 6 µF", "C₂ = 3 µF", "Conexión: serie", "V total = 18 V"],
        pide: "Ceq, Q (en cada capacitor) y V (en cada capacitor)",
        pasos: [
          {
            titulo: "Calcular la capacidad equivalente en serie",
            contenido: "Ceq = (C₁×C₂)/(C₁+C₂) = (6×3)/(6+3) = 18/9 = 2 µF",
            porQue: "Con solo dos capacitores en serie, conviene usar el atajo producto sobre suma, análogo al de resistores en paralelo."
          },
          {
            titulo: "Calcular la carga total acumulada",
            contenido: "Q = Ceq × V = 2×10⁻⁶ × 18 = 36×10⁻⁶ C = 36 µC",
            porQue: "En una conexión SERIE, la carga que se acumula es la MISMA en todos los capacitores (a diferencia de la tensión, que se reparte); por eso conviene calcular primero la carga total con el equivalente."
          },
          {
            titulo: "Calcular la tensión en cada capacitor",
            contenido: "V(C₁) = Q/C₁ = 36×10⁻⁶/6×10⁻⁶ = 6 V;  V(C₂) = Q/C₂ = 36×10⁻⁶/3×10⁻⁶ = 12 V",
            porQue: "Como la carga es igual en ambos (36 µC), cada capacitor tiene una tensión distinta según su propia capacidad: a menor capacidad, mayor tensión para la misma carga."
          }
        ],
        resultado: "Ceq = 2 µF; Q = 36 µC (igual en ambos); V(C₁) = 6 V; V(C₂) = 12 V (verificación: 6+12=18 V, coincide con la fuente)."
      },
      erroresComunes: [
        "Aplicar la fórmula de suma directa (como en resistores serie) para capacitores en SERIE: en capacitores es al revés, la suma directa es para PARALELO.",
        "Olvidar que en una conexión serie de capacitores, la carga es igual en todos, pero la tensión se reparte de forma inversamente proporcional a la capacidad.",
        "Confundir la unidad microfaradio (µF = 10⁻⁶ F) con nanofaradio (nF = 10⁻⁹ F) o picofaradio (pF = 10⁻¹²F): son órdenes de magnitud muy distintos, comunes en componentes reales.",
        "Pensar que la corriente y la tensión en un capacitor están en fase, como en un resistor: en realidad la corriente está adelantada 90°."
      ],
      comoPensar: [
        "Recordá la regla mnemotécnica: en capacitores, las fórmulas de serie y paralelo están 'invertidas' respecto a los resistores (paralelo=suma directa, serie=suma de inversas).",
        "En una conexión SERIE de capacitores, pensá primero en la carga (que es igual en todos) antes que en la tensión (que se reparte); es el camino más directo para resolver.",
        "En una conexión PARALELO de capacitores, pensá primero en la tensión (que es igual en todos) antes que en la carga (que se reparte).",
        "Si te preguntan por el comportamiento en CA, recordá la frase: 'en el capacitor, la corriente se ADELANTA a la tensión' (ICE: en un capacitor, I antes que E/V)."
      ],
      video: null,
      ejercicios: [
        {
          id: "e_t4s3_1", nivel: 1,
          enunciado: "Un capacitor de 220 µF se carga a 9 V. Calcular la carga eléctrica almacenada.",
          datos: ["C = 220 µF", "V = 9 V"],
          pide: "Q",
          pistas: ["¿Qué fórmula vincula C, Q y V?", "Q = C·V", "No olvides que µF = 10⁻⁶ F."],
          resolucion: ["Q = C×V = 220×10⁻⁶ × 9 = 1980×10⁻⁶ C = 1,98×10⁻³ C"],
          resultado: "Q ≈ 1,98 mC (miliCoulomb)",
          explicacion: "Los capacitores electrolíticos comunes (como el de este ejercicio) suelen tener valores en el orden de decenas a miles de µF."
        },
        {
          id: "e_t4s3_2", nivel: 2,
          enunciado: "Dos capacitores de 10 µF y 15 µF están conectados en PARALELO. Calcular la capacidad equivalente.",
          datos: ["C₁ = 10 µF", "C₂ = 15 µF", "Conexión: paralelo"],
          pide: "Ceq",
          pistas: ["Recordá: en capacitores, paralelo es suma DIRECTA (al revés que en resistores).", "Ceq = C₁+C₂", "Sumá directamente."],
          resolucion: ["Ceq = 10+15 = 25 µF"],
          resultado: "Ceq = 25 µF",
          explicacion: "En paralelo, los capacitores 'suman área efectiva de placas', por eso la capacidad total aumenta con la suma directa."
        },
        {
          id: "e_t4s3_3", nivel: 3,
          enunciado: "Un capacitor de 470 µF está cargado a 15 V. Calcular la energía almacenada. Luego, si se conecta en paralelo con otro capacitor de 330 µF descargado (0 V), y ambos alcanzan una tensión común final de 8,7 V (por redistribución de carga), calcular la energía final almacenada en el conjunto y explicar la diferencia con la energía inicial.",
          datos: ["C₁ = 470 µF, V inicial = 15 V", "C₂ = 330 µF, V inicial = 0 V", "V final común = 8,7 V (dato del problema)"],
          pide: "Energía inicial, energía final, y explicación de la diferencia",
          pistas: [
            "Calculá la energía inicial solo con C₁ (el único cargado), usando W=½CV².",
            "Para la energía final, calculá la energía en cada capacitor con la tensión final común de 8,7 V, y sumalas (la capacidad equivalente en paralelo también podría usarse directamente: Ceq=C₁+C₂).",
            "Compará ambos resultados: en la redistribución de carga entre capacitores reales, siempre se pierde algo de energía, generalmente disipada como calor en la resistencia de los cables y conexiones (aunque en el capacitor ideal no se modele explícitamente esa resistencia)."
          ],
          resolucion: [
            "W inicial = ½ × C₁ × V₁² = 0,5 × 470×10⁻⁶ × 15² = 0,5 × 470×10⁻⁶ × 225 ≈ 0,0529 J",
            "Ceq = C₁+C₂ = 470+330 = 800 µF",
            "W final = ½ × Ceq × Vfinal² = 0,5 × 800×10⁻⁶ × (8,7)² = 0,5 × 800×10⁻⁶ × 75,69 ≈ 0,0303 J",
            "La energía final (≈0,0303 J) es MENOR que la inicial (≈0,0529 J): parte de la energía se disipó como calor en la resistencia (siempre presente, aunque sea pequeña) de los cables durante la redistribución brusca de carga entre ambos capacitores."
          ],
          resultado: "W inicial ≈ 0,0529 J; W final ≈ 0,0303 J; se perdió energía en el proceso de redistribución (disipada como calor).",
          explicacion: "Este fenómeno —pérdida de energía al conectar dos capacitores con distinta tensión inicial— es un resultado clásico y algo contraintuitivo de la física de circuitos: aunque la carga total se conserva exactamente, la energía total NO se conserva en el proceso de redistribución, porque siempre existe alguna resistencia (por mínima que sea) en el camino que disipa parte de la energía."
        },
        {
          id: "e_t4s3_4", nivel: 4,
          enunciado: "Se arma un circuito con C₁=12 µF en serie con el paralelo de [C₂=8 µF] y [C₃=4 µF], alimentado con 60 V. Calcular la capacidad equivalente total, la carga total acumulada, y la tensión en cada capacitor.",
          datos: ["C₁ = 12 µF (serie)", "C₂ = 8 µF y C₃ = 4 µF (paralelo entre sí)", "V total = 60 V"],
          pide: "Ceq total, Q total, y V en cada capacitor",
          pistas: [
            "Primero reducí el paralelo C₂-C₃ con suma directa.",
            "Luego combiná ese resultado en serie con C₁, usando el atajo producto sobre suma (o la fórmula de inversas).",
            "Con Ceq total y V total, obtené la carga total (que es la misma que atraviesa C₁, por estar en serie con el resto). Luego usá esa carga para hallar la tensión en el bloque paralelo, y de ahí, como C₂ y C₃ están en paralelo (misma tensión entre ellos), ya tenés la tensión de cada uno."
          ],
          resolucion: [
            "Cp (paralelo C₂-C₃) = C₂+C₃ = 8+4 = 12 µF",
            "Ceq total (serie C₁-Cp) = (C₁×Cp)/(C₁+Cp) = (12×12)/(12+12) = 144/24 = 6 µF",
            "Q total = Ceq × V = 6×10⁻⁶ × 60 = 360×10⁻⁶ C = 360 µC",
            "Como C₁ está en serie con el resto, toda la carga (360 µC) también está en C₁: V(C₁) = Q/C₁ = 360/12 = 30 V",
            "Tensión restante para el bloque paralelo: V(paralelo) = V total - V(C₁) = 60 - 30 = 30 V",
            "Como C₂ y C₃ están en paralelo, ambos tienen la misma tensión: V(C₂) = V(C₃) = 30 V"
          ],
          resultado: "Ceq total = 6 µF; Q total = 360 µC; V(C₁) = 30 V; V(C₂) = V(C₃) = 30 V",
          explicacion: "Es interesante notar que en este caso particular, la tensión resultó igual en C₁ y en el bloque paralelo (30 V y 30 V) porque Ceq del paralelo (12 µF) coincidió numéricamente con C₁ (12 µF): cuando dos capacidades en serie son iguales, la tensión total se reparte exactamente por la mitad entre ambos bloques."
        }
      ]
    },
    // ---------------------------------------------------------
    {
      id: "t4s4",
      titulo: "Bobinas / inductores: asociación, tipos y comportamiento V-I-P-E",
      explicacion: "La bobina o inductor es un elemento pasivo que almacena energía en forma de campo magnético, aprovechando el fenómeno de autoinducción visto en el Tema 1: al circular corriente por el arrollamiento, se genera un flujo magnético propio que se opone a los cambios de esa misma corriente. En corriente alterna, esto provoca que la corriente en un inductor se ATRASE 90° respecto a la tensión (justo lo opuesto al capacitor). Los inductores se combinan en serie y en paralelo con las MISMAS fórmulas que los resistores (a diferencia de los capacitores, que usan las fórmulas invertidas).",
      conceptos: [
        "La inductancia (L) mide la capacidad de una bobina de generar una fem propia (autoinducida) al variar la corriente que circula por ella; fue definida en el Tema 1.",
        "En un inductor ideal en corriente alterna, la corriente está ATRASADA 90° respecto a la tensión (o, equivalentemente, la tensión está adelantada 90° respecto a la corriente).",
        "Esto ocurre porque la tensión en un inductor es proporcional a la velocidad de cambio de la corriente (v=L·di/dt): cuando la corriente pasa por su valor máximo (momentáneamente no cambia), la tensión es cero; cuando la corriente cruza por cero (cambia más rápido), la tensión es máxima.",
        "Asociación en serie: la inductancia equivalente es la SUMA de las inductancias individuales (igual que en resistores).",
        "Asociación en paralelo: la INVERSA de la inductancia equivalente es la suma de las inversas de cada inductancia (igual que en resistores).",
        "Tipos comunes: bobinas con núcleo de aire (baja inductancia, sin pérdidas por histéresis), con núcleo de hierro o ferrita (mayor inductancia, usadas en fuentes y filtros), toroidales (buen confinamiento del campo, poca interferencia)."
      ],
      formulas: [
        {
          id: "f_t4s4_1",
          nombre: "Tensión instantánea en un inductor",
          expresion: "v = L · (Δi / Δt)",
          calcula: "La tensión (caída de potencial) en un inductor debido a la variación de la corriente que circula por él en el tiempo.",
          variables: [
            { simbolo: "v", significado: "Tensión en el inductor", unidad: "voltio (V)" },
            { simbolo: "L", significado: "Inductancia", unidad: "henry (H)" },
            { simbolo: "Δi/Δt", significado: "Tasa de variación de la corriente en el tiempo", unidad: "A/s" }
          ],
          cuandoUsar: "Para calcular la tensión que aparece en un inductor cuando su corriente varía; es la misma relación vista como 'fem autoinducida' en el Tema 1 (e=-L·Δi/Δt), aquí sin el signo negativo cuando se analiza como caída de tensión en el elemento.",
          cuandoNoUsar: "No aplica si la corriente es constante (Δi=0 → v=0 en el inductor, se comporta como un cortocircuito en CC en régimen permanente).",
          ejemplo: "Con L=0,3 H y una corriente que varía 5 A en 0,02 s: v=0,3×(5/0,02)=75 V.",
          importante: true
        },
        {
          id: "f_t4s4_2",
          nombre: "Inductancia equivalente en serie",
          expresion: "Leq = L₁ + L₂ + ... + Ln",
          calcula: "La inductancia total de varios inductores conectados en serie (sin acoplamiento magnético entre ellos).",
          variables: [
            { simbolo: "Leq", significado: "Inductancia equivalente total", unidad: "henry (H)" },
            { simbolo: "L₁, L₂, ..., Ln", significado: "Inductancias individuales en serie", unidad: "henry (H)" }
          ],
          cuandoUsar: "Cuando los inductores están conectados uno a continuación del otro y no existe acoplamiento magnético (inducción mutua) entre ellos.",
          cuandoNoUsar: "Si existe acoplamiento magnético entre las bobinas (como en un transformador), esta fórmula simple no es válida: hay que sumar o restar términos de inductancia mutua según la regla de los puntos (Tema 3).",
          ejemplo: "Con L₁=0,2 H y L₂=0,5 H en serie (sin acoplamiento): Leq=0,2+0,5=0,7 H.",
          importante: true
        },
        {
          id: "f_t4s4_3",
          nombre: "Inductancia equivalente en paralelo",
          expresion: "1/Leq = 1/L₁ + 1/L₂ + ... + 1/Ln",
          calcula: "La inductancia total de varios inductores conectados en paralelo (sin acoplamiento magnético entre ellos).",
          variables: [
            { simbolo: "Leq", significado: "Inductancia equivalente total", unidad: "henry (H)" },
            { simbolo: "L₁, L₂, ..., Ln", significado: "Inductancias individuales en paralelo", unidad: "henry (H)" }
          ],
          cuandoUsar: "Cuando los inductores comparten los mismos dos nodos y no hay acoplamiento magnético entre ellos.",
          cuandoNoUsar: "Al igual que en el caso serie, no es válida si hay inducción mutua significativa entre las bobinas.",
          ejemplo: "Con L₁=0,4 H y L₂=0,6 H en paralelo: Leq=(0,4×0,6)/(0,4+0,6)=0,24/1=0,24 H.",
          importante: true
        },
        {
          id: "f_t4s4_4",
          nombre: "Energía almacenada en un inductor",
          expresion: "W = ½ · L · I²",
          calcula: "La energía magnética almacenada en un inductor por el que circula una corriente I.",
          variables: [
            { simbolo: "W", significado: "Energía almacenada", unidad: "joule (J)" },
            { simbolo: "L", significado: "Inductancia", unidad: "henry (H)" },
            { simbolo: "I", significado: "Corriente que circula por el inductor", unidad: "amperio (A)" }
          ],
          cuandoUsar: "Para calcular la energía almacenada en el campo magnético de una bobina en un instante dado, conocida la corriente en ese instante.",
          cuandoNoUsar: "No confundir con la energía del capacitor (que depende de V², no de I²): son fórmulas análogas pero con las variables 'intercambiadas' respecto al capacitor.",
          ejemplo: "Una bobina de 2 H con 3 A circulando almacena W=0,5×2×3²=0,5×2×9=9 J."
        }
      ],
      ejemploResuelto: {
        enunciado: "Se conectan tres inductores en serie: L₁=0,1 H, L₂=0,25 H y L₃=0,15 H, sin acoplamiento magnético entre ellos. Por el conjunto circula una corriente que varía de 0 a 6 A en 0,03 s. Calcular la inductancia equivalente y la tensión total en el conjunto durante esa variación.",
        datos: ["L₁ = 0,1 H", "L₂ = 0,25 H", "L₃ = 0,15 H", "Δi = 6 A (de 0 a 6 A)", "Δt = 0,03 s"],
        pide: "Leq y v total",
        pasos: [
          {
            titulo: "Calcular la inductancia equivalente en serie",
            contenido: "Leq = L₁+L₂+L₃ = 0,1+0,25+0,15 = 0,5 H",
            porQue: "Al no haber acoplamiento magnético entre los inductores, la inductancia serie se suma de la misma forma simple que las resistencias en serie."
          },
          {
            titulo: "Calcular la tensión total con la inductancia equivalente",
            contenido: "v = Leq × (Δi/Δt) = 0,5 × (6/0,03) = 0,5 × 200 = 100 V",
            porQue: "Con la inductancia total del conjunto y la velocidad de variación de la corriente (la misma en todos, por estar en serie), se obtiene directamente la tensión total del conjunto."
          }
        ],
        resultado: "Leq = 0,5 H; v total = 100 V"
      },
      erroresComunes: [
        "Confundir las fórmulas de asociación de inductores (iguales a las de resistores) con las de capacitores (que están invertidas): en inductores, serie=suma directa, paralelo=suma de inversas, igual que en resistores.",
        "Pensar que la energía del inductor depende de V² (como el capacitor): en realidad depende de I² (W=½LI²).",
        "Olvidar que en corriente continua en régimen permanente (corriente constante), un inductor ideal se comporta como un cortocircuito (tensión cero, ya que Δi/Δt=0).",
        "Confundir el atraso de 90° del inductor con el adelanto de 90° del capacitor: en el inductor, la corriente 'llega tarde'; en el capacitor, la corriente 'se adelanta'."
      ],
      comoPensar: [
        "Recordá la regla mnemotécnica clásica 'ELI the ICE man': en el inductor (L), la tensión E va antes que la corriente I (ELI); en el capacitor (C), la corriente I va antes que la tensión E (ICE).",
        "Para asociaciones serie/paralelo de inductores, aplicá las mismas fórmulas que usarías para resistores (a diferencia de los capacitores, que están invertidas): esto es fácil de olvidar si se estudian los tres elementos juntos.",
        "Si te preguntan qué pasa con un inductor en corriente continua constante, pensá en el límite Δi/Δt→0: la tensión tiende a cero, se comporta como un cable (cortocircuito) una vez alcanzado el régimen permanente.",
        "Para verificar resultados de energía, recordá la simetría con el capacitor: W(inductor)=½LI² es exactamente análoga a W(capacitor)=½CV², intercambiando el rol de corriente por tensión e inductancia por capacidad."
      ],
      video: null,
      ejercicios: [
        {
          id: "e_t4s4_1", nivel: 1,
          enunciado: "Un inductor de 0,4 H tiene una corriente que varía 3 A en 0,05 s. Calcular la tensión en el inductor.",
          datos: ["L = 0,4 H", "Δi = 3 A", "Δt = 0,05 s"],
          pide: "v",
          pistas: ["¿Qué fórmula vincula L, Δi, Δt y v?", "v = L·Δi/Δt", "Reemplazá directamente."],
          resolucion: ["v = 0,4 × 3/0,05 = 0,4 × 60 = 24 V"],
          resultado: "v = 24 V",
          explicacion: "Cuanto más rápido cambia la corriente (menor Δt), mayor es la tensión inducida en el inductor, para una misma inductancia."
        },
        {
          id: "e_t4s4_2", nivel: 2,
          enunciado: "Dos inductores de 0,3 H y 0,7 H se conectan en SERIE, sin acoplamiento magnético. Calcular la inductancia equivalente.",
          datos: ["L₁ = 0,3 H", "L₂ = 0,7 H", "Conexión: serie"],
          pide: "Leq",
          pistas: ["Recordá: en inductores, serie es suma directa (igual que resistores).", "Leq = L₁+L₂", "Sumá directamente."],
          resolucion: ["Leq = 0,3+0,7 = 1 H"],
          resultado: "Leq = 1 H",
          explicacion: "A diferencia de los capacitores, los inductores en serie suman directamente sus valores, tal como los resistores."
        },
        {
          id: "e_t4s4_3", nivel: 3,
          enunciado: "Un inductor de 0,8 H tiene una corriente de 5 A circulando en régimen permanente (constante). Calcular la energía almacenada. Luego, si la corriente se interrumpe bruscamente en 0,001 s (apertura rápida de un interruptor), calcular la tensión pico que aparecería en el inductor, y explicar por qué esto es peligroso en la práctica.",
          datos: ["L = 0,8 H", "I = 5 A (constante, antes de la interrupción)", "Δt = 0,001 s (tiempo de interrupción)"],
          pide: "Energía almacenada y tensión pico durante la interrupción",
          pistas: [
            "La energía almacenada se calcula con la corriente ANTES de la interrupción, usando W=½LI².",
            "Para la tensión durante la interrupción, la corriente pasa de 5 A a 0 A (Δi=5 A) en un tiempo muy corto (Δt=0,001 s): aplicá v=L·Δi/Δt.",
            "Pensá qué significa físicamente una tensión tan alta apareciendo de golpe en un componente o interruptor real."
          ],
          resolucion: [
            "W = ½×L×I² = 0,5×0,8×5² = 0,5×0,8×25 = 10 J",
            "v = L×Δi/Δt = 0,8×5/0,001 = 0,8×5000 = 4000 V",
            "Una tensión de 4000 V apareciendo súbitamente es extremadamente peligrosa: puede generar un arco eléctrico en el interruptor (dañándolo) o destruir componentes electrónicos cercanos; por eso, en la práctica, los circuitos con inductores grandes (motores, electroimanes, relés) incluyen 'diodos de rueda libre' u otros elementos de protección para dar un camino seguro a esa corriente cuando se interrumpe."
          ],
          resultado: "W = 10 J; tensión pico ≈ 4000 V durante la interrupción brusca",
          explicacion: "Este ejercicio ilustra un fenómeno real e importante en ingeniería: los inductores 'se resisten' a que su corriente cambie bruscamente, y si se les fuerza una interrupción muy rápida, generan tensiones inducidas muy altas. Es la razón física detrás del chispazo que se observa al desconectar un electroimán o un motor sin protección adecuada."
        },
        {
          id: "e_t4s4_4", nivel: 4,
          enunciado: "Se arma un circuito con L₁=0,6 H en paralelo con el conjunto en serie de [L₂=0,2 H y L₃=0,4 H], sin acoplamiento magnético entre ninguno de los inductores. Por el conjunto total circula una corriente total que varía de 2 A a 10 A en 0,04 s. Calcular la inductancia equivalente total del circuito y la tensión total sobre el conjunto.",
          datos: ["L₁ = 0,6 H (una rama)", "L₂ = 0,2 H y L₃ = 0,4 H en serie (la otra rama)", "L₁ en paralelo con la rama (L₂+L₃)", "Δi total = 10-2 = 8 A", "Δt = 0,04 s"],
          pide: "Leq total y v total",
          pistas: [
            "Primero reducí la rama serie L₂-L₃ sumando directamente (como resistores).",
            "Luego calculá el paralelo entre L₁ y esa rama reducida, usando el atajo producto sobre suma (como en resistores paralelo).",
            "Con Leq total, aplicá v=Leq·Δi/Δt usando la variación total de corriente del conjunto."
          ],
          resolucion: [
            "Rama serie: L₂+L₃ = 0,2+0,4 = 0,6 H",
            "Paralelo entre L₁ (0,6 H) y la rama serie (0,6 H): Leq = (0,6×0,6)/(0,6+0,6) = 0,36/1,2 = 0,3 H",
            "v total = Leq × Δi/Δt = 0,3 × 8/0,04 = 0,3 × 200 = 60 V"
          ],
          resultado: "Leq total = 0,3 H; v total = 60 V",
          explicacion: "Este ejercicio confirma que las fórmulas de asociación de inductores (serie=suma directa, paralelo=producto sobre suma para dos elementos) son estructuralmente idénticas a las de resistores, lo que facilita mucho recordar las tres familias de fórmulas (R, L, C) si se tiene claro cuál de ellas 'se comporta como resistor' (R y L) y cuál 'al revés' (C)."
        }
      ]
    }
  ]
};
