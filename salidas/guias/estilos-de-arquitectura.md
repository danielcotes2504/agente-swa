# Guía — Estilos de arquitectura (módulo 5)

Fuente: `material/5-estilos-de-arquitectura/` (Richards & Ford, 2ª ed.). Las citas van como `(mazo, diap. N)`.

> **Para el parcial (segunda parte, tipo certificación AWS):** el caso te da drivers (presupuesto, tamaño del equipo, consistencia, picos, plazos, despliegue independiente). Varias opciones "funcionan": gana la que cumple **todas** las restricciones al **menor costo y complejidad**. La sección 6 explica cómo leer esos casos.

---

## 1. Fundamentos

| Concepto | Lo esencial |
|---|---|
| **Estilo vs. patrón** | El estilo es la estructura general (UI, backend, datos, despliegue). El patrón es una solución de nivel inferior dentro del estilo. Jerarquía: estilo (Microservicios) → patrón (CQRS, Event forward) → patrón de diseño (Builder, Factory) `(1-fundamentos-de-estilos, diap. 5–6)` |
| **Para qué sirve el nombre** | Es una abreviatura entre arquitectos: describe la topología y las características asumidas, buenas y malas `(diap. 8)` |
| **Big Ball of Mud** | Ausencia de estructura. Antipatrón de Foote y Yoder (1997). Cualquier cambio tiene efectos impredecibles `(diap. 9–10)` |
| **Unitaria** | Una sola máquina y un solo software. Hoy casi solo en sistemas embebidos o muy restringidos `(diap. 11–13)` |
| **Cliente/servidor** | Escritorio + servidor de BD → navegador + servidor web (se sigue llamando de dos niveles) → tres niveles (CORBA, DCOM) `(diap. 14–17)` |
| **Monolítico vs. distribuido** | Una unidad de despliegue vs. varias unidades conectadas por protocolos remotos `(diap. 18)` |

**Clasificación** `(diap. 20)`:
- **Monolíticos:** capas, pipeline, microkernel y, en el mazo 2, el monolito modular.
- **Distribuidos:** basada en servicios, eventos, espacio, SOA y microservicios.

### Las 8 falacias (Deutsch y otros, Sun, 1994)

| # | Falacia | Qué rompe | Mitigación (3-distribuidos, diap. 5) |
|---|---|---|---|
| 1 | La red es confiable | Las llamadas remotas fallan | Timeouts, reintentos con backoff, circuit breaker |
| 2 | La latencia es cero | t_remote (ms) ≫ t_local (ns/µs) | Evitar cadenas largas de llamadas síncronas |
| 3 | El ancho de banda es infinito | APIs "conversadoras" saturan la red | Payloads pequeños |
| 4 | La red es segura | La superficie de ataque crece "en magnitudes" | mTLS y zero trust también entre servicios |
| 5 | La topología no cambia | Cambios de routers o firewalls rompen supuestos | Service discovery, nada de IPs fijas |
| 6 | Hay un solo administrador | Docenas de admins que coordinar | Acuerdos entre equipos, plataforma y SLOs |
| 7 | El transporte no cuesta | **Dinero**: hardware, gateways, firewalls, proxies (¡no es latencia!) | Contar serialización y egress de nube |
| 8 | La red es homogénea | Múltiples proveedores de red | Protocolos y contratos interoperables |

⚠ **Trampa frecuente:** confundir la #7 con la #2. "Costo de transporte" significa dinero, no tiempo `(1-fundamentos-de-estilos, diap. 28)`.

Otros desafíos de lo distribuido `(3-distribuidos, diap. 6)`:

| Desafío | Qué pasa | Hoy se resuelve con |
|---|---|---|
| Logging distribuido | Sin correlation ID se pierde la causa raíz | OpenTelemetry |
| Transacciones distribuidas | ACID pasa a BASE | Sagas, outbox, ejecución durable |
| Contratos y versionado | Romper un contrato rompe a otro equipo | OpenAPI/AsyncAPI + pruebas de contrato |

### Cuanto arquitectónico `(3-distribuidos, diap. 7)`
Un cuanto es un artefacto **desplegable de forma independiente**, con alta cohesión funcional, alto acoplamiento estático y acoplamiento dinámico síncrono.
- **Acoplamiento estático:** cómo está cableado (BD, librerías, contratos).
- **Acoplamiento dinámico:** cómo se comunica en ejecución (síncrono/asíncrono, coreografía/orquestación).
- **Clave de examen:** una **BD o UI compartida colapsa todo a 1 cuanto**. Cada cuanto puede tener sus propias características (escala, disponibilidad).

---

## 2. Tabla maestra de ratings (los 8 estilos)

★ = 1 a 5. Monolíticos: `(2-monoliticos, diap. 34)`. Distribuidos: `(3-distribuidos, diap. 70)`.

| Característica | Modular | Capas | Microkernel | Pipeline | **SBA** | **SOA** | **Microserv.** | **EDA** |
|---|---|---|---|---|---|---|---|---|
| Costo | $ | $ | $ | $ | $$ | $$$$ | $$$$$ | $$$ |
| Partición | Dominio | Técnica | Dom. + téc. | Técnica | Dominio | Técnica | Dominio | Técnica |
| Cuantos | 1 | 1 | 1 | 1 | 1 a muchos | 1 a muchos | 1 a muchos | 1 a muchos |
| Simplicidad | 5 | 5 | 4 | 4 | 3 | 1 | 1 | 2 |
| Modularidad | 2 | 1 | 3 | 2 | 3 | 4 | 5 | 4 |
| Mantenibilidad | 2 | 1 | 3 | 2 | 4 | 1 | 5 | 4 |
| Testabilidad | 2 | 2 | 3 | 3 | 4 | 1 | 5 | 2 |
| Desplegabilidad | 2 | 1 | 3 | 2 | 4 | 1 | 5 | 3 |
| Evolutividad | 2 | 1 | 3 | 3 | 4 | 1 | 5 | 5 |
| Capacidad de respuesta | 3 | 3 | 3 | 3 | 3 | 2 | 2 | **5** |
| Escalabilidad | 1 | 1 | 1 | 1 | 3 | 4 | 5 | 4 |
| Elasticidad | 1 | 1 | 1 | 1 | 2 | 3 | 4 | 3 |
| Tolerancia a fallos | 1 | 1 | 1 | 1 | 3 | 3 | 5 | 5 |

**Lo que hay que recordar de memoria:**
- **Todos los monolíticos:** costo $, cuanto 1 y ★ en escalabilidad, elasticidad y tolerancia a fallos (escalan y fallan juntos; MTTR alto) `(2-monoliticos, diap. 5)`.
- **Capas:** la más simple, pero ★ en modularidad, mantenibilidad, despliegue y evolución.
- **Microkernel:** el mejor de los monolíticos en ingeniería (★★★).
- **SBA:** ningún 5★, pero 4★ en mantenibilidad, testabilidad, desplegabilidad y evolutividad. Es **el distribuido más barato y simple** `(3-distribuidos, diap. 20)`.
- **SOA:** ★ en toda la "ingeniería moderna"; escala 4★ por esfuerzo de los proveedores. Hereda lo peor del monolito y de lo distribuido `(diap. 32)`.
- **Microservicios:** 5★ en casi todo, pero **el más caro**, simplicidad ★ y **respuesta 2★** (red + seguridad en cada endpoint) `(diap. 47)`.
- **EDA:** **5★ en respuesta**, evolutividad y tolerancia a fallos. Simplicidad y testabilidad 2★, porque los flujos no son deterministas `(diap. 67)`.

---

## 3. Monolíticos `(2-monoliticos)`

Idea fuerza: **un espectro, no una dicotomía**. Bola de barro → capas → monolito modular → microservicios. "Separar en servicios no arregla un mal diseño: lo distribuye" `(diap. 6)`.

Datos del 2026 `(diap. 4)`:
- Prime Video: **−90 %** de costo al pasar a un solo proceso.
- Shopify: **2,8 M** líneas de Ruby en un monolito modular.
- Segment: consolidó **~140 → 1** servicios.

### Monolito modular
- **Qué es:** un despliegue con módulos = dominios (bounded contexts). Por ejemplo `com.app.customer.profile`: el tercer nodo es dominio, no capa `(diap. 8)`.
- **Reglas** `(diap. 11)`:
  - solo se depende de la API pública;
  - lo interno es privado;
  - sin ciclos;
  - **esquema propio, nada de JOIN con otros módulos**;
  - un equipo dueño por módulo.
- **Comunicación** `(diap. 12)`:
  - **peer-to-peer:** simple, pero acopla;
  - **mediador:** desacopla, pero concentra lógica;
  - **eventos en proceso:** el registro de publicaciones funciona como outbox (Spring Modulith) y prepara la extracción.
- **Datos** `(diap. 13)`: (1) BD única con esquema por módulo (punto de partida), (2) vistas o API para leer datos ajenos, (3) BD por módulo cuando el módulo es candidato a extraerse. Regla de oro: los datos de un módulo solo se acceden a través de ese módulo.
- **Herramientas** `(diap. 15)`: Spring Modulith, ArchUnit + jMolecules, ArchUnitNET/NetArchTest, **Packwerk** (Shopify), Tach (Python), dependency-cruiser / Nx.
- **Úsalo:** presupuesto o tiempo limitados, sistema nuevo con dirección incierta, equipos alineados a dominios. **Evítalo:** alta escalabilidad o elasticidad, módulos con SLA muy distintos, equipos que deben desplegar por separado `(diap. 17)`.
- **Extraer un módulo solo con evidencia** `(diap. 19)`:
  - *Señales:* SLA o escala distinta, aislamiento regulatorio, ritmo de cambio distinto, equipo bloqueado por el release común.
  - *Antiseñales:* "es lo moderno", desacoplar código mal diseñado, no hay plataforma ni observabilidad.

### Capas (layered)
- **Topología:** presentación → negocio → persistencia → BD. Es una **partición técnica** y encaja con la Ley de Conway (equipos de UI, backend y DBA) `(diap. 21)`.
- **Capa cerrada** = no se puede saltar (aislamiento). **Capa abierta** = se puede omitir; hay que documentar por qué `(diap. 22)`.
- **Antipatrón sumidero:** peticiones que atraviesan capas sin lógica. Es aceptable si son **≤ 20 %** (regla 80-20); si son más, abre capas o cambia de estilo `(diap. 22)`.
- **Otro riesgo:** la arquitectura accidental, o "por implicación" `(diap. 21)`.
- **Úsalo:** apps pequeñas, CRUD, presupuesto mínimo. **Evítalo:** si el sistema o el equipo van a crecer, o si se necesita agilidad de despliegue `(diap. 23)`.

### Microkernel (plugins)
- **Topología:** sistema central mínimo (el camino feliz) + plugins independientes con el código volátil o la personalización. Saca la complejidad ciclomática del núcleo `(diap. 25)`.
- **Componentes** `(diap. 26)`: sistema central, plugins (en compilación o en ejecución; **si son remotos, el sistema ya es distribuido**), registro (desde un mapa interno hasta ZooKeeper/Consul) y contratos.
- **En 2026** `(diap. 27)`:
  - plugins WebAssembly;
  - **IA + MCP:** el host es el núcleo, los servidores MCP son plugins, el descubrimiento es el registro y el protocolo es el contrato;
  - reglas por cliente o país.
- **Úsalo:** productos extensibles, variación por cliente/país/producto. **Evítalo:** si los plugins dependen entre sí, si el núcleo es inestable o si hay altos volúmenes `(diap. 28)`.

### Tuberías y filtros (pipeline)
- **Tuberías:** unidireccionales, punto a punto. **Filtros:** sin estado y de una sola responsabilidad. Hay 4 tipos: **productor** (origen), **transformador** (map), **tester** (evalúa y enruta) y **consumidor** (destino) `(diap. 30)`.
- **Ejemplo de telemetría:** Kafka → captura → testers → calculadoras → MongoDB. Agregar una métrica es agregar filtros `(diap. 31)`.
- **Dónde aparece hoy:** ETL/ELT, CI/CD, ingesta para RAG, EDI/Camel. Prime Video muestra que "un pipeline lógico no exige un pipeline distribuido" `(diap. 32)`.
- **Evítalo:** flujos interactivos o bidireccionales, etapas que deben escalar distinto, filtros con estado compartido `(diap. 33)`.

### Guía rápida `(diap. 35)`

| Estilo | Elígelo cuando… | Antipatrón típico |
|---|---|---|
| Monolito modular | Dominio claro, equipo pequeño o mediano, quieres la opción de extraer | Módulos que leen tablas ajenas |
| Capas | App pequeña, CRUD, presupuesto mínimo | Sumidero; arquitectura accidental |
| Microkernel | Variación por cliente, país o producto; producto extensible | Plugins acoplados; núcleo inestable |
| Tuberías y filtros | Procesamiento unidireccional por etapas | Filtros con estado compartido |

---

## 4. Distribuidos `(3-distribuidos)`

| Estilo | Partición | Granularidad | Datos | Cuantos |
|---|---|---|---|---|
| Basada en servicios | Dominio | Gruesa: 4–12 servicios | BD compartida (particionable) | 1 a muchos |
| SOA | Técnica | Capas de servicios + ESB | Pocas BD compartidas | 1 a muchos |
| Microservicios | Dominio | Fina: un contexto acotado | BD por servicio | Muchos |
| EDA | Técnica | Procesadores de eventos | Variable | 1 a muchos |

`(diap. 8)`. **Granularidad** (Gartner): macro-servicios ≈ SBA → mini-servicios → microservicios. Se justifica con características de arquitectura, no con la etiqueta `(diap. 9)`.

### Basada en servicios (SBA): "el pragmático"
- **Topología:** UI separada; **4–12 servicios de dominio, ≈7**; **1 BD típicamente compartida**; acceso por REST; normalmente 1 instancia por servicio `(diap. 12–13)`.
- **Variantes:** la UI y la BD pueden ser únicas, por dominio o por servicio `(diap. 14)`.
- **Capa de API:** solo para lo transversal; si mete lógica de negocio se vuelve un nuevo monolito `(diap. 15)`.
- **Diseño interno:** cada servicio es un "mini-monolito" (en capas o por subdominios) `(diap. 16)`.
- **Transacciones:** **ACID local** y consistencia fuerte. Si la UI orquesta 2 o más servicios en una transacción, ya necesitas sagas `(diap. 17)`.
- **BD:** librerías de entidades por dominio, no una sola compartida; ownership de tablas; Flyway/Liquibase `(diap. 18)`.
- **Úsala:** 4–12 áreas claras, necesidad de ACID, presupuesto moderado, migración desde un monolito. **Evítala:** elasticidad extrema, muchos equipos autónomos, carga mayoritariamente asíncrona o de streaming `(diap. 21)`.
- **Camino evolutivo:** monolito modular → SBA → microservicios selectivos `(diap. 22)`.

### SOA (la lección histórica)
- **Taxonomía** `(diap. 26)`:
  - servicios **de negocio** (definidos por el negocio, sin código);
  - servicios **empresariales** (atómicos y reutilizables: CrearCliente);
  - servicios **de aplicación** (de un solo equipo);
  - servicios **de infraestructura** (monitoreo, logging, auth).
- **ESB / motor de orquestación:** coordina transacciones y transforma mensajes; **todo pasa por él**. Por la Ley de Conway, su equipo se vuelve un cuello de botella `(diap. 27)`.
- **Reutilización ⇒ acoplamiento:** un Cliente canónico para todas las divisiones obliga a despliegues coordinados `(diap. 28)`.
- **Eco en 2026:** WSDL → esquema MCP / Agent Card; UDDI → MCP Registry; ESB → gateways de agentes; BPEL → agente orquestador `(diap. 29)`.
- **Si heredas un ESB:** mapea flujos y dueños, aplica strangler fig vía API gateway y saca la lógica del bus `(diap. 33)`.

| SOA | Microservicios `(diap. 31)` |
|---|---|
| Alcance: empresa | Alcance: aplicación |
| Maximizar reutilización | **Preferir duplicación al acoplamiento** |
| ESB "inteligente" | Endpoints inteligentes, tuberías tontas |
| Pocas BD compartidas | BD por servicio |
| Partición técnica | Partición por dominio (contexto acotado) |
| Gobierno central | Gobierno federado |

### Microservicios
- **Origen:** Fowler y Lewis, 2014. El contexto acotado (DDD) es la unidad de despliegue `(diap. 35)`.
- **Topología:** servicios de propósito único, cada uno con su proceso y **su BD**. Kubernetes es la base de facto `(diap. 36)`.
- **Datos:** BD por servicio; **trampa de entidad** (ClienteService, ProductoService…); persistencia políglota `(diap. 37)`.
- **Granularidad:** "microservicio es una etiqueta, no una descripción". Entidades que cooperan en una transacción deben ir en el mismo servicio. Si hablan mucho, reagrúpalos `(diap. 38)`.
- **Desintegradores** (partir) vs. **integradores** (unir) `(diap. 39–40)`:
  - **Partir** por alcance y función, **volatilidad** del código (postal letter cambia seguido), **escalabilidad** (SMS 220.000/min vs. letter 1/min), **tolerancia a fallos** (email falla siempre), **seguridad** (tarjeta vs. perfil) y extensibilidad.
  - **Unir** por **transacciones de BD**, flujo de trabajo y coreografía, código compartido y relaciones de datos.
- **Capa de API:** úsala para enrutamiento, auth, rate limiting, discovery y BFF. **No** para orquestar lógica: sería "un ESB con otro nombre" `(diap. 41)`.
- **Reutilización operacional:** sidecar + **service mesh**; service discovery para la elasticidad `(diap. 42)`.
- **Micro-frontends:** cuando **varios equipos de UI** deben desplegar por separado `(diap. 43)`.
- **Comunicación síncrona vs. asíncrona** `(diap. 44)`:
  - síncrona: fallos en cascada → timeouts y circuit breaker;
  - asíncrona: consistencia eventual → outbox, idempotencia, DLQ.
- **Coreografía vs. orquestación** `(diap. 45)`:
  - coreografía: sin coordinador central, rápida, pero errores y visibilidad difíciles;
  - orquestación: mediador dueño del flujo; más acoplamiento, pero errores y estado centralizados.
- **Sagas:** "¡No lo hagas!": necesitar transacciones entre servicios indica **granularidad excesiva**. Si es inevitable, saga con compensaciones y estado pendiente `(diap. 46)`.
- **Antipatrones** `(diap. 49)`:
  - monolito distribuido;
  - nanoservicios;
  - BD compartida encubierta;
  - **cadena síncrona: 5 × 99,9 % ≈ 99,5 %**;
  - servicios de entidad;
  - microservicios por moda.
- **¿Listo para microservicios?** `(diap. 50)`: organización, observabilidad, datos, plataforma, contratos y métricas DORA. **Si cumples menos de 4 de las 6, empieza por un monolito modular o por SBA.**

### EDA (basada en eventos)
- **Evento:** un hecho inmutable en pasado (PedidoCreado). Las solicitudes, en cambio, las ordena un orquestador `(diap. 52)`.
- **Tipos de mensaje** `(diap. 53)`:
  - **Comando** ("haz esto", un receptor, acoplamiento alto).
  - **Evento de notificación** ("esto pasó", n suscriptores, acoplamiento bajo).
  - **Transferencia de estado** (el evento lleva los datos).
  - **Event sourcing** (el log es la fuente de verdad).
  - Confundir comando con evento es la fuente más común de acoplamiento oculto.

| | **Broker** `(diap. 54–56)` | **Mediador** `(diap. 57–59)` |
|---|---|---|
| Coordinación | Ninguna: cada procesador anuncia lo que hizo | Un mediador conoce los pasos |
| Ventajas | Desacople, **escalabilidad, respuesta, rendimiento, tolerancia a fallos** | **Control del flujo, manejo de errores, recuperabilidad, reinicio, consistencia** |
| Desventajas | Nadie conoce el estado global; manejo de errores; inconsistencia | Acoplamiento, menos escalabilidad y rendimiento |
| Úsalo para | Notificación y difusión | Procesos de negocio con estado |
| Herramientas | RabbitMQ, Kafka | Camel/Spring Integration (simple), Camunda (con humanos), **Temporal, Step Functions** (2026) |

- **Asíncrono:** respuesta ≠ rendimiento. Síncrono, el usuario espera **3.100 ms**; asíncrono, se confirma en **25 ms** `(diap. 60)`.
- **Errores:** patrón *workflow event*: el consumidor delega en un workflow processor, que repara y reenvía; si no puede, va a un dashboard humano. Hoy se complementa con backoff y DLQ `(diap. 61)`.
- **Pérdida de datos** `(diap. 62)`:

  | Punto de pérdida | Técnica clásica | Práctica 2026 |
  |---|---|---|
  | (1) No llega a la cola | Cola persistente + envío síncrono | acks=all, outbox + CDC |
  | (2) El consumidor cae | Client acknowledge | Commit manual de offset, idempotencia |
  | (3) Falla al persistir | ACID + last participant | Exactly-once |

- **Request-reply** con **correlation ID**; broadcast `(diap. 63)`.
- **Contratos:** AsyncAPI 3, CloudEvents, schema registry; los campos nuevos siempre opcionales `(diap. 64)`.
- **Plataformas:** Kafka 4.x (log, replay, solo KRaft), Queues for Kafka, RabbitMQ (colas, comandos), servicios gestionados. "Elige por semántica (log vs. cola), no por popularidad" `(diap. 65)`.
- **¿Cuándo solicitudes?** Cuando necesitas certeza y control del flujo (consultar un perfil). Los eventos dan agilidad y respuesta, pero solo consistencia eventual y son difíciles de probar `(diap. 68)`.
- **Híbridos** `(diap. 69)`: microservicios + EDA, SBA + EDA, CQRS, espacio + EDA.

---

## 5. Árbol de decisión `(3-distribuidos, diap. 71)`

```
¿Hay dominios que deban desplegarse o escalar por separado?
├─ No → MONOLITO MODULAR
└─ Sí → ¿Se necesita ACID entre dominios y el presupuesto es moderado?
        ├─ Sí → BASADA EN SERVICIOS
        └─ No → ¿Elasticidad extrema, equipos autónomos y plataforma madura?
                ├─ Sí → MICROSERVICIOS
                └─ No → SBA + extracción selectiva
+ EDA en cualquier rama si hay reacción a hechos, picos, difusión o tiempo real.
+ Lecciones de SOA si se integran legados: API-led, contratos y gobierno.
```

Para auditar una arquitectura propuesta por IA `(diap. 72)`, pregúntate:
- ¿Qué característica justifica cada servicio?
- ¿Cuántos cuantos hay realmente?
- ¿Dónde hay transacciones entre servicios?
- ¿Qué pasa si falla cada flecha?
- ¿Quién lo opera a las 3 a. m.?
- ¿Hay un ADR?

---

## 6. Cómo atacar las preguntas de caso (estilo AWS)

1. **Subraya los drivers y las restricciones:** tamaño del equipo, presupuesto, plazo, "debe ser consistente", picos, "equipos independientes", regulación, extensibilidad por cliente.
2. **Descarta lo que viola una restricción dura**, aunque sea técnicamente bueno. Microservicios con un equipo de 4 personas y presupuesto bajo queda fuera ($$$$$, simplicidad ★).
3. **Entre lo que queda, elige lo más simple que cumple**: es la Primera Ley, todo es un trade-off `(3-distribuidos, diap. 4)`.

| Si el caso dice… | Piensa en… | Cita |
|---|---|---|
| Startup, equipo pequeño, dirección incierta, presupuesto bajo | Monolito modular | 2-monoliticos, diap. 17 |
| CRUD interno pequeño, plazo mínimo | Capas | 2-monoliticos, diap. 23 |
| Reglas distintas por cliente, país o aliado; producto con extensiones | Microkernel | 2-monoliticos, diap. 28 |
| ETL, ingesta, procesamiento por etapas en un sentido | Tuberías y filtros | 2-monoliticos, diap. 33 |
| 4–12 dominios claros, ACID, migrar desde un monolito, presupuesto moderado | Basada en servicios | 3-distribuidos, diap. 21 |
| Elasticidad extrema por partes, muchos equipos autónomos, plataforma madura | Microservicios | diap. 50, 71 |
| Picos, tiempo real, difusión de un hecho a varios consumidores | EDA broker | diap. 59 |
| Proceso de negocio con pasos, errores y estado controlados | EDA mediador | diap. 59 |
| Core legado detrás de un ESB que hay que modernizar | Strangler fig + API gateway | diap. 33 |
| Varios equipos de UI que deben desplegar por separado | Micro-frontends | diap. 43 |
| Monitoreo, circuit breaker y logging comunes a todos los servicios | Sidecar / service mesh | diap. 42 |
| Transacción entre dos microservicios | Primero revisar la granularidad (integradores); si es inevitable, saga | diap. 39, 46 |

**Distractores típicos:**
- La opción "más moderna" (Kafka + microservicios + K8s) cuando el caso pide bajo costo.
- Meter lógica de negocio en el API gateway, que se convierte en un "ESB con otro nombre".
- Una BD compartida presentada como "microservicios" (es 1 cuanto: un monolito distribuido).
- Broker cuando se pide control del flujo.
- Cadena síncrona cuando se pide disponibilidad.
- Confundir la latencia con el costo de transporte.
