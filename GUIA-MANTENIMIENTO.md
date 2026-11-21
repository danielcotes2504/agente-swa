# Guía de mantenimiento del agente SWA

Cómo mantener el agente al día cuando hay material nuevo. Todo se hace abriendo Claude Code **dentro de esta carpeta**:

```bash
cd ~/Documents/study/puj/swa/agente-swa
claude
```

## Estructura

```
swa/
├── course-project/             ← enunciado y caso del proyecto final (lo lee /asistente-de-arquitectura)
└── agente-swa/
    ├── resources/              ← DIAPOSITIVAS FUENTE (aquí pones los PDF; se descargan de Proton Drive)
    │   └── <NN-modulo>/<NN-mazo>.pdf
    ├── CLAUDE.md               ← rol de tutor y reglas (se carga solo)
    ├── GUIA-MANTENIMIENTO.md   ← este archivo
    ├── scripts/convertir.py    ← PDF → Markdown + imágenes
    ├── transcripciones/        ← descripciones de diagramas/tablas (hechas por IA, editables)
    ├── material/               ← GENERADO: no editar a mano
    ├── progreso/               ← progreso.md (estudio) y proyecto.md (proyecto final)
    ├── salidas/                ← parciales y CSV de Anki
    ├── kahoot/                 ← quiz en el navegador (index.html) + banco.json de preguntas
    └── .claude/skills/         ← /parcial /kahoot /flashcards /asistente-de-arquitectura /actualizar-material
```

Si clonas el agente en otro computador y `resources/` no está, descárgala desde Proton Drive (https://drive.proton.me/urls/YMW4MW2FJM#qtCVXY6mXIga, con contraseña; pasos en el `README.md`) y ponla dentro de `agente-swa/` con la misma estructura. Cuando agregues o cambies PDF, súbelos también a esa carpeta de Proton. Solo hace falta para reconvertir o agregar diapositivas: el agente funciona con lo que ya está en `material/`.

**Regla clave:** `material/` se regenera desde `resources/` + `transcripciones/`. Si quieres corregir algo de una diapositiva visual, edita `transcripciones/<mazo>.md` y vuelve a convertir; no edites `material/`.

## Caso 1: nuevas diapositivas (lo más común)

1. Copia el PDF a `resources/`, en la carpeta del módulo, respetando la numeración:
   - mazo nuevo de un módulo existente → `resources/3-tecnicas-de-arquitectura/5-<nombre>.pdf`
   - módulo nuevo → `resources/4-<nombre-modulo>/1-<nombre>.pdf`
   - nombres en minúscula, con guiones y sin espacios.
   - Si es PPTX, cópialo igual: el comando lo convierte a PDF.
2. En Claude Code ejecuta:
   ```
   /actualizar-material
   ```
   Convierte, transcribe los diagramas nuevos, actualiza el índice, el `CLAUDE.md` y el progreso.
3. Revisa el reporte final. Si quieres, abre `transcripciones/<mazo>.md` para validar las descripciones.

**Prompt alternativo** (si prefieres pedirlo con tus palabras):
> Agregué `resources/<modulo>/<archivo>.pdf`. Incorpóralo al agente siguiendo `GUIA-MANTENIMIENTO.md`: convierte, transcribe las diapositivas visuales con contenido, actualiza el índice, los módulos del CLAUDE.md y agrega el tema al progreso.

## Caso 2: el profesor actualizó un PDF que ya existía

1. Reemplaza el PDF en `resources/` con **el mismo nombre**.
2. Ejecuta `/actualizar-material`. El script detecta el cambio, regenera las imágenes y avisa si la numeración de las transcripciones pudo moverse.

**Prompt:**
> Reemplacé `resources/<modulo>/<archivo>.pdf` por una versión nueva. Actualízalo: regenera, revisa que las transcripciones existentes sigan apuntando a la diapositiva correcta y transcribe lo nuevo.

## Caso 3: material que no son diapositivas (lecturas, notas de clase, enunciado de parcial)

No va en `resources/` (el script solo procesa PDF de diapositivas). Créale su carpeta en el agente, por ejemplo `agente-swa/complementario/`.

**Prompt:**
> Agregué `<ruta>` con <descripción: notas de clase / lectura / temario del parcial>. Guárdalo como Markdown en `complementario/`, agrega en `CLAUDE.md` una sección "Material complementario" que explique cuándo usarlo, y si cambia lo que entra en el parcial, ajústalo en `/parcial`.

**Si te dan el temario del parcial:**
> Este es el temario del parcial <N>: <pega aquí>. Guárdalo en `complementario/temario-parcial-<N>.md` y ajusta `/parcial` para que por defecto pregunte solo de esos temas, con el peso que indique el temario.

## Caso 4: corregir una transcripción

**Prompt:**
> En `<mazo>` diapositiva <N> la transcripción está mal o incompleta: <qué falla>. Mira la imagen, corrige `transcripciones/<mazo>.md` y regenera.

## Caso 5: cambiar o crear un comando

Los comandos son archivos `SKILL.md` en `.claude/skills/<nombre>/`. Se pueden editar a mano o pedirlo:

> Cambia `/kahoot` para que <cambio>. Actualiza también la tabla de comandos del `CLAUDE.md` si hace falta.

> Crea un comando `/<nombre>` que <qué hace>, siguiendo el estilo de los skills existentes (lee el progreso, usa solo el material, cita diapositivas, actualiza el progreso al final) y agrégalo a la tabla de comandos del `CLAUDE.md`.

## Caso 6: el Kahoot

- **Jugar:** `/kahoot` (o `/kahoot 30 20`, `/kahoot 15 30 disponibilidad`). También puedes abrir `kahoot/index.html` directamente con doble clic; en la pantalla inicial eliges preguntas, segundos y temas.
- **Registrar el resultado:** al terminar, botón **"Copiar resultado para Claude"** y pégalo en Claude Code.
- **Más preguntas:** `/kahoot generar` (o `/kahoot generar seguridad 15`).
- **Corregir una pregunta:** edita `kahoot/banco.json` (o pídelo: *"La pregunta del Kahoot sobre <tema> está mal: <qué>. Corrígela en banco.json y regenera."*) y ejecuta `python3 scripts/kahoot_banco.py`.
- **Llevarlo a Kahoot real:** al final de una partida, botón **"Descargar CSV para Kahoot"**; pega las filas en la plantilla de importación de Kahoot.

## Caso 7: avances del proyecto final

Los archivos del proyecto viven en `../course-project/`. Cuando escribas o cambies una sección:

> /asistente-de-arquitectura revisar 3

Si agregas archivos nuevos al proyecto (diagramas, ADRs, documento final), menciónalos:

> Agregué los ADR en `../course-project/adr/`. /asistente-de-arquitectura revisar 6

## Reconvertir todo manualmente (sin Claude)

```bash
cd ~/Documents/study/puj/swa/agente-swa
python3 scripts/convertir.py
```
Requiere `poppler-utils` (`pdftotext`, `pdftoppm`, `pdfimages`, `pdfinfo`). Esto convierte, pero **no transcribe** los diagramas nuevos: para eso usa `/actualizar-material`.

## Respaldo

Lo valioso y difícil de regenerar es `transcripciones/` y `progreso/`. Si haces respaldo o git, incluye esas carpetas; `material/` se puede regenerar.
