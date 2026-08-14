// ============================================================
// REPASO RÁPIDO — preguntas cortas por tema (Temas 1-4)
// ============================================================
window.REPASO = {
  tema1: [
    { pregunta: "¿Qué es el flujo magnético y de qué depende?", respuesta: "Es la cantidad de campo magnético que atraviesa efectivamente una superficie. Depende del campo B, del área A, y del ángulo θ entre el campo y la normal a la superficie: Φ=B·A·cos(θ)." },
    { pregunta: "¿Qué es la reluctancia y cuál es su análogo eléctrico?", respuesta: "Es la oposición que presenta un circuito magnético al establecimiento del flujo. Es el equivalente magnético de la resistencia eléctrica: a mayor longitud o menor sección/permeabilidad, mayor reluctancia." },
    { pregunta: "¿Qué establece la ley de Faraday?", respuesta: "Que toda variación de flujo magnético en el tiempo, a través de un circuito, induce en él una fuerza electromotriz (fem), proporcional al número de espiras y a la rapidez de esa variación: e=-N·ΔΦ/Δt." },
    { pregunta: "¿Qué establece la ley de Lenz?", respuesta: "Que la fem (y la corriente) inducida siempre tiene un sentido tal que se opone a la causa que la produjo. Es una consecuencia de la conservación de la energía, y se representa con el signo negativo en la ley de Faraday." },
    { pregunta: "¿Qué es la fuerza magnetomotriz y cómo se calcula?", respuesta: "Es la 'causa' que impulsa al flujo a circular por un circuito magnético, generada por una bobina con corriente. Se calcula como fmm=N·I (espiras por corriente)." },
    { pregunta: "¿Qué diferencia hay entre inductancia (L) e inductancia mutua (M)?", respuesta: "La inductancia L es propiedad de UNA bobina (autoinducción, relaciona su propio flujo con su propia corriente). La inductancia mutua M vincula DOS bobinas distintas (el flujo que una induce en la otra)." },
    { pregunta: "¿En qué condición el flujo magnético a través de una superficie es nulo, aunque exista campo?", respuesta: "Cuando la superficie es paralela al campo magnético (o, equivalentemente, cuando la normal a la superficie es perpendicular al campo), es decir, θ=90°." },
    { pregunta: "¿Qué determina la dirección de la fuerza sobre una carga en movimiento dentro de un campo magnético?", respuesta: "La regla de la mano derecha (o de los tres dedos), ya que la fuerza es siempre perpendicular tanto a la velocidad de la carga como al campo magnético." }
  ],
  tema2: [
    { pregunta: "¿Qué es el período de una señal alterna?", respuesta: "Es el tiempo que tarda la señal en completar un ciclo completo, y se mide en segundos." },
    { pregunta: "¿Cómo se relacionan frecuencia y período?", respuesta: "Son magnitudes inversas: f=1/T. La frecuencia se mide en hertz (Hz) y el período en segundos." },
    { pregunta: "¿Qué diferencia existe entre valor máximo y valor pico a pico?", respuesta: "El valor máximo (o de pico) es el mayor valor instantáneo que alcanza la onda. El valor pico a pico es la diferencia entre el pico positivo y el negativo; para una onda senoidal simétrica, es el doble del valor máximo." },
    { pregunta: "¿Qué representa el valor eficaz de una corriente alterna?", respuesta: "Es el valor de corriente continua equivalente que produciría el mismo efecto térmico (misma potencia disipada) sobre una resistencia. Es el valor que indican los instrumentos de medición comunes." },
    { pregunta: "¿Cómo se relaciona el valor eficaz con el valor máximo en una senoidal pura?", respuesta: "Vef = Vmáx/√2 (aproximadamente Vmáx dividido 1,414)." },
    { pregunta: "¿Cuánto vale el valor medio de una senoidal pura en un ciclo completo?", respuesta: "Es cero, porque el semiciclo positivo cancela exactamente al negativo. El valor medio 'útil' (0,637·Vmáx) se calcula sobre medio ciclo." },
    { pregunta: "¿Qué es un fasor?", respuesta: "Es un número complejo (o vector) que representa el módulo (amplitud) y la fase de una señal senoidal, sin mostrar explícitamente su variación en el tiempo. Permite sumar y comparar señales de igual frecuencia con álgebra vectorial." },
    { pregunta: "¿Por qué se usa la corriente alterna en lugar de la continua para la distribución de energía eléctrica?", respuesta: "Porque su tensión se puede elevar o reducir fácilmente mediante transformadores, permitiendo transportar energía a largas distancias con bajas pérdidas y luego reducirla a valores seguros para uso doméstico." }
  ],
  tema3: [
    { pregunta: "¿Qué es la inducción mutua?", respuesta: "Es el fenómeno por el cual una bobina induce una fem en otra bobina cercana, debido a que comparten (parcial o totalmente) el flujo magnético que una de ellas genera al variar su corriente." },
    { pregunta: "¿Cuál es la relación de transformación de un transformador ideal?", respuesta: "a = N₁/N₂ = V₁/V₂ = I₂/I₁. Nota que la relación con las corrientes es inversa a la de espiras y tensiones." },
    { pregunta: "¿Qué diferencia hay entre un transformador elevador y uno reductor?", respuesta: "El elevador aumenta la tensión del secundario respecto al primario (N₂>N₁), disminuyendo la corriente proporcionalmente. El reductor hace lo contrario: baja la tensión (N₂<N₁) y sube la corriente." },
    { pregunta: "¿Cuáles son los dos tipos principales de pérdidas en un transformador real?", respuesta: "Pérdidas en el cobre (por efecto Joule en los devanados, dependen de la carga/corriente al cuadrado) y pérdidas en el hierro (por histéresis y corrientes parásitas en el núcleo, aproximadamente constantes)." },
    { pregunta: "¿Qué es la impedancia reflejada?", respuesta: "Es el valor de impedancia que 've' el circuito primario correspondiente a una impedancia de carga conectada en el secundario, igual a Z₁'=a²·Z₂ (multiplicada por el cuadrado de la relación de transformación)." },
    { pregunta: "¿Para qué sirve la regla de los puntos en circuitos acoplados?", respuesta: "Es una convención de dibujo que indica la polaridad relativa entre los devanados de un transformador: los terminales marcados con punto están siempre en fase entre sí, sin necesidad de dibujar el sentido físico del bobinado." },
    { pregunta: "¿Cómo se calcula el rendimiento de un transformador?", respuesta: "η = P₂/P₁ = P₂/(P₂+Pcu+Pfe), es decir, la potencia útil entregada dividida la potencia total absorbida (útil más pérdidas)." },
    { pregunta: "¿Por qué un transformador solo funciona con corriente alterna (o variable) y no con corriente continua constante?", respuesta: "Porque el fenómeno de inducción requiere que el flujo magnético varíe en el tiempo; con corriente continua constante, el flujo es constante y no se induce ninguna fem en el secundario." }
  ],
  tema4: [
    { pregunta: "¿Qué diferencia hay entre un elemento activo y uno pasivo?", respuesta: "El elemento activo puede entregar energía neta al circuito (fuentes). El elemento pasivo solo consume o almacena la energía que recibe, nunca la genera (resistores, capacitores, inductores)." },
    { pregunta: "¿Qué diferencia hay entre una fuente independiente y una dependiente?", respuesta: "La independiente tiene un valor fijo o que varía solo con el tiempo, sin depender de otras variables del circuito. La dependiente (o controlada) tiene un valor que depende de una tensión o corriente de otra parte del circuito." },
    { pregunta: "¿Cómo se calcula la resistencia equivalente de resistores en serie y en paralelo?", respuesta: "En serie, se suman directamente: Req=R₁+R₂+... En paralelo, se suman las inversas: 1/Req=1/R₁+1/R₂+..." },
    { pregunta: "¿Qué función cumple un capacitor en un circuito?", respuesta: "Almacena energía en forma de campo eléctrico, acumulando cargas de signo opuesto en sus placas. En corriente alterna, la corriente que circula por él se adelanta 90° respecto a la tensión." },
    { pregunta: "¿Qué función cumple una inductancia (bobina) en un circuito?", respuesta: "Almacena energía en forma de campo magnético, oponiéndose a los cambios bruscos de corriente (autoinducción). En corriente alterna, la corriente que circula por ella se atrasa 90° respecto a la tensión." },
    { pregunta: "¿Cómo se combinan capacitores en serie y en paralelo (a diferencia de los resistores)?", respuesta: "Al revés que los resistores: en paralelo se suman directamente (Ceq=C₁+C₂+...), y en serie se suman las inversas (1/Ceq=1/C₁+1/C₂+...)." },
    { pregunta: "¿Cómo se combinan inductores en serie y en paralelo?", respuesta: "Igual que los resistores: en serie se suman directamente (Leq=L₁+L₂+...), y en paralelo se suman las inversas (1/Leq=1/L₁+1/L₂+...)." },
    { pregunta: "¿Cuál es la relación entre tensión y corriente en un resistor puro?", respuesta: "Están siempre en fase (mismo ángulo, 0° de desfase): cuando una sube, la otra sube simultáneamente, sin retraso ni adelanto." }
  ]
};
