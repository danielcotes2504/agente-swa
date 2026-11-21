# 4-decisiones-de-arquitectura

Fuente: `resources/3-tecnicas-de-arquitectura/4-decisiones-de-arquitectura.pdf` · 38 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/4-decisiones-de-arquitectura/p-01.png`

DECISIONES


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/4-decisiones-de-arquitectura/p-02.png`

ESPECIALIZACIÓN/MAESTRIA
EN INGENIERIA DE SOFTWARE
ARQUITECTURA DE SOFTWARE
TÉCNICAS: DECISIONES
II SEMESTRE – 2026
PROFESOR: EDUARD CORREA


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/4-decisiones-de-arquitectura/p-03.png`

Agenda
1. Introducción
2. Antipatrones
3. Registro de Decisiones
4. Ejemplo


---

## Diapositiva 4 [VISUAL]

> Imagen: `img/4-decisiones-de-arquitectura/p-04.png`

Técnicas de Arquitectura - Decisiones

**Contenido visual (transcrito de la imagen):**

Marco de 4 dimensiones resaltando las **decisiones de arquitectura**, con el ejemplo de capas: Presentation (Closed), Business (Closed), Services (Open), Persistence (Closed), Database (Closed). Regla: "Solo las capas de negocio y de servicios pueden acceder a la capa de persistencia". Un componente de presentación no puede saltarse la capa de negocio (X roja) para llegar al Shared Component.


---

## Diapositiva 5

Técnicas de Arquitectura - Decisiones
Introducción
Una de las principales expectativas de un arquitecto es tomar decisiones de
arquitectura. Las decisiones de arquitectura generalmente involucran la estructura
de la aplicación o el sistema, pero también pueden involucrar decisiones de
tecnología, particularmente cuando esas decisiones de tecnología afectan las
características de la arquitectura.
Una buena decisión de arquitectura es aquella que ayuda a guiar a los equipos de
desarrollo a tomar las decisiones técnicas correctas. Tomar decisiones de
arquitectura implica recopilar suficiente información relevante, justificar la decisión,
documentar la decisión y comunicar efectivamente esa decisión a las partes
interesadas correctas.


---

## Diapositiva 6

Técnicas de Arquitectura - Decisiones
Antipatrones
La toma de decisiones de arquitectura es un Arte. No en vano, surgen varios
antipatrones de arquitectura a la hora de tomar decisiones como arquitecto. El
programador Andrew Koenig define un antipatrón como algo que parece una buena
idea cuando comienzas, pero te lleva a problemas. Otra definición de antipatrón es
un proceso repetible que produce resultados negativos. Los tres principales
antipatrones de arquitectura son:
• Covering Your Assets
• Groundhog Day
• Email-Driven Architecture.

Tomar decisiones de arquitectura efectivas y precisas requiere que un arquitecto
supere estos tres antipatrones.


---

## Diapositiva 7

Técnicas de Arquitectura - Decisiones
Antipatrones - Covering Your Assets Anti-Pattern
Este antipatrón ocurre cuando un arquitecto evita o difiere la toma de una decisión
de arquitectura por temor a tomar la decisión equivocada.
Hay dos formas de superar este antipatrón:

1. La primera es esperar hasta el último momento responsable para tomar una
decisión arquitectónica importante. El último momento responsable significa
esperar hasta tener suficiente información para justificar y validar su decisión,
pero no esperar tanto como para retrasar a los equipos de desarrollo o caer en el
antipatrón de Parálisis del Análisis.
2. La segunda forma de evitar este antipatrón es colaborar continuamente con los
equipos de desarrollo para garantizar que la decisión que tomó se pueda
implementar como se esperaba


---

## Diapositiva 8

Técnicas de Arquitectura - Decisiones
Antipatrones - Groundhog Day Anti-Pattern
Una vez que un arquitecto supera el antipatrón Covering Your Assets y comienza a
tomar decisiones, surge un segundo antipatrón: el Día de la Marmota. El antipatrón
del Día de la Marmota ocurre cuando las personas no saben por qué se tomó una
decisión, por lo que se discute una y otra vez. El antipatrón del Día de la Marmota
recibe su nombre de la película Groundhog Day de Bill Murray, donde era el 2 de
febrero una y otra vez todos los días.
El antipatrón del Día de la Marmota ocurre porque una vez que un arquitecto toma
una decisión de arquitectura, no proporciona una justificación para la decisión (o
una justificación completa). Al justificar las decisiones de arquitectura, es importante
proporcionar justificaciones tanto técnicas como de negocio para su decisión


---

## Diapositiva 9

Técnicas de Arquitectura - Decisiones
Antipatrones - Groundhog Day Anti-Pattern
Proporcionar el valor de negocio al justificar las decisiones es de vital importancia
para cualquier decisión de arquitectura. También es una buena prueba de fuego
para determinar si la decisión de arquitectura debe tomarse en primer lugar. Si una
decisión de arquitectura en particular no proporciona ningún valor para negocio,
quizás no sea una buena decisión y deba reconsiderarse.

Cuatro de las justificaciones de negocio más comunes incluyen el costo, el tiempo de
comercialización, la satisfacción del usuario y el posicionamiento estratégico.
Justificar una decisión particular basada únicamente en el ahorro de costos podría
no ser la decisión correcta si las partes interesadas del negocio están menos
preocupadas por los costos y más preocupadas por el tiempo de comercialización.


---

## Diapositiva 10

Técnicas de Arquitectura - Decisiones
Antipatrones - Email-Driven Architecture Anti-Pattern
Una vez que un arquitecto toma decisiones y las justifica por completo, surge un
tercer antipatrón de arquitectura: la arquitectura orientada por correo. En
este antipatrón las personas pierden, olvidan o ni siquiera saben que se ha tomado
una decisión de arquitectura y, por lo tanto, no es posible implementar esa decisión.
Este antipatrón tiene que ver con la comunicación efectiva de sus decisiones de
arquitectura. El correo electrónico es una gran herramienta para la comunicación,
pero es un repositorio de documentos deficiente.
Hay muchas maneras de aumentar la eficacia de la comunicación de las decisiones
de arquitectura, evitando así el antipatrón de la arquitectura impulsada por correo
electrónico.


---

## Diapositiva 11

Técnicas de Arquitectura - Decisiones
Antipatrones - Email-Driven Architecture Anti-Pattern
La primera regla para comunicar decisiones de arquitectura es no incluir la decisión
de arquitectura en el cuerpo de un correo electrónico.
Un mejor enfoque es mencionar solo la naturaleza y el contexto de la decisión en el
cuerpo del correo electrónico y proporcionar un enlace al sistema de registro único
para la decisión de arquitectura real y los detalles correspondientes (ya sea un
enlace a una página wiki o un documento en un sistema de archivos).
La segunda regla para comunicar de manera efectiva las decisiones de arquitectura
es notificar solo a aquellas personas que realmente se preocupan por la decisión de
arquitectura.


---

## Diapositiva 12

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
Una de las formas más efectivas de documentar las decisiones de arquitectura es a
través de los registros de decisiones de arquitectura (ADR). Los ADR fueron
evangelizados por primera vez por Michael Nygard en una publicación de blog de
2011. Un ADR consiste en un archivo de texto corto (generalmente de una a dos
páginas) que describe una decisión de arquitectura específica.

Si bien los ADR se pueden escribir con texto sin formato, generalmente se escriben
en algún tipo de formato de documento de texto como AsciiDoc o Markdown.
Alternativamente, un ADR también se puede escribir utilizando una plantilla de
página wiki.


---

## Diapositiva 13 [VISUAL]

> Imagen: `img/4-decisiones-de-arquitectura/p-13.png`

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
La estructura básica de un ADR consta
de cinco secciones principales: Título,
Estado,
Contexto,
Decisión
y
Consecuencias.
Por
lo
general,
agregamos dos secciones adicionales
como parte de la estructura básica:
Cumplimiento y Notas.

**Contenido visual (transcrito de la imagen):**

**Formato de un ADR:**
- **TITLE:** descripción corta que enuncia la decisión.
- **STATUS:** Proposed, Accepted, Superseded.
- **CONTEXT:** ¿qué me obliga a tomar esta decisión?
- **DECISION:** la decisión y su justificación.
- **CONSEQUENCES:** ¿cuál es el impacto de esta decisión?
- **COMPLIANCE:** ¿cómo aseguraré el cumplimiento de esta decisión?
- **NOTES:** metadatos de la decisión (autor, etc.).


---

## Diapositiva 14

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Título
El título de una ADR suele estar numerado secuencialmente y contiene una frase
corta que describe las decisiones de arquitectura. Por ejemplo, la decisión de usar
mensajería asincrónica entre el Servicio de pedidos y el Servicio de pago podría
decir: “42. Uso de mensajería asíncrona entre los servicios de pedido y pago”. El
título debe ser lo suficientemente descriptivo para eliminar cualquier ambigüedad
sobre la naturaleza y el contexto de la decisión, pero al mismo tiempo debe ser
breve y conciso.


---

## Diapositiva 15

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Estado:
El estado de una ADR se puede marcar como Propuesto, Aceptado o Reemplazado. El
estado propuesto significa que la decisión debe ser aprobada por un tomador de
decisiones de alto nivel o algún tipo de organismo de gobierno arquitectónico (como
una junta de revisión de arquitectura). El estado aceptado significa que la decisión
ha sido aprobada y está lista para su implementación. Un estado de reemplazado
significa que la decisión ha sido modificada y reemplazada por otra ADR. El estado
reemplazado siempre asume que se aceptó el estado ADR anterior.


---

## Diapositiva 16

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Estado:
El estado Reemplazado es una forma poderosa de mantener un registro histórico de
qué decisiones se tomaron, por qué se tomaron en ese momento, cuál es la nueva
decisión y por qué se cambió. Por lo general, cuando se reemplaza una ADR, se
marca con la decisión que la reemplazó. De manera similar, la decisión que
reemplaza a otra ADR se marca con la ADR que reemplazó. Por ejemplo:
ADR 42. Use of Asynchronous Messaging Between Order and Payment Services
Status: Superseded by 68
ADR 68. Use of REST Between Order and Payment Services
Status: Accepted, supersedes 42


---

## Diapositiva 17

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Estado:
Otro aspecto importante de la sección Estado de un ADR es que obliga a un
arquitecto a tener las conversaciones necesarias con su jefe o arquitecto principal
sobre los criterios con los que puede aprobar una decisión de arquitectura por su
cuenta, o si debe ser aprobada a través de una autoridad superior: arquitecto de alto
nivel, una junta de revisión de arquitectura o algún otro organismo rector de la
arquitectura.


---

## Diapositiva 18

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Contexto:
El Contexto de un ADR especifica las fuerzas en juego. En otras palabras, “¿qué
situación me está obligando a tomar esta decisión?” Esta sección le permite al
arquitecto describir la situación o problema específico y explicar de manera concisa
las posibles alternativas. Si se requiere que un arquitecto documente el análisis de
cada alternativa en detalle, entonces se puede agregar una sección de Alternativas
adicional al ADR en lugar de agregar ese análisis a la sección de Contexto.

También proporciona una forma de documentar la arquitectura. Al describir el
contexto, el arquitecto también está describiendo la arquitectura. Esta es una forma
efectiva de documentar un área específica de la arquitectura de manera clara y
concisa.


---

## Diapositiva 19

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Decisión:
La sección Decisión del ADR contiene la decisión de la arquitectura, junto con una
justificación completa de la decisión. Michael Nygard presentó una excelente
manera de expresar una decisión de arquitectura mediante el uso de una voz de
mando afirmativa en lugar de una voz pasiva. Por ejemplo, la decisión de usar
mensajería asíncrona entre servicios sería "usaremos mensajería asíncrona entre
servicios". Esta es una forma mucho mejor de tomar una decisión en lugar de "Creo
que la mensajería asincrónica entre servicios sería la mejor opción". Observe que
aquí no está claro cuál es la decisión o incluso si se ha tomado una decisión; solo se
expresa la opinión del arquitecto.


---

## Diapositiva 20

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Decisión:
Quizás uno de los aspectos más poderosos de la sección de Decisión de ADR es que
le permite a un arquitecto poner más énfasis en el por qué que en el cómo.
Comprender por qué se tomó una decisión es mucho más importante que
comprender cómo funciona algo. La mayoría de los arquitectos y desarrolladores
pueden identificar cómo funcionan las cosas mirando los diagramas de contexto,
pero no por qué se tomó una decisión. Saber por qué se tomó una decisión y la
correspondiente justificación de la decisión ayuda a las personas a comprender
mejor el contexto del problema y evita posibles errores mediante la refactorización a
otra solución que podría generar problemas.


---

## Diapositiva 21

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Consecuencias:
La sección de Consecuencias de un ADR documenta el impacto general de una
decisión de arquitectura. Cada decisión de arquitectura que toma un arquitecto
tiene algún tipo de impacto, tanto bueno como malo. Tener que especificar el
impacto de una decisión de arquitectura obliga al arquitecto a pensar si esos
impactos superan los beneficios de la decisión. Otro buen uso de esta sección es
documentar el análisis de tradeoffs asociado con la decisión de arquitectura. Estas
compensaciones podrían basarse en los costos o compensaciones con respecto a
otras características de la arquitectura ("-ilidades").


---

## Diapositiva 22

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Cumplimiento:
La sección de Cumplimiento de un ADR no es una de las secciones estándar en un
ADR, pero es una que recomendamos agregar. La sección de Cumplimiento obliga al
arquitecto a pensar en cómo se medirá y regirá la decisión de la arquitectura desde
una perspectiva de cumplimiento. El arquitecto debe decidir si la verificación del
cumplimiento de esta decisión debe ser manual o si puede automatizarse mediante
una fitness function. Si se puede automatizar usando una función, el arquitecto
puede especificar en esta sección cómo se escribiría esa función y si se necesitan
otros cambios en el código base para medir el cumplimiento de esta decisión de
arquitectura.


---

## Diapositiva 23 [VISUAL]

> Imagen: `img/4-decisiones-de-arquitectura/p-23.png`

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)

Por ejemplo, considere la siguiente decisión de arquitectura dentro de una arquitectura
tradicional en capas de n niveles. Todos los objetos compartidos utilizados por los objetos de
negocio de la capa de negocio residirán en la capa de servicios compartidos para aislar y
contener la funcionalidad compartida.

**Contenido visual (transcrito de la imagen):**

Diagrama de capas (Presentation Closed, Business Closed, **Services Open**, Persistence Closed, Database Closed) donde dos componentes de la capa de negocio usan un componente compartido ubicado en la capa de servicios (encerrados en un círculo). Ilustra la decisión: los objetos compartidos que usan los objetos de negocio residen en la capa de servicios compartidos.


---

## Diapositiva 24

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Notas:
Otra sección que no forma parte de un ADR estándar pero que recomendamos
agregar es la sección Notas. Esta sección incluye varios metadatos sobre la ADR:
•
•
•
•
•
•
•

Autor original
Fecha de aprobación
Aprobado por
Fecha reemplazada
Última fecha de modificación
Modificado por
Ultima modificación


---

## Diapositiva 25

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Almacenamiento:
Una vez que un arquitecto crea un ADR, debe almacenarse en algún lugar.
Independientemente de dónde se almacenen los ADR, cada decisión de arquitectura
debe tener su propio archivo o página wiki. A algunos arquitectos les gusta
mantener los ADR en el repositorio de Git con el código fuente. Mantener las ADR
en un repositorio de Git también permite versionar y rastrear la ADR.
Adicionalmente se recomienda almacenar las ADR en un wiki (usando una plantilla
de wiki) o en un directorio compartido en un servidor de archivos al que se pueda
acceder fácilmente mediante un wiki u otro software de gestión de documentos.


---

## Diapositiva 26 [VISUAL]

> Imagen: `img/4-decisiones-de-arquitectura/p-26.png`

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Almacenamiento:

**Contenido visual (transcrito de la imagen):**

**Estructura de carpetas para almacenar ADRs:** `architecture decisions/` → `application/` (con subcarpetas `common/`, `atp/`, `pstd/` por aplicación), `integration/` y `enterprise/`.


---

## Diapositiva 27

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• ADR como Documentación:
Los Registros de Decisiones de Arquitectura se pueden utilizar como un medio eficaz
para documentar una arquitectura de software. La sección Contexto de un ADR
brinda una excelente oportunidad para describir el área específica del sistema que
requiere que se tome una decisión de arquitectura. Esta sección también brinda la
oportunidad de describir las alternativas. Quizás lo más importante es que la sección
Decisión describe las razones por las que se toma una decisión en particular, que es,
con mucho, la mejor forma de documentación de arquitectura. La sección
Consecuencias agrega la pieza final a la documentación de la arquitectura al
describir aspectos adicionales de una decisión en particular, como el análisis de
tradeoffs de elegir rendimiento sobre escalabilidad.


---

## Diapositiva 28 [VISUAL]

> Imagen: `img/4-decisiones-de-arquitectura/p-28.png`

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)

Proceso de Adopción de ADR por AWS:

**Contenido visual (transcrito de la imagen):**

**Proceso de adopción de ADR (AWS):** se identifica una decisión de arquitectura → se identifica al dueño del borrador → el dueño crea el ADR en estado **Proposed** → el dueño organiza una reunión de equipo para revisarlo → ¿aceptado por el equipo? Sí → ADR en estado **Accepted** (fin). No → ¿rechazado? Sí → el dueño actualiza el ADR con la razón del rechazo → estado **Rejected** (fin). Ni aceptado ni rechazado → el equipo identifica puntos de acción para mejorarlo → el dueño asigna personas a los puntos de acción → las personas los implementan → nueva reunión de revisión.


---

## Diapositiva 29

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Ejemplo – Caso de Estudio: Going, Going, Go
Description
An auction company wants to take its auctions online to a nationwide scale.
Customers choose the auction to participate in, wait until the auction begins, then
bid as if they are there in the room with the auctioneer.
Users
Scale up to hundreds of participants per auction, potentially up to thousands of
participants, and as many simultaneous auctions as possible.


---

## Diapositiva 30

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Ejemplo – Caso de Estudio: Going, Going, Go
Requirements
• Auctions must be as real-time as possible.
• Bidders register with a credit card; the system automatically charges the card if
the bidder wins.
• Participants must be tracked via a reputation index.
• Bidders can see a live video stream of the auction and all bids as they occur.
• Both online and live bids must be received in the order in which they are placed.


---

## Diapositiva 31

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Ejemplo – Caso de Estudio: Going, Going, Go
Additional context
• Auction company is expanding aggressively by merging with smaller competitors.
• Budget is not constrained. This is a strategic direction.
• Company just exited a lawsuit where it settled a suit alleging fraud.


---

## Diapositiva 32

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Ejemplo – Caso de Estudio: Going, Going, Go
El uso de microservicios basados en eventos, la división de las interfaces de usuario
del postor y el subastador, el uso del Protocolo de transporte en tiempo real (RTP)
para la captura de video, el uso de una sola capa API y el uso de publicación y -los
mensajes de suscripción son solo algunas de las docenas de decisiones de
arquitectura que se tomaron para este sistema de subastas. Toda decisión de
arquitectura que se tome en un sistema, por obvia que sea, debe documentarse y
justificarse.


---

## Diapositiva 33 [VISUAL]

> Imagen: `img/4-decisiones-de-arquitectura/p-33.png`

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Ejemplo – Caso de Estudio: Going, Going, Go

Gone auction system,
which is the use of publishand-subscribe (pub/sub)
messaging between the bid
capture, bid streamer, and
bid tracker services.

**Contenido visual (transcrito de la imagen):**

**Caso de estudio "Going, Going, Gone" (sistema de subastas):** Bid Capture Service (recibe los bids), Bid Streamer Service (emite el ganador/stream de bids) y Bid Tracker Service (guarda los bids en una BD) se comunican mediante **mensajería pub/sub** entre los servicios de pujas.


---

## Diapositiva 34 [VISUAL]

> Imagen: `img/4-decisiones-de-arquitectura/p-34.png`

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Ejemplo – Caso de Estudio: Going, Going, Go

**Contenido visual (transcrito de la imagen):**

**ADR 76. Asynchronous Pub/Sub Messaging Between Bidding Services.**
- **STATUS:** Accepted.
- **CONTEXT:** el Bid Capture Service, al recibir un bid de un postor en línea o de uno presencial vía el subastador, debe reenviarlo al Bid Streamer Service y al Bidder Tracker Service. Podría hacerse con mensajería asíncrona punto a punto (p2p), mensajería asíncrona publish-subscribe (pub/sub), o REST a través de la Online Auction API Layer.


---

## Diapositiva 35 [VISUAL]

> Imagen: `img/4-decisiones-de-arquitectura/p-35.png`

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Ejemplo – Caso de Estudio: Going, Going, Go

**Contenido visual (transcrito de la imagen):**

**ADR 76 — DECISION:** se usará mensajería asíncrona pub/sub entre Bid Capture, Bid Streamer y Bidder Tracker. Justificación: el Bid Capture Service no necesita información de vuelta de los otros dos; el Bid Streamer debe recibir los bids en el orden exacto en que fueron aceptados, y la mensajería con colas garantiza ese orden automáticamente; pub/sub asíncrono aumenta el desempeño del proceso de pujas y permite extensibilidad de la información de pujas.


---

## Diapositiva 36 [VISUAL]

> Imagen: `img/4-decisiones-de-arquitectura/p-36.png`

Técnicas de Arquitectura - Decisiones
Registros de Decisiones de Arquitectura (ADR)
• Ejemplo – Caso de Estudio: Going, Going, Go

**Contenido visual (transcrito de la imagen):**

**ADR 76 — CONSEQUENCES:** se requerirá clustering y alta disponibilidad de las colas de mensajes; los eventos internos de pujas se saltarán los controles de seguridad de la capa API. *UPDATE:* en la reunión del ARB del 14 de abril de 2020 se decidió que era un trade-off aceptable y que no se necesitaban controles adicionales para eventos entre estos servicios.
**COMPLIANCE:** revisiones manuales periódicas de código y diseño para asegurar que se usa pub/sub asíncrono entre los tres servicios.
**NOTES:** Autor: Subashini Nadella; aprobado por los miembros del ARB el 14 de abril de 2020; última actualización 15 de abril de 2020.


---

## Diapositiva 37 [VISUAL]

> Imagen: `img/4-decisiones-de-arquitectura/p-37.png`

Lecturas
• Documenting architecture decisions by Michael Nygard
• AWS – ADR Process
• ADR Tools
• My Agile Architecture Workflow Using ADRs


---

## Diapositiva 38 [VISUAL]

> Imagen: `img/4-decisiones-de-arquitectura/p-38.png`

¿Tienes alguna pregunta?
eduard.correa@javerianacali.edu.co
https://www.linkedin.com/in/3du4rd/
