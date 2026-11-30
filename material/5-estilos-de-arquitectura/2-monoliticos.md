# 2-monoliticos

Fuente: `resources/5-estilos-de-arquitectura/2-monoliticos.pdf` · 37 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/2-monoliticos/p-01.png`

ESTILO DE ARQUITECTURA:
MONOLÍTICOS


---

## Diapositiva 2

ESPECIALIZACIÓN/MAESTRIA
EN INGENIERIA DE SOFTWARE
ARQUITECTURA DE SOFTWARE
ESTILOS DE ARQUITECTURA

MONOLÍTICOS: MODULAR, CAPAS, MICROKERNEL Y
PIPELINE
II SEMESTRE – 2026 / PROFESOR: EDUARD CORREA


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/2-monoliticos/p-03.png`

Agenda
1. ¿Por qué monolitos en 2026?
2. Monolito Modular
3. Capas
4. Microkernel
5. Tuberías y Filtros
6. Comparativa


---

## Diapositiva 4

Estilos de Arquitectura Monolíticos
¿Por qué hablar de monolitos en 2026?

−90 %

2,8 M

~140 → 1

costo de infraestructura del
monitor de calidad de video de
Prime Video al pasar de
componentes serverless
distribuidos a un solo proceso
(2023).

líneas de Ruby en el monolito
modular de Shopify; los límites
entre componentes se verifican
con Packwerk.

Twilio Segment consolidó sus
microservicios de destinos en un
solo servicio (2018).

Thoughtworks Radar: suele ser mejor empezar con un monolito bien estructurado y separar unidades
desplegables solo cuando los beneficios superen la complejidad de un sistema distribuido.
La pregunta de 2026 ya no es “¿monolito o microservicios?”, sino “¿qué tan bien delimitado está mi
monolito?”


---

## Diapositiva 5

Estilos de Arquitectura Monolíticos
Lo que comparten y lo que los diferencia
Monolítico =
una sola unidad de despliegue →
quantum arquitectónico = 1
Perfil común
• Costo bajo y simplicidad alta
• Sin latencia de red entre
componentes
• Escalabilidad, elasticidad y
tolerancia a fallas: ★ (todo escala
y falla junto)
• MTTR alto: reiniciar todo el
monolito

Monolito Modular
Partición por dominio

Capas (Layered)
Partición técnica

Módulos = dominios o bounded
contexts

Presentación → Negocio →
Persistencia → BD

Microkernel
Dominio y técnica

Tuberías y Filtros
Partición técnica

Núcleo mínimo + plugins
independientes

Productor → Transformador →
Tester → Consumidor


---

## Diapositiva 6

Estilos de Arquitectura Monolíticos
Un espectro, no una dicotomía

Bola de barro

Capas

Monolito modular

Microservicios

Sin límites: todo
depende de todo

Límites técnicos
horizontales

Límites de dominio
verificados en el build

Límites de red y de
despliegue

← más simple de operar

más independencia, más costo operativo →

Idea fuerza: la modularidad es una propiedad del diseño, no de la topología de despliegue. Separar en servicios
no arregla un mal diseño: lo distribuye.


---

## Diapositiva 7 [VISUAL]

> Imagen: `img/2-monoliticos/p-07.png`

01

Monolito Modular
¿Cómo obtengo los límites de los microservicios sin pagar el costo
de un sistema distribuido?


---

## Diapositiva 8

Estilo de Arquitectura – Monolito Modular
Introducción
Arquitectura monolítica particionada por
dominio: un único despliegue cuya funcionalidad
se agrupa por área de negocio.

1

Una unidad de despliegue
Un artefacto, un proceso, normalmente una base de
datos.

2

Módulos = dominios
Cada módulo representa un dominio o subdominio,
isomorfo con el negocio.

3

Límites explícitos y verificables
API pública, internos privados, sin ciclos,
comprobados en el build.

com.app.customer.profile

El tercer nodo del espacio de nombres es un
concepto de dominio, no técnico. Dentro de cada
módulo puede haber capas
(…profile.presentation, …profile.business).


---

## Diapositiva 9 [VISUAL]

> Imagen: `img/2-monoliticos/p-09.png`

Estilo de Arquitectura – Monolito Modular
Topología
Los dominios (o subdominios) se
llaman módulos.
• Toda la lógica de un módulo vive junta:
lo que cambia junto, se despliega y se
prueba junto.
• La comunicación entre módulos es en
proceso: rápida y sin fallas de red.
• El riesgo: sin reglas, los módulos se
acoplan y el sistema vuelve a ser una
bola de barro.

**Contenido visual (transcrito de la imagen):**

Diagrama: una sola caja (una unidad de despliegue) con 9 cajas *Module* en cuadrícula 3×3.


---

## Diapositiva 10 [VISUAL]

> Imagen: `img/2-monoliticos/p-10.png`

Estilo de Arquitectura – Monolito Modular
Estructura monolítica vs. estructura modular

Estructura monolítica

Estructura modular

• Un repositorio; un directorio de alto nivel por módulo
• Más fácil de mantener, probar y desplegar
• Riesgo: reutilización excesiva y acoplamiento entre
módulos

• Cada módulo es un artefacto autocontenido (JAR,
DLL, gem)
• Habilita equipos y repositorios por módulo
• Límites más limpios; más ceremonia de build y
versiones

**Contenido visual (transcrito de la imagen):**

**Estructura monolítica vs. modular** (ejemplo *order entry*):
- **Monolítica:** un solo despliegue con los módulos Order placement, Inventory management, Order fulfillment, Payment processing, Customer notification y Shipping; cada uno es un espacio de nombres (`com.orderentry.placement`, `com.orderentry.payment`, `com.orderentry.shipping`).
- **Modular:** el mismo despliegue armado con artefactos JAR separados (`order_placement.jar`, `payment.jar`, `shipping.jar`).


---

## Diapositiva 11

Estilo de Arquitectura – Monolito Modular
Anatomía de un módulo bien delimitado
Módulo «pagos»

cuentas

API pública
interfaces, DTOs, eventos publicados

internal/ (privado)
dominio, casos de uso, adaptadores

Esquema de datos propio
pagos.* — nadie más lo lee

Reglas del módulo
• Los demás solo dependen de su API pública
• Lo interno no se importa desde afuera
• Dependencias declaradas y sin ciclos
• Datos propios: nada de JOIN entre esquemas de
otros módulos
• Un equipo dueño por módulo


---

## Diapositiva 12 [VISUAL]

> Imagen: `img/2-monoliticos/p-12.png`

Estilo de Arquitectura – Monolito Modular
Comunicación entre módulos
Peer-to-peer

Mediador

Eventos en proceso
pagos ──(PagoAprobado)──
├─ notificaciones
└─ contabilidad

• Un módulo invoca la API pública
de otro
• Simple y rápido
• Acopla en el tiempo y en la
interfaz

• Un orquestador recibe la
petición y la reparte
• Desacopla módulos entre sí
• Riesgo: el mediador concentra
lógica

• Un módulo publica un evento de
dominio; otros reaccionan
• Registro de publicaciones ≈
outbox (Spring Modulith)
• Prepara la extracción a
mensajería

**Contenido visual (transcrito de la imagen):**

Diagramas de comunicación entre módulos:
- **Peer-to-peer:** Order placement llama directamente a Inventory management y a Payment processing.
- **Mediador:** un *Mediator* recibe la petición y llama a Order placement, Payment processing e Inventory management.
- **Eventos en proceso:** `pagos —(PagoAprobado)→ notificaciones, contabilidad`.


---

## Diapositiva 13 [VISUAL]

> Imagen: `img/2-monoliticos/p-13.png`

Estilo de Arquitectura – Monolito Modular
Topología de datos
1

2

BD única, esquema por módulo
Punto de partida recomendado

Vistas o API para leer datos
ajenos
Nunca JOIN directo entre módulos

BD por módulo

3

Cuando el módulo es candidato a
extraerse

Regla de oro: los datos de un módulo solo se acceden a través de ese módulo.

**Contenido visual (transcrito de la imagen):**

**Topología de datos** (diagrama): a la izquierda, 9 módulos → una sola *Database*; a la derecha, 9 módulos → varias *Database* (algunos módulos con su propia BD).


---

## Diapositiva 14

Estilo de Arquitectura – Monolito Modular
Buenas prácticas (2026)
1

Límites = bounded
contexts

2

API pública mínima

3

Grafo sin ciclos

Definir módulos con DDD
estratégico (event storming), no
por tablas.

Exponer interfaces y DTOs; todo lo
demás es interno.

Dependencias declaradas y en una
sola dirección.

4

5

6

Datos propios

Esquema por módulo; integración
por API o eventos.

Fitness functions en CI

Las reglas de arquitectura son
tests: el build falla si se violan.

Dueño por módulo

Un equipo responsable (Team
Topologies); documentación viva.


---

## Diapositiva 15

Estilo de Arquitectura – Monolito Modular
Herramientas para hacer cumplir los límites
Ecosistema

Herramienta

Qué verifica

Java / Spring

Spring Modulith 2.x

Estructura de módulos, dependencias, eventos, tests por
módulo, documentación C4/UML

Java / Kotlin

ArchUnit + jMolecules

Reglas de arquitectura y de DDD escritas como tests unitarios

.NET

ArchUnitNET / NetArchTest

Reglas de dependencias entre ensamblados y espacios de
nombres

Ruby / Rails

Packwerk (Shopify)

Dependencias entre paquetes por análisis estático

Python

Tach

Imports solo de dependencias declaradas, uso de la interfaz
pública, sin ciclos

TypeScript

dependency-cruiser · Nx module
boundaries

Grafo de imports y reglas por etiqueta o proyecto


---

## Diapositiva 16

Estilo de Arquitectura – Monolito Modular
Caso real: Shopify
• El monolito central: más de 2,8 millones de líneas de
Ruby y 500.000 commits.
• Evaluaron microservicios y los descartaron: el problema
era de diseño dea código, no de despliegue.
• Componentización por dominio + Packwerk para
verificar dependencias entre paquetes.
• Cada componente con dueño: tareas transversales
(actualizar Rails) se reparten entre equipos.
• Retrospectiva 2024: los chequeos de privacidad
generaron fricción; las reglas también se diseñan y se
ajustan.

Lección para el arquitecto
Crear servicios para desacoplar código es
resolver un problema de diseño con
infraestructura.
Primero límites claros y verificados;
después, si hay evidencia, despliegue
independiente.


---

## Diapositiva 17 [VISUAL]

> Imagen: `img/2-monoliticos/p-17.png`

Estilo de Arquitectura – Monolito Modular
Ratings de características y cuándo usarlo
Fortalezas

Debilidades

• Costo y simplicidad (★★★★★)
• Partición por dominio
• Rendimiento: llamadas en proceso

• Escalabilidad, elasticidad y tolerancia a
fallas: ★
• Despliegue y pruebas: ★★
• MTTR alto

Úsalo cuando…

Evítalo cuando…

• Presupuesto o tiempo limitados
• Sistema nuevo con dirección incierta
• Equipos alineados a dominios

• Se exige alta escalabilidad o
elasticidad
• Módulos con cargas o SLA muy
distintos
• Equipos que deben desplegar por
separado

**Contenido visual (transcrito de la imagen):**

**Ratings del monolito modular** (tabla de Richards & Ford): costo total $ · partición Dominio · cuantos 1 · simplicidad ★★★★★ · modularidad ★★ · mantenibilidad ★★ · testabilidad ★★ · desplegabilidad ★★ · evolutividad ★★ · capacidad de respuesta ★★★ · escalabilidad ★ · elasticidad ★ · tolerancia a fallas ★.


---

## Diapositiva 18

Estilo de Arquitectura – Monolito Modular
Tendencia 2026: monolito modular y agentes de IA
1

Contexto acotado

2

Consumidores visibles

Un módulo con API clara cabe en la
ventana de contexto del agente;
una bola de barro no.

En un solo repositorio, el build
revela quién usa una API antes de
cambiarla.

3

4

Instrucciones por módulo

Archivos AGENTS.md o CLAUDE.md
por módulo: reglas, dueños y
límites.

Guardarraíles
automáticos

Las pruebas de arquitectura
detectan los atajos que la IA toma
para “hacer que compile”.

Criterio del arquitecto
La IA propone código y hasta
arquitecturas en segundos.
Decidir dónde van los límites,
y hacerlos cumplir, sigue
siendo una decisión humana.


---

## Diapositiva 19

Estilo de Arquitectura – Monolito Modular
Ruta evolutiva: extraer solo con evidencia
Monolito

Monolito modular

código sin límites claros

límites verificados en CI

Extracción selectiva
1–2 módulos con señal
clara

Servicio
independiente
despliegue y datos
propios

Señales que justifican extraer un módulo

Antiseñales

• Necesita escalar o tener SLA distinto al resto
• Requisito de aislamiento regulatorio o de seguridad
• Ritmo de cambio y despliegue muy distinto
• Equipo autónomo bloqueado por el ciclo de release común

• “Es lo moderno” o “lo dice el CV”
• Desacoplar código mal diseñado
• No hay plataforma ni observabilidad


---

## Diapositiva 20 [VISUAL]

> Imagen: `img/2-monoliticos/p-20.png`

02

Arquitectura en Capas
¿Por qué el estilo más usado del mundo se vuelve difícil de
cambiar al crecer?


---

## Diapositiva 21 [VISUAL]

> Imagen: `img/2-monoliticos/p-21.png`

Estilo de Arquitectura – Capas
Introducción y topología
• Capas horizontales, cada una con un rol:
presentación, negocio, persistencia, base de
datos.
• Partición técnica: los componentes se
agrupan por función técnica, no por
dominio.
• Encaja con la Ley de Conway: equipos de UI,
backend y DBA.
• Variantes: todo en un despliegue,
presentación separada o BD embebida.
• Riesgo: antipatrón de arquitectura accidental
o por implicación.

**Contenido visual (transcrito de la imagen):**

Diagrama: 4 capas apiladas dentro de un despliegue: *Presentation Layer* → *Business Layer* → *Persistence Layer* → *Database Layer*.


---

## Diapositiva 22 [VISUAL]

> Imagen: `img/2-monoliticos/p-22.png`

Estilo de Arquitectura – Capas
Capas de aislamiento y antipatrón sumidero
Capas cerradas vs. abiertas
• Cerrada: no se puede saltar → aislamiento
• Abierta: se puede omitir (p. ej., capa de servicios
compartidos)
• Documentar qué capas son abiertas y por qué

Antipatrón sumidero (sinkhole)
• Peticiones que pasan de capa en capa sin lógica
• Regla 80-20: aceptable si ≤ 20 % de los casos
• Si es mayor: abrir capas o cambiar de estilo

**Contenido visual (transcrito de la imagen):**

Diagrama: una *Request* atraviesa las 4 capas en orden; todas marcadas **Closed** (la petición no puede saltarse ninguna).


---

## Diapositiva 23 [VISUAL]

> Imagen: `img/2-monoliticos/p-23.png`

Estilo de Arquitectura – Capas
Ratings de características y cuándo usarlo
Fortalezas

Debilidades

• Costo y simplicidad (★★★★★)
• Familiar para cualquier equipo
• Sin latencia de red

• Modularidad, mantenibilidad,
despliegue y evolución: ★
• Un cambio pequeño exige probar y
desplegar todo

Úsalo cuando…

Evítalo cuando…

• Aplicaciones pequeñas o sitios web
simples
• Presupuesto y tiempo muy ajustados
• Punto de partida con dirección incierta

• El sistema y el equipo van a crecer
• Se necesita agilidad de despliegue
• Muchas peticiones sin lógica
(sumidero)

**Contenido visual (transcrito de la imagen):**

**Ratings de Capas:** costo $ · partición Técnica · cuantos 1 · simplicidad ★★★★★ · modularidad ★ · mantenibilidad ★ · testabilidad ★★ · desplegabilidad ★ · evolutividad ★ · capacidad de respuesta ★★★ · escalabilidad ★ · elasticidad ★ · tolerancia a fallas ★.


---

## Diapositiva 24 [VISUAL]

> Imagen: `img/2-monoliticos/p-24.png`

03

Microkernel (Plugins)
¿Cómo aíslo la variación (clientes, países, productos) sin llenar el
núcleo de condicionales?


---

## Diapositiva 25 [VISUAL]

> Imagen: `img/2-monoliticos/p-25.png`

Estilo de Arquitectura – Microkernel
Introducción y topología
• Sistema central: la funcionalidad mínima
para operar (el “camino feliz”).
• Plugins: procesamiento especializado,
personalización y código volátil.
• Saca la complejidad ciclomática del núcleo y
la aísla en plugins.
• Natural en productos: IDE, CI, navegadores,
gestores de tickets.
• También en empresas: reglas por cliente,
país o producto.

**Contenido visual (transcrito de la imagen):**

Diagrama: un *Core System* al centro, con 6 *Plug-in Component* conectados (3 a cada lado). Los plugins no se conectan entre sí.


---

## Diapositiva 26

Estilo de Arquitectura – Microkernel
Componentes clave
1

Sistema central

2

Plugins

• Flujo general y mínimo
• Por dentro: capas o modular
• Dueño de los datos

• Independientes entre sí
• En compilación o en tiempo de ejecución
• Remotos = estilo distribuido

3

4

Registro

• Qué plugins existen y cómo invocarlos
• Desde un mapa interno hasta ZooKeeper o Consul

Contratos

• Comportamiento, entrada y salida
• Adaptador para contratos de terceros
• JSON, XML u objetos


---

## Diapositiva 27

Estilo de Arquitectura – Microkernel
Microkernel en 2026
Plugins WebAssembly

Asistentes de IA y MCP

Reglas por cliente o producto

• Plugins aislados en sandbox,
en cualquier lenguaje
• Contratos tipados con WIT
(Component Model)
• Ej.: Extism, extensiones de
proxies y bases de datos

• Host de IA = sistema central
• Servidores MCP = plugins
(herramientas, recursos)
• Descubrimiento = registro;
protocolo = contrato

• Núcleo de cotización o de
reclamaciones
• Un plugin por producto, país o
aliado
• Cambiar reglas sin tocar el
núcleo


---

## Diapositiva 28 [VISUAL]

> Imagen: `img/2-monoliticos/p-28.png`

Estilo de Arquitectura – Microkernel
Ratings de características y cuándo usarlo
Fortalezas

Debilidades

• Extensibilidad y adaptabilidad
• Modularidad, pruebas, despliegue y
evolución: ★★★
• Particionable por dominio y técnica

• Escalabilidad, elasticidad y tolerancia a
fallas: ★
• Todo pasa por el núcleo
• Plugins remotos = distribuido

Úsalo cuando…

Evítalo cuando…

• Productos instalables y extensibles
• Variación por cliente, país o producto
• Aislar código muy volátil

• Los plugins dependen entre sí
• El núcleo no es estable
• Se requieren altos volúmenes y
elasticidad

**Contenido visual (transcrito de la imagen):**

**Ratings de Microkernel:** costo $ · partición Dominio y técnica · cuantos 1 · simplicidad ★★★★ · modularidad ★★★ · mantenibilidad ★★★ · testabilidad ★★★ · desplegabilidad ★★★ · evolutividad ★★★ · capacidad de respuesta ★★★ · escalabilidad ★ · elasticidad ★ · tolerancia a fallas ★.


---

## Diapositiva 29 [VISUAL]

> Imagen: `img/2-monoliticos/p-29.png`

04

Tuberías y Filtros (Pipeline)
¿Cuándo conviene modelar el sistema como un flujo de
transformaciones?


---

## Diapositiva 30 [VISUAL]

> Imagen: `img/2-monoliticos/p-30.png`

Estilo de Arquitectura – Tuberías y Filtros
Introducción y topología
1

2

• Tuberías: unidireccionales, punto a punto, con mensajes
pequeños.
• Filtros: autónomos, sin estado y de una sola responsabilidad.
• Origen conocido: shell de Unix (cat | grep | sort),
MapReduce.

3

4

Productor
Origen; solo salida

Transformador
Cambia los datos (map)

Tester
Evalúa y enruta (filter)

Consumidor
Destino: persiste o muestra

**Contenido visual (transcrito de la imagen):**

Diagrama: Filter →(Pipe)→ Filter →(Pipe)→ Filter →(Pipe)→ Filter →(Pipe)→ Filter, cadena unidireccional.


---

## Diapositiva 31 [VISUAL]

> Imagen: `img/2-monoliticos/p-31.png`

Estilo de Arquitectura – Tuberías y Filtros
Ejemplo: telemetría de servicios
Separación de responsabilidades
• Captura: solo sabe conectarse a Kafka.
• Testers: deciden a qué rama va el dato.
• Calculadoras: transforman y calculan
métricas.
• Salida: persiste en MongoDB.
Agregar una métrica nueva = agregar
filtros, sin tocar los existentes.

**Contenido visual (transcrito de la imagen):**

**Ejemplo de telemetría (pipeline):**
- Kafka → **Service Info Capture** (*producer*) → **Duration Filter** (*tester*) → **Uptime Filter** (*tester*) → fin.
- Duration Filter → **Duration Calculator** (*transformer*); Uptime Filter → **Uptime Calculator** (*transformer*).
- Las dos calculadoras → **Database Output** (*consumer*) → MongoDB.


---

## Diapositiva 32

Estilo de Arquitectura – Tuberías y Filtros
Tuberías en 2026: datos, CI/CD e IA
Ejemplo: pipeline de ingesta para RAG
Ingesta

Parsing

Dónde aparece hoy
• ETL / ELT y plataformas de datos
• Pipelines de CI/CD: build → test → scan →
deploy
• Ingesta de RAG y evaluación de modelos
• EDI, integración (Apache Camel)

Chunking

Embeddings

Indexación

Caso Prime Video (2023)
Monitor de calidad de video: conversión de medios →
detectores. Etapas distribuidas con Step Functions y S3 entre
ellas.
Al unirlas en un solo proceso con datos en memoria, el costo
bajó más de 90 %.
Un pipeline lógico no exige un pipeline distribuido.


---

## Diapositiva 33 [VISUAL]

> Imagen: `img/2-monoliticos/p-33.png`

Estilo de Arquitectura – Tuberías y Filtros
Ratings de características y cuándo usarlo
Fortalezas

Debilidades

• Costo y simplicidad
• Filtros reemplazables sin afectar a
otros
• Pruebas y evolución: ★★★

• Escalabilidad, elasticidad y tolerancia a
fallas: ★
• Una falla de memoria tumba todo
• Mal para flujos interactivos

Úsalo cuando…

Evítalo cuando…

• Procesamiento unidireccional y por
etapas
• ETL, EDI, telemetría, ingesta de datos
• Transformaciones componibles

• Hay mucha interacción o flujo
bidireccional
• Las etapas necesitan escalar distinto
• Filtros con estado compartido

**Contenido visual (transcrito de la imagen):**

**Ratings de Tuberías y filtros:** costo $ · partición Técnica · cuantos 1 · simplicidad ★★★★ · modularidad ★★ · mantenibilidad ★★ · testabilidad ★★★ · desplegabilidad ★★ · evolutividad ★★★ · capacidad de respuesta ★★★ · escalabilidad ★ · elasticidad ★ · tolerancia a fallas ★.


---

## Diapositiva 34

Estilos de Arquitectura Monolíticos
Comparativa de ratings (Richards & Ford, 2025)
Característica

Monolito modular

Capas

Microkernel

Tuberías y filtros

Partición

Dominio

Técnica

Dominio y técnica

Técnica

Simplicidad

★★★★★

★★★★★

★★★★

★★★★

Modularidad

★★

★

★★★

★★

Mantenibilidad

★★

★

★★★

★★

Testabilidad

★★

★★

★★★

★★★

Despliegue

★★

★

★★★

★★

Evolución

★★

★

★★★

★★★

Respuesta

★★★

★★★

★★★

★★★

★

★

★

★

Escalab. / elasticidad / tol. a fallas


---

## Diapositiva 35

Estilos de Arquitectura Monolíticos
Guía rápida de decisión
Estilo

Elígelo cuando…

Antipatrón típico

Ejemplo 2026

Monolito modular

Dominio claro, equipo pequeño o
mediano, quieres opción a extraer

Módulos que leen tablas
ajenas

Core bancario o SaaS con
Spring Modulith

Capas

App pequeña, CRUD, presupuesto
mínimo

Sumidero; arquitectura
accidental

Backoffice interno

Microkernel

Variación por cliente, país o producto;
producto extensible

Plugins acoplados; núcleo
inestable

IDE, CI, asistentes IA con
MCP

Tuberías y filtros

Procesamiento por etapas
unidireccional

Filtros con estado
compartido

ETL, ingesta RAG, CI/CD


---

## Diapositiva 36

Estilos de Arquitectura Monolíticos
Ideas clave
1

Monolítico = una unidad de despliegue (quantum 1): simple y barato, pero escala y falla como un todo.

2

El monolito modular aporta límites de dominio sin el costo distribuido, si los límites se verifican en el build.

3

Capas es el punto de partida más familiar; vigila el antipatrón sumidero y considera hexagonal o vertical slice.

4

Microkernel aísla la variación en plugins: hoy aparece en Wasm, asistentes de IA (MCP) y reglas por cliente.

5

Tuberías y filtros modela flujos de transformación; un pipeline lógico no exige un pipeline distribuido.


---

## Diapositiva 37 [VISUAL]

> Imagen: `img/2-monoliticos/p-37.png`

¿Tienes alguna pregunta?
eduard.correa@javerianacali.edu.co
https://www.linkedin.com/in/3du4rd/
