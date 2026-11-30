---
name: actualizar-material
description: Incorpora diapositivas nuevas o modificadas al agente de estudio: convierte los PDF, transcribe las diapositivas visuales nuevas, regenera el índice y actualiza CLAUDE.md y el progreso. Usar cuando el usuario diga que agregó o cambió diapositivas en resources/ o pida /actualizar-material.
argument-hint: "[mazo o módulo nuevo, opcional]"
---

# /actualizar-material — Incorporar contenido nuevo

Argumentos recibidos: `$ARGUMENTS`

Las diapositivas fuente están en `resources/<NN-modulo>/<NN-mazo>.pdf`. Sigue estos pasos en orden y reporta al final qué cambió.

## 1. Detectar qué es nuevo o cambió
- Lista `resources/*/*.pdf` y compáralo con `material/*/*.md`.
- **Nuevo:** PDF sin `.md`. **Modificado:** el script lo detecta solo comparando el hash del PDF con el guardado en `material/.fuentes.json` (no usa fechas, así que bajar los PDF de Drive no cuenta como cambio).
- Si el usuario indicó un mazo en los argumentos, enfócate en ese.
- Es normal que `resources/` tenga **solo** el PDF nuevo: el script conserva los mazos sin PDF local. No le pidas al usuario descargar la carpeta completa.
- Si hay archivos que no son PDF (PPTX, DOCX), conviértelos primero a PDF dentro de la misma carpeta con `soffice --headless --convert-to pdf --outdir <carpeta> <archivo>`, y avísale al usuario.

## 2. Convertir
```bash
python3 scripts/convertir.py
```
Regenera todos los `.md` y `material/INDICE.md`, y vuelve a renderizar las imágenes de los PDF nuevos o modificados. Es seguro ejecutarlo siempre: no toca `transcripciones/`.

Si imprime `⚠ <mazo>: el PDF cambió y ya tenía transcripciones`, la numeración pudo cambiar: revisa que cada `## N` de `transcripciones/<mazo>.md` siga correspondiendo a la diapositiva correcta (compara con las imágenes nuevas), corrige los números y transcribe lo que sea nuevo.

## 3. Transcribir las diapositivas visuales nuevas
Para cada mazo nuevo o modificado:
1. Lista las diapositivas `[VISUAL]` y su texto extraído. **Sáltate**: portada (diap. 1), portadillas de una palabra (TÁCTICAS, PATRONES, EXTRAS…), agenda, bibliografía y "gracias".
2. Abre la imagen `material/<modulo>/img/<mazo>/p-NN.png` de las demás. Las que tienen mucho texto extraído (>40 palabras) suelen traer una imagen decorativa: revísalas igual si el título sugiere un diagrama.
3. Escribe en `transcripciones/<mazo>.md` una sección `## N` por diapositiva con contenido, siguiendo el estilo de las existentes:
   - Diagramas → elementos y relaciones/flujo en texto.
   - Tablas → tabla Markdown.
   - Árboles (tácticas, jerarquías) → listas anidadas.
   - Imágenes decorativas o memes → una línea, o nada si no aportan.
   - Lo que agregues que no esté en la diapositiva va marcado como `_Nota (no está en la diapositiva):_`.
4. Ejecuta de nuevo `python3 scripts/convertir.py` y verifica que el índice muestre las transcripciones.

## 4. Actualizar el agente
- `CLAUDE.md` → sección **Módulos actuales**: agrega o ajusta el módulo y los temas.
- `progreso/progreso.md` y `progreso/progreso.plantilla.md` → agrega una fila ⬜ por mazo nuevo en **Estado por tema** (la plantilla es la que se publica).
- **Kahoot** → genera ~10 preguntas por mazo nuevo en `kahoot/banco.json` siguiendo el modo `generar` de `.claude/skills/kahoot/SKILL.md`, y ejecuta `python3 scripts/kahoot_banco.py`. Si un mazo **cambió**, revisa que las preguntas existentes de ese mazo sigan siendo correctas y que su `diap` siga apuntando bien.
- Si el módulo es nuevo, agrega su nombre en `NOMBRES_MODULO` de `kahoot/app.js` (si no, la app muestra el nombre de la carpeta).
- **No toques otros repos.** Si el material nuevo cubre una sección del proyecto final (p. ej. matriz de riesgos, ATAM, estilos), dile al usuario en el reporte que actualice la tabla "Sección → Material del curso" del skill `/asistente-de-arquitectura` en el repo del proyecto. Si renombraste un mazo o un módulo, avísale también: ese repo referencia las rutas de `material/`.

## 5. Reporte
Al final recuérdale: commit + `git push`, y subir el PDF a la carpeta de Proton Drive (enlace en el `README.md`).

Resume: mazos nuevos/modificados, número de diapositivas, cuántas visuales se transcribieron y cuáles se saltaron, y los archivos del agente que cambiaron. Sugiere un `/parcial` o `/flashcards` del tema nuevo.
