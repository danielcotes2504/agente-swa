# Guía de estudio — Módulo 4: Tendencias de arquitectura

Fuente: `material/4-tendencias-de-arquitectura/` (13 exposiciones). Cada tendencia sigue más o menos el mismo guion: **problema → origen y creadores → conceptos → casos de uso → implementaciones reales → trade-offs → PoC**. Ese guion es lo que te pueden preguntar: _qué resuelve, quién lo creó, sus conceptos clave, cuándo sí y cuándo no, y qué cuesta_.

---

## 1. Mapa rápido: qué problema resuelve cada una

| Tendencia | Problema que ataca | Idea central en una línea | Atributo que más mejora | Lo que más cuesta |
|---|---|---|---|---|
| **Actor Model** | Hilos que comparten estado: lost updates, deadlocks | Estado privado + buzón + mensajes asíncronos, un mensaje a la vez | Disponibilidad (supervisión), concurrencia | Otro paradigma; at-most-once; −26 % frente a un lock fino |
| **AsyncAPI** | Eventos sin contrato: el consumidor se entera en producción | "OpenAPI para lo asíncrono": contrato YAML/JSON | Modificabilidad, interoperabilidad | Spec drift si no está en CI |
| **Cell-Based** | Un fallo tumba al 100 % de los clientes | Réplicas completas shared-nothing por partition key | Disponibilidad (blast radius) | N despliegues, costo, desbalance |
| **Edge Computing** | Latencia y tráfico hacia la nube | Procesar cerca del dato o del usuario | Desempeño (latencia) | Más nodos, secretos, reconciliación de estado |
| **GraphQL** | Over/under-fetching y muchas peticiones REST | El cliente pide exactamente los campos, 1 endpoint | Desempeño en red, flexibilidad del cliente | Caché HTTP compleja, N+1, consultas profundas |
| **MCP** | Integración N×M entre asistentes de IA y herramientas | "USB-C para la IA": Host–Client–Server sobre JSON-RPC 2.0 | Interoperabilidad, portabilidad | ~120 ms por llamada, tool poisoning |
| **Micro Frontends** | El frontend también se vuelve monolito | Shell + remotes desplegables de forma independiente | Desplegabilidad, autonomía de equipos | Integración, contratos, gobernanza |
| **Monolito modular** | Monolito con cambios frágiles y equipos bloqueados | Un despliegue, módulos por dominio con límites claros | Mantenibilidad, simplicidad, costo | No escala por módulo; tolerancia a fallos limitada |
| **OpenTelemetry** | Telemetría atada a un proveedor, difícil de correlacionar | Estándar neutral para traces, metrics y logs | Observabilidad (diagnóstico) | Overhead, almacenamiento, más configuración |
| **Platform Architecture** | Cada servicio reimplementa seguridad, logs, métricas… | Plataforma (gateway + chasis) + apps con solo lógica de negocio | Consistencia, velocidad, menor carga cognitiva | SPOF del gateway; chasis que afecta a todos |
| **Policy as Code** | Reglas en documentos que una persona interpreta | Reglas evaluables por un motor (OPA/Rego) → allow/warn/deny | Seguridad, cumplimiento, trazabilidad | Curva de Rego, falsos positivos, mantenimiento |
| **RAG + Vector DB** | LLM sin datos privados ni vigentes, que alucina | Recuperar chunks relevantes y aumentar el prompt | Exactitud de las respuestas | Elegir chunking, top-K, embedding, DB |
| **SLM** | LLM caro, en la nube, con datos sensibles | Modelos < 10B parámetros, locales y especializados | Privacidad, latencia, costo predecible | Sin elasticidad; accuracy limitada (requiere RAG) |

---

## 2. Ficha por tendencia

### Actor Model (`actor-model`)
- **Problema:** dos hilos leen precio = 5, uno escribe 9 y otro 7 → se pierde la puja de 9 (**lost update**). Los locks traen deadlock, contención y no cruzan máquinas (diap. 3).
- **Origen:** Hewitt, Bishop y Steiger (1973) · Gul Agha formaliza la semántica (1986) · Erlang (Ericsson, Armstrong) · Akka (Jonas Bonér, 2009) · Orleans (actores virtuales, Halo) · 2022 Akka pasa a BSL → nace Apache Pekko (diap. 4-5).
- **Actor:** estado privado + comportamiento + buzón FIFO + dirección. Nada se comparte, un mensaje a la vez, `tell` no bloquea (diap. 6).
- **Axiomas de Hewitt:** al recibir un mensaje solo puede **enviar mensajes, crear actores, cambiar su comportamiento** (diap. 7).
- **Conceptos:** orden FIFO solo entre un par emisor-receptor · Tell vs Ask · **at-most-once** · transparencia de ubicación · actores virtuales (diap. 8).
- **Supervisión, "let it crash":** **Resume / Restart / Stop / Escalate**; OneForOne reinicia solo al hijo que falla (diap. 9).
- **Sí:** muchas entidades con estado y concurrencia (subastas, carritos, sesiones), IoT/gemelos digitales, chat. **No:** CRUD simple, cálculo masivo en paralelo (Spark), transacciones fuertes entre muchas entidades (sagas), equipos sin experiencia en asincronía (diap. 10).
- **Casos reales:** WhatsApp (Erlang), Discord (Elixir), Halo/Xbox (Orleans), PayPal (Akka/squbs) (diap. 11).
- **Trade-offs y mitigaciones:** buzón sin límite → backpressure · mensajes perdidos → acuses + idempotencia · estado volátil → event sourcing · actor caliente → dividir/CQRS · depuración → OpenTelemetry · multi-nodo → Cluster Sharding (diap. 12-13).
- **PoC:** actores 6,9× más rápidos que un lock global, pero **−26 %** frente a un lock por subasta; con backpressure la p50 pasó de 240 a 0,09 ms a cambio de un 37 % de throughput. "Medir cambió la conclusión" (diap. 15, 18).

### AsyncAPI (`async-api`)
- **Problema:** el productor cambia un campo y el consumidor se entera en producción; no hay contrato (diap. 2).
- **Analogía:** lo que **OpenAPI** hizo por REST (diap. 3).
- **Contract-first** (se pacta y luego se programa; equipos en paralelo) vs **code-first** (el contrato describe lo que se hizo; Springwolf) (diap. 4).
- **Origen:** Fran Méndez (2017) · v2.0 (2020) · Linux Foundation (2021) · **v3.0** (2023) · v3.1 (2026) (diap. 5).
- **Qué no es:** no es framework, broker ni runtime; es una descripción (diap. 6).
- **Estructura:** `info`, `servers`, `channels` (el dónde), `operations` (send/receive), `messages`, `components`; `correlationId` para la trazabilidad (diap. 7).
- **v3:** `publish/subscribe` → **`send/receive`** desde la perspectiva de la app; los canales pasan a ser entidades propias (diap. 8).
- **Agnóstico de protocolo:** Kafka, AMQP, MQTT, WebSockets…; lo específico va en **bindings** (diap. 9).
- **Desventajas:** **spec drift** (riesgo n.º 1), fragmentación 2.x/3.x, sin enforcement en runtime, **no reemplaza un Schema Registry**, los bindings acoplan, costo inicial (diap. 13).
- **Conclusión:** su valor es detectar el cambio incompatible antes de producción y **solo funciona dentro del pipeline** (diap. 17).

### Cell-Based Architecture (`cell-based-architecture`)
- **Problema:** con infraestructura compartida un solo fallo (bug, despliegue, poison pill) afecta al 100 %; con 10 celdas, al ~10 % (diap. 3-4).
- **Origen:** metáfora naval del **Bulkhead** (Nygard, *Release It!*, 2007) → de "pool de recursos" a "réplica completa" (diap. 5-6). AWS la usa hace más de 10 años (S3, DynamoDB, EBS). Paper: *Millions of Tiny Databases* (NSDI '20, Physalia) (diap. 8).
- **Celda:** cómputo + datos + dependencias, **shared-nothing**, partición por `customer_id` o `tenant_id` (diap. 9).
- **Piezas:** **Cell router** (solo enruta) · **celdas** · **control plane** (crea y gestiona) (diap. 10). Tres capas: routing, cell, provision & deploy (diap. 11).
- **Ruteo estático:** el cliente pregunta una vez, cachea con TTL → **el router no es un SPOF** (diap. 13).
- **Sí:** multi-tenant con partition key natural, falla total inaceptable, RTO muy bajo, despliegues progresivos. **No:** sistema pequeño, sin partition key clara, sin plataforma madura (diap. 14).
- **Relación con otros patrones:** integra Bulkhead, Sharding (aísla todo el stack, no solo datos), microservicios y multi-tenancy aislado (diap. 15).
- **Trade-offs:** costo subestimado, inversión organizacional, N despliegues, **desbalance (cliente ballena)**, no es bala de plata (diap. 17).
- **Casos:** AWS, Slack (celdas por **AZ**, saca tráfico con granularidad del 1 %), DoorDash, Prime Video, Uber (diap. 19-20).

### Edge Computing (`edge-computing`)
- **Definición:** procesar **cerca de donde se generan o usan los datos** (diap. 2).
- **Origen:** **Cloudlets** (Satyanarayanan, 2009) · **Fog** (Cisco, 2012) · **MEC** (ETSI, 2014) (diap. 3).
- **Capas:** dispositivos → nodos edge → cloud (diap. 4).
- **Cloud / Edge / Fog / MEC:** recursos compartidos / proximidad / coordinación de nodos distribuidos / cómputo en la red de acceso (diap. 5).
- **La latencia es el recorrido completo** (red + espera + ejecución + dependencias): si la operación consulta una base central, conviene ejecutarla cerca de esa base (diap. 7).
- **Runtimes:** contenedores (Serverledge), **isolates V8** (Cloudflare Workers), WebAssembly (FunLess) (diap. 8).
- **"Más cerca no siempre termina antes":** una tarea ligera favorece lo local y una intensiva, la nube (diap. 13).
- **Trade-offs:** menor latencia ↔ capacidad local · menos tráfico ↔ infraestructura local · menos exposición ↔ más nodos y secretos · continuidad offline ↔ reconciliación de estado (diap. 11).
- **PoC:** Workers frente a Render, entre 27 % y 38 % menos en la mediana. "La ubicación se elige con requisitos y mediciones" (diap. 17-18).

### GraphQL (`graphql`)
- **Qué es:** lenguaje de consulta y runtime; el cliente pide exactamente lo que necesita; **un solo endpoint**; esquema fuertemente tipado (diap. 3).
- **Historia:** Facebook (2012; Byron, Schrock, Schafer) → open source (2015) → Apollo/Relay (2016) → **GraphQL Foundation** (2018) (diap. 4).
- **4 pilares:** esquema y tipos · consultas declarativas · **resolvers** · **introspección** (diap. 5).
- **Casos de uso:** apps móviles, agregación de microservicios, BFF, dashboards (diap. 6).
- **Ventajas:** sin over/under-fetching, relaciones anidadas en una petición, evoluciona sin versionar. **Desventajas:** caché HTTP compleja, curva de aprendizaje, consultas profundas costosas, **N+1**, overhead (diap. 8).
- **REST cuando:** recursos simples, la caché HTTP importa, CRUD directo (diap. 12).

### MCP — Model Context Protocol (`mcp`)
- **"El USB-C para la IA"**; creado por Anthropic y transferido a la **Agentic AI Foundation (Linux Foundation)** (diap. 2).
- **Problema N×M:** 3 × 3 = 9 integraciones a medida → con MCP, 3 + 3 = 6 (diap. 3).
- **Componentes:** **Host** (orquesta: Claude Desktop, VS Code) · **Client** (relación 1:1 con un servidor) · **Server** (expone herramientas, datos y prompts; stdio o Streamable HTTP) (diap. 4).
- **Mensajería:** **JSON-RPC 2.0**; transportes stdio (local) y Streamable HTTP (remoto) (diap. 5).
- **Primitivas:** **Tools** (acciones), **Resources** (solo lectura), **Prompts** (plantillas), **Elicitation** (validación con el usuario) (diap. 6).
- **Especificación 2026-07-28:** pasa de **stateful a stateless** (`_meta` en cada petición) para escalar horizontalmente (diap. 7).
- **MCP vs A2A:** agente ↔ herramienta frente a agente ↔ agente (diap. 9).
- **Trade-offs:** + resuelve N×M, portabilidad, gobernanza neutral; − **~120 ms** por llamada, **tool poisoning** y suplantación, complejidad (diap. 10).
- **PoC:** se cambió de Llama 3.1 8B a Claude **sin tocar el servidor MCP**; solo cambió el cliente del Host (diap. 11).

### Micro Frontends (`microfrontends`)
- **Definición:** unidades funcionales independientes que se desarrollan y despliegan con autonomía; **no son solo componentes React separados** (diap. 3).
- **Monolito vs MFE:** un proyecto y un despliegue frente a apps independientes con despliegues separados (diap. 4).
- **Anatomía:** **Shell/Host**, **Remotes**, **Shared dependencies**, **Contracts** (diap. 5).
- **Integración en runtime:** el Shell descarga los remotes en ejecución (Module Federation) (diap. 6). **Comunicación por eventos** (event bus) (diap. 7).
- **Trade-offs:** autonomía, despliegue independiente y aislamiento de fallos frente a configuración, contratos, integración y gobernanza. **"No elimina la complejidad, la redistribuye"** (diap. 8).
- **Historia:** single-spa (Joel Denning, 2015) · Zalando Tailor (2016) · **ThoughtWorks** lo nombra (Radar, nov. 2016) · **Cam Jackson** da la definición moderna (2019) · Geers y Mezzalira lo sistematizan · **Zackary Jackson** crea Module Federation (diap. 9-10).
- **PoC (NeuroMFE Lab):** Shell más 4 MFE (Body, Brain, Signal, Decoder) con un event bus; el fallo de un remote no tumba toda la aplicación (diap. 18-19). La parte de BCI es solo el dominio de ejemplo.

### Monolitos modulares (`monolitos-modulares`)
- **Referentes:** Parnas (1972, criterios de descomposición), Evans (DDD, 2003), Simon Brown (Modular Monoliths, 2018), Richards & Ford (2.ª ed., cap. 11) (diap. 2).
- **Tradicional vs modular:** por capas técnicas o por **áreas de negocio** (diap. 3).
- **4 características:** despliegue único · partición por dominios · módulos autocontenidos · límites claros (diap. 5).
- **Estructura:** módulos en el mismo código fuente (paquetes) o como artefactos independientes (JAR/DLL) (diap. 6).
- **Interacción:** **peer-to-peer** (simple, pero erosiona los límites) o **mediador** (concentra la lógica) (diap. 7).
- **Datos:** base compartida (simple) o datos por módulo (más independencia y más complejidad) (diap. 8).
- **Trade-offs:** simplicidad, modularidad, bajo costo y puente hacia microservicios frente a **no escalar por módulo**, tolerancia a fallos limitada y erosión de límites (diap. 9).
- **No usar:** si hay alta escalabilidad o elasticidad, alta tolerancia a fallos o cambios centrados en tecnología (diap. 10).

### OpenTelemetry (`open-telemetry`)
- **Qué es:** estándar abierto para recopilar, procesar y exportar **traces, metrics y logs**. **No es un backend** (diap. 2).
- **Origen:** OpenTracing + OpenCensus → **OTel (2019)**, CNCF; trazas estables en 2021, métricas y logs en 2022-2023 (diap. 3).
- **Conceptos:** instrumentación, **trace** (recorrido completo), **span** (operación individual), contexto, **sampling** (diap. 5).
- **Arquitectura:** App → API/SDK → **Collector** → Backend (diap. 7).
- **Casos:** rastreo distribuido, **evitar vendor lock-in**, monitoreo de LLM y agentes, SRE (diap. 8-9).
- **Trade-offs:** más instrumentación implica más overhead; menos sampling, mayor costo; el Collector exige más infraestructura (diap. 13).
- **Monitoring vs observability:** "¿funciona?" frente a "¿por qué ocurre esto?" (diap. 14).

### Platform Architecture (`platform-architecture`)
- **Por qué:** velocidad (un servicio nuevo nace listo), consistencia, resiliencia y menos repetición → **menos carga cognitiva** (diap. 2).
- **Origen:** microservicios (Lewis y Fowler, 2014) · **Microservice Chassis** (Richardson) · **Team Topologies** (Skelton y Pais, 2019) · **Backstage** (Spotify, 2020) (diap. 3).
- **Plataforma vs aplicación:** núcleo estable y transversal frente a complementos con solo lógica de negocio (diap. 4).
- **4 propiedades:** **simplicidad, resiliencia, mantenibilidad, evolutividad** (diap. 5).
- **Patrones:** API Gateway, Microservice Chassis, Database per Service, plantilla/generador (diap. 6).
- **Trade-offs (ADR):** gateway único = **SPOF** y un salto extra · chasis compartido = un cambio incompatible afecta a todos · llamada síncrona sin circuit breaker · timeouts: 504 en ~4 s en vez de 75 s (diap. 12-16).
- **Regla práctica:** algo entra a la plataforma cuando su **reutilización es alta y su variabilidad, baja** (diap. 17).
- **Conclusión:** **cambia flexibilidad por consistencia** (diap. 19).

### Policy as Code (`policy-as-code`)
- **Idea:** una regla de negocio o seguridad se escribe en un formato evaluable y un motor la convierte en una decisión automática (diap. 2).
- **Roles:** responsable de la política → política → motor → sistema que aplica. **"El motor decide; el sistema ejecuta"** (diap. 3).
- **OPA:** empieza en 2016, entra a la CNCF en 2018 y se gradúa en 2021; reglas en **Rego**; devuelve **ALLOW / WARNING / DENY** (diap. 4-5).
- **Vocabulario:** **PDP** (motor de decisión) frente a **PEP** (punto de aplicación) · **policy gate** (control en el pipeline) · **shift left** (diap. 7).
- **Motores:** OPA (propósito general) · Sentinel (HashiCorp) · Kyverno/Gatekeeper (Kubernetes) · Cedar (autorización) · Azure Policy/AWS Config (diap. 9).
- **Trade-offs:** consistencia, trazabilidad y evidencia de auditoría frente a la curva de Rego, falsos positivos y excepciones que se eternizan (diap. 10).
- **PoC:** Terraform → `tfplan.json` → OPA → GitHub Actions; detectó **2 DENY** (SSH abierto, EBS sin cifrar) y **1 WARNING** sin crear recursos (diap. 15-16).

### RAG y bases de datos vectoriales (`rag-and-vector-databases`)
- **Problema:** responder con datos privados y vigentes, sin información falsa (diap. 2-3).
- **R-A-G:** **Retrieval** (buscar) · **Augmented** (juntar con la pregunta) · **Generation** (el LLM responde) (diap. 4).
- **Origen:** FAISS (2017) · paper RAG de Patrick Lewis (2020) · LLM + Vector DB (2022-23) · Advanced/Agentic RAG: hybrid search, reranking, query rewriting (diap. 5).
- **Fase 1, indexación:** documentos → **chunking** → **embedding** → vector DB (diap. 7-8).
- **Fase 2, respuesta:** pregunta → embedding **en el mismo espacio** → retrieval de los **top-K chunks** → augmentation → generation (diap. 7, 12-16).
- **Distancias:** coseno, producto punto, euclidiana; además RRF y re-ranking (diap. 13).
- **Elegir embedding:** idioma, largo del texto, modalidad, infraestructura y costos (diap. 10).
- **Trade-offs (diap. 17, tabla recortada):** chunks pequeños o grandes, top-K alto o bajo, vector search o hybrid search, reranking, más contexto, vector DB administrada o propia.

### SLM — Small Language Models (`slm`)
- **Definición:** **< 10 mil millones de parámetros**, para hardware local o restringido; eficiencia, baja latencia y especialización (diap. 2).
- **Técnicas:** **cuantización post-entrenamiento** (FP16 → INT8/INT4; −60-70 % de VRAM) · **datos sintéticos curados** ("Textbooks Are All You Need") · **destilación** (profesor → estudiante) · **LoRA** (congela la base y entrena matrices pequeñas) (diap. 2).
- **Evolución:** Transformer (2017) → GPT-3 (2020) → LoRA (2021) → LLaMA (2023) → Phi-1 1.3B (2023) → despliegue local (2024-26) (diap. 3).
- **Trade-offs por atributo (diap. 6):**

| Atributo | Gana | Paga |
|---|---|---|
| Performance | RTT ≈ 0 | Menor throughput (ancho de banda de VRAM) |
| Privacidad y seguridad | Control total de los datos | Seguridad del nodo a tu cargo |
| Availability | 100 % offline | Sin SLA externo; Out of Memory |
| Escalabilidad | Costo fijo, sin pago por token | Sin elasticidad (hardware cap) |
| Accuracy | Rápido en tareas específicas | Memoria limitada → requiere RAG |
| Maintainability | Autonomía del pipeline | Alta carga operativa |

- **Casos:** SoftBank (97 % de consultas sin internet), Bayer (E.L.Y., Phi), Apple Intelligence (3B en el dispositivo), Infosys/Sarvam (diap. 7).

---

## 3. Confusiones probables en el Kahoot

| Te pueden confundir con… | Clave para distinguir |
|---|---|
| **Bulkhead vs Cell-Based vs Sharding** | Bulkhead aísla pools dentro de un proceso; sharding parte solo los datos; la celda replica todo el stack |
| **Cell router vs control plane** | El router solo enruta; el control plane crea y gestiona celdas |
| **MCP Host vs Client vs Server** | Host = la app (Claude Desktop); Client = conexión 1:1; Server = expone tools/resources |
| **MCP vs A2A** | Agente ↔ herramienta frente a agente ↔ agente |
| **Tools vs Resources (MCP)** | Acción ejecutable frente a dato de solo lectura |
| **PDP vs PEP** | El que decide frente al que aplica |
| **OPA / Sentinel / Kyverno / Cedar** | General / HashiCorp / Kubernetes / autorización de aplicaciones |
| **Trace vs span** | Recorrido completo frente a una operación |
| **Monitoring vs observability** | "¿Funciona?" frente a "¿por qué?" |
| **Cloud / Edge / Fog / MEC** | Compartido / cerca / coordinación de nodos / red de acceso móvil |
| **Resume vs Restart (actores)** | Conserva el estado e ignora el mensaje, o crea una instancia nueva con el estado recuperado |
| **At-most-once vs at-least-once** | Por defecto los actores son at-most-once; con acuses + idempotencia, at-least-once |
| **Peer-to-peer vs mediador (monolito modular)** | Erosiona límites frente a concentrar la lógica |
| **AsyncAPI v2 vs v3** | publish/subscribe frente a send/receive |
| **AsyncAPI vs Schema Registry** | Uno describe y detecta cambios; el otro gestiona versiones en producción. Se complementan |
| **Cuantización vs destilación vs LoRA** | Menos bits por peso / profesor → estudiante / fine-tuning con matrices pequeñas |
| **GraphQL vs REST** | Un endpoint y el cliente elige los campos, frente a un endpoint por recurso con caché HTTP nativa |
| **Platform Architecture: 4 propiedades** | Simplicidad, resiliencia, mantenibilidad y evolutividad (no "escalabilidad" ni "elasticidad") |

## 4. Números que suelen salir

- Actor Model: **6,9×** frente al lock global; **−26 %** frente al lock por subasta; p50 de **240 → 0,09 ms** con backpressure.
- Cell-Based: 10 celdas ≈ **10 %** de impacto; en la PoC, 1 de 3 celdas ≈ **33 %**; parámetros de AWS: 500 usuarios por celda, 20 % de buffer, nueva celda al 70 % de ocupación.
- Edge: **27-38 %** menos en la mediana (Workers frente a Render); artefacto de FunLess de **0,94 MB**.
- MCP: **~120 ms** de overhead; N×M = 9 frente a N+M = 6.
- Platform: timeouts de **75 s → ~4 s**; 3 servicios × 5 cosas = **15 versiones** sin plataforma.
- Policy as Code: **2 DENY + 1 WARNING**, exit code 1, 0 recursos creados.
- SLM: **< 10B** parámetros; la cuantización reduce la VRAM **60-70 %**.
