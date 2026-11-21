# 1-fundamentos

Fuente: `resources/1-fundamentos/1-fundamentos.pdf` · 27 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/1-fundamentos/p-01.png`

FUNDAMENTOS I


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/1-fundamentos/p-02.png`

ESPECIALIZACIÓN/MAESTRIA
EN INGENIERIA DE SOFTWARE
ARQUITECTURA DE SOFTWARE
FUNDAMENTOS I
II SEMESTRE – 2026
PROFESOR: EDUARD CORREA


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/1-fundamentos/p-03.png`

Agenda
1. Definiciones
2. Alcance de la Arquitectura de Software
3. Leyes
4. Importancia


---

## Diapositiva 4

Objetivos de Aprendizaje
• Comprender el concepto de la Arquitectura de
Software reconociendo los diferentes elementos
que lo conforman.
• Conocer algunas leyes de la Arquitectura de
Software y como impactan en el diseño final y sus
elementos.


---

## Diapositiva 5

Definiciones
“An architecture is the set of significant decisions about the
organization of a software system,the selection of structural
elements and their interfaces by which the system is composed,
together with their behavior as specified in the collaborations
among those elements, the composition of these elements into
progressively larger subsystems, and the architectural style that
guides this organization -- these elements and their interfaces, their
collaborations, and their composition..”
— Philippe Kruchten [RUP 2003]


---

## Diapositiva 6

Definiciones
“Software architecture is the abstract structure
of a software system and the discipline of
creating such structures and systems. Each
structure comprises software elements,
relations among them, and properties of both
elements and relations.”
— Wikipedia


---

## Diapositiva 7 [VISUAL]

> Imagen: `img/1-fundamentos/p-07.png`

Definiciones

“Architecture is about the
important stuff…whatever that
is...”
— Ralph Johnson


---

## Diapositiva 8

Definiciones

“Fundamental concepts or properties
of a system in its environment
embodied in its elements,
relationships, and in the principles of
its design and evolution.”
— IEEE 42010-2011


---

## Diapositiva 9

Definiciones

"The software architecture of a system is
the set of structures needed to reason
about the system. These
structures comprise software elements,
relations among them and properties of
both."
— Software Architecture in Practice 4th Ed.


---

## Diapositiva 10

Implicaciones de la Definición
• La arquitectura es un conjunto de estructuras de software
• La arquitectura es una abstracción
• Arquitectura versus Diseño
• Todo sistema de software tiene una arquitectura de
software
• No todas las arquitecturas son buenas arquitecturas
• La arquitectura incluye el comportamiento


---

## Diapositiva 11 [VISUAL]

> Imagen: `img/1-fundamentos/p-11.png`

Alcance de la Arquitectura
Las
responsabilidades de
un arquitecto de
software abarcan
habilidades técnicas,
habilidades blandas,
conciencia operativa
y muchas otras.

**Contenido visual (transcrito de la imagen):**

Mapa mental "Software Architecture" (alcance del rol del arquitecto). Ramas:
- **Anti-patterns:** Architecture by implication, Witches brew, Big Design Up Front, Last 10% Trap.
- **Visualizations**, **Application Architecture**, **Architectural characteristics**.
- **Continuous Delivery:** Deployment Pipelines, DevOps.
- **Soft Skills:** Decision Scope, Writing Skills (Technical, Correspondence), Change Management, Presentation skills.
- **Evolutionary Architecture:** Fitness function, Appropriate coupling, Incremental change.
- **Metrics:** Radiators, Probes.
- **Integration Architecture:** Enterprise Integration Patterns, EDA (event driven architectures), Communication (REST, Messaging), Service-oriented Architecture, Integration Hubs.
- **Styles:** Generic → Distributed (Pipes and Filters, ESB-SOA, Microservices, Service-based, Serverless) y Monolithic (Big Ball of Mud, Layered, Modular, Microkernel); Domain specific (Space-based architecture, LMAX).


---

## Diapositiva 12 [VISUAL]

> Imagen: `img/1-fundamentos/p-12.png`

Alcance de la Arquitectura
La arquitectura de software de
un sistema consta de un estilo
de arquitectura como punto de
partida, combinado con las
características de arquitectura
que debe soportar, los
componentes lógicos para
implementar su
comportamiento y, por último,
las decisiones de arquitectura
que lo justifican todo.

**Contenido visual (transcrito de la imagen):**

Diagrama (Richards & Ford) de la arquitectura como un edificio de 4 dimensiones que la enmarcan: **Architectural characteristics** (arriba), **Architectural decisions** (izquierda), **Architectural style** (derecha) y **Logical components** (abajo/base). Dentro, el código del sistema.


---

## Diapositiva 13 [VISUAL]

> Imagen: `img/1-fundamentos/p-13.png`

Alcance de la Arquitectura
Las características de
la arquitectura se
refieren a las "ilidades" que el
sistema debe
soportar.

**Contenido visual (transcrito de la imagen):**

Mismo marco de 4 dimensiones, resaltando las **características de arquitectura** ("-ilidades"): Availability, Reliability, Testability, Scalability, Security, Agility, Fault Tolerance, Elasticity, Recoverability, Performance, Deployability, Learnability.


---

## Diapositiva 14 [VISUAL]

> Imagen: `img/1-fundamentos/p-14.png`

Alcance de la Arquitectura
Los componentes
lógicos definen el
comportamiento del
sistema y forman los
dominios, entidades
y workflows.

**Contenido visual (transcrito de la imagen):**

Mismo marco, resaltando los **componentes lógicos**: cajas conectadas entre sí, con colas de mensajes y bases de datos (dominios, entidades, workflows).


---

## Diapositiva 15 [VISUAL]

> Imagen: `img/1-fundamentos/p-15.png`

Alcance de la Arquitectura
La estructura se
refiere al tipo de
estilos de
arquitectura
utilizados en el
sistema.

**Contenido visual (transcrito de la imagen):**

Mismo marco, resaltando la **estructura / estilo arquitectónico**: se muestran varios estilos usados en un sistema: capas (Presentation, Business, Persistence, Database), space-based (processing units con in-memory data grid + virtualized middleware), service-based/microservicios (API layer + servicios con su base de datos), microkernel (core system + plug-in components con data stores) y una UI con componentes sobre una BD.


---

## Diapositiva 16 [VISUAL]

> Imagen: `img/1-fundamentos/p-16.png`

Alcance de la Arquitectura
Las decisiones de
arquitectura son
reglas para construir
sistemas

**Contenido visual (transcrito de la imagen):**

Mismo marco, resaltando las **decisiones de arquitectura** con un ejemplo de arquitectura en capas: Presentation (Closed), Business (Closed), Services (**Open**), Persistence (Closed), Database (Closed). Regla: "Only the business and services layer can access the persistence layer". Se ilustra que un componente de presentación NO puede saltarse capas cerradas para usar el Shared Component (marcado con X), mientras la capa Services, al ser abierta, puede ser atravesada.


---

## Diapositiva 17

Leyes de la Arquitectura

“Organizations, who design systems,
are constrained to produce designs
which are copies of the
communication structures of these
organizations.”
— Conway’s Law


---

## Diapositiva 18 [VISUAL]

> Imagen: `img/1-fundamentos/p-18.png`

Leyes de la Arquitectura

**Contenido visual (transcrito de la imagen):**

Ilustración de la **Ley de Conway**: "La estructura del software reflejará la estructura de la organización que lo construyó". Equipos pequeños y distribuidos → tienden a producir arquitectura modular / de servicios; equipos grandes y co-ubicados → tienden a producir arquitectura monolítica. Incluye cómic (Comic Agilé): si la Ley de Conway es cierta y la gerencia define la estructura de la organización, entonces la gerencia diseña la arquitectura del software.


---

## Diapositiva 19

Leyes de la Arquitectura
1. “Everything in software architecture is a
trade-off.”
2. “Why is more important than how..”
3. "Most architecture decisions aren’t binary
but rather exist on a spectrum between
extremes."


---

## Diapositiva 20 [VISUAL]

> Imagen: `img/1-fundamentos/p-20.png`

Leyes de la Arquitectura

Fuente: https://youtu.be/QI2lcgF5NwU?si=7rUuWHOCLJieTZdk

**Contenido visual (transcrito de la imagen):**

Captura de un video (escena de película) usada como ejemplo para ilustrar las leyes de la arquitectura. Fuente: https://youtu.be/QI2lcgF5NwU


---

## Diapositiva 21 [VISUAL]

> Imagen: `img/1-fundamentos/p-21.png`

Importancia de la Arquitectura

**Contenido visual (transcrito de la imagen):**

Meme: "If you think good architecture is expensive, try bad architecture." (Si crees que una buena arquitectura es cara, prueba una mala.)


---

## Diapositiva 22

Importancia de la Arquitectura
1. Una arquitectura puede inhibir o habilitar los atributos de calidad
de un sistema.
2. Las decisiones que se toman en una arquitectura le permiten
gestionar el cambio a medida que evoluciona el sistema.

3. El análisis de una arquitectura permite una predicción temprana
de las cualidades de un sistema.
4. Una arquitectura documentada mejora la comunicación entre las
partes interesadas.


---

## Diapositiva 23

Importancia de la Arquitectura
5. La arquitectura tiene las decisiones de diseño más tempranas y, por
lo tanto, más fundamentales y difíciles de cambiar.
6. Una arquitectura define un conjunto de restricciones en la
implementación.
7. La arquitectura dicta la estructura de una organización, o
viceversa.
8. Una arquitectura puede proporcionar la base para el desarrollo
incremental.


---

## Diapositiva 24

Importancia de la Arquitectura
9. Una arquitectura es el artefacto clave que permite al arquitecto y
al director del proyecto razonar sobre el costo y el cronograma.
10. Se puede crear una arquitectura como un modelo transferible y
reutilizable que forma el corazón de una línea de productos.
11. El desarrollo basado en la arquitectura centra la atención en el
ensamblaje de componentes, en lugar de simplemente en su
creación.


---

## Diapositiva 25

Importancia de la Arquitectura
12. Al restringir las alternativas de diseño, la arquitectura canaliza la
creatividad de los desarrolladores, reduciendo la complejidad del
diseño y del sistema.
13. Una arquitectura puede ser la base para la formación de un
nuevo miembro del equipo.


---

## Diapositiva 26 [VISUAL]

> Imagen: `img/1-fundamentos/p-26.png`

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

Bibliografía (portadas): Richards & Ford, *Fundamentals of Software Architecture*, 2ª ed., O'Reilly 2025; Bass, Clements & Kazman, *Software Architecture in Practice*, 4ª ed., SEI/Addison-Wesley 2022.


---

## Diapositiva 27 [VISUAL]

> Imagen: `img/1-fundamentos/p-27.png`

¿Tienes alguna pregunta?
eduard.correa@javerianacali.edu.co
https://www.linkedin.com/in/3du4rd/
