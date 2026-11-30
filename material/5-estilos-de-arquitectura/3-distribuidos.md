# 3-distribuidos

Fuente: `resources/5-estilos-de-arquitectura/3-distribuidos.pdf` · 75 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/3-distribuidos/p-01.png`

ESTILO DE ARQUITECTURA
DISTRIBUIDOS


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/3-distribuidos/p-02.png`

ESPECIALIZACIÓN/MAESTRIA
EN INGENIERIA DE SOFTWARE
ARQUITECTURA DE SOFTWARE
ESTILOS DE ARQUITECTURA
DISTRIBUIDOS

II SEMESTRE – 2026 / PROFESOR: EDUARD CORREA


---

## Diapositiva 3

Agenda
Fundamentos de lo distribuido
Arquitectura Basada en Servicios

Arquitectura Orientada a Servicios (SOA)
Arquitectura de Microservicios
Arquitectura Basada en Eventos (EDA)
Síntesis: comparar y decidir


---

## Diapositiva 4

Estilos Distribuidos
¿Por qué distribuir?
Lo que se gana

Lo que se paga

• Escalar y desplegar partes del sistema por separado
• Aislamiento de fallos entre componentes
• Autonomía de equipos (Ley de Conway)
• Libertad tecnológica por servicio
• Menor riesgo por cambio desplegado

• Latencia y una red que no es confiable
• Consistencia eventual y transacciones distribuidas
• Observabilidad y depuración más difíciles
• Versionado de contratos entre equipos
• Costo operativo: plataforma, CI/CD, guardias

Primera Ley: todo en arquitectura es un trade-off. Distribuir es una decisión de negocio, no de moda.


---

## Diapositiva 5

Estilos Distribuidos
Las 8 falacias de la computación distribuida
1. La red es confiable
Timeouts, reintentos con
backoff, circuit breakers

2. La latencia es cero
Evitar cadenas largas de
llamadas síncronas

3. El ancho de banda es
infinito
Payloads pequeños; evitar APIs
"conversadoras"

4. La red es segura
mTLS y zero trust también
entre servicios

5. La topología no cambia
Service discovery; nada de IPs
fijas

6. Hay un solo administrador
Acuerdos entre equipos,
plataforma y SLOs

7. El transporte no cuesta
Serialización y egress de nube
cuestan dinero

8. La red es homogénea
Protocolos y contratos
interoperables

Deutsch et al., Sun Microsystems (1994–1997); retomadas en Richards & Ford (2025), cap. 9.


---

## Diapositiva 6

Estilos Distribuidos
Otros desafíos de lo distribuido
Logging distribuido

Transacciones distribuidas

Contratos y versionado

Una solicitud atraviesa N servicios: sin
correlation ID y trazas, la causa raíz se
pierde.
Hoy: OpenTelemetry + trazas
distribuidas.

ACID se vuelve BASE: disponibilidad
básica, estado flexible, consistencia
eventual.
Hoy: sagas, outbox y ejecución
durable.

Cada interfaz entre equipos es un
contrato que no se puede romper en
un despliegue.
Hoy: OpenAPI/AsyncAPI + pruebas de
contrato.


---

## Diapositiva 7

Estilos Distribuidos
Cuanto arquitectónico
Cuanto arquitectónico: artefacto desplegable de forma independiente, con alta cohesión funcional, alto acoplamiento
estático y acoplamiento dinámico sincrónico (Ford et al., 2021).

Acoplamiento estático

Acoplamiento dinámico

¿Por qué importa?

Cómo está cableado: BD, librerías,
contratos, infraestructura compartida.

Cómo se comunica en ejecución:
síncrono o asíncrono, coreografía u
orquestación.

Cada cuanto puede tener sus propias
características (escala, disponibilidad,
seguridad). Una BD o UI compartida
colapsa todo a 1 cuanto.


---

## Diapositiva 8

Estilos Distribuidos
Partición técnica vs. de dominio
Estilo

Partición

Granularidad típica

Datos

Cuantos

Basada en Servicios

Dominio

Gruesa: 4–12 servicios

BD compartida (particionable)

1 a muchos

Orientada a Servicios

Técnica

Capas de servicios + ESB

Pocas BD compartidas

1 a muchos*

Microservicios

Dominio

Fina: un contexto acotado

BD por servicio

Muchos

Basada en Eventos

Técnica

Procesadores de eventos

Variable

1 a muchos

Dominio → un cambio de negocio queda localizado en un servicio. Técnica → el cambio cruza capas y equipos.
* En SOA el motor de orquestación actúa como un gran punto de acoplamiento.


---

## Diapositiva 9 [VISUAL]

> Imagen: `img/3-distribuidos/p-09.png`

Estilos Distribuidos
Granularidad: un espectro
Piensa multigranular
• Macro-servicios ≈ Basada en Servicios: menos
piezas, más simple.
• Mini-servicios: dominio con BD propia, sin llegar
a lo mínimo.
• Microservicios: máximo desacople, máxima
complejidad operativa.
• La granularidad se justifica con características de
arquitectura, no con la etiqueta.

**Contenido visual (transcrito de la imagen):**

**"Think Multigrained, Not Just Micro"** (gráfico de Gartner): de izquierda a derecha, *(Macro) Services* (dominios de servicio dentro de una aplicación monolítica sobre un App Server y un Data Store) → *Miniservices* (dominios de servicio, cada uno con su runtime; data stores compartidos o propios) → *Microservices* (Feature A–D, cada uno con su runtime y su data store). La flecha superior dice "Looser Coupling, Greater Agility" (hacia micro); la inferior, "Lower Complexity, Easier to Run" (hacia macro).


---

## Diapositiva 10

Estilos Distribuidos
Mapa de la sesión
1

2

3

4

Basada en Servicios

SOA

Microservicios

Basada en Eventos

El pragmático
Servicios de dominio gruesos
y BD compartida.

La lección histórica
Reutilización empresarial
orquestada por un ESB.

Desacople extremo
Un contexto acotado = un
servicio con sus datos.

Reaccionar a hechos
Comunicación asíncrona y
difusión de eventos.


---

## Diapositiva 11 [VISUAL]

> Imagen: `img/3-distribuidos/p-11.png`

ESTILO DE ARQUITECTURA:
BASADA EN SERVICIOS


---

## Diapositiva 12

Arquitectura Basada en Servicios
Introducción
Estilo distribuido con servicios de dominio de grano grueso que se despliegan por separado y suelen compartir una
base de datos. Es de los estilos más pragmáticos y populares para aplicaciones de negocio.

4–12

≈7

1

servicios de dominio por aplicación

servicios en promedio

base de datos, típicamente compartida


---

## Diapositiva 13 [VISUAL]

> Imagen: `img/3-distribuidos/p-13.png`

Arquitectura Basada en Servicios
Topología
• UI desplegada por separado
• Servicios de dominio gruesos, desplegados de
forma independiente
• BD compartida: SQL y joins como en un
monolito
• Acceso remoto por REST; también mensajería,
gRPC/RPC
• Normalmente 1 instancia por servicio; varias
→ balanceador de carga

**Contenido visual (transcrito de la imagen):**

Diagrama: *User Interface* → 4 servicios de dominio (cada uno con componentes) → una sola *Database* compartida.


---

## Diapositiva 14 [VISUAL]

> Imagen: `img/3-distribuidos/p-14.png`

Arquitectura Basada en Servicios
Variantes de topología

UI: única, por dominio o por servicio

BD: única, por dominio o por servicio

**Contenido visual (transcrito de la imagen):**

**Variantes de topología** (6 diagramas):
- UI: *Single Monolithic User Interface*, *Domain-Based User Interface* (una UI por dominio), *Service-Based User Interface* (una UI por servicio).
- BD: una BD única, BD por dominio (2 bases), BD por servicio (4 bases).


---

## Diapositiva 15 [VISUAL]

> Imagen: `img/3-distribuidos/p-15.png`

Arquitectura Basada en Servicios
Capa de API (opcional)
Úsala cuando…
• Expones funcionalidad a sistemas externos
• Consolidas lo transversal: seguridad, métricas, auditoría,
descubrimiento

Evita…
• Meter lógica de negocio u orquestación en el gateway: se
convierte en un nuevo monolito

**Contenido visual (transcrito de la imagen):**

Diagrama: *User Interface* → **API Layer (Proxy or Gateway)** → 4 servicios → *Database* compartida.


---

## Diapositiva 16 [VISUAL]

> Imagen: `img/3-distribuidos/p-16.png`

Arquitectura Basada en Servicios
Diseño interno del servicio
• Cada servicio es un "mini-monolito": diseño en capas (fachada API →
negocio → persistencia) o por subdominios, como un monolito
modular.
• La fachada API orquesta la solicitud de negocio dentro del servicio.
• Recomendación: partición por subdominios y reglas de dependencia
verificadas en CI con fitness functions (ArchUnit, NetArchTest, Spring
Modulith).

**Contenido visual (transcrito de la imagen):**

Diseño interno de un servicio:
- **Layered design (technical partitioning):** API Facade Layer → Business Logic Layer → Persistence Layer.
- **Domain design (domain partitioning):** API Facade Layer → componentes agrupados por subdominio.


---

## Diapositiva 17

Arquitectura Basada en Servicios
Transacciones: ACID vs. BASE
Basada en Servicios

Microservicios

Granularidad

Gruesa

Fina

Transacción

ACID local dentro del servicio

BASE: sagas entre servicios

Consistencia

Fuerte

Eventual

Costo de un cambio

Probar todo el servicio

Probar solo el servicio afectado

Si la UI o el gateway orquestan dos o más servicios en una transacción, ya necesitas sagas o BASE.


---

## Diapositiva 18 [VISUAL]

> Imagen: `img/3-distribuidos/p-18.png`

Arquitectura Basada en Servicios
Partición de la base de datos

✗ Una librería de entidades: un cambio de tabla impacta a todos

✓ Librerías por dominio lógico: el cambio queda localizado

Hoy: esquema por dominio, ownership explícito de tablas y migraciones versionadas (Flyway, Liquibase).

**Contenido visual (transcrito de la imagen):**

**Partición de la base de datos:**
- ✗ Cada servicio usa una `single_shared_lib` (todos los objetos de entidad) contra un solo esquema: "un cambio de tabla impacta a todos los servicios".
- ✓ Librerías por dominio (`customer_entities_lib`, `invoicing_entities_lib`, `order_entities_lib`, `tracking_entities_lib`, más `common_entities_lib`) y la BD dividida lógicamente en *tracking, order, invoicing, customer, common*: "la partición lógica ayuda a controlar el cambio".


---

## Diapositiva 19 [VISUAL]

> Imagen: `img/3-distribuidos/p-19.png`

Arquitectura Basada en Servicios
Ejemplo: reciclaje de dispositivos
Cotización

Recepción

Evaluación

Contabilidad

Reciclaje

Reportes

• Estado del artículo: el cliente consulta en cualquier momento.
• Evaluación cambia sin parar → el cambio vive en un solo servicio:
agilidad, testabilidad y desplegabilidad.
• Escalabilidad, tolerancia a fallos y seguridad se ajustan por servicio.

**Contenido visual (transcrito de la imagen):**

**Ejemplo de reciclaje de dispositivos:**
- *Receiving User Interface* → Receiving Service, Assessment Service.
- *Recycling and Accounting User Interface* → Recycling Service, Accounting Service, Reporting Service.
- Todos los anteriores → una Database interna.
- Separados por una línea (lado externo): *Customer User Interface (Web and Kiosk)* → Quoting Service, Item Status Service → su propia Database (sincronizada con la interna).


---

## Diapositiva 20 [VISUAL]

> Imagen: `img/3-distribuidos/p-20.png`

Arquitectura Basada en Servicios
Ratings de características
• Sin 5★, pero 4★ en mantenibilidad, testabilidad, desplegabilidad y
evolutividad → mejor time-to-market.
• Costo $$ y simplicidad 3★: de los distribuidos más baratos y fáciles de
implementar.
• Elasticidad 2★: se escalan servicios grandes, se replica más de lo
necesario.
• Confiable: poco tráfico entre servicios y pocas transacciones distribuidas.

**Contenido visual (transcrito de la imagen):**

**Ratings de Basada en Servicios:** costo $$ · partición Dominio · cuantos 1 a muchos · simplicidad ★★★ · modularidad ★★★ · mantenibilidad ★★★★ · testabilidad ★★★★ · desplegabilidad ★★★★ · evolutividad ★★★★ · capacidad de respuesta ★★★ · escalabilidad ★★★ · elasticidad ★★ · tolerancia a fallas ★★★.


---

## Diapositiva 21

Arquitectura Basada en Servicios
Cuándo usarla y cuándo no
Úsala si…

Evítala si…

• El dominio tiene 4–12 áreas claras (encaja con DDD)
• Necesitas ACID y consistencia fuerte
• Quieres modularidad sin el "infierno de la granularidad"
• Presupuesto y equipo moderados; migras desde un
monolito

• Necesitas elasticidad extrema o escalar piezas muy finas
• Hay muchos equipos que deben desplegar de forma
autónoma
• La carga es mayoritariamente asíncrona o de streaming

"Un Ferrari para ir al trabajo a 50 km/h: se ve genial, pero es un desperdicio."


---

## Diapositiva 22

Arquitectura Basada en Servicios
Tendencia 2026: el camino evolutivo
Monolito modular

Un despliegue; límites de módulo
verificados en CI.

Basada en Servicios

Cuando necesitas desplegar o
escalar dominios por separado.

Microservicios selectivos

Solo el dominio que exige
elasticidad, aislamiento o un equipo
autónomo.

Regla práctica: empieza modular y distribuye cuando la evidencia —métricas, equipos, características— lo exija, no la
moda.


---

## Diapositiva 23

Arquitectura Basada en Servicios
Buenas prácticas
✓

Un servicio = un dominio de negocio, no una entidad

✓

Partición lógica de la BD con ownership de tablas

✓

Evita llamadas servicio a servicio; si aparecen, revisa
límites

✓

Fachada API estable y versionada por servicio

✓

Gateway solo para aspectos transversales

✓

Fitness functions en CI para proteger los límites

✓

Observabilidad desde el día 1: correlation ID y trazas

✓

ADR con la decisión y sus disparadores de cambio


---

## Diapositiva 24 [VISUAL]

> Imagen: `img/3-distribuidos/p-24.png`

ESTILO DE ARQUITECTURA:
ORIENTADA A SERVICIOS (SOA)


---

## Diapositiva 25

Arquitectura Orientada a Servicios
Contexto histórico

1

2

3

4

5

6

Fin de los 90

2000s

2010s

2014

2020s

2025–26

Fusiones; licencias
de SO y BD costosas
→ reutilizar todo

SOAP, WS-*, UDDI,
BPEL y el ESB como
corazón

APIs REST, gateways
y la economía de
APIs

Microservicios:
reacción a los
límites de SOA

Plataformas de
integración, APIled, event mesh

Agentes de IA: MCP
y A2A reabren
contratos y
registros


---

## Diapositiva 26 [VISUAL]

> Imagen: `img/3-distribuidos/p-26.png`

Arquitectura Orientada a Servicios
Topología y taxonomía
Servicios de negocio
Definidos por el negocio: entradas y salidas, sin código.

Servicios empresariales
Implementaciones atómicas reutilizables: CrearCliente.

Servicios de aplicación
De un solo equipo, sin pretensión de reúso.

Servicios de infraestructura
Monitoreo, logging, autenticación y autorización.

**Contenido visual (transcrito de la imagen):**

**Taxonomía de SOA** (de arriba a abajo): *Business Services* (BS) ↔ **Enterprise Service Bus** (*Orchestration Engine* + *Integration Hub*) ↔ *Enterprise Services* (ES); abajo, *Application Services* (AS) e *Infrastructure Services* (IS).


---

## Diapositiva 27 [VISUAL]

> Imagen: `img/3-distribuidos/p-27.png`

Arquitectura Orientada a Servicios
Motor de orquestación (ESB)
• Une servicios de negocio y empresariales: coordina
transacciones y transforma mensajes.
• Todas las solicitudes pasan por él, incluso las internas: ahí
vive la lógica.
• Hub de integración con paquetes y sistemas legados.
• Ley de Conway: el equipo del ESB se vuelve fuerza política… y
cuello de botella.

**Contenido visual (transcrito de la imagen):**

**Ejemplo de orquestación por el ESB:** CreateQuote → ESB → CreateCustomer y CalcQuote → ESB → AddDriver, AddVehicle, CheckDMV → ESB → WriteAudit. Cada paso pasa por el bus.


---

## Diapositiva 28 [VISUAL]

> Imagen: `img/3-distribuidos/p-28.png`

Arquitectura Orientada a Servicios
Reutilización ⇒ acoplamiento

Cada división con su propio Cliente

Un Cliente canónico reutilizado por todas

La reutilización agresiva es acoplamiento agresivo: despliegues coordinados, pruebas holísticas y cambios riesgosos.

**Contenido visual (transcrito de la imagen):**

**Reutilización ⇒ acoplamiento** (aseguradora): a la izquierda, 6 divisiones (Auto and Homeowners, Life, Commercial, Disability, Casualty, Travel), cada una con su propio Cliente; a la derecha, las 6 dependen de un único servicio **Customer** canónico.


---

## Diapositiva 29

Arquitectura Orientada a Servicios
Roles… y su eco en 2026
Registro / Broker

publica

descubre

Proveedor

SOA clásico

Agentes de IA (2025–26)

WSDL: contrato

Esquema de herramienta MCP, Agent Card
A2A

UDDI: registro

MCP Registry, registros de agentes

ESB: mediación

Gateways de agentes

BPEL: orquestación

Agente orquestador

Consumidor
invoca

Las lecciones de SOA aplican: contratos estables, registros
gobernados y cero lógica escondida en el medio.


---

## Diapositiva 30 [VISUAL]

> Imagen: `img/3-distribuidos/p-30.png`

Arquitectura Orientada a Servicios
Del ESB a las APIs

Hub & spoke: exposición vía runtime de integración
Gateway externo: nace la economía de APIs

Microservicios desacoplados del hub

**Contenido visual (transcrito de la imagen):**

**Del ESB a las APIs** (3 diagramas): (1) *hub & spoke*: las aplicaciones de engagement acceden a los sistemas de registro a través de un *integration runtime*; (2) aparece un *Exposure gateway (external)* que expone servicios/APIs hacia afuera; (3) aplicaciones de microservicios desacopladas del hub, junto al gateway.


---

## Diapositiva 31

Arquitectura Orientada a Servicios
SOA vs. Microservicios
Dimensión

SOA

Microservicios

Alcance

Empresa: exposición de servicios

Aplicación: arquitectura interna

Filosofía

Maximizar reutilización

Preferir duplicación al acoplamiento

Integración

ESB "inteligente"

Endpoints inteligentes, tuberías tontas

Datos

Pocas BD compartidas

BD por servicio

Partición

Técnica (capas)

Dominio (contexto acotado)

Gobierno

Central: equipo de integración

Federado: equipos autónomos


---

## Diapositiva 32 [VISUAL]

> Imagen: `img/3-distribuidos/p-32.png`

Arquitectura Orientada a Servicios
Ratings de características
• La arquitectura de propósito general más particionada técnicamente
jamás intentada.
• Ingeniería moderna en 1★: mantenibilidad, testabilidad, desplegabilidad,
evolutividad.
• Escalabilidad 4★ gracias al esfuerzo de los proveedores (replicación de
sesiones).
• Costo $$$$ y simplicidad 1★: hereda desventajas del monolito y de lo
distribuido.

**Contenido visual (transcrito de la imagen):**

**Ratings de SOA:** costo $$$$ · partición Técnica · cuantos 1 a muchos · simplicidad ★ · modularidad ★★★★ · mantenibilidad ★ · testabilidad ★ · desplegabilidad ★ · evolutividad ★ · capacidad de respuesta ★★ · escalabilidad ★★★★ · elasticidad ★★★ · tolerancia a fallas ★★★.


---

## Diapositiva 33

Arquitectura Orientada a Servicios
SOA en 2026: ¿dónde sigue viva?
Dónde la encontrarás

Si heredas un ESB

• Banca, seguros y gobierno: cores legados detrás de un ESB
• Integración B2B con contratos SOAP/XML
• Estándares sectoriales como BIAN en banca
• Plataformas de integración comerciales (IBM, TIBCO,
MuleSoft…)

• Mapea flujos y dueños antes de tocar nada
• Strangler fig: expón vía API gateway y saca la lógica del bus
• Pasa de orquestación central a eventos donde aplique
• La "preparación para IA" se usa hoy como argumento para
financiar la modernización de integraciones


---

## Diapositiva 34 [VISUAL]

> Imagen: `img/3-distribuidos/p-34.png`

ESTILO DE ARQUITECTURA:
MICROSERVICIOS


---

## Diapositiva 35

Arquitectura de Microservicios
Origen y filosofía
14

BC

≠

2014

DDD

Principio

Martin Fowler y James Lewis
describen el estilo y sus características
comunes.

El contexto acotado se vuelve la
unidad física de despliegue: código y
datos acoplados dentro, nunca fuera.

Preferir la duplicación al
acoplamiento: la reutilización acopla
por herencia o composición.


---

## Diapositiva 36 [VISUAL]

> Imagen: `img/3-distribuidos/p-36.png`

Arquitectura de Microservicios
Topología
• Servicios pequeños de propósito único
• Cada uno con su proceso, su BD y sus dependencias

• Capa API opcional: proxy o gateway
• Contenedores; Kubernetes es hoy la base de facto
• Todo es llamada de red: latencia y seguridad en cada
endpoint

**Contenido visual (transcrito de la imagen):**

Diagrama: *Client requests* → **API layer** → 5 servicios, cada uno con sus módulos y **su propia Database**; abajo, un canal de mensajería que comunica algunos servicios.


---

## Diapositiva 37

Arquitectura de Microservicios
Contexto acotado y aislamiento de datos
BD por servicio

Trampa de entidad

Sin esquemas compartidos ni la BD como punto de
integración.

No modeles servicios como tablas: ClienteService,
ProductoService…

Fuente de verdad

Persistencia políglota

Un dominio es dueño del dato; los demás consultan,
replican o cachean.

Cada servicio elige el almacenamiento que mejor le sirve,
sin afectar a otros.


---

## Diapositiva 38

Arquitectura de Microservicios
Granularidad
"El término microservicio es una etiqueta, no una descripción." — Martin Fowler
Propósito

Transacciones

Coreografía

Cohesión funcional extrema: un
comportamiento significativo para el
negocio.

Entidades que cooperan en una
transacción sugieren un mismo
servicio.

Si los servicios necesitan conversar
mucho, reagrúpalos.

Itera: casi nunca se acierta la granularidad al primer intento.


---

## Diapositiva 39 [VISUAL]

> Imagen: `img/3-distribuidos/p-39.png`

Arquitectura de Microservicios
Desintegradores vs. integradores
¿Cuándo partir?
•
•
•
•
•
•

Alcance y función
Volatilidad del código
Escalabilidad y throughput
Tolerancia a fallos
Seguridad
Extensibilidad

¿Cuándo unir?
•
•
•
•

Transacciones de BD
Flujo de trabajo y coreografía
Código compartido
Relaciones de datos

**Contenido visual (transcrito de la imagen):**

**Granularidad:** servicios de tamaño creciente entre dos fuerzas. *Granularity disintegrators* ("When should I break apart a service?") empujan hacia servicios más pequeños; *Granularity integrators* ("When should I put services back together?") empujan hacia servicios más grandes.


---

## Diapositiva 40 [VISUAL]

> Imagen: `img/3-distribuidos/p-40.png`

Arquitectura de Microservicios
Desintegradores en acción

Volatilidad del código

Escalabilidad

Tolerancia a fallos

Seguridad

**Contenido visual (transcrito de la imagen):**

**Desintegradores en acción** (un *Notification Service* con SMS, Email y Postal letter):
- **Volatilidad del código:** SMS y Email cambian poco, Postal letter cambia seguido → *Electronic Notification Service* (SMS + Email) y *Postal Letter Notification Service*.
- **Escalabilidad:** SMS 220.000/min, Email 500/min, Postal letter 1/min → un servicio por canal.
- **Tolerancia a fallos:** Email falla siempre; SMS y Letter rara vez → separar Email para que no tumbe a los demás.
- **Seguridad:** en un *Profile Service*, Profile info (baja necesidad de seguridad) y Credit card info (alta) → *Profile Service* y *Wallet Service*.


---

## Diapositiva 41

Arquitectura de Microservicios
Capa de API
Úsala para

No la uses para

• Enrutamiento y proxy
• Autenticación y rate limiting
• Descubrimiento de servicios
• Backend for Frontend (BFF) por canal

• Orquestar o mediar lógica de negocio
• Transformaciones de dominio
• Convertirla en un "ESB con otro nombre"

Los mediadores son propios de la partición técnica; los microservicios particionan por dominio.


---

## Diapositiva 42 [VISUAL]

> Imagen: `img/3-distribuidos/p-42.png`

Arquitectura de Microservicios
Reutilización operacional
• Monitoreo, logging y circuit breakers sí se benefician de
ser comunes.
• Sidecar: componente operativo en cada servicio,
mantenido por un equipo de plataforma.
• Service mesh: los sidecars conectados forman un plano
de control unificado.
• Service discovery → elasticidad.

**Contenido visual (transcrito de la imagen):**

Diagrama: dos servicios, cada uno con dominios, su Database y un **Sidecar** (Circuit breaker, Logging, Monitoring…); los sidecars se conectan a un **Service plane** común.


---

## Diapositiva 43 [VISUAL]

> Imagen: `img/3-distribuidos/p-43.png`

Arquitectura de Microservicios
Frontends

UI monolítica sobre microservicios

Micro-frontends: la UI también se parte por dominio

Criterio: micro-frontends cuando varios equipos de UI necesitan desplegar por separado.

**Contenido visual (transcrito de la imagen):**

- **UI monolítica:** una *Monolithic user interface* → API layer → servicios con su BD.
- **Micro-frontends:** un *Microfrontend* compuesto por varios *UI component*, cada uno conectado a su servicio a través de la API layer.


---

## Diapositiva 44

Arquitectura de Microservicios
Comunicación
Síncrona

Asíncrona

Cómo

REST o gRPC: el llamador espera

Mensajes o eventos: no espera

Ventaja

Simple, respuesta inmediata

Desacople temporal, absorbe picos

Riesgo

Fallos en cascada, acoplamiento dinámico

Consistencia eventual, depuración difícil

Patrones

Timeouts, reintentos, circuit breaker

Outbox, idempotencia, dead-letter queue

Consciente del protocolo: cada servicio sabe cómo llamar a otro. Heterogéneo: cada uno puede usar su stack.


---

## Diapositiva 45 [VISUAL]

> Imagen: `img/3-distribuidos/p-45.png`

Arquitectura de Microservicios
Coreografía vs. orquestación

Coreografía: sin coordinador central

Fiel al contexto acotado y rápida; errores y visibilidad son
difíciles.

Orquestación: un mediador dueño del flujo

Más acoplamiento, pero errores y estado centralizados.

**Contenido visual (transcrito de la imagen):**

- **Coreografía:** "Place an order to purchase a book" → API layer → Order placement (*workflow owner*), que llama a Payment (*pay for order*) e Inventory (*update inventory*); los servicios se comunican entre sí.
- **Orquestación:** API layer → un servicio **Place order** (*workflow owner*) que coordina Order placement, Inventory y Payment.


---

## Diapositiva 46 [VISUAL]

> Imagen: `img/3-distribuidos/p-46.png`

Arquitectura de Microservicios
Transacciones y sagas
¡No lo hagas!
Necesitar transacciones entre servicios
suele indicar granularidad excesiva.
Si es inevitable: saga con transacciones
compensatorias y estado pendiente
hasta el éxito global.

Saga: camino feliz

Saga: compensación ante error

**Contenido visual (transcrito de la imagen):**

**Sagas** ("Register a new customer"):
- **Camino feliz:** API layer → Service → Customer profile y Credit card wallet, cada uno con su BD; las dos operaciones se confirman.
- **Compensación:** pasos 1–7: el servicio llama a Customer profile (2) y a Credit card wallet (3); uno falla, y el servicio envía transacciones compensatorias (4–6) para deshacer lo ya hecho antes de responder el error (7).


---

## Diapositiva 47 [VISUAL]

> Imagen: `img/3-distribuidos/p-47.png`

Arquitectura de Microservicios
Ratings de características
• 5★ en modularidad, mantenibilidad, testabilidad, desplegabilidad,
evolutividad, escalabilidad y tolerancia a fallos.
• Costo $$$$$ y simplicidad 1★: el estilo más caro.
• Capacidad de respuesta 2★: red + seguridad en cada endpoint →
caching, replicación, coreografía.
• Depende de la automatización: sin CI/CD ni observabilidad no funciona.

**Contenido visual (transcrito de la imagen):**

**Ratings de Microservicios:** costo $$$$$ · partición Dominio · cuantos 1 a muchos · simplicidad ★ · modularidad ★★★★★ · mantenibilidad ★★★★★ · testabilidad ★★★★★ · desplegabilidad ★★★★★ · evolutividad ★★★★★ · capacidad de respuesta ★★ · escalabilidad ★★★★★ · elasticidad ★★★★ · tolerancia a fallas ★★★★★.


---

## Diapositiva 48

Arquitectura de Microservicios
La realidad en 2025–2026

82%

46%

>90%

de usuarios de contenedores corre Kubernetes
en producción (CNCF, 2026)

de desarrolladores backend opera
microservicios (CNCF/SlashData, 2025)

menos costo de infraestructura en un servicio
de Prime Video al consolidarlo (2023)

Los microservicios son mainstream, no default. La pregunta no es "¿microservicios sí o no?" sino "¿qué partes
necesitan serlo?"


---

## Diapositiva 49

Arquitectura de Microservicios
Antipatrones frecuentes
✗ Monolito distribuido

✗ Nanoservicios

✗ BD compartida encubierta

Servicios que deben desplegarse
juntos.

Más red que lógica de negocio.

Integración vía tablas de otro servicio.

✗ Cadenas síncronas largas

✗ Servicios de entidad

✗ Microservicios por moda

5 servicios al 99,9% ⇒ ≈99,5% de
disponibilidad.

Un CRUD por tabla: la trampa de
entidad.

Sin plataforma, sin observabilidad, sin
equipos.


---

## Diapositiva 50

Arquitectura de Microservicios
¿Estás listo para microservicios?
☐

☐

☐

Organización: Equipos alineados a dominios (Team
Topologies), ownership de punta a punta

Observabilidad: OpenTelemetry, trazas distribuidas y SLOs

Datos: Estrategia de consistencia eventual y de reportes

☐

Plataforma: CI/CD por servicio, IaC y una plataforma interna
(IDP)

☐

Contratos: OpenAPI/AsyncAPI versionados y pruebas de
contrato

☐

Métricas: DORA: frecuencia, lead time, tasa de fallos,
recuperación

¿Menos de 4? Empieza por monolito modular o Basada en Servicios.


---

## Diapositiva 51 [VISUAL]

> Imagen: `img/3-distribuidos/p-51.png`

ESTILO DE ARQUITECTURA:
BASADA EN EVENTOS (EDA)


---

## Diapositiva 52 [VISUAL]

> Imagen: `img/3-distribuidos/p-52.png`

Arquitectura Basada en Eventos
Solicitudes vs. eventos
Basado en solicitudes
Un orquestador ordena a procesadores: determinista y
controlado.

Basado en eventos
Los componentes reaccionan a hechos que ya ocurrieron:
asíncrono y desacoplado.
Modelo basado en solicitudes: un orquestador

Evento = hecho inmutable en pasado: PedidoCreado, PagoAplicado.

**Contenido visual (transcrito de la imagen):**

**Modelo basado en solicitudes:** *Request* → **Request Orchestrator** (con *Request State*) → 3 *Request Processor* (cada uno con su estado) → *Database*.


---

## Diapositiva 53

Arquitectura Basada en Eventos
Tipos de mensaje
Tipo

Semántica

Ejemplo

Acoplamiento

Comando

"Haz esto": un receptor

AplicarPago

Alto

Evento de notificación

"Esto pasó": n suscriptores

PedidoCreado {id}

Bajo

Transferencia de estado

El evento lleva los datos

PedidoCreado {id, ítems, total}

Bajo; más tráfico

Event sourcing

El log de eventos es la fuente de verdad

Saldo = Σ movimientos

Alto en el modelo

Confundir comando con evento es la fuente más común de acoplamiento oculto.


---

## Diapositiva 54 [VISUAL]

> Imagen: `img/3-distribuidos/p-54.png`

Arquitectura Basada en Eventos
Topología broker
• Evento iniciador: arranca el flujo
• Broker: canales federados por dominio (RabbitMQ,
Kafka…)
• Procesador: hace una tarea y anuncia lo que hizo
• Evento de procesamiento: otros reaccionan… hasta
que nadie se interesa

**Contenido visual (transcrito de la imagen):**

**Topología broker:** *Initiating Event* → *Event Channel* → *Event Processor*, que emite un *Processing Event* → otro *Event Channel* → otros *Event Processor*, y así sucesivamente. No hay coordinador central.


---

## Diapositiva 55 [VISUAL]

> Imagen: `img/3-distribuidos/p-55.png`

Arquitectura Basada en Eventos
Broker: ejemplo de pedidos
• PlaceOrder → OrderPlacement guarda el pedido y emite order-created.
• Notification, Payment e Inventory reaccionan en paralelo.
• Buena práctica: cada procesador anuncia lo que hizo, aunque hoy nadie
escuche → extensibilidad.

**Contenido visual (transcrito de la imagen):**

**Broker, pedidos:** Purchasing Book (*Initiating Event*) → [PlaceOrder] → **Order Placement** → [order-created] → **Payment**, **Inventory** y **Notification** en paralelo. Payment → [payment-applied] o [payment-denied]; Inventory → [inventory-updated] → **Warehouse** → [inventory-resupplied]; [payment-applied] → **Order Fulfillment** → [order-fulfilled] → **Shipping** → [order-shipped]; Notification → [email-sent].


---

## Diapositiva 56

Arquitectura Basada en Eventos
Broker: trade-offs
Desventajas

El precio

Procesadores muy desacoplados

Control del flujo de trabajo

Alta escalabilidad

Manejo de errores

• Nadie conoce el estado global del flujo.
• Si Payment falla, el proceso queda atascado.
• El evento iniciador no se puede reenviar.

Alta capacidad de respuesta

Recuperabilidad

Alto rendimiento

Capacidad de reinicio

Alta tolerancia a fallos

Inconsistencia de datos

Ventajas


---

## Diapositiva 57 [VISUAL]

> Imagen: `img/3-distribuidos/p-57.png`

Arquitectura Basada en Eventos
Topología mediador

Varios mediadores por dominio reducen el punto único de falla.

Tipo de evento

Mediador

Simple

Apache Camel, Spring Integration

Difícil

BPEL (hoy legado)

Complejo, con humanos

BPM: Camunda

2026

Temporal, AWS Step Functions, Camunda 8

Clasifica los eventos y enrútalos siempre por un mediador simple.

**Contenido visual (transcrito de la imagen):**

**Topología mediador:** *Initiating Event* → *Event Queue* → **Event Mediator** → 4 *Event Channel* → 4 *Event Processor*.


---

## Diapositiva 58 [VISUAL]

> Imagen: `img/3-distribuidos/p-58.png`

Arquitectura Basada en Eventos
Mediador: ejemplo de pedidos

Pasos que conoce el mediador

Ejecución paso a paso

**Contenido visual (transcrito de la imagen):**

**Mediador, pedidos** (pasos que conoce el mediador):
1. Place Order: crear el pedido.
2. Process Order: email al cliente (pedido recibido), aplicar el pago, descontar inventario. Los eventos de estos pasos son concurrentes.
3. Fulfill Order: empacar el pedido; pedir más stock al proveedor si hace falta.
4. Ship Order: email al cliente (pedido listo para envío); enviar el pedido.
5. Notify Customer: email al cliente (pedido enviado).

A la derecha, la ejecución: el *Event Mediator* recorre STEP 1–5 enviando cada evento a su canal (Order Placement, Notification, Payment, Inventory, Order Fulfillment, Warehouse, Shipping).


---

## Diapositiva 59

Arquitectura Basada en Eventos
Mediador: trade-offs
Ventajas

Desventajas

Control del flujo de trabajo

Más acoplamiento entre procesadores

Manejo de errores

Menor escalabilidad

Recuperabilidad

Menor rendimiento

Capacidad de reinicio

Menor tolerancia a fallos

Mejor consistencia de datos

Modelar flujos complejos es difícil

¿Broker o mediador?
• Broker: notificación y difusión; máximo
rendimiento.
• Mediador: procesos de negocio con estado y
errores controlados.
• En la práctica conviven en el mismo sistema.


---

## Diapositiva 60 [VISUAL]

> Imagen: `img/3-distribuidos/p-60.png`

Arquitectura Basada en Eventos
Capacidades asíncronas
Respuesta ≠ rendimiento
• Síncrono: el usuario espera 3.100 ms.
• Asíncrono: confirma en 25 ms; el trabajo sigue
en segundo plano.
• Costo: el manejo de errores se complica.

**Contenido visual (transcrito de la imagen):**

- **Síncrono (REST):** Event Producer → Event Consumer: 50 ms de ida + 3.000 ms de procesamiento + 50 ms de vuelta = el usuario espera **3.100 ms**.
- **Asíncrono (cola):** el productor deja el mensaje en la cola en 25 ms y sigue (**25 ms** de respuesta); el consumidor procesa sus 3.000 ms en segundo plano.


---

## Diapositiva 61 [VISUAL]

> Imagen: `img/3-distribuidos/p-61.png`

Arquitectura Basada en Eventos
Manejo de errores
• El consumidor delega el error al workflow processor y
sigue con el siguiente mensaje.
• El procesador repara (regla o ML) y reenvía; si no
puede, va a un dashboard humano.

• Complementos hoy: reintentos con backoff, dead-letter
queues y conteo de intentos de entrega.

**Contenido visual (transcrito de la imagen):**

**Patrón *workflow event*** (Trading Advisor → Trade Placement Service):
1. Trading advisor envía la operación de forma asíncrona.
2. Trade placement detecta un error (*bad trade*).
3. Trade placement envía el mensaje a la cola del *Workflow Processor*.
4. El Workflow processor corrige la operación.
5. El Workflow processor la reenvía a la cola original.
6. La operación corregida se procesa con éxito.


---

## Diapositiva 62 [VISUAL]

> Imagen: `img/3-distribuidos/p-62.png`

Arquitectura Basada en Eventos
Prevención de pérdida de datos

Punto de pérdida

Técnica clásica

Práctica 2026

1 · No llega a la cola o el broker cae

Cola persistente + envío síncrono

acks=all; outbox transaccional + CDC

2 · El consumidor cae tras leer

Client acknowledge

Commit manual de offset; consumidor idempotente

3 · Falla al persistir

Transacción ACID + last participant

Exactly-once (productor idempotente + transacciones)

**Contenido visual (transcrito de la imagen):**

Diagrama de los 3 puntos de pérdida: Event Processor A →(1)→ *Event Channel* →(2)→ Event Processor B →(3)→ Database. Técnicas: (1) *Synchronous Send* + *Persistent Queues*, (2) *Client Acknowledge Mode*, (3) *ACID Transactions* + *Last Participant Support*.


---

## Diapositiva 63 [VISUAL]

> Imagen: `img/3-distribuidos/p-63.png`

Arquitectura Basada en Eventos
Broadcast y solicitud-respuesta

Request-reply con correlation ID
Broadcast: el productor no sabe quién escucha

**Contenido visual (transcrito de la imagen):**

- **Broadcast:** un Event Processor publica un *Message* que llega a 3 Event Processors; el productor no sabe quién escucha.
- **Request-reply con correlation ID:** (1) el productor envía el mensaje ID 124 (CID NULL) a la *Request Queue*; (2) espera en la *Reply Queue* un mensaje WHERE CID = 124; (3) el consumidor lo recibe; (4) responde con ID 857, CID 124; (5) la respuesta entra a la Reply Queue junto con otras (CID 120, 122); (6) el productor toma solo la que tiene CID 124.


---

## Diapositiva 64

Arquitectura Basada en Eventos
Contratos de eventos
AsyncAPI 3

CloudEvents (CNCF)

Schema registry

CI como guardián

El "OpenAPI de los eventos":
canales, operaciones y
mensajes.

Envoltura estándar de
metadatos: id, source, type,
time.

Confluent o Apicurio: Avro,
Protobuf o JSON Schema con
reglas de compatibilidad.

Validar el AsyncAPI y la
compatibilidad del esquema
antes del merge.

Diseña cada evento para evolucionar: campos nuevos opcionales; nunca cambies el significado de un campo.


---

## Diapositiva 65

Arquitectura Basada en Eventos
Plataformas en 2026
Plataforma

Modelo

Úsala para

Apache Kafka 4.x

Log distribuido; solo KRaft, sin ZooKeeper

Alto volumen, replay, event sourcing, CDC

Queues for Kafka (KIP-932)

Share groups: consumo cooperativo por mensaje

Colas de trabajo sobre Kafka (GA con Kafka 4.2)

RabbitMQ

Broker de mensajes: colas y enrutamiento

Comandos, task queues, baja latencia

Servicios gestionados

EventBridge, SQS/SNS, Pub/Sub, Event Grid

Equipos pequeños, serverless

Elige por semántica (log vs. cola), no por popularidad.


---

## Diapositiva 66

Arquitectura Basada en Eventos
EDA + IA agéntica
• Los agentes consumen y producen eventos como cualquier
microservicio.

Eventos de negocio

• El backbone de eventos aporta contexto en tiempo real,
desacople y trazabilidad de decisiones.
Agente: el LLM razona

Acciones vía herramientas (MCP)
Nuevos eventos realimentan el ciclo · A2A para colaborar entre agentes

• Ejecución durable para tareas largas y humano en el ciclo.
• Riesgo: agentes con permisos amplios → zero trust y mínimo
privilegio.


---

## Diapositiva 67 [VISUAL]

> Imagen: `img/3-distribuidos/p-67.png`

Arquitectura Basada en Eventos
Ratings de características
• 5★ en capacidad de respuesta, evolutividad y tolerancia a fallos.
• Escalabilidad 4★: balanceo programático de procesadores.
• Simplicidad y testabilidad 2★: flujos dinámicos y no deterministas.
• Costo $$$: más barato que microservicios, más caro que SBA.

**Contenido visual (transcrito de la imagen):**

**Ratings de EDA:** costo $$$ · partición Técnica · cuantos 1 a muchos · simplicidad ★★ · modularidad ★★★★ · mantenibilidad ★★★★ · testabilidad ★★ · desplegabilidad ★★★ · evolutividad ★★★★★ · capacidad de respuesta ★★★★★ · escalabilidad ★★★★ · elasticidad ★★★ · tolerancia a fallas ★★★★★.


---

## Diapositiva 68

Arquitectura Basada en Eventos
¿Solicitudes o eventos?
Basado en solicitudes

Eventos: ventajas

Eventos: desventajas

• Datos estructurados
• Se necesita certeza y control del flujo
• Ej.: consultar el perfil del cliente

Responde mejor a contenido dinámico

Solo consistencia eventual

Mejor agilidad y gestión del cambio

Menos control del flujo

Adaptable y extensible

Menos certeza del resultado

Respuesta y rendimiento

Difícil de probar y depurar

Decisiones en tiempo real


---

## Diapositiva 69

Arquitectura Basada en Eventos
Arquitecturas híbridas
Microservicios + EDA

Basada en Servicios + EDA

Coreografía por eventos entre contextos acotados.

Eventos para notificar entre dominios y absorber picos.

CQRS

Espacio + EDA

Comandos y consultas separados; vistas alimentadas por
eventos.

Data pumps asíncronos hacia la BD en arquitecturas de alta
carga.

Agregar EDA a cualquier estilo elimina cuellos de botella y aporta contrapresión.


---

## Diapositiva 70

Síntesis y Decisión
Comparativo de características
Característica

Basada en Servicios

SOA

Microservicios

EDA

Costo

$$

$$$$

$$$$$

$$$

Partición

Dominio

Técnica

Dominio

Técnica

Simplicidad

★★★★★

★★★★★

★★★★★

★★★★★

Modularidad

★★★★★

★★★★★

★★★★★

★★★★★

Mantenibilidad

★★★★★

★★★★★

★★★★★

★★★★★

Testabilidad

★★★★★

★★★★★

★★★★★

★★★★★

Desplegabilidad

★★★★★

★★★★★

★★★★★

★★★★★

Evolutividad

★★★★★

★★★★★

★★★★★

★★★★★

Capacidad de respuesta

★★★★★

★★★★★

★★★★★

★★★★★

Escalabilidad

★★★★★

★★★★★

★★★★★

★★★★★

Elasticidad

★★★★★

★★★★★

★★★★★

★★★★★

Tolerancia a fallos

★★★★★

★★★★★

★★★★★

★★★★★

**Contenido visual (transcrito de la imagen):**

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


---

## Diapositiva 71

Síntesis y Decisión
¿Cómo decidir?
¿Dominios que deben desplegarse o
escalar por separado?

No → Monolito modular

Sí

¿ACID entre dominios y presupuesto
moderado?

No

Sí → Basada en Servicios

¿Elasticidad extrema, equipos autónomos y
plataforma madura?

Sí → Microservicios
No → SBA + extracción selectiva

+ EDA, en cualquier rama

+ Lecciones de SOA

Si hay reacción a hechos, picos, difusión o tiempo real.

Si integras legados empresariales: API-led, contratos y gobierno.


---

## Diapositiva 72

Síntesis y Decisión
Criterio del arquitecto en la era IA
Auditar una arquitectura propuesta por IA:
• ¿Qué característica de arquitectura justifica cada servicio?

La IA genera en segundos un
diagrama de microservicios con
Kafka.

Tu trabajo es decidir si el negocio
puede pagarlo.

• ¿Cuántos cuantos hay realmente (BD o UI compartidas)?
• ¿Dónde hay transacciones entre servicios?
• ¿Qué pasa si falla la red en cada flecha?
• ¿Quién opera esto a las 3 a. m.?
• ¿Hay un ADR con alternativas descartadas?


---

## Diapositiva 73 [VISUAL]

> Imagen: `img/3-distribuidos/p-73.png`

Bibliografía
Mark Richards & Neal Ford. Fundamentals of Software Architecture:
A Modern Engineering Approach. O'Reilly, 2nd Edition 2025.

Sam Newman. Building Microservices: Design
Grained Systems. O'Reilly, 2nd Edition 2021.

Fine


---

## Diapositiva 74 [VISUAL]

> Imagen: `img/3-distribuidos/p-74.png`

Bibliografía
Neal Ford, Mark Richards, Pramod Sadalage, Zhamak
Dehghani. Software Architecture: The Hard Parts. 1st Edition.
O'Reilly, 2021.


---

## Diapositiva 75 [VISUAL]

> Imagen: `img/3-distribuidos/p-75.png`

¿Tienes alguna pregunta?
eduard.correa@javerianacali.edu.co
https://www.linkedin.com/in/3du4rd/
