## 6
Diagrama **concurrencia**: una sola CPU alterna entre Task 1 y Task 2 (bloques intercalados en el tiempo); ambas tareas avanzan, pero nunca exactamente al mismo tiempo.

## 7
Diagrama **paralelismo**: dos CPUs, cada una ejecuta su tarea (Task 1, Task 2) de forma continua y simultánea.

## 8
Diagrama **concurrencia + paralelismo**: dos CPUs; la CPU 1 alterna Task 1 y Task 2 (concurrente) y la CPU 2 alterna Task 3 y Task 4; entre CPUs la ejecución es paralela.

## 20
**Escenario concreto de desempeño**: Source = 500 usuarios; Stimulus = inician 2.000 solicitudes en un intervalo de 30 s; Artifact = sistema; Environment = operación normal; Response = procesa todas las solicitudes; Response Measure = latencia promedio de 2 s.

## 21
**Escenario: E-commerce/banca — checkout en hora pico.**
- Fuente: clientes móviles autenticados.
- Estímulo: ráfaga de solicitudes de pago — 5.000 solicitudes/minuto (pago de nómina), pico entre 6pm y 8pm.
- Artefacto: servicio de autorización de pagos (arquitectura de microservicios: API gateway, Auth service, Payment processing service, cola, clusters de BD distribuidas).
- Entorno: operación normal (ventana de hora pico conocida).
- Respuesta: autorización o rechazo del pago.
- Medida: latencia p95 ≤ 1,2 s y p99 ≤ 3 s; se monitorea también la tasa de rechazo.

## 22
**Escenario: Banca móvil — arranque en frío tras despliegue.**
- Fuente: usuarios que abren la app justo después de un despliegue nocturno (~3:05 AM).
- Estímulo: solicitudes durante el cold start.
- Artefacto: API Gateway + capa de servicios (microservicios de negocio, caché distribuida p. ej. Redis).
- Entorno: arranque en frío, conexiones no calentadas.
- Respuesta: autorización o rechazo (pago).
- Medida: latencia máxima ≤ 4 s (incluso en cold start); p95 ≤ 1,2 s, p99 ≤ 3 s; 0% de solicitudes descartadas; sin timeouts en cascada.

## 23
**Escenario: Asistente conversacional (LLM + RAG).**
- Fuente: cliente preguntando por un producto financiero dentro de la app.
- Estímulo: consulta en lenguaje natural que dispara recuperación (RAG) ("¿préstamo hipotecario?", "¿tasa de interés?", "¿cómo abrir una cuenta?").
- Artefacto: pipeline de RAG (query processing & embeddings, vector database —Pinecone/Milvus—, retriever, caché semántica) + motor de inferencia del LLM (context injection, modelo LLM, distributed model server).
- Entorno: carga concurrente normal, múltiples usuarios simultáneos.
- Respuesta: mostrar el primer token y luego una generación fluida.
- Medida: **TTFT** (Time To First Token) ≤ 1,5 s; **TPOT** (Time Per Output Token) ≤ 45 ms/token; throughput agregado ≥ 300 tokens/s; 50 usuarios concurrentes; tasa de descarte 0%.

## 24
**Escenario: Proceso batch — cierre y conciliación nocturna.**
- Fuente: job programado (11:00 PM).
- Estímulo: conciliación de ~40 millones de transacciones del día.
- Artefacto: motor de conciliación batch (microservicios, procesamiento paralelo y distribuido).
- Entorno: ventana de mantenimiento nocturna (11 PM – 2 AM).
- Respuesta: completar la conciliación dentro de la ventana disponible.
- Medida: throughput sostenido ≥ 5.000 tx/s; finalización total ≤ 3 h, sin agotar la ventana; p95 latencia individual ≤ 1,2 s; tasa de descarte 0%.

## 26
Diagrama: **Events arrive → [Tactics to Control Response] → Events processed within time and resource budgets.**

## 32
**Árbol de tácticas de desempeño** (Bass et al.):
- **Control Resource Demand** (controlar la demanda): Manage Work Requests, Limit Event Response, Prioritize Events, Reduce Computational Overhead, Bound Execution Times, Increase Efficiency.
- **Manage Resources** (gestionar recursos): Increase Resources, Introduce Concurrency, Maintain Multiple Copies of Computations, Maintain Multiple Copies of Data, Bound Queue Sizes, Schedule Resources.

## 50
**How a service mesh works** (TechTarget): sin mesh, los servicios se comunican directamente por request/response a través de APIs. Con service mesh, cada servicio tiene un **sidecar** (proxy) que maneja la comunicación entre servicios (app data va entre sidecars) y un **control plane** que intercambia políticas y telemetría con los sidecars. La capa de mesh desacopla la comunicación de la lógica de aplicación.

## 54
**Load Balancer**: varios clientes envían solicitudes a un balanceador de carga, que las distribuye entre varias instancias del servicio.

## 57
**Throttling**: el cliente envía una ráfaga de solicitudes; el throttle (regulador) frente al Target Process las deja pasar a un ritmo controlado (las encola/espacía).

## 64
**MapReduce** (ejemplo de conteo de palabras): INPUT (XBB, CBA, XAC) → SPLIT en tres fragmentos → MAP emite pares (letra,1) → COMBINE/agrupa por clave (A,1 A,1; B,1 B,1 B,1; C,1 C,1; X,1 X,1) → PARTITION → REDUCE suma: A,2 · B,3 · C,2 · X,2.

## 65
**MapReduce en MongoDB**: colección `orders` (cust_id, amount, status) → **query** filtra status "A" → **map** emite cust_id → amount ("A123": [500, 250], "B212": 200) → **reduce** suma → `order_totals`: {_id "A123", value 750}, {_id "B212", value 200}.

## 69
**Arquitectura tradicional (sin CQRS)**: capas Presentation → Validation → Business logic → Data access, con un único data store para Updates y Queries (mismo modelo para lectura y escritura).

## 72
**CQRS básico**: Presentation → Validation → Commands → Domain logic → Data persistence escriben en el **Write model**; las **Queries (generan DTOs)** leen del **Read model**; ambos modelos dentro del **mismo data store**.

## 73
**CQRS avanzado**: Presentation → Validation → Commands → Domain logic → Data persistence escriben en un **Write data store**, que se sincroniza hacia un **Read data store** separado, desde el cual se atienden las Queries (generan DTOs).

## 79
**Core Web Vitals** con umbrales (Good / Needs improvement / Poor):
- **LCP** (Largest Contentful Paint, carga): bueno ≤ 2,5 s; pobre > 4,0 s.
- **INP** (Interaction to Next Paint, interactividad): bueno ≤ 200 ms; pobre > 500 ms.
- **CLS** (Cumulative Layout Shift, estabilidad visual): bueno ≤ 0,1; pobre > 0,25.

## 80
**Tipos de pruebas de desempeño** (usuarios virtuales vs tiempo):
- **Load Test:** mide el desempeño bajo carga esperada; rampa, meseta, bajada (~1 h). Objetivo: asegurar que el sistema maneja la carga esperada.
- **Endurance (soak) Test:** estabilidad durante un período prolongado; meseta larga (~5 h). Objetivo: estabilidad en el tiempo bajo carga.
- **Stress Test:** comportamiento más allá de la capacidad normal; escalones crecientes. Objetivo: encontrar límites y puntos de quiebre.
- **Peak (spike) Test:** desempeño ante picos de tráfico; picos súbitos. Objetivo: soportar picos impredecibles.
