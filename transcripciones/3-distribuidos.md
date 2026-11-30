## 9
**"Think Multigrained, Not Just Micro"** (gráfico de Gartner): de izquierda a derecha, *(Macro) Services* (dominios de servicio dentro de una aplicación monolítica sobre un App Server y un Data Store) → *Miniservices* (dominios de servicio, cada uno con su runtime; data stores compartidos o propios) → *Microservices* (Feature A–D, cada uno con su runtime y su data store). La flecha superior dice "Looser Coupling, Greater Agility" (hacia micro); la inferior, "Lower Complexity, Easier to Run" (hacia macro).

## 13
Diagrama: *User Interface* → 4 servicios de dominio (cada uno con componentes) → una sola *Database* compartida.

## 14
**Variantes de topología** (6 diagramas):
- UI: *Single Monolithic User Interface*, *Domain-Based User Interface* (una UI por dominio), *Service-Based User Interface* (una UI por servicio).
- BD: una BD única, BD por dominio (2 bases), BD por servicio (4 bases).

## 15
Diagrama: *User Interface* → **API Layer (Proxy or Gateway)** → 4 servicios → *Database* compartida.

## 16
Diseño interno de un servicio:
- **Layered design (technical partitioning):** API Facade Layer → Business Logic Layer → Persistence Layer.
- **Domain design (domain partitioning):** API Facade Layer → componentes agrupados por subdominio.

## 18
**Partición de la base de datos:**
- ✗ Cada servicio usa una `single_shared_lib` (todos los objetos de entidad) contra un solo esquema: "un cambio de tabla impacta a todos los servicios".
- ✓ Librerías por dominio (`customer_entities_lib`, `invoicing_entities_lib`, `order_entities_lib`, `tracking_entities_lib`, más `common_entities_lib`) y la BD dividida lógicamente en *tracking, order, invoicing, customer, common*: "la partición lógica ayuda a controlar el cambio".

## 19
**Ejemplo de reciclaje de dispositivos:**
- *Receiving User Interface* → Receiving Service, Assessment Service.
- *Recycling and Accounting User Interface* → Recycling Service, Accounting Service, Reporting Service.
- Todos los anteriores → una Database interna.
- Separados por una línea (lado externo): *Customer User Interface (Web and Kiosk)* → Quoting Service, Item Status Service → su propia Database (sincronizada con la interna).

## 20
**Ratings de Basada en Servicios:** costo $$ · partición Dominio · cuantos 1 a muchos · simplicidad ★★★ · modularidad ★★★ · mantenibilidad ★★★★ · testabilidad ★★★★ · desplegabilidad ★★★★ · evolutividad ★★★★ · capacidad de respuesta ★★★ · escalabilidad ★★★ · elasticidad ★★ · tolerancia a fallas ★★★.

## 26
**Taxonomía de SOA** (de arriba a abajo): *Business Services* (BS) ↔ **Enterprise Service Bus** (*Orchestration Engine* + *Integration Hub*) ↔ *Enterprise Services* (ES); abajo, *Application Services* (AS) e *Infrastructure Services* (IS).

## 27
**Ejemplo de orquestación por el ESB:** CreateQuote → ESB → CreateCustomer y CalcQuote → ESB → AddDriver, AddVehicle, CheckDMV → ESB → WriteAudit. Cada paso pasa por el bus.

## 28
**Reutilización ⇒ acoplamiento** (aseguradora): a la izquierda, 6 divisiones (Auto and Homeowners, Life, Commercial, Disability, Casualty, Travel), cada una con su propio Cliente; a la derecha, las 6 dependen de un único servicio **Customer** canónico.

## 30
**Del ESB a las APIs** (3 diagramas): (1) *hub & spoke*: las aplicaciones de engagement acceden a los sistemas de registro a través de un *integration runtime*; (2) aparece un *Exposure gateway (external)* que expone servicios/APIs hacia afuera; (3) aplicaciones de microservicios desacopladas del hub, junto al gateway.

## 32
**Ratings de SOA:** costo $$$$ · partición Técnica · cuantos 1 a muchos · simplicidad ★ · modularidad ★★★★ · mantenibilidad ★ · testabilidad ★ · desplegabilidad ★ · evolutividad ★ · capacidad de respuesta ★★ · escalabilidad ★★★★ · elasticidad ★★★ · tolerancia a fallas ★★★.

## 36
Diagrama: *Client requests* → **API layer** → 5 servicios, cada uno con sus módulos y **su propia Database**; abajo, un canal de mensajería que comunica algunos servicios.

## 39
**Granularidad:** servicios de tamaño creciente entre dos fuerzas. *Granularity disintegrators* ("When should I break apart a service?") empujan hacia servicios más pequeños; *Granularity integrators* ("When should I put services back together?") empujan hacia servicios más grandes.

## 40
**Desintegradores en acción** (un *Notification Service* con SMS, Email y Postal letter):
- **Volatilidad del código:** SMS y Email cambian poco, Postal letter cambia seguido → *Electronic Notification Service* (SMS + Email) y *Postal Letter Notification Service*.
- **Escalabilidad:** SMS 220.000/min, Email 500/min, Postal letter 1/min → un servicio por canal.
- **Tolerancia a fallos:** Email falla siempre; SMS y Letter rara vez → separar Email para que no tumbe a los demás.
- **Seguridad:** en un *Profile Service*, Profile info (baja necesidad de seguridad) y Credit card info (alta) → *Profile Service* y *Wallet Service*.

## 42
Diagrama: dos servicios, cada uno con dominios, su Database y un **Sidecar** (Circuit breaker, Logging, Monitoring…); los sidecars se conectan a un **Service plane** común.

## 43
- **UI monolítica:** una *Monolithic user interface* → API layer → servicios con su BD.
- **Micro-frontends:** un *Microfrontend* compuesto por varios *UI component*, cada uno conectado a su servicio a través de la API layer.

## 45
- **Coreografía:** "Place an order to purchase a book" → API layer → Order placement (*workflow owner*), que llama a Payment (*pay for order*) e Inventory (*update inventory*); los servicios se comunican entre sí.
- **Orquestación:** API layer → un servicio **Place order** (*workflow owner*) que coordina Order placement, Inventory y Payment.

## 46
**Sagas** ("Register a new customer"):
- **Camino feliz:** API layer → Service → Customer profile y Credit card wallet, cada uno con su BD; las dos operaciones se confirman.
- **Compensación:** pasos 1–7: el servicio llama a Customer profile (2) y a Credit card wallet (3); uno falla, y el servicio envía transacciones compensatorias (4–6) para deshacer lo ya hecho antes de responder el error (7).

## 47
**Ratings de Microservicios:** costo $$$$$ · partición Dominio · cuantos 1 a muchos · simplicidad ★ · modularidad ★★★★★ · mantenibilidad ★★★★★ · testabilidad ★★★★★ · desplegabilidad ★★★★★ · evolutividad ★★★★★ · capacidad de respuesta ★★ · escalabilidad ★★★★★ · elasticidad ★★★★ · tolerancia a fallas ★★★★★.

## 52
**Modelo basado en solicitudes:** *Request* → **Request Orchestrator** (con *Request State*) → 3 *Request Processor* (cada uno con su estado) → *Database*.

## 54
**Topología broker:** *Initiating Event* → *Event Channel* → *Event Processor*, que emite un *Processing Event* → otro *Event Channel* → otros *Event Processor*, y así sucesivamente. No hay coordinador central.

## 55
**Broker, pedidos:** Purchasing Book (*Initiating Event*) → [PlaceOrder] → **Order Placement** → [order-created] → **Payment**, **Inventory** y **Notification** en paralelo. Payment → [payment-applied] o [payment-denied]; Inventory → [inventory-updated] → **Warehouse** → [inventory-resupplied]; [payment-applied] → **Order Fulfillment** → [order-fulfilled] → **Shipping** → [order-shipped]; Notification → [email-sent].

## 57
**Topología mediador:** *Initiating Event* → *Event Queue* → **Event Mediator** → 4 *Event Channel* → 4 *Event Processor*.

## 58
**Mediador, pedidos** (pasos que conoce el mediador):
1. Place Order: crear el pedido.
2. Process Order: email al cliente (pedido recibido), aplicar el pago, descontar inventario. Los eventos de estos pasos son concurrentes.
3. Fulfill Order: empacar el pedido; pedir más stock al proveedor si hace falta.
4. Ship Order: email al cliente (pedido listo para envío); enviar el pedido.
5. Notify Customer: email al cliente (pedido enviado).

A la derecha, la ejecución: el *Event Mediator* recorre STEP 1–5 enviando cada evento a su canal (Order Placement, Notification, Payment, Inventory, Order Fulfillment, Warehouse, Shipping).

## 60
- **Síncrono (REST):** Event Producer → Event Consumer: 50 ms de ida + 3.000 ms de procesamiento + 50 ms de vuelta = el usuario espera **3.100 ms**.
- **Asíncrono (cola):** el productor deja el mensaje en la cola en 25 ms y sigue (**25 ms** de respuesta); el consumidor procesa sus 3.000 ms en segundo plano.

## 61
**Patrón *workflow event*** (Trading Advisor → Trade Placement Service):
1. Trading advisor envía la operación de forma asíncrona.
2. Trade placement detecta un error (*bad trade*).
3. Trade placement envía el mensaje a la cola del *Workflow Processor*.
4. El Workflow processor corrige la operación.
5. El Workflow processor la reenvía a la cola original.
6. La operación corregida se procesa con éxito.

## 62
Diagrama de los 3 puntos de pérdida: Event Processor A →(1)→ *Event Channel* →(2)→ Event Processor B →(3)→ Database. Técnicas: (1) *Synchronous Send* + *Persistent Queues*, (2) *Client Acknowledge Mode*, (3) *ACID Transactions* + *Last Participant Support*.

## 63
- **Broadcast:** un Event Processor publica un *Message* que llega a 3 Event Processors; el productor no sabe quién escucha.
- **Request-reply con correlation ID:** (1) el productor envía el mensaje ID 124 (CID NULL) a la *Request Queue*; (2) espera en la *Reply Queue* un mensaje WHERE CID = 124; (3) el consumidor lo recibe; (4) responde con ID 857, CID 124; (5) la respuesta entra a la Reply Queue junto con otras (CID 120, 122); (6) el productor toma solo la que tiene CID 124.

## 67
**Ratings de EDA:** costo $$$ · partición Técnica · cuantos 1 a muchos · simplicidad ★★ · modularidad ★★★★ · mantenibilidad ★★★★ · testabilidad ★★ · desplegabilidad ★★★ · evolutividad ★★★★★ · capacidad de respuesta ★★★★★ · escalabilidad ★★★★ · elasticidad ★★★ · tolerancia a fallas ★★★★★.

## 70
**Comparativo de características** (el texto extraído muestra ★★★★★ en todas las celdas; estos son los valores reales):

| Característica | Basada en Servicios | SOA | Microservicios | EDA |
|---|---|---|---|---|
| Costo | $$ | $$$$ | $$$$$ | $$$ |
| Partición | Dominio | Técnica | Dominio | Técnica |
| Simplicidad | ★★★ | ★ | ★ | ★★ |
| Modularidad | ★★★ | ★★★★ | ★★★★★ | ★★★★ |
| Mantenibilidad | ★★★★ | ★ | ★★★★★ | ★★★★ |
| Testabilidad | ★★★★ | ★ | ★★★★★ | ★★ |
| Desplegabilidad | ★★★★ | ★ | ★★★★★ | ★★★ |
| Evolutividad | ★★★★ | ★ | ★★★★★ | ★★★★★ |
| Capacidad de respuesta | ★★★ | ★★ | ★★ | ★★★★★ |
| Escalabilidad | ★★★ | ★★★★ | ★★★★★ | ★★★★ |
| Elasticidad | ★★ | ★★★ | ★★★★ | ★★★ |
| Tolerancia a fallos | ★★★ | ★★★ | ★★★★★ | ★★★★★ |
