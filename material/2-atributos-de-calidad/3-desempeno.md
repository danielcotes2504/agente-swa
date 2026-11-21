# 3-desempeno

Fuente: `resources/2-atributos-de-calidad/3-desempeno.pdf` · 82 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/3-desempeno/p-01.png`

DESEMPEÑO
(PERFORMANCE)


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/3-desempeno/p-02.png`

ESPECIALIZACIÓN/MAESTRIA
EN INGENIERIA DE SOFTWARE
ARQUITECTURA DE SOFTWARE
DESEMPEÑO - PERFORMANCE
II SEMESTRE – 2026
PROFESOR: EDUARD CORREA


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/3-desempeno/p-03.png`

Agenda
1. Definición
2. Concurrencia
3. Escenarios
4. Tácticas
5. Patrones
6. Extras


---

## Diapositiva 4

Rendimiento - Performance
Definición

"It’s about time"
Desempeño, es eso: se trata de tiempo y de la capacidad del sistema de para
cumplir con los requisitos de tiempo. El hecho es que las operaciones en las
computadoras toman tiempo. Los cálculos toman un tiempo del orden de miles
de nanosegundos, el acceso al disco (ya sea de estado sólido o giratorio) toma
un tiempo del orden de decenas de milisegundos, y el acceso a la red toma un
tiempo que va desde cientos de microsegundos dentro del mismo centro de
datos hasta más de 100 milisegundos para mensajes intercontinentales. El
tiempo debe tenerse en cuenta al diseñar su sistema para el rendimiento.


---

## Diapositiva 5

Rendimiento - Performance
Concurrencia
La concurrencia es uno de los conceptos más importantes que un arquitecto
debe comprender y uno de los temas menos enseñados en los cursos de
informática. La concurrencia se refiere a las operaciones que ocurren en
paralelo.
La concurrencia ocurre cada vez que su sistema crea un nuevo subproceso,
porque los subprocesos, por definición, son secuencias de control
independientes. La multitarea en su sistema es compatible con subprocesos
independientes. Múltiples usuarios son compatibles simultáneamente en su
sistema mediante el uso de subprocesos. La simultaneidad también ocurre cada
vez que su sistema se ejecuta en más de un procesador, ya sea que esos
procesadores estén empaquetados por separado o como procesadores de
múltiples núcleos.


---

## Diapositiva 6 [VISUAL]

> Imagen: `img/3-desempeno/p-06.png`

Rendimiento - Performance
Concurrencia vs Paralelismo
La concurrencia significa que una aplicación está avanzando en más de una tarea, al
mismo tiempo o al menos aparentemente al mismo tiempo (de forma concurrente).
Si el ordenador solo tiene una CPU, es posible que la aplicación no avance en más de
una tarea exactamente al mismo tiempo, pero hay más de una tarea en curso a la
vez dentro de la aplicación. Para avanzar en más de una tarea simultáneamente, la
CPU cambia entre las diferentes tareas durante la ejecución.

**Contenido visual (transcrito de la imagen):**

Diagrama **concurrencia**: una sola CPU alterna entre Task 1 y Task 2 (bloques intercalados en el tiempo); ambas tareas avanzan, pero nunca exactamente al mismo tiempo.


---

## Diapositiva 7 [VISUAL]

> Imagen: `img/3-desempeno/p-07.png`

Rendimiento - Performance
Concurrencia vs Paralelismo
La ejecución paralela se produce cuando un ordenador tiene más de una CPU o
núcleo de CPU y realiza más de una tarea simultáneamente.

**Contenido visual (transcrito de la imagen):**

Diagrama **paralelismo**: dos CPUs, cada una ejecuta su tarea (Task 1, Task 2) de forma continua y simultánea.


---

## Diapositiva 8 [VISUAL]

> Imagen: `img/3-desempeno/p-08.png`

Rendimiento - Performance
Concurrencia vs Paralelismo
Es posible tener una ejecución concurrente paralela, en la que los subprocesos se
distribuyen entre varias CPU. Así, los subprocesos ejecutados en la misma CPU se
ejecutan de forma concurrente, mientras que los subprocesos ejecutados en
diferentes CPU se ejecutan en paralelo.

**Contenido visual (transcrito de la imagen):**

Diagrama **concurrencia + paralelismo**: dos CPUs; la CPU 1 alterna Task 1 y Task 2 (concurrente) y la CPU 2 alterna Task 3 y Task 4; entre CPUs la ejecución es paralela.


---

## Diapositiva 9

Rendimiento - Performance
Concurrencia vs Paralelismo

"Concurrency is about dealing with lots of things at
once. Parallelism is about doing lots of things at once."
Rob Pyke (Golang creator)
This distinction emphasizes that concurrency is more about the design of a program,
while parallelism is about the execution.


---

## Diapositiva 10 [VISUAL]

> Imagen: `img/3-desempeno/p-10.png`

MÉTRICAS


---

## Diapositiva 11

Rendimiento - Performance
Métricas
1. Tiempo de respuesta: esta métrica mide el tiempo que tarda el sistema en
responder a una petición del usuario. Es un indicador crucial del rendimiento del
sistema, ya que los usuarios esperan respuestas rápidas.
2. Throughput: El Throughput es el número de peticiones que un sistema puede
gestionar por unidad de tiempo. Ayuda a comprender la capacidad y
escalabilidad del sistema.

3. Tasa de errores: Esta métrica indica el porcentaje de peticiones fallidas. Una
tasa de error alta puede indicar problemas potenciales en el sistema que
requieren atención.


---

## Diapositiva 12

Rendimiento - Performance
Métricas
4. Usuarios simultáneos: Saber cuántos usuarios pueden acceder
simultáneamente al sistema sin una caída significativa del rendimiento es vital.
Esto ayuda a planificar la escalabilidad.
5. Utilización de la CPU: Monitorizar el uso de la CPU durante las pruebas de
rendimiento puede descubrir posibles cuellos de botella. Un uso elevado de la
CPU puede sugerir la necesidad de optimización.

6. Utilización de la memoria: Entender cómo el sistema utiliza los recursos de
memoria es crucial para la estabilidad y el rendimiento. Las fugas de memoria o
la gestión ineficiente de la memoria pueden provocar fallos.


---

## Diapositiva 13

Rendimiento - Performance
Métricas
7. Latencia de red: Esta métrica evalúa el tiempo que tardan los datos en viajar
del cliente al servidor y viceversa. Una latencia alta puede provocar un
rendimiento lento del sistema.
8. Métricas de rendimiento de la base de datos: Incluye métricas como el
tiempo de respuesta de las consultas, la tasa de transacciones y el uso del pool
de conexiones. Una base de datos bien optimizada es esencial para el
rendimiento general del sistema.
9. Utilización de recursos (E/S de disco): Monitorizar la E/S del disco puede
revelar si el sistema está leyendo y escribiendo datos de forma eficiente. Un
rendimiento deficiente del disco puede provocar retrasos.


---

## Diapositiva 14

Rendimiento - Performance
Métricas
10. Tiempo de gestión de errores: Es importante medir cuánto tarda el sistema
en recuperarse de los errores. Una rápida recuperación de errores contribuye a
mejorar la experiencia del usuario.
11. Eficiencia del equilibrio de carga: En escenarios con múltiples servidores, es
crucial asegurarse de que la carga se distribuye uniformemente. Supervisar la
eficacia del equilibrio de carga es vital para la escalabilidad.

12. Ratio de acierto de la caché: Esta métrica evalúa la frecuencia con la que los
datos solicitados se encuentran en la caché en lugar de recuperarse de la base
de datos. Un alto porcentaje de aciertos en la caché indica la eficacia de las
estrategias de almacenamiento en caché.


---

## Diapositiva 15 [VISUAL]

> Imagen: `img/3-desempeno/p-15.png`

ESCENARIO


---

## Diapositiva 16

Desempeño - Performance
Escenario General
Portion of Scenario

Description

Possible Values

Source

The stimulus can come from a
user (or multiple users), from an
external system, or from some
portion of the system under
consideration.

External:
User request
Request from external system
Data arriving from a sensor or other system
Internal:
One component may make a request of another
component.
A timer may generate a notification.

Stimulus

The stimulus is the arrival of an
event. The event can be a
request for service or a
notification of some state of
either the system under
consideration or an external
system.

Arrival of a periodic, sporadic, or stochastic event:
A periodic event arrives at a predictable interval.
A stochastic event arrives according to some
probability distribution.
A sporadic event arrives according to a pattern
that is neither periodic nor stochastic.


---

## Diapositiva 17

Desempeño - Performance
Escenario General
Portion of Scenario

Description

Possible Values

Artifacts

The artifact stimulated may be • Whole system
the whole system or just a • Component within the system
portion of the system. For
example, a power-on event may
stimulate the whole system. A
user request may arrive at
(stimulate) the user interface.

Environment

The state of the system or
component when the stimulus
arrives. Unusual modes—error
mode, overloaded mode—will
affect the response. For
example, three unsuccessful
login attempts are allowed
before a device is locked out.

Runtime. The system or component can be
operating in: Normal mode, Emergency
mode,
Error
correction
mode,
Peak
load, Overload mode, Degraded operation
mode, Some other defined mode of the system


---

## Diapositiva 18

Desempeño - Performance
Escenario General
Portion of Scenario

Description

Possible Values

Response

The system will process the
stimulus. Processing the
stimulus will take time. This time
may be required for
computation, or it may be
required because processing is
blocked by contention for
shared resources. Requests can
fail to be satisfied because the
system is overloaded or because
of a failure somewhere in the
processing chain.

•
•
•
•
•
•
•

System returns a response
System returns an error
System generates no response
System ignores the request if overloaded
System changes the mode or level of service
System services a higher-priority event
System consumes resources


---

## Diapositiva 19

Desempeño - Performance
Escenario General
Portion of Scenario

Description

Possible Values

Response measure

System returns a response
System returns an error
System generates no response
System ignores the request if
overloaded
System changes the mode or
level of service
System services a higher-priority
event
System consumes resources

• The (maximum, minimum, mean, median)
time the response takes (latency)
• The number or percentage of satisfied
requests over some time interval (throughput)
or set of events received
• The number or percentage of requests that go
unsatisfied
• The variation in response time (jitter)
• Usage level of a computing resource


---

## Diapositiva 20 [VISUAL]

> Imagen: `img/3-desempeno/p-20.png`

Desempeño - Performance
Ejemplo de un Escenario concreto

500 usuarios inician 2.000 solicitudes en un intervalo de 30 segundos, en
condiciones normales de funcionamiento. El sistema procesa todas las solicitudes
con una latencia promedio de dos segundos.

**Contenido visual (transcrito de la imagen):**

**Escenario concreto de desempeño**: Source = 500 usuarios; Stimulus = inician 2.000 solicitudes en un intervalo de 30 s; Artifact = sistema; Environment = operación normal; Response = procesa todas las solicitudes; Response Measure = latencia promedio de 2 s.


---

## Diapositiva 21 [VISUAL]

> Imagen: `img/3-desempeno/p-21.png`

Desempeño - Performance
E-commerce/banca — checkout en hora pico

**Contenido visual (transcrito de la imagen):**

**Escenario: E-commerce/banca — checkout en hora pico.**
- Fuente: clientes móviles autenticados.
- Estímulo: ráfaga de solicitudes de pago — 5.000 solicitudes/minuto (pago de nómina), pico entre 6pm y 8pm.
- Artefacto: servicio de autorización de pagos (arquitectura de microservicios: API gateway, Auth service, Payment processing service, cola, clusters de BD distribuidas).
- Entorno: operación normal (ventana de hora pico conocida).
- Respuesta: autorización o rechazo del pago.
- Medida: latencia p95 ≤ 1,2 s y p99 ≤ 3 s; se monitorea también la tasa de rechazo.


---

## Diapositiva 22 [VISUAL]

> Imagen: `img/3-desempeno/p-22.png`

Desempeño - Performance
Banca móvil — arranque en frío tras despliegue

**Contenido visual (transcrito de la imagen):**

**Escenario: Banca móvil — arranque en frío tras despliegue.**
- Fuente: usuarios que abren la app justo después de un despliegue nocturno (~3:05 AM).
- Estímulo: solicitudes durante el cold start.
- Artefacto: API Gateway + capa de servicios (microservicios de negocio, caché distribuida p. ej. Redis).
- Entorno: arranque en frío, conexiones no calentadas.
- Respuesta: autorización o rechazo (pago).
- Medida: latencia máxima ≤ 4 s (incluso en cold start); p95 ≤ 1,2 s, p99 ≤ 3 s; 0% de solicitudes descartadas; sin timeouts en cascada.


---

## Diapositiva 23 [VISUAL]

> Imagen: `img/3-desempeno/p-23.png`

Desempeño - Performance
Asistente conversacional (LLM + RAG)

**Contenido visual (transcrito de la imagen):**

**Escenario: Asistente conversacional (LLM + RAG).**
- Fuente: cliente preguntando por un producto financiero dentro de la app.
- Estímulo: consulta en lenguaje natural que dispara recuperación (RAG) ("¿préstamo hipotecario?", "¿tasa de interés?", "¿cómo abrir una cuenta?").
- Artefacto: pipeline de RAG (query processing & embeddings, vector database —Pinecone/Milvus—, retriever, caché semántica) + motor de inferencia del LLM (context injection, modelo LLM, distributed model server).
- Entorno: carga concurrente normal, múltiples usuarios simultáneos.
- Respuesta: mostrar el primer token y luego una generación fluida.
- Medida: **TTFT** (Time To First Token) ≤ 1,5 s; **TPOT** (Time Per Output Token) ≤ 45 ms/token; throughput agregado ≥ 300 tokens/s; 50 usuarios concurrentes; tasa de descarte 0%.


---

## Diapositiva 24 [VISUAL]

> Imagen: `img/3-desempeno/p-24.png`

Desempeño - Performance
Proceso batch — cierre y conciliación nocturna

**Contenido visual (transcrito de la imagen):**

**Escenario: Proceso batch — cierre y conciliación nocturna.**
- Fuente: job programado (11:00 PM).
- Estímulo: conciliación de ~40 millones de transacciones del día.
- Artefacto: motor de conciliación batch (microservicios, procesamiento paralelo y distribuido).
- Entorno: ventana de mantenimiento nocturna (11 PM – 2 AM).
- Respuesta: completar la conciliación dentro de la ventana disponible.
- Medida: throughput sostenido ≥ 5.000 tx/s; finalización total ≤ 3 h, sin agotar la ventana; p95 latencia individual ≤ 1,2 s; tasa de descarte 0%.


---

## Diapositiva 25 [VISUAL]

> Imagen: `img/3-desempeno/p-25.png`

TÁCTICAS


---

## Diapositiva 26 [VISUAL]

> Imagen: `img/3-desempeno/p-26.png`

Desempeño - Performance
Tácticas
Objetivo: Generar una respuesta a los eventos que llegan al sistema bajo alguna
restricción basada en el tiempo o en los recursos. El evento puede ser uno solo o una
secuencia, y es el desencadenante para realizar el cálculo. Las tácticas de desempeño
controlan el tiempo o los recursos utilizados para generar una respuesta.

**Contenido visual (transcrito de la imagen):**

Diagrama: **Events arrive → [Tactics to Control Response] → Events processed within time and resource budgets.**


---

## Diapositiva 27

Desempeño - Performance
Tácticas
En cualquier momento durante el período posterior a la llegada de un
evento, pero antes de que se complete la respuesta, el sistema o está
trabajando para responder a ese evento o el procesamiento está
bloqueado por algún motivo. Esto lleva a los dos contribuyentes básicos
al tiempo de respuesta y al uso de recursos: tiempo de procesamiento
(cuando el sistema está trabajando para responder y consumiendo
recursos activamente) y tiempo bloqueado (cuando el sistema no puede
responder).


---

## Diapositiva 28

Desempeño - Performance
Tácticas
Tiempo de procesamiento y uso de recursos. El procesamiento consume recursos,
lo que lleva tiempo. Los eventos son manejados por la ejecución de uno o más
componentes, cuyo tiempo empleado es un recurso. Los recursos de hardware
incluyen CPU, almacenes de datos, ancho de banda de comunicación de red y
memoria. Los recursos de software incluyen entidades definidas por el sistema bajo
diseño. Por ejemplo, los grupos de subprocesos y los búferes deben administrarse y
el acceso a las secciones críticas debe ser secuencial.


---

## Diapositiva 29

Desempeño - Performance
Tácticas
Por ejemplo, supongamos que un componente genera un mensaje. Puede colocarse
en la red, luego de lo cual llega a otro componente. Luego se coloca en un búfer;
transformado de alguna manera; procesado de acuerdo con algún algoritmo;
transformado para salida; colocado en un búfer de salida; y enviado hacia algún
componente, otro sistema o algún actor. Cada uno de estos pasos contribuye a la
latencia general y al consumo de recursos del procesamiento de ese evento.


---

## Diapositiva 30

Desempeño - Performance
Tácticas
Tiempo bloqueado y contención de recursos. Un cómputo se puede bloquear
debido a la contención de algún recurso necesario, porque el recurso no está
disponible o porque el cómputo depende del resultado de otros cómputos que aún
no están disponibles:
• Contención de recursos. Muchos recursos pueden ser utilizados por un solo
cliente a la vez. Como consecuencia, otros clientes deben esperar para acceder a
esos recursos
• Disponibilidad de recursos. Incluso en ausencia de contención, el cálculo no
puede continuar si un recurso no está disponible. La falta de disponibilidad puede
deberse a que el recurso esté fuera de línea o a una falla del componente por
cualquier motivo.


---

## Diapositiva 31

Desempeño - Performance
Tácticas
• Dependencia de otros cálculos. Un cómputo puede tener que esperar porque
debe sincronizarse con los resultados de otro cómputo o porque está esperando
los resultados de un cómputo que inició


---

## Diapositiva 32 [VISUAL]

> Imagen: `img/3-desempeno/p-32.png`

Desempeño - Performance
Tácticas

**Contenido visual (transcrito de la imagen):**

**Árbol de tácticas de desempeño** (Bass et al.):
- **Control Resource Demand** (controlar la demanda): Manage Work Requests, Limit Event Response, Prioritize Events, Reduce Computational Overhead, Bound Execution Times, Increase Efficiency.
- **Manage Resources** (gestionar recursos): Increase Resources, Introduce Concurrency, Maintain Multiple Copies of Computations, Maintain Multiple Copies of Data, Bound Queue Sizes, Schedule Resources.


---

## Diapositiva 33

Desempeño - Performance
Tácticas - Control Resource Demand
Una forma de aumentar el rendimiento es administrar cuidadosamente
la demanda de recursos. Esto se puede hacer reduciendo la cantidad de
eventos procesados o limitando la velocidad a la que el sistema
responde a los eventos.


---

## Diapositiva 34

Desempeño - Performance
Tácticas - Control Resource Demand
Gestionar solicitudes de trabajo. Una forma de reducir el trabajo es reducir la
cantidad de solicitudes que ingresan al sistema para realizar el trabajo. Las formas
de hacerlo incluyen lo siguiente:
• Gestionar llegada de eventos. Una forma común de administrar las llegadas de
eventos desde un sistema externo es establecer un acuerdo de nivel de servicio
(SLA) que especifique la tasa máxima de llegada de eventos que está dispuesto a
admitir. Un SLA es un acuerdo de la forma "El sistema o componente procesará X
eventos que lleguen por unidad de tiempo con un tiempo de respuesta de Y".
Este acuerdo restringe tanto al sistema (debe proporcionar esa respuesta) como
al cliente (si realiza más de X solicitudes por unidad de tiempo, la respuesta no
está garantizada).


---

## Diapositiva 35

Desempeño - Performance
Tácticas - Control Resource Demand
Gestionar solicitudes de trabajo. Una forma de reducir el trabajo es reducir la
cantidad de solicitudes que ingresan al sistema para realizar el trabajo. Las formas
de hacerlo incluyen lo siguiente:
• Administrar la frecuencia de muestreo. En los casos en que el sistema no pueda
mantener niveles de respuesta adecuados, puede reducir la frecuencia de
muestreo de los estímulos, por ejemplo, la velocidad a la que se reciben los datos
de un sensor o la cantidad de cuadros de video por segundo que procesa. Por
supuesto, el precio que se paga aquí es la fidelidad de la transmisión de video o
la información que recopila de los datos del sensor.


---

## Diapositiva 36

Desempeño - Performance
Tácticas - Control Resource Demand
Limite la respuesta al evento. Cuando los eventos llegan al sistema (o componente)
demasiado rápido para ser procesados, entonces los eventos deben ponerse en cola
hasta que puedan procesarse, o simplemente se descartan. Puede elegir procesar
eventos solo hasta una tasa máxima establecida, lo que garantiza un procesamiento
predecible para los eventos que realmente se procesan.


---

## Diapositiva 37

Desempeño - Performance
Tácticas - Control Resource Demand
Priorizar eventos. Si no todos los eventos son igualmente importantes, puede
imponer un esquema de prioridad que clasifique los eventos según la importancia
de atenderlos. Si no hay suficientes recursos disponibles para atenderlos cuando
surjan, es posible que se ignoren los eventos de baja prioridad. Ignorar eventos
consume recursos mínimos (incluido el tiempo), lo que aumenta el rendimiento en
comparación con un sistema que atiende todos los eventos todo el tiempo.


---

## Diapositiva 38

Desempeño - Performance
Tácticas - Control Resource Demand
Tiempos de ejecución acotados. Puede poner un límite a la cantidad de tiempo de
ejecución que se utiliza para responder a un evento. Para algoritmos iterativos
dependientes de datos, limitar el número de iteraciones es un método para acotar
los tiempos de ejecución. Sin embargo, el costo suele ser un cálculo menos preciso.
Si adopta esta táctica, deberá evaluar su efecto sobre la precisión y ver si el
resultado es "suficientemente bueno". Esta táctica de gestión de recursos se
combina con frecuencia con la táctica de gestión de la tasa de muestreo.


---

## Diapositiva 39

Desempeño - Performance
Tácticas - Control Resource Demand
Aumentar la eficiencia en el uso de los recursos. Mejorar la eficiencia de los
algoritmos utilizados en áreas críticas puede disminuir la latencia y mejorar el
rendimiento y el consumo de recursos. Esta es, para algunos programadores, su
principal táctica de rendimiento. Si el sistema no funciona adecuadamente, intentan
“afinar” su lógica de procesamiento.


---

## Diapositiva 40

Desempeño - Performance
Tácticas - Manage Resources
Aumentar los recursos. Los procesadores más rápidos, los procesadores
adicionales, la memoria adicional y las redes más rápidas tienen el potencial de
mejorar el rendimiento. El costo suele ser una consideración en la elección de los
recursos, pero aumentarlos es, en muchos casos, la forma más económica de
obtener una mejora inmediata.


---

## Diapositiva 41

Desempeño - Performance
Tácticas - Manage Resources
Introducir la concurrencia. Si las solicitudes se pueden procesar en paralelo, el
tiempo bloqueado se puede reducir. La simultaneidad se puede introducir
procesando diferentes flujos de eventos en diferentes subprocesos o creando
subprocesos adicionales para procesar diferentes conjuntos de actividades.


---

## Diapositiva 42

Desempeño - Performance
Tácticas - Manage Resources
Mantener múltiples copias de cómputo. Esta táctica reduce la contención que
ocurriría si todas las solicitudes de servicio se asignaran a una sola instancia. Los
servicios replicados en una arquitectura de microservicios o los servidores web
replicados en un grupo de servidores son ejemplos de réplicas de computación. Un
balanceador de carga es una pieza de software que asigna trabajo nuevo a uno de
los servidores duplicados disponibles; los criterios de asignación varían, pero
pueden ser tan simples como un esquema de turnos o asignar la siguiente solicitud
al servidor menos ocupado.


---

## Diapositiva 43

Desempeño - Performance
Tácticas - Manage Resources
Mantener múltiples copias de datos. Dos ejemplos comunes de mantenimiento de
múltiples copias de datos son la replicación de datos y el almacenamiento en caché.
La replicación de datos implica mantener copias separadas de los datos para
reducir la contención de múltiples accesos simultáneos. Debido a que los datos que
se replican suelen ser una copia de los datos existentes, mantener las copias
coherentes y sincronizadas se convierte en una responsabilidad que debe asumir el
sistema.
El almacenamiento en caché también implica mantener copias de datos (con un
conjunto de datos que posiblemente sea un subconjunto del otro), pero en
almacenamiento con diferentes velocidades de acceso.


---

## Diapositiva 44

Desempeño - Performance
Tácticas - Manage Resources
Tamaños de cola limitados. Esta táctica controla el número máximo de llegadas en
cola y, en consecuencia, los recursos utilizados para procesar las llegadas. Si adopta
esta táctica, debe establecer una política sobre lo que sucede cuando las colas se
desbordan y decidir si es aceptable no responder a los eventos perdidos. Esta
táctica se combina frecuentemente con la táctica de respuesta al evento límite.


---

## Diapositiva 45

Desempeño - Performance
Tácticas - Manage Resources
Programar recursos. Cada vez que se produce una contención por un recurso, se
debe programar el recurso. Los procesadores están programados, los búferes están
programados y las redes están programadas. Su preocupación como arquitecto es
entender las características del uso de cada recurso y elegir la estrategia de
programación que sea compatible con él.


---

## Diapositiva 46

Desempeño - Performance
Tácticas - Manage Resources
Políticas de Programación Una política de programación tiene conceptualmente
dos partes: una asignación de prioridad y un despacho. Todas las políticas de
programación asignan prioridades. En algunos casos, la asignación es tan simple
como primero en entrar/primero en salir (o FIFO). En otros casos, puede estar
ligado a la fecha límite de la solicitud o a su importancia semántica. Los criterios en
competencia para la programación incluyen el uso óptimo de los recursos, la
importancia de la solicitud, la minimización de la cantidad de recursos utilizados, la
minimización de la latencia, la maximización del rendimiento, la prevención del
hambre para garantizar la equidad, etc.


---

## Diapositiva 47

Desempeño - Performance
Tácticas - Manage Resources
Políticas de Programación Algunas políticas de programación:
Primero en entrar primero en salir (FIFO)
Programación de prioridad fija
Importancia semántica
Programación dinámica de prioridades. Round robin, Earliest-deadlinefirst, Least-slack-first
• Programación estática
•
•
•
•


---

## Diapositiva 48 [VISUAL]

> Imagen: `img/3-desempeno/p-48.png`

PATRONES


---

## Diapositiva 49

Desempeño - Performance
Patrones
Service Mesh (Malla de Servicio) El patrón de malla de servicios se utiliza en
arquitecturas de microservicios. La característica principal de la malla es un sidecar,
una especie de proxy que acompaña a cada microservicio y que brinda capacidades
ampliamente útiles para abordar problemas independientes de la aplicación, como
las comunicaciones entre servicios, el monitoreo y la seguridad. Un sidecar se
ejecuta junto con cada microservicio y maneja toda la comunicación y coordinación
entre servicios. Se implementan juntos, lo que reduce la latencia debido a las redes
y, por lo tanto, aumenta el rendimiento. Este enfoque permite a los desarrolladores
separar la funcionalidad (la lógica empresarial central) del microservicio de la
implementación, la gestión y el mantenimiento de aspectos transversales, como la
autenticación y la autorización, el descubrimiento de servicios, el equilibrio de
carga, el cifrado y la observabilidad.


---

## Diapositiva 50 [VISUAL]

> Imagen: `img/3-desempeno/p-50.png`

Desempeño - Performance
Patrones – Service Mesh

Fuente: TechTarget – Service Mesh

**Contenido visual (transcrito de la imagen):**

**How a service mesh works** (TechTarget): sin mesh, los servicios se comunican directamente por request/response a través de APIs. Con service mesh, cada servicio tiene un **sidecar** (proxy) que maneja la comunicación entre servicios (app data va entre sidecars) y un **control plane** que intercambia políticas y telemetría con los sidecars. La capa de mesh desacopla la comunicación de la lógica de aplicación.


---

## Diapositiva 51

Desempeño - Performance
Patrones – Service Mesh
Beneficios:
• El software para gestionar las preocupaciones transversales se puede comprar
listo para usar o implementarlo y mantenerlo un equipo de especialistas que no
hace nada más, lo que permite a los desarrolladores de la lógica empresarial
centrarse solo en esa preocupación.
• Una malla de servicios impone la implementación de funciones de utilidad en el
mismo procesador que los servicios que usan esas funciones de utilidad. Esto
reduce el tiempo de comunicación entre el servicio y sus utilidades ya que la
comunicación no necesita usar mensajes de red.
• La malla de servicios se puede configurar para que la comunicación dependa del
contexto, lo que simplifica funciones como las pruebas Canary y A/B.


---

## Diapositiva 52

Desempeño - Performance
Patrones – Service Mesh
Tradeoffs:
• Los sidecars introducen más procesos de ejecución, y cada uno de ellos
consumirá algo de potencia de procesamiento, lo que aumentará la sobrecarga
del sistema.
• Un sidecar normalmente incluye múltiples funciones, y no todas serán necesarias
en cada servicio o cada invocación de un servicio.


---

## Diapositiva 53

Desempeño - Performance
Patrones
Load Balancer (Balanceador de carga) es un tipo de intermediario que maneja los
mensajes que se originan en un conjunto de clientes y determina qué instancia de
un servicio debe responder a esos mensajes. La clave de este patrón es que el
balanceador de carga sirve como un único punto de contacto para los mensajes
entrantes, por ejemplo, una sola dirección IP, pero luego distribuye las solicitudes a
un grupo de proveedores (servidores o servicios) que pueden responder a la
petición. De esta forma, la carga se puede equilibrar entre el grupo de proveedores.
El balanceador de carga implementa algún tipo de táctica de recursos de
programación. El algoritmo de programación puede ser muy simple, como por
turnos, o puede tener en cuenta la carga de cada proveedor, o el número de
solicitudes en espera de servicio en cada proveedor.


---

## Diapositiva 54 [VISUAL]

> Imagen: `img/3-desempeno/p-54.png`

Desempeño - Performance
Patrones – Load Balancer

Fuente: Software Architecture in Practice, 4th Edition

**Contenido visual (transcrito de la imagen):**

**Load Balancer**: varios clientes envían solicitudes a un balanceador de carga, que las distribuye entre varias instancias del servicio.


---

## Diapositiva 55

Desempeño - Performance
Patrones – Load Balancer
Beneficios:
• Cualquier falla de un servidor es invisible para los clientes (suponiendo que aún
queden algunos recursos de procesamiento).

• Al compartir la carga entre varios proveedores, la latencia se puede mantener
más baja y más predecible para los clientes.
• Es relativamente simple agregar más recursos (más servidores, servidores más
rápidos) al grupo disponible para el equilibrador de carga y ningún cliente
necesita saberlo.


---

## Diapositiva 56

Desempeño - Performance
Patrones – Load Balancer
Tradeoffs:
• El algoritmo de equilibrio de carga debe ser muy rápido; de lo contrario, puede
contribuir a problemas de rendimiento.

• El equilibrador de carga es un cuello de botella potencial o un punto único de
falla, por lo que a menudo se replica (e incluso se equilibra la carga).


---

## Diapositiva 57 [VISUAL]

> Imagen: `img/3-desempeno/p-57.png`

Desempeño - Performance
Patrones
Throttling (Estrangulamiento) El patrón de limitación es un paquete de la táctica de
gestión de solicitudes de trabajo. Se utiliza para limitar el acceso a algún recurso o
servicio importante. En este patrón, normalmente hay un intermediario, un
regulador, que supervisa (solicita) el servicio y determina si se puede atender una
solicitud entrante.

Fuente: RedHat – Understanding Throttling Architecture Pattern

**Contenido visual (transcrito de la imagen):**

**Throttling**: el cliente envía una ráfaga de solicitudes; el throttle (regulador) frente al Target Process las deja pasar a un ritmo controlado (las encola/espacía).


---

## Diapositiva 58

Desempeño - Performance
Patrones – Throttling
Beneficios:
• Al limitar las solicitudes entrantes, puede manejar con elegancia las variaciones
en la demanda. Al hacerlo, los servicios nunca se sobrecargan; se pueden
mantener en un "punto óptimo" de rendimiento donde manejan las solicitudes
de manera eficiente


---

## Diapositiva 59

Desempeño - Performance
Patrones – Throttling
Tradeoffs:
• La lógica de estrangulamiento debe ser muy rápida; de lo contrario, puede
contribuir a problemas de rendimiento.

• Si la demanda de los clientes excede regularmente la capacidad, los búferes
deberán ser muy grandes o existe el riesgo de perder solicitudes.
• Este patrón puede ser difícil de agregar a un sistema existente donde los clientes
y los servidores están estrechamente acoplados


---

## Diapositiva 60

Desempeño - Performance
Patrones
Map-Reduce El patrón map-reduce realiza eficientemente un tipo distribuido y
paralelo de un gran conjunto de datos y proporciona un medio simple para que el
programador especifique el análisis que se realizará. A diferencia de nuestros otros
patrones de rendimiento, que son independientes de cualquier aplicación, el patrón
map-reduce está diseñado específicamente para brindar un alto rendimiento a un
tipo específico de problema recurrente: clasificar y analizar un gran conjunto de
datos. Este problema lo experimenta cualquier organización que maneja datos
masivos (piense en Google, Facebook, Yahoo y Netflix) y todas estas organizaciones,
de hecho, usan map-reduce.


---

## Diapositiva 61

Desempeño - Performance
Patrones – Map Reduce
El patrón map-reduce tiene tres partes:
1. El primero es una infraestructura especializada que se encarga de asignar
software a los nodos de hardware en un entorno informático paralelo masivo y
maneja la clasificación de los datos según sea necesario. La segunda y la tercera
son dos funciones codificadas por el programador llamadas, como era de
esperar, mapear y reducir.


---

## Diapositiva 62

Desempeño - Performance
Patrones – Map Reduce
2. La función map toma como entrada una clave y un conjunto de datos. Utiliza la
clave para codificar los datos en un conjunto de buckets. Un archivo de entrada se
divide en partes y se crean varias instancias de mapa para procesar cada parte. Una
vez que se han mapeado todos los datos de entrada, la infraestructura map-reduce
mezcla estos cubos y luego los asigna a nuevos nodos de procesamiento
(posiblemente reutilizando los nodos utilizados en la fase de mapeo) para la fase de
reducción. Por ejemplo, todos los tréboles podrían asignarse a un grupo de
instancias, todos los diamantes a otro grupo, y así sucesivamente.


---

## Diapositiva 63

Desempeño - Performance
Patrones – Map Reduce
3. Todo el análisis pesado tiene lugar en la función de reducción. El número de
instancias de reducción corresponde al número de buckets generados por la función
de mapa. La fase de reducción hace un análisis especificado por el programador y
luego emite los resultados de ese análisis. El conjunto de salida es casi siempre
mucho más pequeño que los conjuntos de entrada, de ahí el nombre "reducir".


---

## Diapositiva 64 [VISUAL]

> Imagen: `img/3-desempeno/p-64.png`

Desempeño - Performance
Patrones – Map Reduce

**Contenido visual (transcrito de la imagen):**

**MapReduce** (ejemplo de conteo de palabras): INPUT (XBB, CBA, XAC) → SPLIT en tres fragmentos → MAP emite pares (letra,1) → COMBINE/agrupa por clave (A,1 A,1; B,1 B,1 B,1; C,1 C,1; X,1 X,1) → PARTITION → REDUCE suma: A,2 · B,3 · C,2 · X,2.


---

## Diapositiva 65 [VISUAL]

> Imagen: `img/3-desempeno/p-65.png`

Desempeño - Performance
Patrones – Map Reduce

Fuente: MongoDB Manual – Map Reduce

**Contenido visual (transcrito de la imagen):**

**MapReduce en MongoDB**: colección `orders` (cust_id, amount, status) → **query** filtra status "A" → **map** emite cust_id → amount ("A123": [500, 250], "B212": 200) → **reduce** suma → `order_totals`: {_id "A123", value 750}, {_id "B212", value 200}.


---

## Diapositiva 66

Desempeño - Performance
Patrones – Map Reduce
Beneficios:
• Los conjuntos de datos sin ordenar extremadamente grandes se pueden analizar
de manera eficiente mediante la explotación del paralelismo.

• Una falla de cualquier instancia tiene solo un pequeño impacto en el
procesamiento, ya que map-reduce generalmente divide grandes conjuntos de
datos de entrada en muchos más pequeños para su procesamiento, asignando
cada uno a su propia instancia.


---

## Diapositiva 67

Desempeño - Performance
Patrones – Map Reduce
Tradeoffs:
• Si no tiene grandes conjuntos de datos, la sobrecarga que genera el patrón mapreduce no está justificada.

• Si no puede dividir su conjunto de datos en subconjuntos de tamaño similar, se
perderán las ventajas del paralelismo.
• Las operaciones que requieren múltiples reducciones son complejas de
orquestar.


---

## Diapositiva 68

Desempeño - Performance
Patrones - CQRS
La Segregación de Responsabilidades de Consulta de Comandos (CQRS) es un
patrón que separa las operaciones de lectura y escritura de un almacén de datos en
modelos de datos independientes. Este enfoque permite optimizar cada modelo de
forma independiente y puede mejorar el rendimiento, la escalabilidad y la
seguridad de una aplicación.


---

## Diapositiva 69 [VISUAL]

> Imagen: `img/3-desempeno/p-69.png`

Desempeño - Performance
Patrones - CQRS
Contexto y Problema:
En una arquitectura tradicional, a menudo se usa un único modelo de datos para las
operaciones de lectura y escritura. Este enfoque es sencillo y es adecuado para las
operaciones básicas de creación, lectura, actualización y eliminación (CRUD).

**Contenido visual (transcrito de la imagen):**

**Arquitectura tradicional (sin CQRS)**: capas Presentation → Validation → Business logic → Data access, con un único data store para Updates y Queries (mismo modelo para lectura y escritura).


---

## Diapositiva 70

Desempeño - Performance
Patrones - CQRS
Contexto y Problema:
A medida que crecen las aplicaciones, puede resultar cada vez más difícil optimizar
las operaciones de lectura y escritura en un único modelo de datos. Las operaciones
de lectura y escritura suelen tener distintos requisitos de rendimiento y escalado.
Una arquitectura CRUD tradicional no tiene en cuenta esta asimetría, lo que puede
dar lugar a los siguientes desafíos:
•
•
•
•

Error de coincidencia de datos
Contención de bloqueo
Problemas de rendimiento
Desafíos de seguridad


---

## Diapositiva 71

Desempeño - Performance
Patrones - CQRS
Solución:
Use el patrón CQRS para separar las operaciones de escritura o los comandos de las
operaciones de lectura o las consultas. Los comandos actualizan los datos. Las
consultas recuperan datos. El patrón CQRS es útil en escenarios que requieren una
separación clara entre comandos y lecturas.
Existen dos enfoques principales para implementar la separación de modelos de
lectura y escritura en CQRS:

• Separar modelos en un único almacén de datos
• Separar modelos en diferentes almacenes de datos


---

## Diapositiva 72 [VISUAL]

> Imagen: `img/3-desempeno/p-72.png`

Desempeño - Performance
Patrones - CQRS
Solución:
Este enfoque representa el nivel fundamental
de CQRS, donde los modelos de lectura y
escritura comparten una base de datos
subyacente única, pero mantienen una lógica
distinta para sus operaciones. Una
arquitectura básica de CQRS permite delimitar
el modelo de escritura del modelo de lectura
mientras se basa en un almacén de datos
compartido.

**Contenido visual (transcrito de la imagen):**

**CQRS básico**: Presentation → Validation → Commands → Domain logic → Data persistence escriben en el **Write model**; las **Queries (generan DTOs)** leen del **Read model**; ambos modelos dentro del **mismo data store**.


---

## Diapositiva 73 [VISUAL]

> Imagen: `img/3-desempeno/p-73.png`

Desempeño - Performance
Patrones - CQRS
Solución:
Una implementación de CQRS más avanzada
usa almacenes de datos distintos para los
modelos de lectura y escritura. La separación
de los almacenes de datos de lectura y
escritura permite escalar cada modelo para
que coincida con la carga. También permite
usar una tecnología de almacenamiento
diferente para cada almacén de datos. Puede
usar una base de datos de documentos para el
almacén de datos de lectura y una base de
datos relacional para el almacén de datos de
escritura.

**Contenido visual (transcrito de la imagen):**

**CQRS avanzado**: Presentation → Validation → Commands → Domain logic → Data persistence escriben en un **Write data store**, que se sincroniza hacia un **Read data store** separado, desde el cual se atienden las Queries (generan DTOs).


---

## Diapositiva 74

Desempeño - Performance
Patrones - CQRS
Beneficios
• Escalado independiente. CQRS permite que los modelos de lectura y escritura se
escalen de forma independiente. Este enfoque puede ayudar a minimizar la
contención de bloqueos y mejorar el rendimiento del sistema bajo carga.
• Esquemas de datos optimizados. Las operaciones de lectura pueden usar un
esquema optimizado para consultas. Las operaciones de escritura usan un
esquema optimizado para actualizaciones.


---

## Diapositiva 75

Desempeño - Performance
Patrones - CQRS
• Seguridad. Al separar las lecturas y escrituras, puede asegurarse de que solo las
entidades u operaciones de dominio adecuadas tengan permiso para realizar
acciones de escritura en los datos.
• Separación de intereses. Separar las responsabilidades de lectura y escritura da
como resultado modelos más limpios y fáciles de mantener. El lado de escritura
normalmente controla la lógica de negocios compleja. El lado de lectura puede
seguir siendo sencillo y centrado en la eficacia de las consultas.
• Consultas más sencillas. Al almacenar una vista materializada en la base de
datos de lectura, la aplicación puede evitar combinaciones complejas cuando
realiza consultas.


---

## Diapositiva 76

Desempeño - Performance
Patrones - CQRS
TradeOffs
• Mayor complejidad. El concepto básico de CQRS es sencillo, pero puede
introducir una complejidad significativa en el diseño de la aplicación,
específicamente cuando se combina con el patrón Event Sourcing.
• Desafíos de mensajería. La mensajería no es un requisito para CQRS, pero a
menudo se usa para procesar comandos y publicar eventos de actualización.
• Coherencia final. Cuando se separan las bases de datos de lectura y escritura, es
posible que los datos de lectura no muestren los cambios más recientes
inmediatamente. Este retraso da como resultado datos obsoletos. Asegurarse de
que el almacén de modelos de lectura permanece actualizado con los cambios
en el almacén de modelos de escritura puede ser difícil.


---

## Diapositiva 77 [VISUAL]

> Imagen: `img/3-desempeno/p-77.png`

EXTRAS


---

## Diapositiva 78

Desempeño - Performance
Performance Web - Web Vitals
Web Vitals es una iniciativa de Google para proporcionar una guía unificada sobre
los indicadores de calidad que son esenciales para ofrecer una excelente
experiencia de usuario en la web.
Las Core Web Vitals son el subconjunto de Web Vitals que se aplica a todas las
páginas web, deben ser medidas por todos los propietarios de sitios web y
aparecerán en todas las herramientas de Google. Cada uno de los Core Web Vitals
representa una faceta distinta de la experiencia del usuario, es medible en el campo
y refleja la experiencia real de un resultado crítico centrado en el usuario.


---

## Diapositiva 79 [VISUAL]

> Imagen: `img/3-desempeno/p-79.png`

Desempeño - Performance
Performance Web - Web Vitals

• Largest Contentful Paint (LCP): mide el rendimiento de la carga. Para proporcionar una buena
experiencia al usuario, el LCP debe producirse en los 2,5 segundos siguientes al inicio de la
carga de la página.
• Interaction to Next Paint (INP): mide la interactividad. Para proporcionar una buena
experiencia al usuario, las páginas deben tener un INP de 200 milisegundos o menos.
• Cumulative Layout Shift (CLS): mide la estabilidad visual. Para proporcionar una buena
experiencia de usuario, las páginas deben mantener un CLS de 0,1 o menos.

**Contenido visual (transcrito de la imagen):**

**Core Web Vitals** con umbrales (Good / Needs improvement / Poor):
- **LCP** (Largest Contentful Paint, carga): bueno ≤ 2,5 s; pobre > 4,0 s.
- **INP** (Interaction to Next Paint, interactividad): bueno ≤ 200 ms; pobre > 500 ms.
- **CLS** (Cumulative Layout Shift, estabilidad visual): bueno ≤ 0,1; pobre > 0,25.


---

## Diapositiva 80 [VISUAL]

> Imagen: `img/3-desempeno/p-80.png`

Desempeño - Performance
Tipos de Pruebas

Fuente: Browser Stack

**Contenido visual (transcrito de la imagen):**

**Tipos de pruebas de desempeño** (usuarios virtuales vs tiempo):
- **Load Test:** mide el desempeño bajo carga esperada; rampa, meseta, bajada (~1 h). Objetivo: asegurar que el sistema maneja la carga esperada.
- **Endurance (soak) Test:** estabilidad durante un período prolongado; meseta larga (~5 h). Objetivo: estabilidad en el tiempo bajo carga.
- **Stress Test:** comportamiento más allá de la capacidad normal; escalones crecientes. Objetivo: encontrar límites y puntos de quiebre.
- **Peak (spike) Test:** desempeño ante picos de tráfico; picos súbitos. Objetivo: soportar picos impredecibles.


---

## Diapositiva 81

Desempeño - Performance
Lecturas Recomendadas
•
•
•
•
•
•
•
•
•
•

Concurrency vs Parallelism
The pros and cons of Throttling Architecture Pattern
CQRS - Microsoft
CQRS - Martin Fowler
Web Vitals
Performance Testing Types
IBM Performance Testing
Mobile App Performance
Microsoft Azure Well Architected Framework - Performance Efficiency
AWS Well Architected Framework – Performance Efficiency


---

## Diapositiva 82 [VISUAL]

> Imagen: `img/3-desempeno/p-82.png`

¿Tienes alguna pregunta?
eduard.correa@javerianacali.edu.co
https://www.linkedin.com/in/3du4rd/
