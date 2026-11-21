## 8
**Jerarquía de diagramas UML:**
- **Structure Diagram:** Class, Component, Object, Profile, Composite Structure, Deployment, Package.
- **Behaviour Diagram:** Activity, Use Case, State Machine, Interaction → (Sequence, Communication, Interaction Overview, Timing).

## 9
**Ejemplo de diagrama de secuencia UML (login):** User → :LoginPage (login) → :LoginController (login(...)) → :UserDirectAccessObject (checkPwd(...)) y retorna; el controller crea (new) una :UserSession; luego envía "register User Login(...)" al :Logger; las respuestas regresan hasta el usuario. Leyenda: actor, objeto, lifeline, execution occurrence; mensaje síncrono (flecha sólida rellena), asíncrono (flecha abierta), retorno (punteada).

## 10
**Ejemplo de diagrama de actividad UML (computador de buceo)** con carriles Depth Meter, Dive Tracker y Thermometer: read pressure → decisión [underwater] → enter dive mode → **fork** (barra) a dos flujos concurrentes: (1) check depth → read pressure → decisión [ascending too fast] → beep alarm / [not ascending too fast] → [underwater] sleep 0,5 s y repetir, o [not underwater] → exit dive mode; (2) check water temperature → read water temperature → sleep 30 s y repetir, hasta recibir la señal "exit dive mode". **Join** (barra) → finish dive mode → fin. Ilustra ramificación condicional, concurrencia y envío/recepción de señales.

## 11
**Ejemplo BPMN — préstamo de libros (Book Lending):** Start → ReceiveBookRequest → GetBookStatus → gateway: si el libro está disponible (sim.loan == false) → CheckOutBook → CheckoutReply → fin; si está prestado (sim.loan == true) → OnLoanReply → gateway según respuesta: "Hold" → HoldBook → RequestHold → HoldReply → evento de espera de dos semanas (TwoWeeks) → vuelve a GetBookStatus; "Decline" → DeclineBook → CancelRequest → fin; "HoldaWeek" → temporizador de una semana (OneWeek) → CancelRequest → fin.

## 16
**Modelo de vistas 4+1 (Kruchten):**
- **Logical View** — usuario final, funcionalidad.
- **Development View** — programadores, gestión del software.
- **Process View** — integradores, desempeño, escalabilidad.
- **Physical View** — ingenieros de sistemas, topología, comunicaciones.
- **+1 Scenarios** (casos de uso) en el centro, conectando y validando las cuatro vistas.

## 17
**Vistas 4+1 → diagramas UML correspondientes:**

| Vista | Diagramas UML |
|---|---|
| Logical | Class, Object, Component, Package, Composite Structure |
| Process | Activity, Sequence, Timing, State Machine, Interaction Overview |
| Physical | Deployment |
| Development | Component, Package |
| Scenarios | Use Case |

## 21
**Modelo C4 (c4model.com)** — zoom progresivo de 4 niveles: Level 1 **Context** → Level 2 **Containers** → Level 3 **Components** → Level 4 **Code**.

## 22
**Jerarquía C4:** un **software system** se compone de uno o más **containers** (aplicaciones y almacenes de datos: web app cliente o servidor, app de consola, app móvil, esquema de BD, sistema de archivos, object store…), cada uno contiene uno o más **components**, que a su vez se implementan con uno o más elementos de **code** (clases, interfaces, objetos, funciones).

## 23
**C4 nivel 1 — Contexto (Internet Banking System):** *Personal banking customer* [Person] ve saldos y hace pagos usando el *Internet Banking System* [Software system]; este envía emails a los clientes usando *Amazon Web Services Simple Email Service* [Software system], que envía el email al cliente; y obtiene información de cuentas y hace pagos usando el *Core Banking System* [Software system] (maneja información de clientes, cuentas, transacciones). Notación: persona, sistema de software, relación (flecha punteada con descripción).

## 24
**C4 nivel 2 — Contenedores (Internet Banking System):** dentro del límite del sistema:
- **Static content** [Container: Directory] — HTML, CSS, JavaScript; entrega la UI al navegador.
- **UI** [Container: JavaScript y Angular] — single-page app; hace solicitudes API a Backend [JSON/HTTP].
- **Backend** [Container: Java y Spring Boot] — provee la funcionalidad vía API JSON/HTTP; hace solicitudes al Core Banking System [XML/HTTPS]; envía emails vía AWS SES [API/HTTP]; lee/escribe en Statement store [AWS S3 API/HTTP] y en Database [MySQL protocol].
- **Statement store** [Container: bucket S3] — extractos en PDF.
- **Database** [Container: esquema MySQL] — cuentas de usuario, logs de acceso, etc.
Fuera: Personal banking customer, AWS SES y Core Banking System. Notación con formas distintas por tipo de contenedor (directorio, bucket, BD relacional, app de servidor, SPA).

## 25
**C4 nivel 3 — Componentes (Backend):** la UI llama a **Statement API**, **Sign-in API** y **Accounts summary API** [Component: Spring MVC] vía JSON/HTTP. Estas validan tokens/credenciales usando el **Security component** [Spring bean] (lee/escribe en la Database MySQL). Statement API usa el **Statement component** (lee/escribe en Statement store S3). Accounts summary API y Statement component piden datos al **Core Banking System adapter** [Spring bean], que llama al Core Banking System [XML/HTTPS]. El **Email component** [Spring bean] envía emails vía AWS SES.

## 26
**C4 nivel 4 — Código (Core Banking System adapter)**, paquete `com.bigbank.ib.component.corebankingsystem`: interfaz `CoreBankingSystemAdapter` (`BankAccount[] getBankAccounts(Customer)`) implementada por `CoreBankingSystemAdapterImpl`, que inicializa y mantiene un pool (1..20) de `CoreBankingSystemConnection` (`Response execute(Request)`) y crea `BankAccountsRequest`. La conexión crea `Response` (`fromXml()`) y ejecuta `Request` (`toXml()`); implementaciones: `BankAccountsResponse` (BankAccount[] accounts) y `BankAccountsRequest` (Customer customer). Es un diagrama de clases UML.

## 27
**C4 diagrama dinámico (estilo secuencia) — login:** 1. UI envía credenciales a Sign in API [JSON/HTTP]; 2. Sign in API valida credenciales usando Security component; 3. Security component hace `SELECT * FROM users WHERE username = ?` en Database [MySQL]; 4. la BD retorna los datos del usuario; 5. Security component emite un token de sesión si la autenticación es exitosa; 6. Sign in API devuelve el token de sesión a la UI [JSON/HTTP].

## 28
El mismo flujo de login (pasos 1–6) dibujado como **diagrama dinámico estilo colaboración**: los elementos (UI, Sign in API, Security component, Database) se ubican como en el diagrama de componentes y las relaciones se numeran en orden.

## 29
**C4 diagrama de despliegue (entorno de desarrollo):** nodo *Big bank wide area network* contiene la *Developer laptop* (Windows 11 o macOS) con: Web browser (Chrome/Firefox/Safari/Edge) ejecutando la UI; Web server container (Docker, nginx) con el Static content; Mock Simple Email Service (Docker); Java virtual machine (Eclipse Temurin JDK 21 LTS) con el Backend; Statement store server container (Docker, MinIO) con el Statement store; Database server container (Docker, MySQL 8.4 LTS) con la Database. Aparte, *Big bank data center* con `corebanking-dev` (Ubuntu 24.04 LTS) que ejecuta el Core Banking System. Leyenda: deployment node, group, infrastructure node, relación vía red privada.

## 32
**ArchiMate y el ciclo TOGAF ADM:** Preliminary → A. Architecture Vision → B. Business Architecture → C. Information Systems Architecture → D. Technology Architecture → E. Opportunities and Solutions → F. Migration Planning → G. Implementation Governance → H. Architecture Change Management, con Requirements Management al centro. Las fases B, C y D corresponden a las **capas núcleo de ArchiMate**: Business, Application y Technology. Las fases A/Preliminary corresponden a Strategy & Motivation, y E–H a Implementation & Migration. _(La diagramación de la diapositiva rotula la tercera capa como "Business Layer"; por la fase D debería ser Technology.)_

## 35
**Marco de ArchiMate:** 3 **capas** (Business, Application, Technology) × 3 **aspectos** (Passive structure, Behavior, Active structure).

## 36
**Aspectos de ArchiMate en la capa de aplicación:** las **estructuras activas** (Application component, Application interface, Application collaboration) **realizan (perform)** el **comportamiento** (Application service, Application function, Application interaction), que actúa **sobre/con (on/with)** las **estructuras pasivas** (Data object). Se muestran las dos notaciones de cada elemento (caja con ícono y forma).

## 37
**Elementos de estructura activa por capa:**
- Business: Business actor, Business role, Business collaboration, Business interface, Location.
- Application: Application component, Application interface, Application collaboration.
- Technology: Node, Device, System software, Infrastructure interface, Network, Communication path.

## 38
**Elementos de comportamiento por capa:**
- Business: Business process, Business function, Business interaction, Business event, Business service.
- Application: Application service, Application function, Application interaction.
- Technology: Infrastructure service, Infrastructure function.

## 39
**Elementos de estructura pasiva por capa:**
- Business: Business object, Representation, Meaning, Value, Product, Contract.
- Application: Data object.
- Technology: Artifact.

## 40
**Ejemplo completo de ArchiMate (aseguradora, ArchiSurance)** en tres capas:
- **Business:** roles/actores externos (Insurant = rol, Client = actor); servicios de negocio externos (Claim Registration, Customer Information, Claim Payment); proceso de negocio "Handle Claim" (Register → Accept → Valuate → Pay), asignado al rol Insurer / actor ArchiSurance. Relaciones: serving, realization, triggering, assignment.
- **Application:** servicios de aplicación (Insurance Application, Customer Data Modification, Premium Payment); componentes (CRM System, CIS, Policy Data Management, Claims InfoServ, Financial Application).
- **Technology:** servicios de infraestructura (Claim Files Service, Customer File Service); nodo Mainframe con system software (CICS, DBMS, Message Queuing); Unix Server Farm con dispositivos (UNIX servers) y NAS File Server.

## 41
**softwarearchitecture.tools** — catálogo de herramientas. Modelado: IcePanel (C4 colaborativo), Enterprise Architect, Archi (ArchiMate open source), Structurizr (C4), Carbide (C4 visual), StarUML, Aplas, GenMyModel, Gaphor, Hackolade (esquemas de datos), Visual Paradigm, Archipeg. Otras categorías: code-based (diagrams-as-code), automated, diagramming tools; e íconos de AWS, Google Cloud, Azure y Kubernetes.
