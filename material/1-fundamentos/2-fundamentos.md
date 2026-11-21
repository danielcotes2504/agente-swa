# 2-fundamentos

Fuente: `resources/1-fundamentos/2-fundamentos.pdf` · 33 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/2-fundamentos/p-01.png`

FUNDAMENTOS II


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/2-fundamentos/p-02.png`

ESPECIALIZACIÓN/MAESTRIA
EN INGENIERIA DE SOFTWARE
ARQUITECTURA DE SOFTWARE
FUNDAMENTOS II
II SEMESTRE – 2026
PROFESOR: EDUARD CORREA


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/2-fundamentos/p-03.png`

Agenda
1. Rol
2. Relación con otras áreas
3. Pensamiento arquitectónico


---

## Diapositiva 4

Objetivos de Aprendizaje
• Reconocer la relevancia del rol del Arquitecto(a) de Software en
las organizaciones.
• Identificar la relación que tiene la Arquitectura de Software con
otras áreas dentro de la organización.
• Entender cuáles son los elementos clave dentro del
Pensamiento Arquitectónico para la resolución de problemas.


---

## Diapositiva 5 [VISUAL]

> Imagen: `img/2-fundamentos/p-05.png`

Rol del Arquitecto

**Contenido visual (transcrito de la imagen):**

Cómic (Comic Agilé) "The Architect": el arquitecto trabaja aislado en lo alto de una torre de marfil, dibujando diagramas, lejos del equipo (personas diminutas en el suelo). Crítica al arquitecto desconectado de los equipos.


---

## Diapositiva 6

Rol del Arquitecto - Expectativas
• Tomar decisiones de arquitectura
Se espera que un arquitecto defina las decisiones de arquitectura y los
principios de diseño utilizados para guiar las decisiones tecnológicas dentro
del equipo, el departamento o en toda la empresa.
• Analizar continuamente la arquitectura
Se espera que un arquitecto analice continuamente la arquitectura y el
entorno tecnológico actual y luego recomiende soluciones para mejorar.


---

## Diapositiva 7

Rol del Arquitecto - Expectativas
• Mantenerse actualizado con las últimas tendencias
Se espera que un arquitecto se mantenga actualizado con la última
tecnología y tendencias de la industria.

• Velar por el cumplimiento de las decisiones
Se espera que un arquitecto asegure el cumplimiento de las decisiones de
arquitectura y los principios de diseño.


---

## Diapositiva 8

Rol del Arquitecto - Expectativas
• Diversa exposición y experiencia
Se espera que un arquitecto esté expuesto
diversas tecnologías, marcos, plataformas y entornos.

a

múltiples

• Tener conocimiento del dominio de negocio
Se espera que un arquitecto tenga un cierto nivel de experiencia en el
dominio empresarial.

y


---

## Diapositiva 9

Rol del Arquitecto - Expectativas
• Poseer habilidades interpersonales
Se espera que un arquitecto posea habilidades interpersonales
excepcionales, incluido el trabajo en equipo, la facilitación y el liderazgo.
• Entender y navegar la política
Se espera que un arquitecto comprenda el clima político de la empresa y
sea capaz de navegar la política.


---

## Diapositiva 10 [VISUAL]

> Imagen: `img/2-fundamentos/p-10.png`

Relación con otras áreas

Prácticas y Procesos de Ingeniería

**Contenido visual (transcrito de la imagen):**

Diagrama **Agile vs Waterfall**. Waterfall: secuencia lineal Requirements → Design → Develop → Test → Deploy → Maintenance. Agile: Requirements entra a un ciclo iterativo Design → Develop → Test → Deploy → Review (repetido) y sale a Launch.


---

## Diapositiva 11 [VISUAL]

> Imagen: `img/2-fundamentos/p-11.png`

Relación con otras áreas

Prácticas y Procesos de Ingeniería

**Contenido visual (transcrito de la imagen):**

Diagrama **Traditional SDLC vs AI-Driven SDLC**. Tradicional (lineal): Planning → Design → Development → Testing → Deployment. Impulsado por IA (ciclo alrededor de "AI"): AI-powered planning → Intelligent design assistance → … → Continuous AI deployment → Predictive maintenance & optimization → Generative AI development.


---

## Diapositiva 12 [VISUAL]

> Imagen: `img/2-fundamentos/p-12.png`

Relación con otras áreas

Prácticas y Procesos de Ingeniería

**Contenido visual (transcrito de la imagen):**

Tres gráficas de **esfuerzo de diseño vs tiempo**:
- (a) **BDUF** (Big Design Up Front): un gran pico de diseño al inicio que luego cae casi a cero.
- (b) **Emergent**: esfuerzo de diseño pequeño y constante repartido en cada ciclo de desarrollo, sin diseño inicial.
- (c) **Iteration 0**: un pico moderado de diseño inicial seguido de esfuerzos que decrecen en los ciclos siguientes (enfoque intermedio).


---

## Diapositiva 13 [VISUAL]

> Imagen: `img/2-fundamentos/p-13.png`

Relación con otras áreas
Prácticas y Procesos de Ingeniería

Fuente: Continuous Architecture

**Contenido visual (transcrito de la imagen):**

**Continuous Architecture Manifesto** (principios):
1. Arquitecturar productos de largo plazo, no solo soluciones de proyecto.
2. La arquitectura es una actividad de equipo y un entendimiento compartido, no un documento que se pasa de un equipo a otro.
3. Arquitecturar el producto con visión holística (el sistema como un todo).
4. Tomar decisiones en el último momento responsable (retrasarlas hasta que sean absolutamente necesarias).
5. Probar (validar) la arquitectura implementándola, no validando documentos.
6. Empezar por las funcionalidades del cliente con mayor impacto arquitectónico (priorización guiada por riesgo).
7. Compartir la responsabilidad del producto final, incluyendo su operabilidad.


---

## Diapositiva 14 [VISUAL]

> Imagen: `img/2-fundamentos/p-14.png`

Relación con otras áreas
Operaciones / DevOps

Fuente: Atlassian - What is DevOps?

•

Planear: En la fase de planeamiento, los equipos de DevOps
conciben, definen y describen las características y la
funcionalidad de las aplicaciones y los sistemas que van a crear.

•

Desarrollar: La fase de desarrollo incluye todos los aspectos de la
programación (escritura, pruebas, revisión e integración del
código por parte de los miembros del equipo) y la compilación de
ese código en artefactos de compilación que se pueden
implementar en varios entornos.

•

Entregar: La entrega es el proceso de implementar aplicaciones
en entornos de producción de un modo constante y confiable. La
fase de entrega incluye también la implementación y la
configuración de la infraestructura básica totalmente gobernada
que constituye esos entornos.

•

Operar: La fase de uso implica mantener y supervisar las
aplicaciones, así como solucionar los posibles problemas, en los
entornos de producción.

**Contenido visual (transcrito de la imagen):**

Ciclo DevOps alrededor de la aplicación: Plan → Develop → Deliver → Operate, con anillo interno Collaboration, Workflow, Security & Compliance, Continuous Improvement.


---

## Diapositiva 15 [VISUAL]

> Imagen: `img/2-fundamentos/p-15.png`

Relación con otras áreas
Operaciones / DevOps

Practicas:
• Integración y Entrega Continua
• Control de Versiones
• Desarrollo Ágil
• Microservicios
• Infraestructura como Código

• Monitoreo y Logging
• Comunicación and
Colaboración

**Contenido visual (transcrito de la imagen):**

Diagrama del infinito DevOps: Dev (Plan → Code → Build → Test) → Release → Ops (Deploy → Operate → Monitor) → de vuelta a Plan.


---

## Diapositiva 16 [VISUAL]

> Imagen: `img/2-fundamentos/p-16.png`

Relación con otras áreas
Datos

Fuente: Modern data architecture on AWS

**Contenido visual (transcrito de la imagen):**

**Arquitectura de datos moderna (AWS)**: Data Sources alimentan un ciclo con 1. Databases, 2. Data Lakes, 3. Analytics, 4. Machine Learning, todos alrededor de 5. Catalog / Governance; el resultado llega a People, Apps and Devices, que a su vez retroalimentan las fuentes de datos.


---

## Diapositiva 17 [VISUAL]

> Imagen: `img/2-fundamentos/p-17.png`

Relación con otras áreas
Arquitectura Empresarial
•

TOGAF, acrónimo de The Open Group
Architecture Framework, es un estándar
para diseñar e implementar arquitecturas para
sistemas informáticos muy grandes. Hoy, el
80% de las empresas Global 50 utilizan TOGAF.

•

El estándar TOGAF describe una arquitectura
empresarial.

•

La forma en que TOGAF logra su objetivo
previsto es dividir la arquitectura empresarial
en cuatro dominios arquitectónicos: Negocio,
de Aplicaciones, de Datos y Tecnológico.
Fuente: TOGAF and the history of enterprise architecture

**Contenido visual (transcrito de la imagen):**

Diagrama TOGAF de **Enterprise Architecture**: cuatro dominios apilados — Business, Data, Application, Technology — sostenidos por dos pilares: Governance y Standards.


---

## Diapositiva 18 [VISUAL]

> Imagen: `img/2-fundamentos/p-18.png`

Relación con otras áreas
Roles del Arquitecto

Fuente: LeanIX Poster – IT Architecture Roles

**Contenido visual (transcrito de la imagen):**

Póster LeanIX **Roles del Arquitecto** (foco tecnológico vs estratégico y competencias):
- **Business Architect (BA):** foco tecnológico bajo, estratégico máximo. Visión empresarial de negocio, procesos y capacidades; alinea objetivos estratégicos con productos y recursos; aplica principios arquitectónicos a soluciones de negocio. Casos: business capability map, modelado de procesos.
- **Enterprise Architect (EA):** tecnológico medio, estratégico alto. Domina frameworks de EA (TOGAF, Zachman); descubre brechas operativas; analiza con modelos de datos y diagramas; comunica el valor de nuevas estrategias TI. Casos: ciclo de vida de aplicaciones, mapa de interfaces.
- **Solution Architect (SA):** tecnológico y estratégico medios. Coordina actividades; traduce el concepto de diseño a operaciones TI; define la mejor solución para problemas existentes; asegura que riesgos técnicos sean considerados. Casos: planear transformaciones (migraciones a nube), comunicar cómo las aplicaciones soportan capacidades.
- **Technical Architect (TA):** tecnológico máximo, estratégico mínimo. Experticia profunda (Python, Java); recomendaciones ante amenazas; implementa procesos técnicos; entrega productos funcionales a tiempo. Casos: visión 360° en DevOps, exploración de soluciones de IA.
Integraciones entre BA↔EA, EA↔SA, SA↔TA.


---

## Diapositiva 19 [VISUAL]

> Imagen: `img/2-fundamentos/p-19.png`

Pensamiento Arquitectónico
Arquitectura vs Diseño

Vista tradicional de Arquitectura versus Diseño

**Contenido visual (transcrito de la imagen):**

**Vista tradicional arquitectura vs diseño**: el Arquitecto produce características de arquitectura, estilo y estructura de componentes; luego pasa (a través de un muro) al Desarrollador, que produce diseño de clases, interfaz de usuario y código fuente. Modelo de "lanzar por encima del muro" (unidireccional).


---

## Diapositiva 20 [VISUAL]

> Imagen: `img/2-fundamentos/p-20.png`

Pensamiento Arquitectónico
Arquitectura vs Diseño

Hacer que la arquitectura funcione a través de la colaboración

**Contenido visual (transcrito de la imagen):**

**Hacer que la arquitectura funcione a través de la colaboración**: arquitecto y desarrollador trabajan juntos en un mismo espacio (flechas bidireccionales), con Leadership y Mentoring; hay retroalimentación del código/diseño de vuelta a las decisiones arquitectónicas.


---

## Diapositiva 21 [VISUAL]

> Imagen: `img/2-fundamentos/p-21.png`

Pensamiento Arquitectónico
Arquitectura vs Diseño

**Contenido visual (transcrito de la imagen):**

**Espectro arquitectura vs diseño** (A → D): a la izquierda "architecture" — trade-offs significativos, alto esfuerzo, estratégico; a la derecha "design" — trade-offs insignificantes, bajo esfuerzo, táctico. Las decisiones caen en un continuo, no en dos cajas separadas.


---

## Diapositiva 22 [VISUAL]

> Imagen: `img/2-fundamentos/p-22.png`

Pensamiento Arquitectónico
Conocimiento Técnico

La pirámide que representa todo el conocimiento.

**Contenido visual (transcrito de la imagen):**

**Pirámide del conocimiento** (de arriba a abajo): Stuff you know (lo que sabes) → Stuff you know you don't know (lo que sabes que no sabes) → Stuff you don't know you don't know (lo que no sabes que no sabes, la base más grande).


---

## Diapositiva 23 [VISUAL]

> Imagen: `img/2-fundamentos/p-23.png`

Pensamiento Arquitectónico
Conocimiento Técnico

Los desarrolladores deben mantener la experiencia para retenerla

**Contenido visual (transcrito de la imagen):**

Misma pirámide: la cima "Stuff you know" está marcada como **Stuff you must maintain** (lo que sabes debes mantenerlo para no perderlo).


---

## Diapositiva 24 [VISUAL]

> Imagen: `img/2-fundamentos/p-24.png`

Pensamiento Arquitectónico
Conocimiento Técnico

Lo que alguien sabe es profundidad técnica y cuánto sabe
alguien es amplitud técnica

**Contenido visual (transcrito de la imagen):**

Misma pirámide con medidas: **profundidad técnica** (technical depth) = altura de "lo que sabes"; **amplitud técnica** (technical breadth) = ancho que abarca "lo que sabes" + "lo que sabes que no sabes".


---

## Diapositiva 25 [VISUAL]

> Imagen: `img/2-fundamentos/p-25.png`

Pensamiento Arquitectónico
Conocimiento Técnico

Amplitud mejorada y profundidad reducida para el rol de arquitecto

**Contenido visual (transcrito de la imagen):**

Pirámide del arquitecto: la amplitud técnica se ensancha y se mantienen solo algunas **áreas de especialización** (columnas de profundidad que bajan hacia "lo que sabes que no sabes"). Amplitud mejorada, profundidad reducida.


---

## Diapositiva 26 [VISUAL]

> Imagen: `img/2-fundamentos/p-26.png`

Pensamiento Arquitectónico
Conocimiento Técnico

La técnica de los 20 minutos

**Contenido visual (transcrito de la imagen):**

**Técnica de los 20 minutos**: dedicar 20 minutos diarios a aprender. Fuentes sugeridas: InfoQ (www.infoq.com), DZone Refcardz (https://dzone.com/refcardz), ThoughtWorks Technology Radar (https://www.thoughtworks.com/radar).


---

## Diapositiva 27 [VISUAL]

> Imagen: `img/2-fundamentos/p-27.png`

Pensamiento Arquitectónico
Analizando Trade-Offs

There are no right or wrong answers in architecture—only trade-offs.

Ejemplo de un trade-off en un sistema de subasta —colas o tópicos?

**Contenido visual (transcrito de la imagen):**

Ejemplo de trade-off en un sistema de subastas: un **Bid producer** envía cada "item bid" a tres consumidores: **Bid capture**, **Bid tracking** y **Bid analytics**. Frase: "There are no right or wrong answers in architecture — only trade-offs."


---

## Diapositiva 28 [VISUAL]

> Imagen: `img/2-fundamentos/p-28.png`

Pensamiento Arquitectónico
Analizando Trade-Offs

Programmers know the benefits of everything and the trade-offs of nothing. Architects
need to understand both.

Ejemplo de un trade-off en un sistema de subasta —colas o tópicos?

**Contenido visual (transcrito de la imagen):**

Dos alternativas para el mismo sistema de subastas:
- **Colas (queues)**: el productor envía el bid a tres colas separadas, una por consumidor (point-to-point).
- **Tópico (topic)**: el productor publica una vez en un tópico y los tres consumidores se suscriben (publish-subscribe).
Frase: "Programmers know the benefits of everything and the trade-offs of nothing. Architects need to understand both."

_Nota (no está en la diapositiva, viene del libro de Richards & Ford):_ el tópico es más extensible —agregar consumidores sin tocar el productor— pero las colas permiten seguridad/contratos y monitoreo/escalado independientes por consumidor.


---

## Diapositiva 29 [VISUAL]

> Imagen: `img/2-fundamentos/p-29.png`

Pensamiento Arquitectónico
Entendimiento del Negocio

**Contenido visual (transcrito de la imagen):**

**Entendimiento del negocio**: Business Requirements en el centro, conectado a Problem Statement, Project Vision, Project Constraints (budget, schedule, resource), Business Objectives, Project Scope Statements (features), Business Process Analysis, Stakeholder Analysis, IT Service Impact Analysis. A la derecha, ciclo continuo: Stakeholder Requirements Definition → Requirements Analysis → Architecture Design.


---

## Diapositiva 30 [VISUAL]

> Imagen: `img/2-fundamentos/p-30.png`

Pensamiento Arquitectónico

Balance entre Arquitectura y Codificación
Recomendaciones:
• Realizar pruebas de concepto frecuentemente.
• Abordar algunas de las historias de deuda técnica
o historias de arquitectura.
• Trabajar en correcciones de errores (Bug fixes)
• Automatizar tareas de desarrollo con la creación
de herramientas y analizadores de línea de
comandos simples.
• Hacer revisiones de código frecuentes


---

## Diapositiva 31 [VISUAL]

> Imagen: `img/2-fundamentos/p-31.png`

Pensamiento Arquitectónico

Balance entre Arquitectura y Codificación

Fuente: Proof of Concept (POC) Explained

**Contenido visual (transcrito de la imagen):**

Tabla **POC vs Prototype vs Pilot vs MVP**:

| | POC | Prototype | Pilot | MVP |
|---|---|---|---|---|
| Etapa | Ideación / factibilidad | Diseño e ingeniería | Despliegue y pruebas | Validación y desarrollo |
| Objetivo | Demostrar factibilidad de la idea | Visualizar la idea de producto | Probar si funciona en contexto real | El producto se adapta al feedback del cliente |
| Tiempo est. | Días a semanas | Varias semanas | Pocas semanas a un par de meses | Varios meses |
| Audiencia | Equipo de desarrollo e investigación | Desarrolladores y stakeholders | Usuarios finales, tomadores de decisión, patrocinadores | Usuarios finales |
| Propósito | Analizar el potencial determinando factibilidad | Atraer inversionistas con representación visual | Primer producto real para usuarios finales | Encontrar product-market fit con feedback real |


---

## Diapositiva 32 [VISUAL]

> Imagen: `img/2-fundamentos/p-32.png`

Bibliografía
Mark Richards, Neal Ford. Fundamentals of Software
Architecture: An Engineering Approach. 2nd Edition.
O'Reilly, 2025.

Len
Bass,
Paul
Clements,
Rick
Kazman.
Software Architecture in Practice. 4th Edition. SEI / AddisonWesley, 2022

**Contenido visual (transcrito de la imagen):**

Bibliografía: Richards & Ford, *Fundamentals of Software Architecture* 2ª ed. (2025); Bass, Clements & Kazman, *Software Architecture in Practice* 4ª ed. (2022).


---

## Diapositiva 33 [VISUAL]

> Imagen: `img/2-fundamentos/p-33.png`

¿Tienes alguna pregunta?
eduard.correa@javerianacali.edu.co
https://www.linkedin.com/in/3du4rd/
