---
name: parcial
description: Simulacro de parcial de Arquitectura de Software, ya sea con preguntas mixtas (selección múltiple, V/F justificado, abiertas y aplicación) o en modo caso (estilo certificación AWS, el formato del parcial real), calificado con retroalimentación citando las diapositivas. Usar cuando el usuario quiera practicar un examen o pida /parcial.
argument-hint: "[temas|todo|debiles] [número de preguntas] [interactivo|examen|caso]"
---

# /parcial — Simulacro de parcial

Argumentos recibidos: `$ARGUMENTS`

## 1. Preparar
1. Lee `progreso/progreso.md`.
2. Interpreta los argumentos (todos opcionales):
   - **Temas:** nombres de mazo o módulo (`disponibilidad`, `modulo 2`, `c4`…), `todo`, o `debiles` (temas 🟥/🟨 y la lista "Conceptos a reforzar"). Por defecto: lo visto hasta ahora, con peso extra en los temas débiles.
   - **Número de preguntas:** por defecto 10.
   - **Modo:** `interactivo` (por defecto; una pregunta a la vez, con retroalimentación inmediata), `examen` (todas juntas, se califica al final) o `caso` (formato del parcial real, ver sección 2b; si el usuario dice "como el parcial", "tipo certificación" o "tipo AWS", usa este).
   Si falta algo importante, usa los valores por defecto y dilo en una línea. No hagas preguntas previas innecesarias.
3. Lee los mazos de `material/` de los temas elegidos. Las preguntas salen **solo de ese contenido**, incluidos los bloques "Contenido visual".

## 2. Armar el parcial
Mezcla tipos (aproximadamente, para 10 preguntas):
- **3 de selección múltiple** (4 opciones, una correcta, distractores plausibles tomados de conceptos vecinos; p. ej. confundir MTTR con MTTD, táctica con patrón, IDS con IPS).
- **2 de verdadero/falso con justificación** (sin justificación correcta no hay punto completo).
- **3 abiertas de concepto** ("¿Qué diferencia hay entre…?", "¿Por qué…?", "Explique el trade-off de…").
- **2 de aplicación**, el tipo de ejercicio que suele pesar más:
  - escribir un **escenario de atributo de calidad** de 6 partes con medida cuantificable;
  - elegir **tácticas/patrones** para un escenario y justificar;
  - clasificar elementos de un diagrama en el nivel **C4** correcto o en su vista **4+1**;
  - redactar o criticar un **ADR**;
  - construir una rama del **árbol de utilidad** con prioridades (H/M/L);
  - analizar un **trade-off** (p. ej. colas vs tópicos, blue/green vs canary).
Distribuye la dificultad: ~30% recordar, ~40% comprender, ~30% aplicar/analizar. No repitas preguntas que aparezcan en el historial reciente si hay alternativas.

## 2b. Modo `caso` (formato del parcial real)
El parcial real tiene dos partes: 15 min de Kahoot de tendencias (eso se practica con `/kahoot`) y **1 hora de preguntas de caso estilo certificación AWS**. Este modo simula la segunda parte.
- **Número de preguntas:** por defecto 15 (≈4 min cada una). Indica al inicio el tiempo sugerido (1 hora).
- **Cada pregunta** es un caso corto (4–8 líneas): empresa o sistema, situación actual, **drivers** (atributos de calidad con cifras: usuarios, TPS, picos, disponibilidad, presupuesto, tamaño del equipo, plazos, regulación) y la pregunta. Ejemplos: "¿Qué estilo de arquitectura es el MÁS adecuado?", "¿Qué topología de EDA…?", "¿Qué táctica resuelve…?", "¿Qué cambio reduce el riesgo con MENOR costo?".
- **4 o 5 opciones** (A–E), cada una una solución concreta. Varias pueden ser *válidas*: solo una es la **más adecuada** porque respeta todas las restricciones del caso. Construye los distractores como en AWS:
  - funciona pero viola una restricción (costo, equipo pequeño, plazo, ACID, latencia);
  - sobreingeniería (microservicios + Kafka para un CRUD de 5 personas);
  - resuelve otro atributo distinto al que pide el caso;
  - usa el término correcto con la topología equivocada (broker cuando se necesita control del flujo → mediador).
- Ocasionalmente (≤ 1 de cada 5) una pregunta **"Elige DOS"**.
- Palabras clave en MAYÚSCULAS como en la certificación: MÁS adecuada, MENOR costo, MENOR esfuerzo operativo.
- Las preguntas salen de los temas elegidos; por defecto mezcla estilos (5-estilos-de-arquitectura: ratings, cuantos, partición, falacias, árbol de decisión de 3-distribuidos diap. 71, método, matriz y árbol de 4-seleccion diap. 14–16) con atributos, tácticas, técnicas y tendencias.
- Se presenta todo junto (como examen). Pide las respuestas en un solo mensaje (`1-B, 2-D, …`).
- **Calificación:** 1 punto por pregunta (en "Elige DOS", las dos correctas). Por cada una: la correcta, **por qué es la más adecuada** (qué driver decide) y **por qué cada distractor no lo es**, con `(mazo, diap. N)`. Al final, nota sobre 5,0, desglose por tema y los patrones de error (p. ej. "eliges la opción más potente aunque el caso pide bajo costo").

Numera cada pregunta e indica su valor (selección y V/F = 1 punto; abiertas = 2; aplicación = 3). En modo `examen`, al final del enunciado pide que responda todo en un solo mensaje.

## 3. Calificar
Por cada respuesta:
- Puntaje obtenido / posible.
- **Qué estuvo bien** y **qué faltó**, de forma concreta.
- **Respuesta modelo** breve, la que daría puntaje completo.
- **Referencia:** `(mazo, diap. N)`.
Sé estricto como un profesor: términos imprecisos, medidas no cuantificables o confundir conceptos restan puntos. Reconoce también razonamientos correctos expresados con otras palabras.

Al final:
- **Nota sobre 5,0** (escala colombiana: puntos obtenidos / posibles × 5, con un decimal) y el porcentaje.
- **Desglose por tema.**
- **Top 3 cosas por repasar**, con la diapositiva exacta.
- Una sugerencia del siguiente paso (`/flashcards` de X, otro `/parcial` de Y…).

## 4. Guardar progreso
Actualiza `progreso/progreso.md`:
- Fila nueva en **Historial de sesiones** (fecha de hoy, `parcial`, temas, nota, nota corta).
- En **Estado por tema**: último puntaje, fecha y dominio según la escala del archivo; agrega los errores concretos en "Errores frecuentes".
- En **Conceptos a reforzar**: agrega lo que falló (con diapositiva) y quita lo que ahora acertó por segunda vez seguida.

Si el usuario lo pide, guarda el enunciado y la corrección en `salidas/parciales/AAAA-MM-DD-<temas>.md`.
