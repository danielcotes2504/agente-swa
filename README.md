# agente-swa

Agente de estudio para la materia **Arquitectura de Software** (Especialización/Maestría en Ingeniería de Software, PUJ — II semestre 2026), construido sobre [Claude Code](https://claude.com/claude-code).

Convierte las diapositivas del curso a un formato que Claude puede leer (texto + imágenes + transcripción de diagramas y tablas) y define un tutor con comandos para practicar. También sirve como **fuente de contenido** para otros repos (p. ej. el del proyecto final), que leen `material/` y `salidas/guias/`.

> **Aviso:** este repositorio es público temporalmente para compartirlo con los compañeros del curso. Contiene material del curso (texto e imágenes de las diapositivas del profesor), así que **se volverá privado al finalizar el curso**. Si te sirve, haz tu propia copia antes de esa fecha.

## Uso

```bash
cd agente-swa
claude
```

El rol de tutor y las reglas se cargan solos desde `CLAUDE.md`.

| Comando | Para qué |
|---|---|
| `/parcial [temas] [n]` | Simulacro de parcial calificado sobre 5,0, con retroalimentación y diapositiva de referencia |
| `/kahoot [n] [segundos] [temas]` | Abre el quiz estilo Kahoot en el navegador |
| `/flashcards [temas] [n]` | Repaso con tarjetas (o exportación a Anki) |
| `/actualizar-material` | Incorpora diapositivas nuevas o modificadas |

En `temas` se puede usar `debiles` para priorizar lo que más cuesta según `progreso/progreso.md`.

## Kahoot

Abre `kahoot/index.html` con doble clic (no necesita servidor) o usa `/kahoot`. En la pantalla inicial se elige el número de preguntas (por defecto 30), los segundos por pregunta (por defecto 20) y los temas. También acepta parámetros por URL: `index.html?n=30&t=20&temas=4-disponibilidad,5-seguridad`.

Al terminar:
- **Copiar resultado para Claude** → pegarlo en Claude Code para actualizar el progreso.
- **Repetir las falladas**.
- **Descargar CSV para Kahoot** → para importarlo en kahoot.com.

Las preguntas están en `kahoot/banco.json`; `/kahoot generar` agrega más. Después de editarlo: `python3 scripts/kahoot_banco.py`.

## Estructura

```
agente-swa/
├── CLAUDE.md               rol de tutor y reglas
├── GUIA-MANTENIMIENTO.md   cómo agregar material nuevo (con prompts listos)
├── resources/              PDF originales del curso — NO está en git (ver abajo)
├── material/               generado: texto por diapositiva + imágenes
├── transcripciones/        descripción de diagramas y tablas (editable)
├── kahoot/                 app del quiz + banco de preguntas
├── progreso/               plantilla del progreso (copia progreso.plantilla.md a progreso.md; no se versiona)
├── salidas/                parciales y CSV de Anki exportados
├── scripts/                convertir.py y kahoot_banco.py
└── .claude/skills/         los comandos
```

## Diapositivas originales (`resources/`)

Los PDF no se versionan. Están en una carpeta compartida de **Proton Drive** protegida con contraseña (pídela al dueño del repo):

**https://drive.proton.me/urls/YMW4MW2FJM#qtCVXY6mXIga**

Pasos al clonar en otro equipo:
1. Abre el enlace en el navegador, ingresa la contraseña y descarga la carpeta.
2. Descomprímela y déjala como `agente-swa/resources/`, con esta estructura:
   ```
   resources/
   ├── 1-fundamentos/1-fundamentos.pdf, 2-fundamentos.pdf
   ├── 2-atributos-de-calidad/1-caracteristicas-de-arquitectura.pdf … 6-desplegabilidad.pdf
   └── 3-tecnicas-de-arquitectura/1-asr.pdf … 4-decisiones-de-arquitectura.pdf
   ```
   Si la descarga trae una carpeta intermedia (p. ej. `resources/resources/…`), sube un nivel su contenido.
3. Comprueba que todo cuadre: `python3 scripts/convertir.py`. No debe regenerar imágenes ni mostrar avisos ⚠, porque los PDF se comparan por contenido con `material/.fuentes.json`.

Para estudiar no hace falta: basta con lo que ya está en `material/`. Y para agregar material nuevo tampoco necesitas la carpeta completa (ver abajo). Si agregas o cambias PDF, súbelos también a la carpeta de Proton para que los demás los tengan.

## Cuando el profesor sube material nuevo

1. `git pull`.
2. Copia el PDF nuevo (o la versión actualizada de uno existente, con el mismo nombre) en `resources/<NN-modulo>/<NN-mazo>.pdf`. No necesitas tener los demás PDF.
3. En Claude Code: `/actualizar-material`. Convierte el PDF, transcribe sus diagramas y tablas, actualiza el índice, el `CLAUDE.md`, el progreso y agrega preguntas al Kahoot.
4. Commit + `git push`, y sube el PDF a la carpeta de Proton.

Sin Claude, `python3 scripts/convertir.py` hace solo la conversión (texto + imágenes), sin transcribir. Más casos (corregir una transcripción, material que no son diapositivas, temario del parcial…) en [`GUIA-MANTENIMIENTO.md`](GUIA-MANTENIMIENTO.md).

## Requisitos

- [Claude Code](https://claude.com/claude-code)
- Python 3 y `poppler-utils` (`pdftotext`, `pdftoppm`, `pdfimages`, `pdfinfo`) para convertir diapositivas

Para agregar o actualizar material, ver [`GUIA-MANTENIMIENTO.md`](GUIA-MANTENIMIENTO.md).
