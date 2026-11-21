## 11
Mapa mental "Software Architecture" (alcance del rol del arquitecto). Ramas:
- **Anti-patterns:** Architecture by implication, Witches brew, Big Design Up Front, Last 10% Trap.
- **Visualizations**, **Application Architecture**, **Architectural characteristics**.
- **Continuous Delivery:** Deployment Pipelines, DevOps.
- **Soft Skills:** Decision Scope, Writing Skills (Technical, Correspondence), Change Management, Presentation skills.
- **Evolutionary Architecture:** Fitness function, Appropriate coupling, Incremental change.
- **Metrics:** Radiators, Probes.
- **Integration Architecture:** Enterprise Integration Patterns, EDA (event driven architectures), Communication (REST, Messaging), Service-oriented Architecture, Integration Hubs.
- **Styles:** Generic → Distributed (Pipes and Filters, ESB-SOA, Microservices, Service-based, Serverless) y Monolithic (Big Ball of Mud, Layered, Modular, Microkernel); Domain specific (Space-based architecture, LMAX).

## 12
Diagrama (Richards & Ford) de la arquitectura como un edificio de 4 dimensiones que la enmarcan: **Architectural characteristics** (arriba), **Architectural decisions** (izquierda), **Architectural style** (derecha) y **Logical components** (abajo/base). Dentro, el código del sistema.

## 13
Mismo marco de 4 dimensiones, resaltando las **características de arquitectura** ("-ilidades"): Availability, Reliability, Testability, Scalability, Security, Agility, Fault Tolerance, Elasticity, Recoverability, Performance, Deployability, Learnability.

## 14
Mismo marco, resaltando los **componentes lógicos**: cajas conectadas entre sí, con colas de mensajes y bases de datos (dominios, entidades, workflows).

## 15
Mismo marco, resaltando la **estructura / estilo arquitectónico**: se muestran varios estilos usados en un sistema: capas (Presentation, Business, Persistence, Database), space-based (processing units con in-memory data grid + virtualized middleware), service-based/microservicios (API layer + servicios con su base de datos), microkernel (core system + plug-in components con data stores) y una UI con componentes sobre una BD.

## 16
Mismo marco, resaltando las **decisiones de arquitectura** con un ejemplo de arquitectura en capas: Presentation (Closed), Business (Closed), Services (**Open**), Persistence (Closed), Database (Closed). Regla: "Only the business and services layer can access the persistence layer". Se ilustra que un componente de presentación NO puede saltarse capas cerradas para usar el Shared Component (marcado con X), mientras la capa Services, al ser abierta, puede ser atravesada.

## 18
Ilustración de la **Ley de Conway**: "La estructura del software reflejará la estructura de la organización que lo construyó". Equipos pequeños y distribuidos → tienden a producir arquitectura modular / de servicios; equipos grandes y co-ubicados → tienden a producir arquitectura monolítica. Incluye cómic (Comic Agilé): si la Ley de Conway es cierta y la gerencia define la estructura de la organización, entonces la gerencia diseña la arquitectura del software.

## 20
Captura de un video (escena de película) usada como ejemplo para ilustrar las leyes de la arquitectura. Fuente: https://youtu.be/QI2lcgF5NwU

## 21
Meme: "If you think good architecture is expensive, try bad architecture." (Si crees que una buena arquitectura es cara, prueba una mala.)

## 26
Bibliografía (portadas): Richards & Ford, *Fundamentals of Software Architecture*, 2ª ed., O'Reilly 2025; Bass, Clements & Kazman, *Software Architecture in Practice*, 4ª ed., SEI/Addison-Wesley 2022.
