## 10
**Línea de tiempo de métricas de disponibilidad:** Failure occurs → (MTTD: tiempo medio de detección) → Repair starts → (Repair time) → Resume normal operations → (MTBF: tiempo medio entre fallas) → Failure occurs. **MTTR** abarca desde que ocurre la falla hasta que se reanuda la operación normal (= MTTD + tiempo de reparación).

## 12
**Tabla "The 9s of Availability"** (downtime permitido):

| Disponibilidad | Por año | Por mes | Por semana |
|---|---|---|---|
| 90% (1 nueve) | 36,5 días | 72 h | 16,8 h |
| 99% (2 nueves) | 3,65 días | 7,20 h | 1,68 h |
| 99,5% | 1,83 días | 3,60 h | 50,4 min |
| 99,9% (3 nueves) | 8,76 h | 43,8 min | 10,1 min |
| 99,95% | 4,38 h | 21,56 min | 5,04 min |
| 99,99% (4 nueves) | 52,56 min | 4,32 min | 1,01 min |
| 99,999% (5 nueves) | 5,26 min | 25,9 s | 6,05 s |
| 99,9999% (6 nueves) | 31,5 s | 2,59 s | 0,605 s |
| 99,99999% (7 nueves) | 3,15 s | 0,259 s | 0,0605 s |

## 13
**Tabla de disponibilidad por categoría de aplicación:**

| Disponibilidad | Indisponibilidad máx. por año | Categorías de aplicación |
|---|---|---|
| 99% | 3 días 15 horas | Batch, extracción, transferencia y carga de datos |
| 99,9% | 8 horas 45 min | Herramientas internas (gestión de conocimiento, seguimiento de proyectos) |
| 99,95% | 4 horas 22 min | Comercio en línea, punto de venta |
| 99,99% | 52 min | Entrega de video, cargas de broadcast |
| 99,999% | 5 min | Transacciones de cajeros (ATM), telecomunicaciones |

## 14
**AWS S3 — clases de almacenamiento:**

| | S3 Standard | S3 Intelligent-Tiering | S3 Standard-IA | S3 One Zone-IA | S3 Glacier Instant Retrieval | S3 Glacier Flexible Retrieval |
|---|---|---|---|---|---|---|
| Durabilidad | 11 nueves | 11 nueves | 11 nueves | 11 nueves | 11 nueves | 11 nueves |
| Disponibilidad diseñada | 99,99% | 99,9% | 99,9% | 99,5% | 99,9% | 99,99% |
| SLA de disponibilidad | 99,9% | 99% | 99% | 99% | 99% | 99,9% |
| Zonas de disponibilidad | ≥3 | ≥3 | ≥3 | 1 | ≥3 | ≥3 |

Idea clave: **durabilidad ≠ disponibilidad**, y el SLA comprometido es menor que la disponibilidad de diseño.

## 15
**Métricas de incidentes (Atlassian)** sobre una línea de tiempo:
- **Mean time to respond:** desde que llega la alerta hasta que el sistema vuelve a funcionar.
- **Mean time to repair:** desde que inician las reparaciones hasta que el sistema vuelve a funcionar.
- **Mean time to recovery:** desde que empieza la caída (outage) hasta que el sistema está totalmente funcional.
- **Mean time to resolve:** desde la caída hasta que el equipo encuentra e implementa un arreglo que evita que se repita.
- **Mean time between failures:** entre la recuperación ("all is well") y la siguiente falla.
- **Mean time to failure:** desde el inicio hasta que el producto falla por completo y debe reemplazarse (para componentes no reparables).

## 17
**Escenario general de disponibilidad:** Source interna/externa (personas, hardware, software, infraestructura física, entorno físico); Stimulus = falla (omisión, crash, timing incorrecto, respuesta incorrecta); Artifact = procesadores, canales de comunicación, almacenamiento, procesos; Environment = operación normal, startup, shutdown, modo reparación, operación degradada, sobrecargada; Response = evitar que la falla se vuelva fallo, detectarla, recuperarse; Response Measure = intervalo en que debe estar disponible, % de disponibilidad, tiempo para detectar la falla.

## 18
**Escenario concreto:** Source = servidor en una granja de servidores; Stimulus = el servidor falla; Artifact = servidor; Environment = operación normal; Response = el sistema informa al operador y continúa operando; Response Measure = sin tiempo de inactividad (no downtime).

## 21
**Árbol de tácticas de disponibilidad** (Bass et al.):
- **Detect Faults:** Monitor, Ping/Echo, Heartbeat, Timestamp, Condition Monitoring, Sanity Checking, Voting, Exception Detection, Self-Test.
- **Recover from Faults:**
  - *Preparation and Repair:* Redundant Spare, Rollback, Exception Handling, Software Upgrade, Retry, Ignore Faulty Behavior, Graceful Degradation, Reconfiguration.
  - *Reintroduction:* Shadow, State Resynchronization, Escalating Restart, Nonstop Forwarding.
- **Prevent Faults:** Removal from Service, Transactions, Predictive Model, Exception Prevention, Increase Competence Set.

## 51
**Circuit Breaker (Martin Fowler).** Secuencia: client → circuit breaker → supplier. Llamadas normales pasan; ante un problema de conexión, las llamadas hacen timeout; tras varios timeouts el breaker se dispara ("trip") y las siguientes llamadas fallan de inmediato con "circuit open" sin llegar al supplier.
Máquina de estados:
- **Closed:** success → sigue Closed; fail bajo el umbral → sigue Closed; fail con umbral alcanzado → **Open**.
- **Open:** las llamadas lanzan "circuit open"; al cumplirse el reset timeout → **Half Open**.
- **Half Open:** success → **Closed**; fail → **Open**.

## 52
**Circuit Breaker (Microsoft)**, detalle de estados:
- **Closed:** al entrar reinicia el contador de fallas; si la operación tiene éxito retorna el resultado, si no incrementa el contador y retorna falla. Si se alcanza el umbral de fallas → Open.
- **Open:** al entrar inicia un timer; retorna falla inmediatamente. Al expirar el timer → Half-Open.
- **Half-Open:** al entrar reinicia un contador de éxitos; si la operación tiene éxito incrementa el contador; si falla → Open. Al alcanzar el umbral de éxitos → Closed.

## 56
**RPO y RTO** sobre una línea de tiempo alrededor del desastre:
- **RPO (Recovery Point Objective):** ¿cuántos datos puedes permitirte perder o recrear? = ventana de pérdida de datos antes del desastre.
- **RTO (Recovery Time Objective):** ¿qué tan rápido debes recuperarte, cuánto cuesta el downtime? = tiempo de inactividad después del desastre.

## 57
**Espectro de estrategias de DR en AWS** (de menor a mayor costo):

| Estrategia | RPO/RTO | Estado | Costo |
|---|---|---|---|
| Backup & Restore | Horas | Datos respaldados, sin servicios desplegados | $ |
| Pilot Light | Decenas de minutos | Datos vivos, servicios inactivos (idle) | $$ |
| Warm Standby | Minutos | Datos vivos, servicios a capacidad reducida | $$$ |
| Multi-site active/active | Casi tiempo real | Datos vivos, servicios vivos | $$$$ |

Las tres primeras son estrategias activo/pasivo.

## 58
**DR Backup & Restore (AWS):** en la región primaria, EBS volumes, EFS y RDS generan snapshots/backups en S3 y AWS Backup (incluyendo transaction logs); se hace **backup cross-region** a la región secundaria, donde solo hay almacenamiento. En un desastre, se restauran las instancias, volúmenes y la BD desde esos backups.

## 59
**DR Pilot Light (AWS):** Route 53 envía tráfico solo a la región activa (ELB → front end y application servers en Auto Scaling groups → Aurora Primary con réplica). La región secundaria tiene la infraestructura definida pero **sin instancias corriendo**; solo la base de datos está viva (Aurora Replica con replicación asíncrona cross-region vía Aurora Global Database) y snapshots.

## 60
**DR Warm Standby (AWS):** igual que pilot light pero la región secundaria tiene **instancias mínimas corriendo** (front end y app servers a capacidad reducida), Aurora Replica con replicación asíncrona y write forwarding al Aurora Primary. Route 53 mantiene la región secundaria inactiva para tráfico de producción hasta el failover, cuando se escala.

## 61
**DR Multi-site Activo/Activo (AWS):** Route 53 envía tráfico activo a **ambas regiones**; cada región tiene ELB, front end y app servers en Auto Scaling, y DynamoDB con **global tables** (replicación automática entre regiones) más backups continuos.
