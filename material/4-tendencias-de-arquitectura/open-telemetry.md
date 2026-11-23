# open-telemetry

Fuente: `resources/4-tendencias-de-arquitectura/open-telemetry.pdf` · 15 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/open-telemetry/p-01.png`

Traces • Metrics • Logs • OpenTelemetry Collector
Michel Andres Montoya


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/open-telemetry/p-02.png`

2. ¿Qué es OpenTelemetry?
Definición

No es un backend

(OTel) es un marco de trabajo de código abierto y un
estándar de la industria diseñado para recopilar,
procesar y exportar datos de telemetría de software
(trazas, métricas y registros) de manera unificada

No reemplaza a herramientas de visualización o
almacenamiento. Puede enviar datos a diferentes
backends de observabilidad.

Traces

Metrics

Logs

Seguimiento del recorrido de
una operación.

Mediciones cuantitativas del
comportamiento.

Eventos y registros de la aplicación.


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/open-telemetry/p-03.png`

3. Origen e historia

OpenCensus

OpenTelemetry

CNCF

**Contenido visual (transcrito de la imagen):**

**Origen e historia (línea de tiempo):**
- **2016–2018:** OpenTracing y OpenCensus (proyectos separados).
- **2019:** fusión oficial → nace **OpenTelemetry (OTel)**.
- **2021:** las **trazas** alcanzan estado "Gobernabilidad General" (estable).
- **2022–2023:** **métricas y logs** se estabilizan completamente.
- **Actualidad:** estándar global de facto para observabilidad en la nube.


---

## Diapositiva 4 [VISUAL]

> Imagen: `img/open-telemetry/p-04.png`

4. Creadores
OpenTelemetry no fue creado por una sola persona: nació de la colaboración entre las
comunidades de OpenTracing y OpenCensus.

En su origen participaron organizaciones y comunidades como Google, LightStep,
Microsoft y Uber.
El proyecto
es gobernado
como iniciativa
open
source
dentro del
ecosistema CNCF.
Ted Young
(cofundador
de OpenTelemetry
y miembro
clave
en Grafana
Labs).
Ben Sigelman (cocreador de OpenTracing y miembro del comité de gobernanza inicial).
Morgan McLean (gerente
de producto
de OpenCensus
en Google
durante
la creación
del proyecto).
• Ted Young
(cofundador
de OpenTelemetry
y miembro
clave
en
Yuri Shkuro (creadorGrafana
de Jaeger
y cofundador de OpenTelemetry en Uber)
Labs).
• Ben Sigelman (cocreador de OpenTracing y miembro del comité
de gobernanza inicial).
• Morgan McLean (gerente de producto de OpenCensus en
Google durante la creación del proyecto).
• Yuri Shkuro (creador de Jaeger y cofundador de OpenTelemetry
en Uber).


---

## Diapositiva 5 [VISUAL]

> Imagen: `img/open-telemetry/p-05.png`

5. Conceptos básicos
Instrumentación

Trace

Span

Capturar información sobre las
operaciones de una aplicación,
de forma automática o manual.

Representa el recorrido completo
de una solicitud a través del
sistema.

Una operación
individual dentro de un
trace, con duración,
atributos y contexto.

Contexto

Sampling

Permite relacionar operaciones
entre servicios.

Permite controlar cuánto dato
se recopila o conserva.


---

## Diapositiva 6 [VISUAL]

> Imagen: `img/open-telemetry/p-06.png`

6. Señales de observabilidad
TRACES

METRICS

LOGS

¿Qué pasó con esta solicitud?

¿Cómo se comporta el sistema?

¿Qué eventos ocurrieron?

Ejemplo:
API → usuarios → pagos → BD

Ejemplos:
• solicitudes/minuto
• latencia
• errores
• CPU

Ejemplo:
ERROR PaymentService
Transaction failed

Permiten seguir el recorrido y
localizar latencias.

Pueden correlacionarse con traces.


---

## Diapositiva 7 [VISUAL]

> Imagen: `img/open-telemetry/p-07.png`

7. Arquitectura de OpenTelemetry

Aplicación

→

API / SDK

→

Collector

1. Aplicación: genera telemetría mediante instrumentación.
2. API/SDK: define y produce la telemetría.
3. Collector: recibe, procesa, transforma, filtra y exporta.
4. Backend: almacena, consulta y visualiza los datos.

→

Backend


---

## Diapositiva 8

8. Casos de uso y aplicabilidad principales
Rastreo distribuido en microservicios: Permite seguir el recorrido completo de una petición
HTTP o evento a través de múltiples servicios y contenedores, facilitando la identificación
exacta de qué componente causa un retraso o error.
Evitar la dependencia de proveedores (vendor lock-in): Al ser un estándar neutral,
instrumentas tu código una sola vez con las APIs de OpenTelemetry y puedes enviar los
datos a diferentes herramientas de backend (como Prometheus, Jaeger, Elastic o New
Relic) sin modificar el código fuente.

Monitoreo de aplicaciones de Inteligencia Artificial y LLM: Se aplica para observar flujos
de trabajo complejos, llamadas asíncronas y cadenas de ejecución (agents) en
aplicaciones construidas con modelos de lenguaje grandes.


---

## Diapositiva 9

Depuración y optimización para equipos SRE y DevOps: Proporciona métricas y trazas
unificadas para resolver problemas de rendimiento en producción sin necesidad de
agregar instrumentación nueva de emergencia. [1, 2]
Recopilación centralizada mediante el colector (OTel Collector): Permite recibir, filtrar,
transformar y enrutar datos de telemetría desde múltiples fuentes antes de almacenarlos
o analizarlos.


---

## Diapositiva 10 [VISUAL]

> Imagen: `img/open-telemetry/p-10.png`

9. Implementaciones reales
Shopify: Migró su infraestructura masiva de comercio electrónico a OpenTelemetry.
Utilizan OTel principalmente para Distributed Tracing (rastreo distribuido) entre cientos
de microservicios escritos en Ruby y Go, logrando mapear el ciclo de vida completo
de los pagos y carritos de compra sin depender de agentes propietarios.
Uber: Como uno de los creadores originales de Jaeger (el motor de tracing de
código abierto), Uber integró OpenTelemetry de manera nativa para estandarizar la
generación de trazas en sus miles de microservicios. Esto les permite medir la latencia
exacta desde que un usuario pide un viaje hasta que un conductor lo acepta.


---

## Diapositiva 11 [VISUAL]

> Imagen: `img/open-telemetry/p-11.png`

Wolters Kluwer (Sector corporativo/legal): Implementó un modelo donde un equipo
centralizado de plataforma gestiona los OpenTelemetry Collectors a nivel perimetral.
Crearon wrappers (envolturas) de código personalizados para sus desarrolladores,
logrando inyectar telemetría en sus sistemas legados de .NET y Java de forma
transparente y unificando los logs con trazas distribuidas.
Agoda y Apple: Procesan peticiones a gran escala utilizando OpenTelemetry como la
capa base para el análisis de rendimiento de infraestructura y telemetría de red,
enviando peticiones en formato nativo OTLP hacia múltiples destinos de visualización
simultáneamente


---

## Diapositiva 12 [VISUAL]

> Imagen: `img/open-telemetry/p-12.png`

10. Ventajas
1. Neutralidad respecto al proveedor: la instrumentación no queda atada a un único
backend.
2. Estándares abiertos y ecosistema amplio.
3. Soporte para múltiples lenguajes y tecnologías.
4. Correlación de telemetría para facilitar el diagnóstico.
5. Collector configurable para crear pipelines de procesamiento.

6. Permite evolucionar el backend sin rehacer necesariamente toda la instrumentación.


---

## Diapositiva 13 [VISUAL]

> Imagen: `img/open-telemetry/p-13.png`

11. Desventajas y Trade-offs
Decisión

Beneficio

Costo / Trade-off

Más instrumentación

Mayor visibilidad

Más overhead

Más trazas

Más detalle

Más almacenamiento

Menos sampling

Más información

Mayor costo

Collector

Flexibilidad

Más infraestructura

Vendor-neutral

Menor dependencia

Más decisiones de configuración

Correlación

Diagnóstico más rico

Mayor complejidad


---

## Diapositiva 14 [VISUAL]

> Imagen: `img/open-telemetry/p-14.png`

12. Monitoring vs. Observability
MONITORING

OBSERVABILITY

¿El sistema está funcionando dentro de los
parámetros esperados?

¿Por qué está ocurriendo este comportamiento?

Ejemplos: CPU, disponibilidad, tasa de errores,
latencia.

Combina señales y contexto para investigar el
estado interno del sistema.


---

## Diapositiva 15

13. Fuentes de información
➢ OpenTelemetry — Documentation: https://opentelemetry.io/docs/
➢ CNCF — OpenTelemetry: https://www.cncf.io/projects/opentelemetry/
➢ OpenTelemetry — Concepts / Components:
https://opentelemetry.io/docs/concepts/components/
➢ OpenTelemetry — Reference Implementations:
https://opentelemetry.io/docs/guidance/reference-implementations/
➢ OpenTelemetry — Demo: https://opentelemetry.io/docs/demo/
