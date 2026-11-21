## 4
Marco de 4 dimensiones resaltando las **decisiones de arquitectura**, con el ejemplo de capas: Presentation (Closed), Business (Closed), Services (Open), Persistence (Closed), Database (Closed). Regla: "Solo las capas de negocio y de servicios pueden acceder a la capa de persistencia". Un componente de presentación no puede saltarse la capa de negocio (X roja) para llegar al Shared Component.

## 13
**Formato de un ADR:**
- **TITLE:** descripción corta que enuncia la decisión.
- **STATUS:** Proposed, Accepted, Superseded.
- **CONTEXT:** ¿qué me obliga a tomar esta decisión?
- **DECISION:** la decisión y su justificación.
- **CONSEQUENCES:** ¿cuál es el impacto de esta decisión?
- **COMPLIANCE:** ¿cómo aseguraré el cumplimiento de esta decisión?
- **NOTES:** metadatos de la decisión (autor, etc.).

## 23
Diagrama de capas (Presentation Closed, Business Closed, **Services Open**, Persistence Closed, Database Closed) donde dos componentes de la capa de negocio usan un componente compartido ubicado en la capa de servicios (encerrados en un círculo). Ilustra la decisión: los objetos compartidos que usan los objetos de negocio residen en la capa de servicios compartidos.

## 26
**Estructura de carpetas para almacenar ADRs:** `architecture decisions/` → `application/` (con subcarpetas `common/`, `atp/`, `pstd/` por aplicación), `integration/` y `enterprise/`.

## 28
**Proceso de adopción de ADR (AWS):** se identifica una decisión de arquitectura → se identifica al dueño del borrador → el dueño crea el ADR en estado **Proposed** → el dueño organiza una reunión de equipo para revisarlo → ¿aceptado por el equipo? Sí → ADR en estado **Accepted** (fin). No → ¿rechazado? Sí → el dueño actualiza el ADR con la razón del rechazo → estado **Rejected** (fin). Ni aceptado ni rechazado → el equipo identifica puntos de acción para mejorarlo → el dueño asigna personas a los puntos de acción → las personas los implementan → nueva reunión de revisión.

## 33
**Caso de estudio "Going, Going, Gone" (sistema de subastas):** Bid Capture Service (recibe los bids), Bid Streamer Service (emite el ganador/stream de bids) y Bid Tracker Service (guarda los bids en una BD) se comunican mediante **mensajería pub/sub** entre los servicios de pujas.

## 34
**ADR 76. Asynchronous Pub/Sub Messaging Between Bidding Services.**
- **STATUS:** Accepted.
- **CONTEXT:** el Bid Capture Service, al recibir un bid de un postor en línea o de uno presencial vía el subastador, debe reenviarlo al Bid Streamer Service y al Bidder Tracker Service. Podría hacerse con mensajería asíncrona punto a punto (p2p), mensajería asíncrona publish-subscribe (pub/sub), o REST a través de la Online Auction API Layer.

## 35
**ADR 76 — DECISION:** se usará mensajería asíncrona pub/sub entre Bid Capture, Bid Streamer y Bidder Tracker. Justificación: el Bid Capture Service no necesita información de vuelta de los otros dos; el Bid Streamer debe recibir los bids en el orden exacto en que fueron aceptados, y la mensajería con colas garantiza ese orden automáticamente; pub/sub asíncrono aumenta el desempeño del proceso de pujas y permite extensibilidad de la información de pujas.

## 36
**ADR 76 — CONSEQUENCES:** se requerirá clustering y alta disponibilidad de las colas de mensajes; los eventos internos de pujas se saltarán los controles de seguridad de la capa API. *UPDATE:* en la reunión del ARB del 14 de abril de 2020 se decidió que era un trade-off aceptable y que no se necesitaban controles adicionales para eventos entre estos servicios.
**COMPLIANCE:** revisiones manuales periódicas de código y diseño para asegurar que se usa pub/sub asíncrono entre los tres servicios.
**NOTES:** Autor: Subashini Nadella; aprobado por los miembros del ARB el 14 de abril de 2020; última actualización 15 de abril de 2020.
