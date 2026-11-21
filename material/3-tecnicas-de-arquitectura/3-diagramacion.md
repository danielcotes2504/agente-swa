# 3-diagramacion

Fuente: `resources/3-tecnicas-de-arquitectura/3-diagramacion.pdf` · 43 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/3-diagramacion/p-01.png`

DIAGRAMACIÓN


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/3-diagramacion/p-02.png`

ESPECIALIZACIÓN/MAESTRIA
EN INGENIERIA DE SOFTWARE
ARQUITECTURA DE SOFTWARE
TÉCNICAS: DIAGRAMACIÓN
II SEMESTRE – 2026
PROFESOR: EDUARD CORREA

I


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/3-diagramacion/p-03.png`

Agenda
1. Introducción
2. Estándares de Diagramación
o UML
o 4+1
o C4
o Archimate


---

## Diapositiva 4

Diagramando la Arquitectura
Introducción
Al describir visualmente una arquitectura, el creador a menudo debe
mostrar diferentes puntos de vista. Por ejemplo, es probable que el
arquitecto muestre una descripción general de toda la topología de la
arquitectura y luego profundice en las partes individuales para
profundizar en los detalles del diseño. Sin embargo, si el arquitecto
muestra una parte sin indicar dónde se encuentra dentro de la
arquitectura general, confunde a los espectadores. La consistencia
representacional es la práctica de mostrar siempre la relación entre las
partes de una arquitectura, ya sea en diagramas o presentaciones,
antes de cambiar de vista.


---

## Diapositiva 5 [VISUAL]

> Imagen: `img/3-diagramacion/p-05.png`

UML


---

## Diapositiva 6

Diagramando la Arquitectura
Estándares de Diagramación - UML
El lenguaje de modelado unificado (UML) fue un estándar que unificó
tres filosofías de diseño en competencia que coexistieron en la década
de 1980. Se suponía que era lo mejor de todos los mundos, pero, como
muchas cosas diseñadas por el comité, no logró crear mucho impacto
fuera de las organizaciones que exigían su uso. Los arquitectos y
desarrolladores todavía usan diagramas de secuencia y clase UML para
comunicar la estructura y el flujo de trabajo, pero la mayoría de los
otros tipos de diagramas UML han caído en desuso.


---

## Diapositiva 7

Diagramando la Arquitectura
Estándares de Diagramación - UML
Documentar una arquitectura requiere una documentación del
comportamiento que complemente las vistas estructurales al describir
cómo interactúan los elementos de la arquitectura entre sí. Razonar
sobre características tales como el potencial de un sistema para
bloquearse, la capacidad de un sistema para completar una tarea en la
cantidad de tiempo deseada o el consumo máximo de memoria
requiere que la descripción de la arquitectura proporcione información
sobre las características de los elementos individuales y su consumo de
recursos, así como patrones de interacción entre ellos, es decir, cómo se
comportan entre sí.


---

## Diapositiva 8 [VISUAL]

> Imagen: `img/3-diagramacion/p-08.png`

Diagramando la Arquitectura
Estándares de Diagramación - UML

**Contenido visual (transcrito de la imagen):**

**Jerarquía de diagramas UML:**
- **Structure Diagram:** Class, Component, Object, Profile, Composite Structure, Deployment, Package.
- **Behaviour Diagram:** Activity, Use Case, State Machine, Interaction → (Sequence, Communication, Interaction Overview, Timing).


---

## Diapositiva 9 [VISUAL]

> Imagen: `img/3-diagramacion/p-09.png`

Diagramando la Arquitectura
Estándares de Diagramación - UML
Un diagrama de secuencia UML muestra
una secuencia de interacciones entre
instancias de elementos extraídos de la
documentación estructural. Es útil, al
diseñar un sistema, para identificar
dónde se deben definir las interfaces. El
diagrama de secuencia muestra solo las
instancias que participan en el escenario
que se está documentando. Tiene dos
dimensiones: vertical, que representa el
tiempo, y horizontal, que representa las
distintas instancias. Las interacciones se
organizan en secuencia de tiempo de
arriba a abajo.

**Contenido visual (transcrito de la imagen):**

**Ejemplo de diagrama de secuencia UML (login):** User → :LoginPage (login) → :LoginController (login(...)) → :UserDirectAccessObject (checkPwd(...)) y retorna; el controller crea (new) una :UserSession; luego envía "register User Login(...)" al :Logger; las respuestas regresan hasta el usuario. Leyenda: actor, objeto, lifeline, execution occurrence; mensaje síncrono (flecha sólida rellena), asíncrono (flecha abierta), retorno (punteada).


---

## Diapositiva 10 [VISUAL]

> Imagen: `img/3-diagramacion/p-10.png`

Diagramando la Arquitectura
Estándares de Diagramación - UML
Los diagramas de actividad UML son
similares a los diagramas de flujo. Muestran
un proceso de negocio como una secuencia
de pasos (llamados acciones) e incluyen
notación para expresar ramificación
condicional y concurrencia, así como para
mostrar eventos de envío y recepción. Las
flechas entre las acciones indican el flujo de
control. Opcionalmente, los diagramas de
actividad pueden indicar el elemento de la
arquitectura o el actor que realiza las
acciones. En particular, los diagramas de
actividad pueden expresar concurrencia.

**Contenido visual (transcrito de la imagen):**

**Ejemplo de diagrama de actividad UML (computador de buceo)** con carriles Depth Meter, Dive Tracker y Thermometer: read pressure → decisión [underwater] → enter dive mode → **fork** (barra) a dos flujos concurrentes: (1) check depth → read pressure → decisión [ascending too fast] → beep alarm / [not ascending too fast] → [underwater] sleep 0,5 s y repetir, o [not underwater] → exit dive mode; (2) check water temperature → read water temperature → sleep 30 s y repetir, hasta recibir la señal "exit dive mode". **Join** (barra) → finish dive mode → fin. Ilustra ramificación condicional, concurrencia y envío/recepción de señales.


---

## Diapositiva 11 [VISUAL]

> Imagen: `img/3-diagramacion/p-11.png`

Diagramando la Arquitectura
Estándares de Diagramación - BPMN

**Contenido visual (transcrito de la imagen):**

**Ejemplo BPMN — préstamo de libros (Book Lending):** Start → ReceiveBookRequest → GetBookStatus → gateway: si el libro está disponible (sim.loan == false) → CheckOutBook → CheckoutReply → fin; si está prestado (sim.loan == true) → OnLoanReply → gateway según respuesta: "Hold" → HoldBook → RequestHold → HoldReply → evento de espera de dos semanas (TwoWeeks) → vuelve a GetBookStatus; "Decline" → DeclineBook → CancelRequest → fin; "HoldaWeek" → temporizador de una semana (OneWeek) → CancelRequest → fin.


---

## Diapositiva 12 [VISUAL]

> Imagen: `img/3-diagramacion/p-12.png`

4+1


---

## Diapositiva 13

Diagramando la Arquitectura
Estándares de Diagramación - 4 + 1
La arquitectura 4+1 es un modelo de arquitectura de software
que describe la arquitectura de una aplicación utilizando
cuatro vistas, junto con escenarios que muestran cómo los
elementos dentro de cada vista colaboran para gestionar las
peticiones.


---

## Diapositiva 14

Diagramando la Arquitectura
Estándares de Diagramación - 4 + 1
El modelo 4+1 de arquitectura de software fue creado por
Philippe Kruchten en 1995. Define cuatro vistas diferentes de
una arquitectura de software, incluyendo las vistas lógica, de
proceso, de despliegue y de implementación. Cada vista
describe un aspecto particular de la arquitectura y consiste en
un conjunto particular de elementos de software y relaciones
entre ellos.


---

## Diapositiva 15

Diagramando la Arquitectura
Estándares de Diagramación - 4 + 1
La vista lógica aborda la funcionalidad del sistema, mientras
que la vista de implementación describe la organización de los
módulos de software estáticos. La vista de proceso aborda los
aspectos concurrentes del sistema en tiempo de ejecución, y la
vista de despliegue describe la asignación del software al
hardware.


---

## Diapositiva 16 [VISUAL]

> Imagen: `img/3-diagramacion/p-16.png`

Diagramando la Arquitectura
Estándares de Diagramación - 4 + 1

**Contenido visual (transcrito de la imagen):**

**Modelo de vistas 4+1 (Kruchten):**
- **Logical View** — usuario final, funcionalidad.
- **Development View** — programadores, gestión del software.
- **Process View** — integradores, desempeño, escalabilidad.
- **Physical View** — ingenieros de sistemas, topología, comunicaciones.
- **+1 Scenarios** (casos de uso) en el centro, conectando y validando las cuatro vistas.


---

## Diapositiva 17 [VISUAL]

> Imagen: `img/3-diagramacion/p-17.png`

Diagramando la Arquitectura
Estándares de Diagramación - 4 + 1

**Contenido visual (transcrito de la imagen):**

**Vistas 4+1 → diagramas UML correspondientes:**

| Vista | Diagramas UML |
|---|---|
| Logical | Class, Object, Component, Package, Composite Structure |
| Process | Activity, Sequence, Timing, State Machine, Interaction Overview |
| Physical | Deployment |
| Development | Component, Package |
| Scenarios | Use Case |


---

## Diapositiva 18 [VISUAL]

> Imagen: `img/3-diagramacion/p-18.png`

C4


---

## Diapositiva 19

Diagramando la Arquitectura
Estándares de Diagramación - C4
C4 es una técnica de diagramación desarrollada por Simon Brown para
abordar las deficiencias en UML y modernizar su enfoque. Las cuatro C
en C4 son las siguientes:
• Contexto: Representa todo el contexto del sistema, incluidas las
funciones de los usuarios y las dependencias externas.

• Contenedores: Los límites y contenedores de implementación físicos
(y a menudo lógicos) dentro de la arquitectura. Esta vista constituye
un buen punto de encuentro para operaciones y arquitectos.


---

## Diapositiva 20

Diagramando la Arquitectura
Estándares de Diagramación - C4
• Componente: La vista de componentes del sistema; esto se alinea
más claramente con la visión del sistema de un arquitecto.
• Clases / Código: C4 usa el mismo estilo de diagramas de clases de
UML, que son efectivos, por lo que no es necesario reemplazarlos.


---

## Diapositiva 21 [VISUAL]

> Imagen: `img/3-diagramacion/p-21.png`

Diagramando la Arquitectura
Estándares de Diagramación - C4

**Contenido visual (transcrito de la imagen):**

**Modelo C4 (c4model.com)** — zoom progresivo de 4 niveles: Level 1 **Context** → Level 2 **Containers** → Level 3 **Components** → Level 4 **Code**.


---

## Diapositiva 22 [VISUAL]

> Imagen: `img/3-diagramacion/p-22.png`

Diagramando la Arquitectura
Estándares de Diagramación - C4

**Contenido visual (transcrito de la imagen):**

**Jerarquía C4:** un **software system** se compone de uno o más **containers** (aplicaciones y almacenes de datos: web app cliente o servidor, app de consola, app móvil, esquema de BD, sistema de archivos, object store…), cada uno contiene uno o más **components**, que a su vez se implementan con uno o más elementos de **code** (clases, interfaces, objetos, funciones).


---

## Diapositiva 23 [VISUAL]

> Imagen: `img/3-diagramacion/p-23.png`

Diagramando la Arquitectura
Estándares de Diagramación - C4 - Contexto

**Contenido visual (transcrito de la imagen):**

**C4 nivel 1 — Contexto (Internet Banking System):** *Personal banking customer* [Person] ve saldos y hace pagos usando el *Internet Banking System* [Software system]; este envía emails a los clientes usando *Amazon Web Services Simple Email Service* [Software system], que envía el email al cliente; y obtiene información de cuentas y hace pagos usando el *Core Banking System* [Software system] (maneja información de clientes, cuentas, transacciones). Notación: persona, sistema de software, relación (flecha punteada con descripción).


---

## Diapositiva 24 [VISUAL]

> Imagen: `img/3-diagramacion/p-24.png`

Diagramando la Arquitectura
Estándares de Diagramación - C4 - Contenedores

**Contenido visual (transcrito de la imagen):**

**C4 nivel 2 — Contenedores (Internet Banking System):** dentro del límite del sistema:
- **Static content** [Container: Directory] — HTML, CSS, JavaScript; entrega la UI al navegador.
- **UI** [Container: JavaScript y Angular] — single-page app; hace solicitudes API a Backend [JSON/HTTP].
- **Backend** [Container: Java y Spring Boot] — provee la funcionalidad vía API JSON/HTTP; hace solicitudes al Core Banking System [XML/HTTPS]; envía emails vía AWS SES [API/HTTP]; lee/escribe en Statement store [AWS S3 API/HTTP] y en Database [MySQL protocol].
- **Statement store** [Container: bucket S3] — extractos en PDF.
- **Database** [Container: esquema MySQL] — cuentas de usuario, logs de acceso, etc.
Fuera: Personal banking customer, AWS SES y Core Banking System. Notación con formas distintas por tipo de contenedor (directorio, bucket, BD relacional, app de servidor, SPA).


---

## Diapositiva 25 [VISUAL]

> Imagen: `img/3-diagramacion/p-25.png`

Diagramando la Arquitectura
Estándares de Diagramación - C4 - Componentes

**Contenido visual (transcrito de la imagen):**

**C4 nivel 3 — Componentes (Backend):** la UI llama a **Statement API**, **Sign-in API** y **Accounts summary API** [Component: Spring MVC] vía JSON/HTTP. Estas validan tokens/credenciales usando el **Security component** [Spring bean] (lee/escribe en la Database MySQL). Statement API usa el **Statement component** (lee/escribe en Statement store S3). Accounts summary API y Statement component piden datos al **Core Banking System adapter** [Spring bean], que llama al Core Banking System [XML/HTTPS]. El **Email component** [Spring bean] envía emails vía AWS SES.


---

## Diapositiva 26 [VISUAL]

> Imagen: `img/3-diagramacion/p-26.png`

Diagramando la Arquitectura
Estándares de Diagramación - C4 - Código/Clases

**Contenido visual (transcrito de la imagen):**

**C4 nivel 4 — Código (Core Banking System adapter)**, paquete `com.bigbank.ib.component.corebankingsystem`: interfaz `CoreBankingSystemAdapter` (`BankAccount[] getBankAccounts(Customer)`) implementada por `CoreBankingSystemAdapterImpl`, que inicializa y mantiene un pool (1..20) de `CoreBankingSystemConnection` (`Response execute(Request)`) y crea `BankAccountsRequest`. La conexión crea `Response` (`fromXml()`) y ejecuta `Request` (`toXml()`); implementaciones: `BankAccountsResponse` (BankAccount[] accounts) y `BankAccountsRequest` (Customer customer). Es un diagrama de clases UML.


---

## Diapositiva 27 [VISUAL]

> Imagen: `img/3-diagramacion/p-27.png`

Diagramando la Arquitectura
Estándares de Diagramación - C4 – Diagramas Dinámicos

**Contenido visual (transcrito de la imagen):**

**C4 diagrama dinámico (estilo secuencia) — login:** 1. UI envía credenciales a Sign in API [JSON/HTTP]; 2. Sign in API valida credenciales usando Security component; 3. Security component hace `SELECT * FROM users WHERE username = ?` en Database [MySQL]; 4. la BD retorna los datos del usuario; 5. Security component emite un token de sesión si la autenticación es exitosa; 6. Sign in API devuelve el token de sesión a la UI [JSON/HTTP].


---

## Diapositiva 28 [VISUAL]

> Imagen: `img/3-diagramacion/p-28.png`

Diagramando la Arquitectura
Estándares de Diagramación - C4 – Diagramas Dinámicos

**Contenido visual (transcrito de la imagen):**

El mismo flujo de login (pasos 1–6) dibujado como **diagrama dinámico estilo colaboración**: los elementos (UI, Sign in API, Security component, Database) se ubican como en el diagrama de componentes y las relaciones se numeran en orden.


---

## Diapositiva 29 [VISUAL]

> Imagen: `img/3-diagramacion/p-29.png`

Diagramando la Arquitectura
Estándares de Diagramación - C4 – Diagrama de Despliegue

**Contenido visual (transcrito de la imagen):**

**C4 diagrama de despliegue (entorno de desarrollo):** nodo *Big bank wide area network* contiene la *Developer laptop* (Windows 11 o macOS) con: Web browser (Chrome/Firefox/Safari/Edge) ejecutando la UI; Web server container (Docker, nginx) con el Static content; Mock Simple Email Service (Docker); Java virtual machine (Eclipse Temurin JDK 21 LTS) con el Backend; Statement store server container (Docker, MinIO) con el Statement store; Database server container (Docker, MySQL 8.4 LTS) con la Database. Aparte, *Big bank data center* con `corebanking-dev` (Ubuntu 24.04 LTS) que ejecuta el Core Banking System. Leyenda: deployment node, group, infrastructure node, relación vía red privada.


---

## Diapositiva 30 [VISUAL]

> Imagen: `img/3-diagramacion/p-30.png`

ARCHIMATE


---

## Diapositiva 31

Diagramando la Arquitectura
Estándares de Diagramación - ArchiMate
ArchiMate (una amalgama de Arch*itecture-Ani*mate) es un lenguaje
de modelado de arquitectura empresarial de código abierto para
respaldar la descripción, el análisis y la visualización de la arquitectura
dentro y entre los dominios de negocio. ArchiMate es un estándar
técnico de The Open Group y ofrece un lenguaje de modelado más
liviano para ecosistemas empresariales. El objetivo de ArchiMate es ser
"lo más pequeño posible", no cubrir todos los escenarios de casos
extremos. Como tal, se ha convertido en una opción popular entre
muchos arquitectos.


---

## Diapositiva 32 [VISUAL]

> Imagen: `img/3-diagramacion/p-32.png`

Diagramando la Arquitectura
Estándares de Diagramación - ArchiMate

**Contenido visual (transcrito de la imagen):**

**ArchiMate y el ciclo TOGAF ADM:** Preliminary → A. Architecture Vision → B. Business Architecture → C. Information Systems Architecture → D. Technology Architecture → E. Opportunities and Solutions → F. Migration Planning → G. Implementation Governance → H. Architecture Change Management, con Requirements Management al centro. Las fases B, C y D corresponden a las **capas núcleo de ArchiMate**: Business, Application y Technology. Las fases A/Preliminary corresponden a Strategy & Motivation, y E–H a Implementation & Migration. _(La diagramación de la diapositiva rotula la tercera capa como "Business Layer"; por la fase D debería ser Technology.)_


---

## Diapositiva 33

Diagramando la Arquitectura
Estándares de Diagramación - ArchiMate
El lenguaje core de ArchiMate define una estructura de elementos
genéricos y sus relaciones, que pueden especializarse en diferentes
capas. Tres capas se definen dentro del lenguaje de ArchiMate de la
siguiente manera:
• Capa empresarial: ofrece productos y servicios a clientes externos,
que se realizan en la organización por procesos de negocio
ejecutados por actores de negocio.


---

## Diapositiva 34

Diagramando la Arquitectura
Estándares de Diagramación - ArchiMate
• Capa de aplicación Esta capa soporta la capa empresarial con
servicios de aplicación que son realizados por aplicaciones
(software).
• Capa de tecnología La capa de tecnología ofrece servicios de
infraestructura (por ejemplo, procesamiento, almacenamiento y
servicios de comunicación) necesarios para ejecutar aplicaciones,
realizados por computadora y hardware de comunicación y software
del sistema.


---

## Diapositiva 35 [VISUAL]

> Imagen: `img/3-diagramacion/p-35.png`

Diagramando la Arquitectura
Estándares de Diagramación - ArchiMate

**Contenido visual (transcrito de la imagen):**

**Marco de ArchiMate:** 3 **capas** (Business, Application, Technology) × 3 **aspectos** (Passive structure, Behavior, Active structure).


---

## Diapositiva 36 [VISUAL]

> Imagen: `img/3-diagramacion/p-36.png`

Diagramando la Arquitectura
Estándares de Diagramación - ArchiMate

**Contenido visual (transcrito de la imagen):**

**Aspectos de ArchiMate en la capa de aplicación:** las **estructuras activas** (Application component, Application interface, Application collaboration) **realizan (perform)** el **comportamiento** (Application service, Application function, Application interaction), que actúa **sobre/con (on/with)** las **estructuras pasivas** (Data object). Se muestran las dos notaciones de cada elemento (caja con ícono y forma).


---

## Diapositiva 37 [VISUAL]

> Imagen: `img/3-diagramacion/p-37.png`

Diagramando la Arquitectura
Estándares de Diagramación - ArchiMate

Elementos de Estructuras Activas

**Contenido visual (transcrito de la imagen):**

**Elementos de estructura activa por capa:**
- Business: Business actor, Business role, Business collaboration, Business interface, Location.
- Application: Application component, Application interface, Application collaboration.
- Technology: Node, Device, System software, Infrastructure interface, Network, Communication path.


---

## Diapositiva 38 [VISUAL]

> Imagen: `img/3-diagramacion/p-38.png`

Diagramando la Arquitectura
Estándares de Diagramación - ArchiMate

Elementos de Comportamiento

**Contenido visual (transcrito de la imagen):**

**Elementos de comportamiento por capa:**
- Business: Business process, Business function, Business interaction, Business event, Business service.
- Application: Application service, Application function, Application interaction.
- Technology: Infrastructure service, Infrastructure function.


---

## Diapositiva 39 [VISUAL]

> Imagen: `img/3-diagramacion/p-39.png`

Diagramando la Arquitectura
Estándares de Diagramación - ArchiMate

Elementos de Estructuras Pasivas

**Contenido visual (transcrito de la imagen):**

**Elementos de estructura pasiva por capa:**
- Business: Business object, Representation, Meaning, Value, Product, Contract.
- Application: Data object.
- Technology: Artifact.


---

## Diapositiva 40 [VISUAL]

> Imagen: `img/3-diagramacion/p-40.png`

Diagramando la Arquitectura
Estándares de Diagramación - ArchiMate

**Contenido visual (transcrito de la imagen):**

**Ejemplo completo de ArchiMate (aseguradora, ArchiSurance)** en tres capas:
- **Business:** roles/actores externos (Insurant = rol, Client = actor); servicios de negocio externos (Claim Registration, Customer Information, Claim Payment); proceso de negocio "Handle Claim" (Register → Accept → Valuate → Pay), asignado al rol Insurer / actor ArchiSurance. Relaciones: serving, realization, triggering, assignment.
- **Application:** servicios de aplicación (Insurance Application, Customer Data Modification, Premium Payment); componentes (CRM System, CIS, Policy Data Management, Claims InfoServ, Financial Application).
- **Technology:** servicios de infraestructura (Claim Files Service, Customer File Service); nodo Mainframe con system software (CICS, DBMS, Message Queuing); Unix Server Farm con dispositivos (UNIX servers) y NAS File Server.


---

## Diapositiva 41 [VISUAL]

> Imagen: `img/3-diagramacion/p-41.png`

Diagramando la Arquitectura

https://softwarearchitecture.tools/

**Contenido visual (transcrito de la imagen):**

**softwarearchitecture.tools** — catálogo de herramientas. Modelado: IcePanel (C4 colaborativo), Enterprise Architect, Archi (ArchiMate open source), Structurizr (C4), Carbide (C4 visual), StarUML, Aplas, GenMyModel, Gaphor, Hackolade (esquemas de datos), Visual Paradigm, Archipeg. Otras categorías: code-based (diagrams-as-code), automated, diagramming tools; e íconos de AWS, Google Cloud, Azure y Kubernetes.


---

## Diapositiva 42 [VISUAL]

> Imagen: `img/3-diagramacion/p-42.png`

Bibliografía
Mark Richards, Neal
Ford. Fundamentals of Software
Architecture: An Modern Engineering Approach. 2nd Edition.
O'Reilly, March 2025.

Simon Brown. The C4 Model. Visualizing Software Architecture.
1st Edition. O'Reilly, July 2026.


---

## Diapositiva 43 [VISUAL]

> Imagen: `img/3-diagramacion/p-43.png`

¿Tienes alguna pregunta?
eduard.correa@javerianacali.edu.co
https://www.linkedin.com/in/3du4rd/
