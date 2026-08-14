// ============================================================
// TEMA 1 — MAGNETISMO
// ============================================================
window.TEMAS = window.TEMAS || {};

window.TEMAS.tema1 = {
  id: "tema1",
  numero: 1,
  titulo: "Magnetismo",
  icono: "⚡",
  descripcion: "Campo, flujo, circuito magnético, inducción y ley de Faraday-Lenz.",
  secciones: [
    // ---------------------------------------------------------
    {
      id: "t1s1",
      titulo: "Campo magnético, flujo e inducción magnética",
      explicacion: "El magnetismo describe la fuerza que aparece alrededor de imanes y de conductores por los que circula corriente. Esa influencia se representa con un campo vectorial: en cada punto del espacio hay un vector campo magnético que indica la dirección en la que se orientaría una brújula ideal. Si contamos 'cuántas líneas de campo atraviesan una superficie', obtenemos el flujo magnético, que es la magnitud que realmente aparece en la ley de Faraday.",
      conceptos: [
        "El campo magnético (B) es una magnitud vectorial: tiene módulo, dirección y sentido en cada punto del espacio.",
        "Las líneas de campo son una herramienta visual: salen del polo norte y entran por el polo sur (fuera del imán), y nunca se cortan entre sí.",
        "La inducción magnética B (también llamada densidad de flujo) mide cuán 'concentrado' está el campo en una región: a más líneas por unidad de área, mayor B.",
        "El flujo magnético (Φ) es la cantidad total de campo que atraviesa una superficie determinada. Depende del área, de B y del ángulo entre ambos.",
        "Si la superficie es paralela a las líneas de campo, el flujo es nulo (ninguna línea la 'atraviesa' perpendicularmente)."
      ],
      formulas: [
        {
          id: "f_t1s1_1",
          nombre: "Flujo magnético a través de una superficie",
          expresion: "Φ = B · A · cos(θ)",
          calcula: "La cantidad de campo magnético que atraviesa efectivamente una superficie.",
          variables: [
            { simbolo: "Φ", significado: "Flujo magnético", unidad: "weber (Wb)" },
            { simbolo: "B", significado: "Inducción magnética (densidad de campo)", unidad: "tesla (T)" },
            { simbolo: "A", significado: "Área de la superficie considerada", unidad: "m²" },
            { simbolo: "θ", significado: "Ángulo entre B y la normal (perpendicular) a la superficie", unidad: "grados o radianes" }
          ],
          cuandoUsar: "Cuando necesitás saber cuánto campo 'atraviesa' una bobina, espira o superficie plana y conocés B, el área y la orientación relativa.",
          cuandoNoUsar: "No la uses si el campo no es uniforme sobre toda la superficie (ahí se necesita integrar); tampoco confundas A con el perímetro.",
          ejemplo: "Una espira de 0,02 m² dentro de un campo de 0,5 T, orientada de frente al campo (θ=0°): Φ = 0,5 × 0,02 × cos(0°) = 0,01 Wb.",
          importante: true
        }
      ],
      ejemploResuelto: {
        enunciado: "Una bobina cuadrada de 10 cm de lado está ubicada dentro de un campo magnético uniforme de 0,3 T. El plano de la bobina forma un ángulo de 30° con la dirección del campo. Calcular el flujo magnético que atraviesa la bobina.",
        datos: ["Lado de la bobina: L = 0,10 m", "B = 0,3 T", "Ángulo entre el PLANO de la bobina y B: 30°"],
        pide: "El flujo magnético Φ.",
        pasos: [
          {
            titulo: "Calcular el área de la bobina",
            contenido: "A = L² = (0,10 m)² = 0,01 m²",
            porQue: "El flujo depende del área que 'ofrece' la bobina al campo, así que primero necesitamos ese dato geométrico."
          },
          {
            titulo: "Identificar correctamente el ángulo θ de la fórmula",
            contenido: "La fórmula usa el ángulo entre B y la NORMAL a la superficie, no el ángulo entre B y el plano. Como el plano forma 30° con B, la normal forma 90°-30° = 60° con B. Entonces θ = 60°.",
            porQue: "Este es el error más común del tema: el enunciado casi siempre da el ángulo respecto al plano de la bobina, pero la fórmula pide el ángulo respecto a la normal (perpendicular) a ese plano."
          },
          {
            titulo: "Aplicar la fórmula del flujo",
            contenido: "Φ = B · A · cos(θ) = 0,3 × 0,01 × cos(60°) = 0,3 × 0,01 × 0,5 = 0,0015 Wb",
            porQue: "Ya tenemos los tres datos que pide la fórmula en las unidades correctas (T, m², ángulo respecto a la normal), así que se reemplaza directamente."
          }
        ],
        resultado: "Φ = 1,5 × 10⁻³ Wb = 1,5 mWb"
      },
      erroresComunes: [
        "Confundir el ángulo entre B y el plano de la superficie con el ángulo entre B y la normal (son complementarios: suman 90°).",
        "Olvidar convertir cm a metros antes de elevar al cuadrado para el área.",
        "Pensar que el flujo es una fuerza: en realidad es una magnitud escalar que representa 'cantidad de campo que atraviesa'.",
        "Usar el perímetro en vez del área."
      ],
      comoPensar: [
        "¿Qué dato me dan: el ángulo respecto al plano o respecto a la normal? Si no lo dicen explícitamente, dibujar un esquema simple ayuda a no confundirse.",
        "¿La superficie es perpendicular al campo? Si sí, θ=0° y el flujo es máximo (Φ = B·A).",
        "¿La superficie es paralela al campo? Si sí, θ=90° y el flujo es cero, aunque haya campo presente.",
        "Antes de calcular, preguntate: ¿el resultado debería ser un número pequeño? El weber es una unidad grande para campos típicos de laboratorio, así que es normal obtener valores en mWb o µWb."
      ],
      video: {
        titulo: "Ley de Lenz | El flujo magnético y la ley de Faraday",
        canal: "Khan Academy en Español",
        url: "https://www.youtube.com/watch?v=Hph2_7I3AsA",
        ayuda: "Explica de forma intuitiva qué es el flujo magnético antes de entrar en la ley de Faraday, útil como introducción visual a este subtema."
      },
      ejercicios: [
        {
          id: "e_t1s1_1", nivel: 1,
          enunciado: "Una superficie de 0,05 m² está ubicada de frente (perpendicular) a un campo magnético uniforme de 0,8 T. Calcular el flujo magnético.",
          datos: ["A = 0,05 m²", "B = 0,8 T", "Superficie perpendicular al campo → θ = 0°"],
          pide: "Φ",
          pistas: [
            "¿Qué significa que la superficie esté 'de frente' al campo en términos del ángulo θ de la fórmula?",
            "Con θ = 0°, ¿cuánto vale cos(θ)?",
            "Reemplazá directamente en Φ = B·A·cos(θ)."
          ],
          resolucion: ["θ = 0° porque la superficie es perpendicular al campo (de frente).", "cos(0°) = 1", "Φ = 0,8 × 0,05 × 1 = 0,04 Wb"],
          resultado: "Φ = 0,04 Wb = 40 mWb",
          explicacion: "Cuando la superficie está de frente al campo, obtenemos el flujo máximo posible para esa área y ese campo: no hay pérdida por inclinación."
        },
        {
          id: "e_t1s1_2", nivel: 2,
          enunciado: "Una espira circular de 8 cm de radio se coloca con su plano PARALELO a un campo magnético de 0,6 T. ¿Cuál es el flujo magnético que la atraviesa?",
          datos: ["r = 0,08 m", "B = 0,6 T", "Plano paralelo al campo"],
          pide: "Φ",
          pistas: [
            "Si el plano es paralelo al campo, ¿qué ángulo forma la NORMAL de la espira con el campo?",
            "¿Cuánto vale el coseno de ese ángulo?",
            "No hace falta ni calcular el área: pensá qué pasa con el producto completo."
          ],
          resolucion: ["Si el plano es paralelo a B, la normal es perpendicular a B → θ = 90°.", "cos(90°) = 0", "Φ = B·A·cos(90°) = B·A·0 = 0 Wb, sin importar el área."],
          resultado: "Φ = 0 Wb",
          explicacion: "Este ejercicio es conceptual: buscá desarrollar el reflejo de reconocer cuándo el flujo es nulo sin necesidad de calcular el área, ahorrando tiempo en el parcial."
        },
        {
          id: "e_t1s1_3", nivel: 3,
          enunciado: "Una bobina rectangular de 15 cm × 8 cm tiene 40 espiras y está dentro de un campo magnético uniforme de 0,25 T. La normal a la bobina forma 40° con el campo. Calcular el flujo magnético total (enlazado) de la bobina.",
          datos: ["Dimensiones: 0,15 m × 0,08 m", "N = 40 espiras", "B = 0,25 T", "θ = 40° (respecto a la normal)"],
          pide: "Flujo total enlazado (Φ_total = N·Φ)",
          pistas: [
            "Primero calculá el flujo que atraviesa UNA sola espira, con la fórmula básica.",
            "Como la bobina tiene N espiras, cada una 'enlaza' el mismo flujo. ¿Cómo se suman esos aportes?",
            "El flujo total enlazado es N veces el flujo de una espira: Φ_total = N·B·A·cos(θ)."
          ],
          resolucion: [
            "A = 0,15 × 0,08 = 0,012 m²",
            "Φ (una espira) = B·A·cos(θ) = 0,25 × 0,012 × cos(40°) = 0,25 × 0,012 × 0,766 ≈ 0,0023 Wb",
            "Φ_total = N × Φ = 40 × 0,0023 ≈ 0,092 Wb"
          ],
          resultado: "Φ_total ≈ 0,092 Wb (92 mWb)",
          explicacion: "Este dato de 'flujo enlazado' (N·Φ) es exactamente el que se usa en la ley de Faraday para calcular la fem inducida en bobinas de varias vueltas."
        },
        {
          id: "e_t1s1_4", nivel: 4,
          enunciado: "Una bobina de 60 espiras y área 0,02 m² gira dentro de un campo magnético uniforme de 0,4 T. En el instante inicial su normal forma 0° con B (flujo máximo). Calcular: a) el flujo enlazado inicial, b) el flujo enlazado cuando la bobina rotó 70°, c) la variación de flujo entre ambos instantes.",
          datos: ["N = 60", "A = 0,02 m²", "B = 0,4 T", "θ₁ = 0°", "θ₂ = 70°"],
          pide: "Φ₁, Φ₂ y ΔΦ = Φ₂ - Φ₁",
          pistas: [
            "Calculá primero el flujo enlazado máximo, en el instante en que θ=0° (ahí cos(θ)=1).",
            "Repetí el cálculo con θ=70°, usando la calculadora en modo grados.",
            "La variación de flujo es simplemente la resta entre el flujo final y el inicial; prestá atención al signo, indica si el flujo aumentó o disminuyó."
          ],
          resolucion: [
            "Φ₁ = N·B·A·cos(0°) = 60 × 0,4 × 0,02 × 1 = 0,48 Wb",
            "Φ₂ = N·B·A·cos(70°) = 60 × 0,4 × 0,02 × 0,342 ≈ 0,164 Wb",
            "ΔΦ = Φ₂ - Φ₁ = 0,164 - 0,48 = -0,316 Wb"
          ],
          resultado: "Φ₁ = 0,48 Wb, Φ₂ ≈ 0,164 Wb, ΔΦ ≈ -0,316 Wb (el flujo disminuyó)",
          explicacion: "Este ejercicio es la base física de un generador de corriente alterna: al girar la bobina, el flujo enlazado varía continuamente, y esa variación es la que —según la ley de Faraday— induce una fem. Fijate que conecta directamente con el Tema 2."
        }
      ]
    },
    // ---------------------------------------------------------
    {
      id: "t1s2",
      titulo: "Circuito magnético: reluctancia, permeabilidad y fuerza magnetomotriz",
      explicacion: "Un circuito magnético es un camino cerrado (generalmente de material ferromagnético, como el núcleo de un transformador) por donde se establece el flujo magnético, de forma parecida a como una resistencia guía la corriente en un circuito eléctrico. Existe una analogía directa: la fuerza magnetomotriz (fmm) hace circular flujo igual que la tensión hace circular corriente, y la reluctancia se opone al flujo igual que la resistencia se opone a la corriente.",
      conceptos: [
        "La permeabilidad magnética (µ) indica qué tan 'fácil' le resulta a un material dejarse magnetizar o conducir líneas de campo. Los materiales ferromagnéticos (hierro, acero al silicio) tienen µ muy alta.",
        "La reluctancia (ℜ) es la oposición que ofrece un circuito magnético al establecimiento del flujo. Es el equivalente magnético de la resistencia eléctrica.",
        "La fuerza magnetomotriz (fmm) es la 'causa' que impulsa al flujo a circular por el circuito magnético; se genera con una bobina recorrida por corriente.",
        "Analogía circuito eléctrico ↔ circuito magnético: Tensión (V) ↔ fmm; Corriente (I) ↔ Flujo (Φ); Resistencia (R) ↔ Reluctancia (ℜ); Ley de Ohm (V=IR) ↔ Ley de Hopkinson (fmm=Φ·ℜ).",
        "A mayor longitud del núcleo o menor sección, mayor reluctancia (igual que una resistencia larga y fina tiene más R)."
      ],
      formulas: [
        {
          id: "f_t1s2_1",
          nombre: "Fuerza magnetomotriz",
          expresion: "fmm = N · I",
          calcula: "La 'causa' que produce el flujo magnético en un circuito magnético, generada por una bobina.",
          variables: [
            { simbolo: "fmm", significado: "Fuerza magnetomotriz", unidad: "amperio-vuelta (A·v)" },
            { simbolo: "N", significado: "Número de espiras de la bobina", unidad: "vueltas (adimensional)" },
            { simbolo: "I", significado: "Corriente que circula por la bobina", unidad: "amperio (A)" }
          ],
          cuandoUsar: "Cuando conocés cuántas vueltas tiene una bobina y la corriente que circula, para hallar la fmm que excita el circuito magnético.",
          cuandoNoUsar: "No se usa para calcular tensión inducida (eso es la ley de Faraday); acá no interviene el tiempo ni la variación de flujo.",
          ejemplo: "Una bobina de 200 espiras con 0,5 A: fmm = 200 × 0,5 = 100 A·v.",
          importante: true
        },
        {
          id: "f_t1s2_2",
          nombre: "Reluctancia de un circuito magnético",
          expresion: "ℜ = l / (µ · A)",
          calcula: "La oposición que presenta un tramo de material al establecimiento del flujo magnético.",
          variables: [
            { simbolo: "ℜ", significado: "Reluctancia", unidad: "amperio-vuelta / weber (A·v/Wb)" },
            { simbolo: "l", significado: "Longitud media del camino magnético", unidad: "metro (m)" },
            { simbolo: "µ", significado: "Permeabilidad magnética absoluta del material (µ = µ₀·µr)", unidad: "H/m (henry por metro)" },
            { simbolo: "A", significado: "Sección transversal del núcleo", unidad: "m²" }
          ],
          cuandoUsar: "Para dimensionar o analizar núcleos magnéticos, y como paso previo a calcular el flujo con la ley de Hopkinson.",
          cuandoNoUsar: "No es válida como una simple división si el núcleo tiene varios materiales o tramos con distinta sección: ahí hay que sumar reluctancias en serie tramo por tramo.",
          ejemplo: "Núcleo de hierro de 0,3 m de longitud, sección 0,001 m², con µ = 5.000·µ₀ ≈ 6,28×10⁻³ H/m: ℜ = 0,3 / (6,28×10⁻³ × 0,001) ≈ 47.770 A·v/Wb."
        },
        {
          id: "f_t1s2_3",
          nombre: "Ley de Hopkinson (ley de Ohm magnética)",
          expresion: "fmm = Φ · ℜ",
          calcula: "El flujo magnético que se establece en el circuito conocidas la fmm y la reluctancia (o viceversa).",
          variables: [
            { simbolo: "fmm", significado: "Fuerza magnetomotriz", unidad: "A·v" },
            { simbolo: "Φ", significado: "Flujo magnético", unidad: "Wb" },
            { simbolo: "ℜ", significado: "Reluctancia total del circuito", unidad: "A·v/Wb" }
          ],
          cuandoUsar: "Es la ecuación central para resolver cualquier circuito magnético simple, análoga a V=I·R.",
          cuandoNoUsar: "No es válida si el material está muy saturado magnéticamente, porque ahí µ deja de ser constante y la relación deja de ser lineal.",
          ejemplo: "Con fmm = 100 A·v y ℜ = 50.000 A·v/Wb: Φ = 100/50.000 = 0,002 Wb."
        }
      ],
      ejemploResuelto: {
        enunciado: "Un núcleo de hierro tiene forma de anillo, con longitud media de 0,4 m y sección transversal de 0,0016 m². Se arrolla una bobina de 300 espiras por la que circula una corriente de 0,8 A. La permeabilidad relativa del hierro es µr = 4000. Calcular el flujo magnético establecido en el núcleo.",
        datos: ["l = 0,4 m", "A = 0,0016 m²", "N = 300 espiras", "I = 0,8 A", "µr = 4000", "µ₀ = 4π×10⁻⁷ H/m"],
        pide: "El flujo magnético Φ.",
        pasos: [
          {
            titulo: "Calcular la fuerza magnetomotriz",
            contenido: "fmm = N · I = 300 × 0,8 = 240 A·v",
            porQue: "Es el primer eslabón: la bobina con corriente es la que 'empuja' el flujo, y necesitamos ese valor antes de poder usar la ley de Hopkinson."
          },
          {
            titulo: "Calcular la permeabilidad absoluta del material",
            contenido: "µ = µ₀ · µr = 4π×10⁻⁷ × 4000 ≈ 5,027×10⁻³ H/m",
            porQue: "La fórmula de reluctancia necesita la permeabilidad absoluta, no la relativa; µr es solo un número que compara el material con el vacío."
          },
          {
            titulo: "Calcular la reluctancia del núcleo",
            contenido: "ℜ = l / (µ·A) = 0,4 / (5,027×10⁻³ × 0,0016) ≈ 0,4 / 8,04×10⁻⁶ ≈ 49.750 A·v/Wb",
            porQue: "Con la geometría del núcleo y el material ya definidos, podemos cuantificar cuánto se opone ese camino al flujo."
          },
          {
            titulo: "Aplicar la ley de Hopkinson para obtener el flujo",
            contenido: "Φ = fmm / ℜ = 240 / 49.750 ≈ 4,82×10⁻³ Wb",
            porQue: "Es el paso análogo a despejar la corriente en la ley de Ohm (I = V/R): ahora despejamos el flujo."
          }
        ],
        resultado: "Φ ≈ 4,82 × 10⁻³ Wb ≈ 4,82 mWb"
      },
      erroresComunes: [
        "Usar µr en lugar de µ (absoluta) directamente en la fórmula de reluctancia: siempre hay que multiplicar µr por µ₀.",
        "Confundir longitud del núcleo con longitud del alambre de la bobina: la 'l' de la reluctancia es el camino magnético medio del núcleo, no el cable.",
        "Olvidar que N son 'vueltas' (adimensional), por lo que A·v (amperio-vuelta) numéricamente es igual a amperios, pero conceptualmente indica que hay N vueltas multiplicando.",
        "Aplicar la fórmula de una sola reluctancia cuando el circuito magnético tiene un entrehierro (espacio de aire): ahí hay que sumar la reluctancia del hierro y la del aire por separado (están en serie)."
      ],
      comoPensar: [
        "Pensá el problema como un circuito eléctrico 'traducido': identificá quién hace de tensión (fmm), quién de resistencia (reluctancia) y quién de corriente (flujo).",
        "¿El circuito magnético tiene un solo material y sección constante? Entonces una sola reluctancia alcanza. ¿Tiene tramos distintos (hierro + entrehierro)? Sumá reluctancias como resistencias en serie.",
        "Antes de calcular ℜ, asegurate de tener µ en unidades absolutas (H/m), no la permeabilidad relativa sola.",
        "El resultado de Φ debería dar un número pequeño (mWb o µWb) para valores típicos de laboratorio: si te da un número enorme, revisá unidades."
      ],
      video: null,
      ejercicios: [
        {
          id: "e_t1s2_1", nivel: 1,
          enunciado: "Una bobina de 150 espiras es recorrida por una corriente de 2 A. Calcular la fuerza magnetomotriz.",
          datos: ["N = 150", "I = 2 A"],
          pide: "fmm",
          pistas: ["¿Qué fórmula relaciona directamente N e I?", "Es una multiplicación simple.", "fmm = N·I"],
          resolucion: ["fmm = N × I = 150 × 2 = 300 A·v"],
          resultado: "fmm = 300 A·v",
          explicacion: "La fmm crece linealmente tanto con el número de espiras como con la corriente: duplicar cualquiera de los dos duplica la fmm."
        },
        {
          id: "e_t1s2_2", nivel: 2,
          enunciado: "Un núcleo magnético tiene una reluctancia de 80.000 A·v/Wb. Si la fmm aplicada es de 400 A·v, ¿qué flujo se establece?",
          datos: ["ℜ = 80.000 A·v/Wb", "fmm = 400 A·v"],
          pide: "Φ",
          pistas: ["¿Cuál es la ley que vincula fmm, Φ y ℜ?", "Despejá Φ de fmm = Φ·ℜ.", "Φ = fmm/ℜ"],
          resolucion: ["Φ = fmm / ℜ = 400 / 80.000 = 0,005 Wb"],
          resultado: "Φ = 0,005 Wb = 5 mWb",
          explicacion: "Es la aplicación directa de la ley de Hopkinson, el equivalente magnético de la ley de Ohm."
        },
        {
          id: "e_t1s2_3", nivel: 3,
          enunciado: "Un núcleo de hierro (µr = 3000) tiene una longitud media de 0,25 m y una sección de 0,0009 m². Se lo excita con una bobina de 250 espiras recorrida por 0,6 A. Calcular la reluctancia del núcleo y el flujo magnético resultante.",
          datos: ["µr = 3000", "l = 0,25 m", "A = 0,0009 m²", "N = 250", "I = 0,6 A"],
          pide: "ℜ y Φ",
          pistas: [
            "Primero convertí µr en µ absoluta multiplicando por µ₀ = 4π×10⁻⁷ H/m.",
            "Con µ, l y A calculá la reluctancia con ℜ = l/(µ·A).",
            "Calculá la fmm = N·I y aplicá Φ = fmm/ℜ."
          ],
          resolucion: [
            "µ = µ₀·µr = 4π×10⁻⁷ × 3000 ≈ 3,77×10⁻³ H/m",
            "ℜ = l/(µ·A) = 0,25/(3,77×10⁻³ × 0,0009) ≈ 0,25/3,39×10⁻⁶ ≈ 73.700 A·v/Wb",
            "fmm = N·I = 250 × 0,6 = 150 A·v",
            "Φ = fmm/ℜ = 150/73.700 ≈ 2,03×10⁻³ Wb"
          ],
          resultado: "ℜ ≈ 73.700 A·v/Wb, Φ ≈ 2,03 mWb",
          explicacion: "Este tipo de ejercicio combina las tres fórmulas del subtema en una sola resolución, tal como suele pedirse en un parcial."
        },
        {
          id: "e_t1s2_4", nivel: 4,
          enunciado: "Un núcleo magnético en forma de anillo (longitud media 0,5 m, sección 0,001 m², µr = 2500) tiene un pequeño entrehierro de aire de 2 mm de longitud dentro del mismo anillo (misma sección). Se bobinan 400 espiras con una corriente de 1 A. Calcular la reluctancia total (hierro + aire) y el flujo magnético resultante. (µ₀ = 4π×10⁻⁷ H/m; considerar µr del aire = 1)",
          datos: ["l_hierro = 0,5 m − 0,002 m ≈ 0,498 m (se descuenta el entrehierro)", "l_aire = 0,002 m", "A = 0,001 m² (igual en ambos tramos)", "µr(hierro) = 2500", "N = 400", "I = 1 A"],
          pide: "ℜ_total y Φ",
          pistas: [
            "Tratá el hierro y el aire como dos reluctancias en serie: primero calculá cada una por separado con ℜ = l/(µ·A).",
            "Para el aire, µ = µ₀ (µr=1); para el hierro, µ = µ₀·µr. Notá que aunque el entrehierro es mucho más corto, su reluctancia puede ser comparable o mayor por tener µ mucho menor.",
            "Sumá ambas reluctancias (serie) y luego aplicá Φ = fmm/ℜ_total con fmm = N·I."
          ],
          resolucion: [
            "ℜ_hierro = l_hierro/(µ₀·µr·A) = 0,498/(4π×10⁻⁷ × 2500 × 0,001) ≈ 0,498/(3,14×10⁻⁶) ≈ 158.600 A·v/Wb",
            "ℜ_aire = l_aire/(µ₀·A) = 0,002/(4π×10⁻⁷ × 0,001) ≈ 0,002/1,257×10⁻⁹ ≈ 1.591.000 A·v/Wb",
            "ℜ_total = ℜ_hierro + ℜ_aire ≈ 158.600 + 1.591.000 ≈ 1.749.600 A·v/Wb",
            "fmm = N·I = 400 × 1 = 400 A·v",
            "Φ = fmm/ℜ_total = 400/1.749.600 ≈ 2,29×10⁻⁴ Wb"
          ],
          resultado: "ℜ_total ≈ 1,75×10⁶ A·v/Wb, Φ ≈ 0,229 mWb",
          explicacion: "Este ejercicio muestra por qué un pequeño entrehierro de aire domina la reluctancia total del circuito: el aire tiene una permeabilidad miles de veces menor que el hierro, así que incluso 2 mm de aire aportan más oposición que medio metro de hierro. Es la razón física por la que los entrehierros se diseñan lo más pequeños posible en máquinas eléctricas."
        }
      ]
    },
    // ---------------------------------------------------------
    {
      id: "t1s3",
      titulo: "Fuerza sobre cargas móviles y espiras con corriente",
      explicacion: "Cuando una carga eléctrica se mueve dentro de un campo magnético, experimenta una fuerza (fuerza de Lorentz magnética) que depende de su velocidad, del campo y del ángulo entre ambos. Esa misma idea, aplicada a un conductor recto por el que circula corriente, da la fuerza que un campo magnético ejerce sobre un cable con corriente. Cuando ese conductor forma una espira, aparecen fuerzas que generan un par (torque) que tiende a girarla: es el principio de funcionamiento de motores eléctricos.",
      conceptos: [
        "La fuerza magnética sobre una carga en movimiento es siempre perpendicular tanto a la velocidad como al campo magnético (se calcula con un producto vectorial).",
        "Si la carga se mueve paralela al campo, la fuerza es nula: solo la componente de velocidad perpendicular al campo genera fuerza.",
        "La regla de la mano derecha (o regla de los tres dedos) permite determinar la dirección de la fuerza sin hacer álgebra vectorial completa.",
        "Un conductor recto con corriente dentro de un campo magnético experimenta una fuerza distribuida a lo largo de su longitud (fuerza de Laplace).",
        "En una espira con corriente dentro de un campo magnético, las fuerzas sobre lados opuestos son de sentido contrario, generando un par de fuerzas (torque) que tiende a hacerla girar: este es el principio del motor eléctrico y del galvanómetro."
      ],
      formulas: [
        {
          id: "f_t1s3_1",
          nombre: "Fuerza magnética sobre una carga en movimiento",
          expresion: "F = q · v · B · sen(θ)",
          calcula: "La magnitud de la fuerza magnética que actúa sobre una carga puntual que se mueve dentro de un campo magnético.",
          variables: [
            { simbolo: "F", significado: "Fuerza magnética", unidad: "newton (N)" },
            { simbolo: "q", significado: "Valor de la carga eléctrica", unidad: "coulomb (C)" },
            { simbolo: "v", significado: "Velocidad de la carga", unidad: "m/s" },
            { simbolo: "B", significado: "Inducción magnética", unidad: "tesla (T)" },
            { simbolo: "θ", significado: "Ángulo entre el vector velocidad y el vector campo B", unidad: "grados" }
          ],
          cuandoUsar: "Para hallar el módulo de la fuerza sobre una carga puntual (electrón, ion) que se mueve dentro de un campo magnético uniforme.",
          cuandoNoUsar: "No calcula la dirección (para eso se usa la regla de la mano derecha); tampoco aplica si además hay un campo eléctrico presente (ahí se suma la fuerza eléctrica qE, dando la fuerza de Lorentz completa).",
          ejemplo: "Un electrón (q=1,6×10⁻¹⁹ C) que se mueve a 2×10⁶ m/s perpendicular a un campo de 0,5 T: F = 1,6×10⁻¹⁹ × 2×10⁶ × 0,5 × sen(90°) = 1,6×10⁻¹³ N."
        },
        {
          id: "f_t1s3_2",
          nombre: "Fuerza sobre un conductor con corriente (fuerza de Laplace)",
          expresion: "F = B · I · L · sen(θ)",
          calcula: "La fuerza que un campo magnético ejerce sobre un conductor recto por el que circula corriente.",
          variables: [
            { simbolo: "F", significado: "Fuerza sobre el conductor", unidad: "newton (N)" },
            { simbolo: "B", significado: "Inducción magnética", unidad: "tesla (T)" },
            { simbolo: "I", significado: "Corriente que circula por el conductor", unidad: "amperio (A)" },
            { simbolo: "L", significado: "Longitud del conductor dentro del campo", unidad: "metro (m)" },
            { simbolo: "θ", significado: "Ángulo entre el conductor (dirección de la corriente) y el campo B", unidad: "grados" }
          ],
          cuandoUsar: "Para calcular la fuerza sobre cables, barras conductoras o lados de una espira que están dentro de un campo magnético, conocida la corriente.",
          cuandoNoUsar: "No es aplicable a cargas puntuales aisladas (para eso, F=qvBsen θ); tampoco sirve si el conductor no es recto o el campo no es uniforme, sin adaptar la fórmula.",
          ejemplo: "Un conductor de 0,3 m con 5 A perpendicular a un campo de 0,4 T: F = 0,4 × 5 × 0,3 × sen(90°) = 0,6 N.",
          importante: true
        }
      ],
      ejemploResuelto: {
        enunciado: "Un conductor recto de 25 cm de longitud está ubicado perpendicularmente a un campo magnético uniforme de 0,6 T. Por el conductor circula una corriente de 4 A. Calcular la fuerza que el campo ejerce sobre el conductor.",
        datos: ["L = 0,25 m", "B = 0,6 T", "I = 4 A", "Conductor perpendicular al campo → θ = 90°"],
        pide: "La fuerza F sobre el conductor.",
        pasos: [
          {
            titulo: "Identificar la fórmula correcta",
            contenido: "Como se trata de un conductor con corriente (no una carga puntual aislada), corresponde F = B·I·L·sen(θ).",
            porQue: "Distinguir si el problema habla de una carga puntual o de un conductor con corriente es el primer filtro para elegir la fórmula correcta."
          },
          {
            titulo: "Determinar sen(θ)",
            contenido: "Como el conductor es perpendicular al campo, θ = 90° → sen(90°) = 1",
            porQue: "La fuerza es máxima cuando el conductor es perpendicular al campo; conviene verificar este caso particular porque aparece muy seguido en los ejercicios."
          },
          {
            titulo: "Reemplazar en la fórmula",
            contenido: "F = B·I·L·sen(θ) = 0,6 × 4 × 0,25 × 1 = 0,6 N",
            porQue: "Con todos los datos en unidades del SI (T, A, m), el resultado queda directamente en newtons."
          }
        ],
        resultado: "F = 0,6 N"
      },
      erroresComunes: [
        "Usar la fórmula de carga puntual (F=qvBsenθ) cuando el problema en realidad da corriente y longitud de conductor (ahí corresponde F=BILsenθ), o viceversa.",
        "Olvidar el sen(θ): muchos alumnos multiplican B·I·L directamente asumiendo perpendicularidad sin verificarlo.",
        "Confundir la dirección de la fuerza (que requiere regla de la mano derecha) con su magnitud (que da la fórmula): la fórmula NO indica hacia dónde apunta la fuerza.",
        "No pasar la longitud a metros cuando se da en centímetros."
      ],
      comoPensar: [
        "¿El problema habla de una carga puntual (electrón, ion, partícula) o de un conductor macroscópico con corriente? Eso decide qué fórmula usar.",
        "¿Me dan el ángulo entre el campo y la velocidad/corriente, o tengo que deducirlo de un dibujo (paralelo, perpendicular, etc.)?",
        "Si el ángulo es 90°, el resultado es el máximo posible; si es 0°, la fuerza es directamente cero: son buenos casos límite para verificar que el resultado tenga sentido.",
        "El resultado en fuerza sobre un conductor de laboratorio suele ser un número pequeño, del orden de decimas o centenas de newton; si te da un número gigante, revisá unidades."
      ],
      video: null,
      ejercicios: [
        {
          id: "e_t1s3_1", nivel: 1,
          enunciado: "Un conductor de 0,5 m, perpendicular a un campo de 0,2 T, es recorrido por una corriente de 3 A. Calcular la fuerza sobre el conductor.",
          datos: ["L = 0,5 m", "B = 0,2 T", "I = 3 A", "θ = 90°"],
          pide: "F",
          pistas: ["¿Qué fórmula corresponde a un conductor con corriente (no a una carga puntual)?", "sen(90°) = 1", "F = B·I·L·sen(θ)"],
          resolucion: ["F = 0,2 × 3 × 0,5 × sen(90°) = 0,2 × 3 × 0,5 × 1 = 0,3 N"],
          resultado: "F = 0,3 N",
          explicacion: "Caso de perpendicularidad total: la fuerza es la máxima posible para esos valores de B, I y L."
        },
        {
          id: "e_t1s3_2", nivel: 2,
          enunciado: "Una carga de 2×10⁻⁶ C se mueve con una velocidad de 3×10⁴ m/s formando 30° con un campo magnético de 0,8 T. Calcular la fuerza magnética sobre la carga.",
          datos: ["q = 2×10⁻⁶ C", "v = 3×10⁴ m/s", "B = 0,8 T", "θ = 30°"],
          pide: "F",
          pistas: ["Como se trata de una carga puntual (no un conductor con corriente), ¿qué fórmula usás?", "sen(30°) = 0,5", "F = q·v·B·sen(θ)"],
          resolucion: ["F = 2×10⁻⁶ × 3×10⁴ × 0,8 × sen(30°) = 2×10⁻⁶ × 3×10⁴ × 0,8 × 0,5", "F = 2,4×10⁻² N"],
          resultado: "F = 0,024 N",
          explicacion: "Con ángulos distintos de 90°, la fuerza siempre resulta menor al máximo posible, ya que sen(θ) < 1."
        },
        {
          id: "e_t1s3_3", nivel: 3,
          enunciado: "Una espira rectangular de 12 cm × 6 cm, con 20 espiras, está dentro de un campo magnético uniforme de 0,3 T. Por la espira circula una corriente de 2 A y el plano de la espira es paralelo al campo (posición de máximo torque). Calcular la fuerza sobre cada uno de los lados de 6 cm y el torque total sobre la bobina.",
          datos: ["Lado activo (perpendicular al campo, en la posición de máximo torque): a = 0,06 m", "Lado del brazo de palanca: b = 0,12 m", "N = 20", "B = 0,3 T", "I = 2 A"],
          pide: "Fuerza sobre cada lado activo y el torque total.",
          pistas: [
            "En la posición de máximo torque, los lados de 6 cm quedan perpendiculares al campo. Calculá la fuerza sobre uno de ellos con F=B·I·L·sen(90°), y no olvides multiplicar por N espiras.",
            "El torque de una espira es el producto de la fuerza por el brazo de palanca (la otra dimensión, 12 cm), y en la bobina hay dos fuerzas (una por cada lado activo) generando el par.",
            "Para N espiras, el torque total se multiplica por N; la fórmula compacta es τ = N·B·I·A·sen(θ), con A el área de la espira y θ el ángulo entre el plano de la espira y B."
          ],
          resolucion: [
            "F (por espira, un lado) = B·I·a·sen(90°) = 0,3 × 2 × 0,06 × 1 = 0,036 N",
            "F total en ese lado (20 espiras) = 20 × 0,036 = 0,72 N",
            "A = 0,12 × 0,06 = 0,0072 m²",
            "τ_total = N·B·I·A·sen(θ), con θ=90° (plano paralelo a B) → τ = 20 × 0,3 × 2 × 0,0072 × 1 ≈ 0,0864 N·m"
          ],
          resultado: "F por lado (una espira) = 0,036 N; Torque total ≈ 0,0864 N·m",
          explicacion: "Este es el principio de funcionamiento de un motor de corriente continua elemental: el par depende del área, del campo, de la corriente y del número de espiras, lo que explica por qué los motores reales usan bobinados de muchas vueltas."
        },
        {
          id: "e_t1s3_4", nivel: 4,
          enunciado: "Una espira rectangular de 20 cm × 10 cm y 50 espiras, recorrida por una corriente de 1,5 A, está dentro de un campo magnético uniforme de 0,45 T. En cierto instante, la normal de la espira forma 55° con el campo. Calcular el torque sobre la bobina en ese instante y determinar en qué posición angular (respecto a B) el torque sería máximo.",
          datos: ["Dimensiones: 0,20 m × 0,10 m", "N = 50", "I = 1,5 A", "B = 0,45 T", "Ángulo entre la normal y B: 55°"],
          pide: "El torque en ese instante y la condición de torque máximo.",
          pistas: [
            "La fórmula del torque, τ = N·B·I·A·sen(θ), usa el ángulo θ entre el PLANO de la espira y el campo B (equivalente: el ángulo entre la normal y B es el complemento). Verificá con cuál ángulo te conviene trabajar y ajustá.",
            "Si el ángulo entre la normal y B es 55°, el ángulo entre el plano y B es 90°-55°=35°. Usá ese valor en sen(θ).",
            "El torque es máximo cuando sen(θ)=1, es decir, cuando el plano de la espira es paralelo al campo (la normal queda perpendicular a B, a 90°)."
          ],
          resolucion: [
            "A = 0,20 × 0,10 = 0,02 m²",
            "Ángulo plano-B = 90° - 55° = 35°",
            "τ = N·B·I·A·sen(35°) = 50 × 0,45 × 1,5 × 0,02 × 0,574 ≈ 0,387 N·m",
            "Torque máximo cuando el plano de la espira es paralelo a B (la normal a 90° de B): τ_max = N·B·I·A = 50×0,45×1,5×0,02 = 0,675 N·m"
          ],
          resultado: "τ (en ese instante) ≈ 0,387 N·m; τ_max = 0,675 N·m cuando el plano es paralelo al campo",
          explicacion: "Este ejercicio combina la distinción plano/normal (igual que en flujo magnético) con el concepto de torque variable: en un motor real, el torque no es constante durante el giro, por eso se usan varias bobinas desfasadas para suavizar la entrega de par."
        }
      ]
    },
    // ---------------------------------------------------------
    {
      id: "t1s4",
      titulo: "Ley de Faraday, ley de Lenz e inductancia",
      explicacion: "La ley de Faraday es el corazón del Tema 1: establece que toda variación del flujo magnético que atraviesa un circuito induce en él una fuerza electromotriz (fem). No hace falta que haya un imán moviéndose; alcanza con que el flujo cambie, sea porque el campo varía, porque el área cambia, o porque el ángulo entre ambos varía (como en un generador que gira). La ley de Lenz agrega el sentido: la fem inducida siempre se opone a la causa que la produce (por eso aparece el signo negativo). Finalmente, la inductancia mide la capacidad de un circuito (típicamente una bobina) de 'generar' un flujo propio proporcional a su propia corriente.",
      conceptos: [
        "Fem inducida: tensión que aparece en un circuito como consecuencia de una variación de flujo magnético, aunque no haya ninguna 'batería' física presente.",
        "La ley de Lenz dice que la corriente inducida circula en el sentido que se opone al cambio de flujo que la originó (por eso el signo negativo en la fórmula de Faraday). Es una consecuencia de la conservación de la energía.",
        "La inductancia (L) es una propiedad de una bobina que cuantifica cuánto flujo propio genera por cada amperio de corriente que circula por ella.",
        "La autoinducción es el fenómeno por el cual una bobina induce una fem sobre sí misma cuando su propia corriente varía en el tiempo.",
        "Cuanto más rápido cambia el flujo (o la corriente), mayor es la fem inducida: la ley depende de la RAPIDEZ del cambio, no solo de cuánto cambia en total."
      ],
      formulas: [
        {
          id: "f_t1s4_1",
          nombre: "Ley de Faraday-Lenz (fem inducida)",
          expresion: "e = -N · (ΔΦ / Δt)",
          calcula: "La fuerza electromotriz inducida en una bobina de N espiras debido a una variación de flujo magnético en el tiempo.",
          variables: [
            { simbolo: "e", significado: "Fuerza electromotriz inducida", unidad: "voltio (V)" },
            { simbolo: "N", significado: "Número de espiras de la bobina", unidad: "vueltas (adimensional)" },
            { simbolo: "ΔΦ", significado: "Variación de flujo magnético (Φ_final − Φ_inicial)", unidad: "weber (Wb)" },
            { simbolo: "Δt", significado: "Intervalo de tiempo en que ocurre esa variación", unidad: "segundo (s)" }
          ],
          cuandoUsar: "Siempre que haya una variación de flujo magnético en el tiempo a través de una bobina: imán que se acerca o aleja, corriente que varía, bobina que gira, área que cambia.",
          cuandoNoUsar: "No se usa si el flujo es constante en el tiempo (aunque exista campo, si no varía, no hay fem inducida). El signo negativo indica sentido (ley de Lenz); en muchos ejercicios se pide solo el módulo, y ahí se puede omitir el signo dejándolo aclarado aparte.",
          ejemplo: "Una bobina de 100 espiras donde el flujo pasa de 0,02 Wb a 0,05 Wb en 0,1 s: e = -100 × (0,05-0,02)/0,1 = -30 V (el módulo es 30 V).",
          importante: true
        },
        {
          id: "f_t1s4_2",
          nombre: "Fem autoinducida en función de la inductancia",
          expresion: "e = -L · (Δi / Δt)",
          calcula: "La fem que una bobina induce sobre sí misma cuando su propia corriente varía en el tiempo.",
          variables: [
            { simbolo: "e", significado: "Fem autoinducida", unidad: "voltio (V)" },
            { simbolo: "L", significado: "Inductancia de la bobina", unidad: "henry (H)" },
            { simbolo: "Δi", significado: "Variación de la corriente en la bobina", unidad: "amperio (A)" },
            { simbolo: "Δt", significado: "Intervalo de tiempo de esa variación", unidad: "segundo (s)" }
          ],
          cuandoUsar: "Cuando conocés la inductancia L de una bobina y necesitás la fem que se autoinduce al variar su corriente (por ejemplo, al abrir o cerrar un interruptor).",
          cuandoNoUsar: "No debe usarse con corriente constante (Δi=0 → e=0, aunque circule mucha corriente); tampoco reemplaza a e=-N·ΔΦ/Δt si lo que se conoce es el flujo y no la inductancia.",
          ejemplo: "Una bobina de 0,5 H donde la corriente pasa de 2 A a 5 A en 0,2 s: e = -0,5 × (5-2)/0,2 = -7,5 V.",
          importante: true
        },
        {
          id: "f_t1s4_3",
          nombre: "Inductancia a partir del flujo enlazado",
          expresion: "L = N · Φ / i",
          calcula: "La inductancia de una bobina, relacionando el flujo que ella misma genera con la corriente que circula por ella.",
          variables: [
            { simbolo: "L", significado: "Inductancia", unidad: "henry (H)" },
            { simbolo: "N", significado: "Número de espiras", unidad: "vueltas" },
            { simbolo: "Φ", significado: "Flujo magnético generado por la propia bobina", unidad: "weber (Wb)" },
            { simbolo: "i", significado: "Corriente que circula por la bobina", unidad: "amperio (A)" }
          ],
          cuandoUsar: "Para calcular L a partir de datos geométricos y de flujo, cuando no se dispone directamente de Δi/Δt.",
          cuandoNoUsar: "No es adecuada si el núcleo se satura magnéticamente (relación no lineal entre Φ e i); en ese caso L deja de ser constante.",
          ejemplo: "Una bobina de 200 espiras que genera 0,001 Wb con 0,5 A: L = 200×0,001/0,5 = 0,4 H."
        }
      ],
      ejemploResuelto: {
        enunciado: "Una bobina de 250 espiras está ubicada dentro de un campo magnético que varía uniformemente. El flujo que atraviesa cada espira pasa de 3 mWb a 8 mWb en un lapso de 0,25 s. Calcular el módulo de la fem inducida en la bobina.",
        datos: ["N = 250 espiras", "Φ₁ = 3×10⁻³ Wb", "Φ₂ = 8×10⁻³ Wb", "Δt = 0,25 s"],
        pide: "El módulo de la fem inducida, |e|.",
        pasos: [
          {
            titulo: "Calcular la variación de flujo",
            contenido: "ΔΦ = Φ₂ - Φ₁ = 8×10⁻³ - 3×10⁻³ = 5×10⁻³ Wb",
            porQue: "La ley de Faraday no depende del flujo absoluto sino de cuánto CAMBIÓ; por eso el primer paso siempre es calcular esa diferencia."
          },
          {
            titulo: "Aplicar la ley de Faraday",
            contenido: "e = -N·(ΔΦ/Δt) = -250 × (5×10⁻³ / 0,25) = -250 × 0,02 = -5 V",
            porQue: "Con la variación de flujo y el tiempo en que ocurrió, junto con el número de espiras, obtenemos directamente la fem."
          },
          {
            titulo: "Interpretar el signo",
            contenido: "El módulo de la fem inducida es 5 V. El signo negativo (ley de Lenz) solo indica que la fem se opone al aumento de flujo; si el ejercicio pide 'magnitud', se responde con el valor absoluto.",
            porQue: "En electrotecnia aplicada, muchas veces interesa el valor de la tensión inducida (para dimensionar un circuito), y el sentido se analiza aparte con la regla de Lenz cuando hace falta."
          }
        ],
        resultado: "|e| = 5 V"
      },
      erroresComunes: [
        "Olvidar multiplicar por N (el número de espiras): la fórmula sin N solo da la fem de UNA espira, no de toda la bobina.",
        "Confundir 'flujo' con 'flujo enlazado' (N·Φ): en muchos textos ya viene dado como Ψ=N·Φ, y ahí no hay que multiplicar dos veces por N.",
        "No pasar mWb o µWb a Wb antes de reemplazar en la fórmula.",
        "Pensar que si el campo es intenso, la fem inducida es necesariamente grande: lo que importa es la RAPIDEZ del cambio (Δt pequeño), no la magnitud del campo en sí.",
        "En autoinducción, confundir L (inductancia, propiedad del componente) con e (fem inducida, resultado del cálculo): son magnitudes distintas con unidades distintas (H vs V)."
      ],
      comoPensar: [
        "Primero identificá qué está cambiando: ¿el campo B, el área A, el ángulo θ, o la corriente i de la propia bobina? Eso te dice si conviene usar e=-N·ΔΦ/Δt o e=-L·Δi/Δt.",
        "Calculá siempre la variación (resta final menos inicial) antes de dividir por el tiempo: es un paso que muchos se saltean.",
        "Preguntate: ¿tiene sentido físico el resultado? Fem inducidas típicas de laboratorio están en el orden de mV a decenas de V, no en kV.",
        "Si te preguntan por el SENTIDO de la corriente inducida (no solo el módulo de la fem), aplicá la ley de Lenz: la corriente inducida se opone a la variación de flujo que la generó."
      ],
      video: {
        titulo: "Ley de Faraday y ley de Lenz. Inducción electromagnética",
        canal: "(canal educativo de física, en español)",
        url: "https://www.youtube.com/watch?v=vxuF4w1Ob4M",
        ayuda: "Desarrolla la ley de Faraday y la ley de Lenz con la definición formal y el signo negativo, reforzando la idea de oposición al cambio de flujo."
      },
      ejercicios: [
        {
          id: "e_t1s4_1", nivel: 1,
          enunciado: "El flujo magnético a través de una espira (N=1) varía de 0,01 Wb a 0,04 Wb en 2 segundos. Calcular el módulo de la fem inducida.",
          datos: ["N = 1", "Φ₁ = 0,01 Wb", "Φ₂ = 0,04 Wb", "Δt = 2 s"],
          pide: "|e|",
          pistas: ["Calculá primero ΔΦ = Φ₂-Φ₁.", "Dividí ΔΦ por Δt.", "Como N=1, e = ΔΦ/Δt directamente (en módulo)."],
          resolucion: ["ΔΦ = 0,04 - 0,01 = 0,03 Wb", "|e| = N·ΔΦ/Δt = 1 × 0,03/2 = 0,015 V"],
          resultado: "|e| = 0,015 V = 15 mV",
          explicacion: "Con una sola espira (N=1), la fórmula se reduce al cociente directo entre la variación de flujo y el tiempo."
        },
        {
          id: "e_t1s4_2", nivel: 2,
          enunciado: "Una bobina de 120 espiras experimenta una variación de flujo de 2 mWb en 0,05 s. Calcular la fem inducida.",
          datos: ["N = 120", "ΔΦ = 2×10⁻³ Wb", "Δt = 0,05 s"],
          pide: "|e|",
          pistas: ["Acá ya te dan directamente ΔΦ, no hace falta restar.", "Aplicá e = N·ΔΦ/Δt.", "Prestá atención a las unidades: mWb a Wb."],
          resolucion: ["|e| = N·ΔΦ/Δt = 120 × (2×10⁻³/0,05) = 120 × 0,04 = 4,8 V"],
          resultado: "|e| = 4,8 V",
          explicacion: "Bobinas con más espiras multiplican la fem inducida proporcionalmente, por eso los generadores usan devanados de muchas vueltas."
        },
        {
          id: "e_t1s4_3", nivel: 3,
          enunciado: "Una bobina de 0,6 H de inductancia tiene una corriente que crece linealmente de 1 A a 4 A en 0,15 s. Calcular la fem autoinducida y explicar en qué sentido actúa según la ley de Lenz.",
          datos: ["L = 0,6 H", "i₁ = 1 A", "i₂ = 4 A", "Δt = 0,15 s"],
          pide: "|e| y sentido según ley de Lenz",
          pistas: [
            "Calculá primero Δi = i₂-i₁.",
            "Aplicá e = L·Δi/Δt para obtener el módulo.",
            "Para el sentido: como la corriente está AUMENTANDO, la fem autoinducida se opone a ese aumento (actúa 'frenando' el crecimiento de la corriente)."
          ],
          resolucion: [
            "Δi = 4 - 1 = 3 A",
            "|e| = L·Δi/Δt = 0,6 × 3/0,15 = 0,6 × 20 = 12 V",
            "Según Lenz, la fem autoinducida se opone al aumento de corriente: por eso una bobina se comporta como si 'resistiera' los cambios bruscos de corriente."
          ],
          resultado: "|e| = 12 V; la fem se opone al aumento de la corriente (efecto de oposición al cambio)",
          explicacion: "Esta es la razón física por la que las bobinas 'retrasan' los cambios de corriente en un circuito, un comportamiento clave en fuentes conmutadas y en la protección contra picos de tensión al desconectar cargas inductivas."
        },
        {
          id: "e_t1s4_4", nivel: 4,
          enunciado: "Una bobina de 400 espiras, sección 25 cm² y núcleo de aire, está sometida a un campo magnético que varía senoidalmente según B(t) de forma que el flujo por espira pasa de un mínimo de 0 Wb a un máximo de 6×10⁻⁴ Wb en un cuarto de período. Si la frecuencia de variación es 50 Hz, estimar la fem media inducida durante ese cuarto de período. Además, si la misma bobina tiene una inductancia de 0,25 H y en ese mismo intervalo su corriente varía de 0 a 2 A, verificar si la fem autoinducida (usando L) da un valor del mismo orden.",
          datos: ["N = 400", "ΔΦ (por espira) = 6×10⁻⁴ Wb (de 0 al máximo)", "f = 50 Hz → T = 1/50 = 0,02 s → un cuarto de período: Δt = T/4 = 0,005 s", "L = 0,25 H", "Δi = 2 A (de 0 a 2 A) en el mismo Δt = 0,005 s"],
          pide: "La fem media por ley de Faraday y la fem por autoinducción; comparar ambos resultados.",
          pistas: [
            "Primero calculá el período T=1/f, y luego el cuarto de período que te da el Δt a usar en ambas fórmulas.",
            "Aplicá e = N·ΔΦ/Δt con los datos de flujo para la primera estimación.",
            "Aplicá por separado e = L·Δi/Δt con los datos de inductancia y corriente, y compará el orden de magnitud de ambos resultados: no tienen por qué coincidir exactamente porque describen dos formas distintas de estimar la fem, pero deberían ser del mismo orden si describen la misma bobina."
          ],
          resolucion: [
            "T = 1/f = 1/50 = 0,02 s → Δt = T/4 = 0,005 s",
            "Vía Faraday: |e| = N·ΔΦ/Δt = 400 × (6×10⁻⁴/0,005) = 400 × 0,12 = 48 V",
            "Vía autoinducción: |e| = L·Δi/Δt = 0,25 × (2/0,005) = 0,25 × 400 = 100 V",
            "Ambos resultados son del mismo orden de magnitud (decenas de voltios), aunque no idénticos porque son dos aproximaciones distintas (una lineal sobre el flujo, otra lineal sobre la corriente) de una variación que en realidad es senoidal."
          ],
          resultado: "Vía Faraday: |e| ≈ 48 V. Vía autoinducción: |e| ≈ 100 V. Ambas del mismo orden de magnitud, consistentes con la misma bobina.",
          explicacion: "Este ejercicio conecta el Tema 1 con el Tema 2 (corriente alterna): en un generador senoidal real, la fem exacta se calcula con derivadas (e = -N·dΦ/dt), y usar Δ/Δt como aproximación lineal sobre un cuarto de período da un valor razonablemente cercano al que se obtendría con cálculo diferencial, sirviendo como verificación de orden de magnitud."
        }
      ]
    }
  ]
};
