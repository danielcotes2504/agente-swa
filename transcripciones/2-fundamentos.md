## 5
Cómic (Comic Agilé) "The Architect": el arquitecto trabaja aislado en lo alto de una torre de marfil, dibujando diagramas, lejos del equipo (personas diminutas en el suelo). Crítica al arquitecto desconectado de los equipos.

## 10
Diagrama **Agile vs Waterfall**. Waterfall: secuencia lineal Requirements → Design → Develop → Test → Deploy → Maintenance. Agile: Requirements entra a un ciclo iterativo Design → Develop → Test → Deploy → Review (repetido) y sale a Launch.

## 11
Diagrama **Traditional SDLC vs AI-Driven SDLC**. Tradicional (lineal): Planning → Design → Development → Testing → Deployment. Impulsado por IA (ciclo alrededor de "AI"): AI-powered planning → Intelligent design assistance → … → Continuous AI deployment → Predictive maintenance & optimization → Generative AI development.

## 12
Tres gráficas de **esfuerzo de diseño vs tiempo**:
- (a) **BDUF** (Big Design Up Front): un gran pico de diseño al inicio que luego cae casi a cero.
- (b) **Emergent**: esfuerzo de diseño pequeño y constante repartido en cada ciclo de desarrollo, sin diseño inicial.
- (c) **Iteration 0**: un pico moderado de diseño inicial seguido de esfuerzos que decrecen en los ciclos siguientes (enfoque intermedio).

## 13
**Continuous Architecture Manifesto** (principios):
1. Arquitecturar productos de largo plazo, no solo soluciones de proyecto.
2. La arquitectura es una actividad de equipo y un entendimiento compartido, no un documento que se pasa de un equipo a otro.
3. Arquitecturar el producto con visión holística (el sistema como un todo).
4. Tomar decisiones en el último momento responsable (retrasarlas hasta que sean absolutamente necesarias).
5. Probar (validar) la arquitectura implementándola, no validando documentos.
6. Empezar por las funcionalidades del cliente con mayor impacto arquitectónico (priorización guiada por riesgo).
7. Compartir la responsabilidad del producto final, incluyendo su operabilidad.

## 14
Ciclo DevOps alrededor de la aplicación: Plan → Develop → Deliver → Operate, con anillo interno Collaboration, Workflow, Security & Compliance, Continuous Improvement.

## 15
Diagrama del infinito DevOps: Dev (Plan → Code → Build → Test) → Release → Ops (Deploy → Operate → Monitor) → de vuelta a Plan.

## 16
**Arquitectura de datos moderna (AWS)**: Data Sources alimentan un ciclo con 1. Databases, 2. Data Lakes, 3. Analytics, 4. Machine Learning, todos alrededor de 5. Catalog / Governance; el resultado llega a People, Apps and Devices, que a su vez retroalimentan las fuentes de datos.

## 17
Diagrama TOGAF de **Enterprise Architecture**: cuatro dominios apilados — Business, Data, Application, Technology — sostenidos por dos pilares: Governance y Standards.

## 18
Póster LeanIX **Roles del Arquitecto** (foco tecnológico vs estratégico y competencias):
- **Business Architect (BA):** foco tecnológico bajo, estratégico máximo. Visión empresarial de negocio, procesos y capacidades; alinea objetivos estratégicos con productos y recursos; aplica principios arquitectónicos a soluciones de negocio. Casos: business capability map, modelado de procesos.
- **Enterprise Architect (EA):** tecnológico medio, estratégico alto. Domina frameworks de EA (TOGAF, Zachman); descubre brechas operativas; analiza con modelos de datos y diagramas; comunica el valor de nuevas estrategias TI. Casos: ciclo de vida de aplicaciones, mapa de interfaces.
- **Solution Architect (SA):** tecnológico y estratégico medios. Coordina actividades; traduce el concepto de diseño a operaciones TI; define la mejor solución para problemas existentes; asegura que riesgos técnicos sean considerados. Casos: planear transformaciones (migraciones a nube), comunicar cómo las aplicaciones soportan capacidades.
- **Technical Architect (TA):** tecnológico máximo, estratégico mínimo. Experticia profunda (Python, Java); recomendaciones ante amenazas; implementa procesos técnicos; entrega productos funcionales a tiempo. Casos: visión 360° en DevOps, exploración de soluciones de IA.
Integraciones entre BA↔EA, EA↔SA, SA↔TA.

## 19
**Vista tradicional arquitectura vs diseño**: el Arquitecto produce características de arquitectura, estilo y estructura de componentes; luego pasa (a través de un muro) al Desarrollador, que produce diseño de clases, interfaz de usuario y código fuente. Modelo de "lanzar por encima del muro" (unidireccional).

## 20
**Hacer que la arquitectura funcione a través de la colaboración**: arquitecto y desarrollador trabajan juntos en un mismo espacio (flechas bidireccionales), con Leadership y Mentoring; hay retroalimentación del código/diseño de vuelta a las decisiones arquitectónicas.

## 21
**Espectro arquitectura vs diseño** (A → D): a la izquierda "architecture" — trade-offs significativos, alto esfuerzo, estratégico; a la derecha "design" — trade-offs insignificantes, bajo esfuerzo, táctico. Las decisiones caen en un continuo, no en dos cajas separadas.

## 22
**Pirámide del conocimiento** (de arriba a abajo): Stuff you know (lo que sabes) → Stuff you know you don't know (lo que sabes que no sabes) → Stuff you don't know you don't know (lo que no sabes que no sabes, la base más grande).

## 23
Misma pirámide: la cima "Stuff you know" está marcada como **Stuff you must maintain** (lo que sabes debes mantenerlo para no perderlo).

## 24
Misma pirámide con medidas: **profundidad técnica** (technical depth) = altura de "lo que sabes"; **amplitud técnica** (technical breadth) = ancho que abarca "lo que sabes" + "lo que sabes que no sabes".

## 25
Pirámide del arquitecto: la amplitud técnica se ensancha y se mantienen solo algunas **áreas de especialización** (columnas de profundidad que bajan hacia "lo que sabes que no sabes"). Amplitud mejorada, profundidad reducida.

## 26
**Técnica de los 20 minutos**: dedicar 20 minutos diarios a aprender. Fuentes sugeridas: InfoQ (www.infoq.com), DZone Refcardz (https://dzone.com/refcardz), ThoughtWorks Technology Radar (https://www.thoughtworks.com/radar).

## 27
Ejemplo de trade-off en un sistema de subastas: un **Bid producer** envía cada "item bid" a tres consumidores: **Bid capture**, **Bid tracking** y **Bid analytics**. Frase: "There are no right or wrong answers in architecture — only trade-offs."

## 28
Dos alternativas para el mismo sistema de subastas:
- **Colas (queues)**: el productor envía el bid a tres colas separadas, una por consumidor (point-to-point).
- **Tópico (topic)**: el productor publica una vez en un tópico y los tres consumidores se suscriben (publish-subscribe).
Frase: "Programmers know the benefits of everything and the trade-offs of nothing. Architects need to understand both."

_Nota (no está en la diapositiva, viene del libro de Richards & Ford):_ el tópico es más extensible —agregar consumidores sin tocar el productor— pero las colas permiten seguridad/contratos y monitoreo/escalado independientes por consumidor.

## 29
**Entendimiento del negocio**: Business Requirements en el centro, conectado a Problem Statement, Project Vision, Project Constraints (budget, schedule, resource), Business Objectives, Project Scope Statements (features), Business Process Analysis, Stakeholder Analysis, IT Service Impact Analysis. A la derecha, ciclo continuo: Stakeholder Requirements Definition → Requirements Analysis → Architecture Design.

## 31
Tabla **POC vs Prototype vs Pilot vs MVP**:

| | POC | Prototype | Pilot | MVP |
|---|---|---|---|---|
| Etapa | Ideación / factibilidad | Diseño e ingeniería | Despliegue y pruebas | Validación y desarrollo |
| Objetivo | Demostrar factibilidad de la idea | Visualizar la idea de producto | Probar si funciona en contexto real | El producto se adapta al feedback del cliente |
| Tiempo est. | Días a semanas | Varias semanas | Pocas semanas a un par de meses | Varios meses |
| Audiencia | Equipo de desarrollo e investigación | Desarrolladores y stakeholders | Usuarios finales, tomadores de decisión, patrocinadores | Usuarios finales |
| Propósito | Analizar el potencial determinando factibilidad | Atraer inversionistas con representación visual | Primer producto real para usuarios finales | Encontrar product-market fit con feedback real |

## 32
Bibliografía: Richards & Ford, *Fundamentals of Software Architecture* 2ª ed. (2025); Bass, Clements & Kazman, *Software Architecture in Practice* 4ª ed. (2022).
