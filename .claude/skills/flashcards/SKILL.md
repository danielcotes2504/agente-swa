---
name: flashcards
description: Repaso con flashcards de Arquitectura de Software, ya sea sesión interactiva con autoevaluación (priorizando temas débiles) o exportación a Anki (CSV). Usar cuando el usuario pida /flashcards, tarjetas o memorizar conceptos.
argument-hint: "[temas|todo|debiles] [número de tarjetas] [anki]"
---

# /flashcards — Tarjetas de repaso

Argumentos recibidos: `$ARGUMENTS`

## 1. Preparar
1. Lee `progreso/progreso.md`, en especial **Conceptos a reforzar**.
2. Argumentos (opcionales): **temas** (mazo, módulo, `todo` o `debiles`; por defecto prioriza los conceptos a reforzar y los temas 🟥/🟨), **número de tarjetas** (por defecto 15) y **`anki`** para exportar en lugar de repasar.
3. Lee los mazos de `material/` correspondientes.

## 2. Diseño de las tarjetas
- **Una idea por tarjeta.** Frente corto y preciso; reverso de 1–3 líneas, más la referencia `(mazo, diap. N)`.
- Tipos que funcionan bien para esta materia:
  - Definición ↔ término (táctica, patrón, ASR, ADR, MTTR…).
  - "Nombra las N…": las 6 partes de un escenario, las ramas del árbol de tácticas de X, los 7 pasos de ADD, los 4 niveles C4, las vistas 4+1, las secciones de un ADR.
  - Diferencias: falla (failure) vs defecto (fault) vs error, IDS vs IPS, SAST vs DAST, concurrencia vs paralelismo, blue/green vs canary vs rolling, RPO vs RTO.
  - Números del material: nueves y su downtime, umbrales de Web Vitals, RPO/RTO por estrategia de DR.
  - Clasificación: "¿a qué categoría de tácticas pertenece Heartbeat?" → Detect Faults.
- Nada que no esté en el material, salvo que se marque _Fuera del material_.

## 3. Sesión interactiva (por defecto)
- Muestra **solo el frente** y espera a que el usuario responda (o escriba "ver").
- Luego muestra el reverso y pide autoevaluación: **1** = no la sabía · **2** = dudé · **3** = fácil. Si escribió una respuesta, dile en una línea si es correcta antes de pedir la autoevaluación.
- Las tarjetas con 1 vuelven a aparecer al final de la sesión (repetición tipo Leitner); las de 2 una vez más si queda tiempo.
- Al terminar: resumen (fáciles / dudas / no sabía) y la lista de tarjetas por repasar.

## 4. Exportar a Anki (si pidió `anki`)
Genera `salidas/flashcards/AAAA-MM-DD-<temas>.csv` (UTF-8, separador `;`, sin encabezado) con columnas `frente;reverso;etiquetas`.
- Etiquetas: `swa` + módulo + mazo (p. ej. `swa modulo2 disponibilidad`).
- Escapa los `;` internos o envuelve el campo en comillas dobles. Usa `<br>` para saltos de línea dentro del reverso.
Indica cómo importarlo: Anki → Archivo → Importar → separador punto y coma, campo 3 = etiquetas, permitir HTML.

## 5. Guardar progreso
Si hubo sesión interactiva, actualiza `progreso/progreso.md`: fila en el historial (`flashcards`, temas, fáciles/dudas/no sabía), agrega a **Conceptos a reforzar** las tarjetas con 1 y quita las que salieron fáciles dos sesiones seguidas.
