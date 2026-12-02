---
name: kahoot
description: Kahoot de Arquitectura de Software en el navegador (app HTML/CSS/JS en kahoot/), con número de preguntas y segundos por pregunta configurables. Abre el juego, genera preguntas nuevas para el banco o registra los resultados en el progreso. Usar cuando el usuario pida /kahoot, un quiz tipo juego o pegue un "RESULTADO KAHOOT".
argument-hint: "[n preguntas] [segundos] [temas] | generar [temas] [n] | resultados <texto> | chat [temas] [n]"
---

# /kahoot — Quiz estilo Kahoot

Argumentos recibidos: `$ARGUMENTS`

La app vive en `kahoot/`:
- `index.html`, `style.css`, `app.js` — el juego. No se regeneran: solo se tocan para cambiar el juego en sí.
- `banco.json` — **fuente** de las preguntas (se edita).
- `banco.js` — generado por `python3 scripts/kahoot_banco.py` (valida y convierte). Nunca editarlo a mano.

Elige el modo según los argumentos:

## Modo 1 — Jugar (por defecto, o con números y temas)
Ejemplos: `/kahoot` · `/kahoot 30 20` · `/kahoot 15 30 disponibilidad seguridad`.
1. Ejecuta `python3 scripts/kahoot_banco.py`. Si falla, corrige `banco.json` antes de seguir.
2. Arma la URL con los parámetros que vengan (todos opcionales, la app recuerda la última configuración):
   - `n` = número de preguntas (el primer número; por defecto 30)
   - `t` = segundos por pregunta (el segundo número; 5–240, por defecto 20)
   - `temas` = nombres de mazo exactos separados por coma (`4-disponibilidad,5-seguridad`). Traduce lo que diga el usuario ("disponibilidad", "módulo 2", "C4" → `3-diagramacion`; "tendencias" o "módulo 4" → todos los mazos de `material/4-tendencias-de-arquitectura/`, que no llevan número: `actor-model,async-api,cell-based-architecture,…`; "estilos" o "módulo 5" → `1-fundamentos-de-estilos,2-monoliticos,3-distribuidos,4-seleccion`). Con `debiles`, usa los mazos 🟥/🟨 de `progreso/progreso.md`.
3. Ábrela: `xdg-open "file://$PWD/kahoot/index.html?n=30&t=20&temas=..."` (en segundo plano; no esperes a que se cierre).
4. Dile al usuario en 2–3 líneas: qué se abrió, que puede cambiar preguntas, segundos y temas en la pantalla inicial, y que al final use **"Copiar resultado para Claude"** y lo pegue aquí para registrar su progreso.
Si el banco tiene pocas preguntas de los temas pedidos (menos que `n`), avísale y ofrece `/kahoot generar`.

## Modo 2 — `generar [temas] [n]`
Agrega preguntas nuevas al banco (por defecto 10 por mazo pedido; si no indica temas, prioriza mazos con menos preguntas y los temas débiles).
1. Lee `kahoot/banco.json` para no repetir preguntas ni ángulos ya cubiertos.
2. Lee los mazos de `material/`. Las preguntas salen **solo del material** (incluidos los bloques "Contenido visual").
3. Cada pregunta:
   ```json
   {"mazo": "4-disponibilidad", "diap": 21, "pregunta": "…", "opciones": ["…","…","…","…"], "correcta": 2, "explicacion": "…"}
   ```
   - **Pregunta ≤ 120 caracteres; cada opción ≤ 75** (límites de Kahoot). 4 opciones (o 2 para verdadero/falso).
   - `correcta` = índice 0–3. Reparte la posición correcta de forma pareja.
   - Distractores plausibles, tomados de conceptos vecinos (MTTR vs MTTD, táctica vs patrón, IDS vs IPS, niveles C4, ramas de árboles de tácticas…). Nada obvio ni de chiste.
   - `explicacion`: 1 línea que enseñe algo (por qué es esa, o qué son las otras).
   - `diap`: el número exacto de la diapositiva, verificado en el `.md`.
4. Agrega las preguntas al final de `banco.json` y ejecuta `python3 scripts/kahoot_banco.py`. Corrige lo que marque como error.
5. Reporta cuántas se agregaron por mazo y el total del banco.

## Modo 3 — `resultados <texto>`
El usuario pega el bloque `RESULTADO KAHOOT …` que copia la app.
1. Actualiza `progreso/progreso.md`:
   - Fila en **Historial de sesiones**: fecha, `kahoot`, temas, aciertos/total (%), nota breve.
   - **Estado por tema**: último puntaje y fecha de cada mazo que aparezca en "Por tema"; ajusta el dominio según la escala del archivo.
   - **Conceptos a reforzar**: agrega cada pregunta fallada como concepto (con `mazo, diap. N`), sin duplicar; quita los que ya acertó dos veces seguidas.
2. Responde con un resumen corto: qué tema fue el más flojo, los 2–3 conceptos clave a repasar (explicados en una línea cada uno) y una sugerencia (`/flashcards debiles`, `/kahoot` de ese tema, etc.).

## Modo 4 — `chat [temas] [n]`
Juego en la terminal, sin navegador: una pregunta a la vez del banco (o generada del material), el usuario responde A–D, se muestra ✅/❌, la explicación con su diapositiva y el marcador (1000 por acierto + bono de racha de 100 por acierto consecutivo previo, máx +500). Al final, el resumen y la actualización del progreso como en el modo 3.
