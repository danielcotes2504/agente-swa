# 1-caracteristicas-de-arquitectura

Fuente: `resources/2-atributos-de-calidad/1-caracteristicas-de-arquitectura.pdf` · 32 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/1-caracteristicas-de-arquitectura/p-01.png`

CARACTERISTICAS DE
ARQUITECTURA


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/1-caracteristicas-de-arquitectura/p-02.png`

ESPECIALIZACIÓN/MAESTRIA
EN INGENIERIA DE SOFTWARE
ARQUITECTURA DE SOFTWARE

CARACTERISTICAS DE ARQUITECTURA
II SEMESTRE – 2026
PROFESOR: EDUARD CORREA


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/1-caracteristicas-de-arquitectura/p-03.png`

Agenda
1. ¿Qué son las Características de Arquitectura?

2. Clasificación de las Características
3. Identificación de Características


---

## Diapositiva 4 [VISUAL]

> Imagen: `img/1-caracteristicas-de-arquitectura/p-04.png`

Características de Arquitectura

**Contenido visual (transcrito de la imagen):**

Marco de 4 dimensiones (características, decisiones, estilo, componentes lógicos) resaltando las **características de arquitectura**: Availability, Reliability, Testability, Scalability, Security, Agility, Fault Tolerance, Elasticity, Recoverability, Performance, Deployability, Learnability.


---

## Diapositiva 5 [VISUAL]

> Imagen: `img/1-caracteristicas-de-arquitectura/p-05.png`

Características de Arquitectura
Muchas organizaciones describen
estas características del software con
una variedad de términos, incluidos
requisitos no funcionales y atributos
de calidad.
Una característica de
cumple tres criterios:

arquitectura

• Especifica una consideración
diseño sin dominio

de

• Influye en algún aspecto estructural
del diseño.
• Es crítico o importante para el éxito
de la aplicación.

**Contenido visual (transcrito de la imagen):**

Triángulo de los **tres criterios de una característica de arquitectura** (bajo la barra "Design"): lado izquierdo **Explicit** — "Specifies a non-domain design consideration"; lado derecho **Implicit** — "Influences some structural aspect of the design"; base — "Critical or important to application success".


---

## Diapositiva 6

Características de Arquitectura
Operacionales
Availability

How long the system will need to be available (if 24/7, steps need to be
in place to allow the system to be up and running quickly in case of any
failure).

Continuity

Disaster recovery capability.

Performance

Includes stress testing, peak analysis, analysis of the frequency of
functions used, capacity required, and response times.

Recoverability

Business continuity requirements (e.g., in case of a disaster, how quickly
is the system required to be on-line again?). This will affect the backup
strategy and requirements for duplicated hardware.

Reliability/safety

Assess if the system needs to be fail-safe, or if it is mission critical in a
way that affects lives. If it fails, will it cost the company large sums of
money?


---

## Diapositiva 7

Características de Arquitectura
Operacionales
Robustness

Ability to handle error and boundary conditions while running if the
internet connection goes down or if there’s a power outage or
hardware failure.

Scalability

Ability for the system to perform and operate as the number of users
or requests increases.

Las características de arquitectura operacionales se superponen en gran medida con las
operaciones y las preocupaciones de DevOps, formando la intersección de esas preocupaciones
en muchos proyectos de software.


---

## Diapositiva 8

Características de Arquitectura
Estructurales
Configurability

Ability for the end users to easily change aspects of the software’s
configuration (through usable interfaces).

Extensibility

How important it is to plug new pieces of functionality in.

Installability

Ease of system installation on all necessary platforms.

Reuse

Ability to leverage common components across multiple products.

Localization

Support for multiple languages on entry/query screens in data fields; on
reports, multibyte character requirements and units of measure or
currencies.

Maintainability

How easy it is to apply changes and enhance the system?


---

## Diapositiva 9

Características de Arquitectura
Estructurales
Portability

Does the system need to run on more than one platform? (For
example, does the frontend need to run against Oracle as well as SAP
DB?

Upgradeability

Ability to easily/quickly upgrade from a previous version of this
application/solution to a newer version on servers and clients.


---

## Diapositiva 10

Características de Arquitectura
Cloud
On-demand scalability

The cloud provider’s ability to scale up resources dynamically based
on demand.

On-demand elasticity

The cloud provider’s flexibility as resource demands spike; similar to
scalability.

Zone-based availability The cloud provider’s ability to separate resources by computing
zones to make for more resilient systems.

Region-based privacy
and security

The cloud provider’s legal ability to store data from various countries
and regions. Many countries have laws governing where their
citizens’ data may reside (and often restricting it from storage
outside their region).


---

## Diapositiva 11

Características de Arquitectura
Transversales (Cross-Cutting)
Accessibility

Access to all your users, including those with disabilities like
colorblindness or hearing loss

Archivability

Will the data need to be archived or deleted after a period of time?
(For example, customer accounts are to be deleted after three
months or marked as obsolete and archived to a secondary database
for future access.)

Authentication

Security requirements to ensure users are who they say they are.

Authorization

Security requirements to ensure users can access only certain
functions within the application (by use case, subsystem, webpage,
business rule, field level, etc.).

Legal

What legislative constraints is the system operating in (data
protection, Sarbanes Oxley, GDPR, etc.)? What reservation rights does
the company require? Any regulations regarding the way the
application is to be built or deployed?


---

## Diapositiva 12

Características de Arquitectura
Transversales (Cross-Cutting)
Privacy

Ability to hide transactions from internal company employees
(encrypted transactions so even DBAs and network architects cannot
see them).

Security

Does the data need to be encrypted in the database? Encrypted for
network communication between internal systems? What type of
authentication needs to be in place for remote user access?

Supportability

What level of technical support is needed by the application? What
level of logging and other facilities are required to debug errors in the
system?

Usability

Level of training required for users to achieve their goals with the
application/solution. Usability requirements need to be treated as
seriously as any other architectural issue.


---

## Diapositiva 13 [VISUAL]

> Imagen: `img/1-caracteristicas-de-arquitectura/p-13.png`

Características de Arquitectura
Características ISO/IEC
ISO/IEC 25021: Elementos de medida de calidad: Define un conjunto de medidas base y derivadas
recomendadas, que están destinadas a ser utilizadas durante todo el ciclo de vida del desarrollo de software.
El documento describe un conjunto de medidas que se pueden utilizar como entrada para la medición de la
calidad del producto de software o la calidad del software en uso.

Fuente: ISO 25000

**Contenido visual (transcrito de la imagen):**

Árbol **Software Product Quality** (8 características y subcaracterísticas). _Nota: este árbol es el modelo de calidad de ISO/IEC 25010; el texto de la diapositiva habla de 25021, que define las medidas._
- **Functional Suitability:** Functional Completeness, Functional Correctness, Functional Appropriateness.
- **Performance Efficiency:** Time Behaviour, Resource Utilization, Capacity.
- **Compatibility:** Co-existence, Interoperability.
- **Usability:** Appropriateness Recognizability, Learnability, Operability, User Error Protection, User Interface Aesthetics, Accessibility.
- **Reliability:** Maturity, Availability, Fault Tolerance, Recoverability.
- **Security:** Confidentiality, Integrity, Non-repudiation, Authenticity, Accountability.
- **Maintainability:** Modularity, Reusability, Analysability, Modifiability, Testability.
- **Portability:** Adaptability, Installability, Replaceability.


---

## Diapositiva 14 [VISUAL]

> Imagen: `img/1-caracteristicas-de-arquitectura/p-14.png`

Características de Arquitectura

Fuente: Top 10 Architectural Characteristics Cheatsheet

**Contenido visual (transcrito de la imagen):**

Mapa **Architectural Characteristics** (cheatsheet), clasificadas como Creational (C), Structural (S) o Behavioral (B):
- **Scalability (C):** Traffic Pattern (Diurnal Pattern, Thundering Herd → Peak Time, Densely Populated Area), Elasticity, Latency.
- **Security (B):** Auditability, Legality (Compliance, Privacy, Certifications), Authentication & Authorization (MFA).
- **Durability (C):** Replication, Fault Tolerance, Archivability.
- **Resiliency (S):** Recoverability (Disaster Recovery), Design Patterns (Bulkhead, Circuit Breaker, Leader Election).
- **Agility (S):** Deployability (Installability, Upgradeability, Portability), Configurability (Compatibility), Maintainability (Testability, Ease of Development).
- **Extensibility (S):** Modular/Reusability, Pluggability.
- **Consistency (B):** Data Freshness.
- **Usability (S):** API Contract, Learnability, Accessibility.
- **Availability (C):** Deployment Stamps, Geodes.
- **Observability (B):** Alerts & Monitoring, L1/L2/L3, Logging.


---

## Diapositiva 15

Características de Arquitectura
La Arquitectura menos mala
Las aplicaciones solo pueden admitir algunas de las características de la
arquitectura que hemos enumerado por una variedad de razones. Primero, cada
una de las características admitidas requiere esfuerzo de diseño y quizás soporte
estructural. En segundo lugar, el mayor problema radica en el hecho de que cada
característica de la arquitectura a menudo tiene un impacto en las demás.

Por ejemplo, si un arquitecto quiere mejorar la seguridad, es casi seguro que
tendrá un impacto negativo en el rendimiento: la aplicación debe realizar más
cifrado en tránsito, direccionamiento indirecto para ocultar secretos y otras
actividades que potencialmente degradan el rendimiento.
Tip: Nunca apuntes a la mejor arquitectura, sino a la menos mala.


---

## Diapositiva 16

Identificando Características de Arquitectura
Identificar las características arquitectónicas impulsoras es uno de los primeros
pasos para crear una arquitectura o determinar la validez de una arquitectura
existente. La identificación de las características arquitectónicas correctas ("ilidades") para un problema o aplicación determinada requiere que un arquitecto
no solo comprenda el problema del dominio, sino que también colabore con las
partes interesadas del dominio del problema para determinar qué es realmente
importante desde la perspectiva del dominio.

Un arquitecto descubre las características de la arquitectura en al
menos tres formas: Extrayendo de las preocupaciones del dominio, los
requerimientos y el conocimiento implícito del negocio.


---

## Diapositiva 17

Identificando Características de Arquitectura
Del Dominio del Problema
• Comprender los objetivos clave del dominio y la situación del dominio le
permite a un arquitecto traducir esas preocupaciones del dominio en "ilidades", lo que luego forma la base para decisiones de arquitectura correctas
y justificables.
• Un consejo al colaborar con las partes interesadas del dominio para definir las
características de la arquitectura impulsora es trabajar duro para mantener la
lista final lo más corta posible.
• Un antipatrón común en la arquitectura implica tratar de diseñar una
arquitectura genérica, una que admita todas las características de la
arquitectura. (Caso de Estudio: THE VASA)


---

## Diapositiva 18

Identificando Características de Arquitectura
Del Dominio del Problema
• La mayoría de las características de la arquitectura provienen de escuchar a las
partes interesadas clave del dominio y colaborar con ellas para determinar
qué es importante desde la perspectiva del dominio. Si bien esto puede
parecer una actividad sencilla, el problema es que los arquitectos y las partes
interesadas del dominio hablan diferentes idiomas.

• Los arquitectos hablan de escalabilidad, interoperabilidad, tolerancia a fallas,
capacidad de aprendizaje y disponibilidad. Las partes interesadas del dominio
hablan sobre fusiones y adquisiciones, satisfacción del usuario, tiempo de
comercialización y ventaja competitiva.


---

## Diapositiva 19

Identificando Características de Arquitectura
Del Dominio del Problema
Domain concern

Architecture characteristics

Mergers and
acquisitions

Interoperability, scalability, adaptability, extensibility.

Time to market

Agility, testability, deployability

User satisfaction

Performance, availability, fault tolerance, testability,
deployability, agility, security

Competitive
advantage

Agility, testability, deployability, scalability, availability,
fault tolerance

Time and budget

Simplicity, feasibility


---

## Diapositiva 20

Identificando Características de Arquitectura
De los Requerimientos
Algunas características de la arquitectura provienen de declaraciones
explícitas en los documentos de requerimientos. Por ejemplo, los
números esperados explícitos de usuarios y la escala suelen aparecer
en el dominio o en las preocupaciones del dominio. Otros provienen
del conocimiento del dominio inherente por parte de los arquitectos,
una de las muchas razones por las que el conocimiento del dominio
siempre es beneficioso para los arquitectos.


---

## Diapositiva 21 [VISUAL]

> Imagen: `img/1-caracteristicas-de-arquitectura/p-21.png`

Identificando Características de Arquitectura

**Contenido visual (transcrito de la imagen):**

Imagen decorativa (artista marcial en postura de combate frente a pantallas): ilustra la "kata" de identificar características de arquitectura.


---

## Diapositiva 22

Identificando Características de Arquitectura
Katas de Arquitectura
Hace algunos años, Ted Neward, un conocido arquitecto, ideó Katas
de arquitectura, un método inteligente para permitir a los arquitectos
principiantes una forma de practicar la derivación de las
características de la arquitectura a partir de descripciones dirigidas al
dominio. De Japón y las artes marciales, un kata es un ejercicio de
entrenamiento individual, donde el énfasis recae en la forma y la
técnica adecuadas.
How do we get great designers? Great designers design, of course.
- Fred Brooks.


---

## Diapositiva 23

Identificando Características de Arquitectura
Katas de Arquitectura
Cada Kata tiene las siguientes secciones predefinidas:
•

Descripción : El problema de dominio general que el sistema está tratando de
resolver

•

Usuarios: El número esperado y/o tipos de usuarios del sistema

•

Requisitos: Requisitos de dominio/nivel de dominio, como un arquitecto podría
esperar de los usuarios de dominio/expertos de dominio.

•

Contexto adicional: Muchas de las consideraciones que debe hacer un
arquitecto no se expresan explícitamente en los requisitos, sino más bien por el
conocimiento implícito del dominio del problema.


---

## Diapositiva 24

Identificando Características de Arquitectura
Caso de Estudio: Silicon Sandwich
Description
A national sandwich shop wants to enable online ordering (in addition to its current
call-in service).

Users
Thousands, perhaps one day millions
Requirements:
1. Users will place their order, then be given a time to pick up their sandwich and
directions to the shop (which must integrate with several external mapping
services that include traffic information)
2. If the shop offers a delivery service, dispatch the driver with the sandwich to the
user


---

## Diapositiva 25

Identificando Características de Arquitectura
Caso de Estudio: Silicon Sandwich
Requirements:
3. Mobile-device accessibility
4. Offer national daily promotions/specials
5. Offer local daily promotions/specials
6. Accept payment online, in person, or upon delivery
Additional context:
7. Sandwich shops are franchised, each with a different owner
8. Parent company has near-future plans to expand overseas
9. Corporate goal is to hire inexpensive labor to maximize profit


---

## Diapositiva 26

Identificando Características de Arquitectura
Caso de Estudio: Silicon Sandwich
Características Explicitas

Las Características Explícitas de la arquitectura aparecen en una especificación de
requisitos como parte del diseño necesario. Un arquitecto debe considerar cada parte
de los requisitos para ver si contribuye a una característica de la arquitectura.
Características Implícitas
Muchas características de la arquitectura no se especifican en los documentos
de requisitos, pero constituyen un aspecto importante del diseño.


---

## Diapositiva 27

Identificando Características de Arquitectura
Caso de Estudio: Silicon Sandwich
Características Explicitas
1.
2.
3.
4.
5.
6.
7.
8.
9.

Confiabilidad (Reliability)
Sin características especiales de arquitectura
Diseño y Desempeño
Personalización (Customizability )
Personalización (Customizability )
Seguridad
Factibilidad (Feasibility) - Restricciones de costos, tiempo, staff
Internacionalización (Internationalization)
Usabilidad


---

## Diapositiva 28

Identificando Características de Arquitectura
Caso de Estudio: Silicon Sandwich
Características Implícitas
Algunas características implícitas de la arquitectura identificadas son:
• Disponibilidad: asegurarse de que los usuarios puedan acceder al sitio.
• Confiabilidad: asegurarse de que el sitio permanezca activo durante las
interacciones.
• Seguridad: aparece como una característica implícita en todo sistema: nadie quiere
crear software inseguro.


---

## Diapositiva 29 [VISUAL]

> Imagen: `img/1-caracteristicas-de-arquitectura/p-29.png`

Identificando Características de Arquitectura
Hoja de trabajo de Características de Arquitectura

Architecture characteristics worksheets

**Contenido visual (transcrito de la imagen):**

**Architecture characteristics worksheet** (plantilla): System/project, Architect/team; columna **Driving characteristics** (hasta 7 renglones, con casillas para marcar el **Top 3**); columna **Implicit characteristics** prellenada: Feasibility (cost/time), Security, Maintainability, Observability; y sección **Others considered**.


---

## Diapositiva 30

Identificando Características de Arquitectura
Taller – Kata de Arquitectura
En grupos de dos (2) personas seleccione una Kata de Arquitectura del listado
disponible en el sitio web https://nealford.com/katas/list.html e identifique las
características de arquitectura. Luego elija las 3 más relevantes. Prepare una corta
presentación para discutir en la clase, donde se sustente la priorización.


---

## Diapositiva 31 [VISUAL]

> Imagen: `img/1-caracteristicas-de-arquitectura/p-31.png`

Bibliografía
Mark Richards, Neal Ford. Fundamentals of Software
Architecture: An Engineering Approach. 2nd Edition.
O'Reilly, 2025.

**Contenido visual (transcrito de la imagen):**

Bibliografía: Richards & Ford, *Fundamentals of Software Architecture* 2ª ed. (2025).


---

## Diapositiva 32 [VISUAL]

> Imagen: `img/1-caracteristicas-de-arquitectura/p-32.png`

¿Tienes alguna pregunta?
eduard.correa@javerianacali.edu.co
https://www.linkedin.com/in/3du4rd/
