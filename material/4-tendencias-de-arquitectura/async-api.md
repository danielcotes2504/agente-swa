# async-api

Fuente: `resources/4-tendencias-de-arquitectura/async-api.pdf` · 23 diapositivas


---

## Diapositiva 1

TE ND EN C I A S DE A RQU I TEC T UR A DE S O F TW A RE

AsyncAPI
El estándar abierto para describir APIs asíncronas

Juan Camilo Córdoba
Arquitectura de Software · Maestría en Ingeniería de Software


---

## Diapositiva 2

El problema que nadie documenta
El servicio A cambia un campo del evento
Un renombrado, un tipo distinto, un valor menos en un enum.

El servicio B se entera en producción
Nadie le avisó: no hubo revisión ni validación previa.

No existe un contrato
La verdad vive en el código ajeno, en Slack o en un Confluence viejo.

Servicio A (productor)

BROKER
tienda/pedidos/creados

Servicio B (consumidor)


---

## Diapositiva 3

LA ANALO GÍA

Lo que OpenAPI hizo por REST
Síncrono

Asíncrono

E S T IL O

E S T IL O

request / response

publish / subscribe

C O NT R A T O

C O NT R A T O

OpenAPI (Swagger)

AsyncAPI

A R T E F A CT O S

A R T E F A CT O S

docs · SDKs · mocks

docs · código · mocks

AsyncAPI se diseñó deliberadamente como la hermana de OpenAPI: misma filosofía, mismo JSON Schema.


---

## Diapositiva 4

EN F O QU E D E DI S E ÑO

Contract-first: primero el acuerdo, después el código
Contract-first

Code-first

contrato

código

→

código

→

contrato

•

Los equipos pactan el contrato antes de programar

•

Más rápido para empezar

•

Productor y consumidor avanzan en paralelo

•

•

Código, modelos y documentación se derivan de él

El contrato describe lo que se hizo, no lo que se
pactó

•

Llega tarde para coordinar a otros equipos

Herramientas: Generator, Modelina, Parser

Herramientas: Springwolf (desde código Spring)

En mi PoC: cambio la dirección del canal solo en asyncapi.yaml y los dos servicios se adaptan sin tocar una línea de código.


---

## Diapositiva 5

O R IG E N

De un proyecto personal a la Linux Foundation

2017

2020

2021

2023

2026

Fran Méndez crea la
especificación: no existía un
estándar para documentar APIs
event-driven

v2.0, alineada con OpenAPI 3

La iniciativa pasa a la Linux
Foundation: gobernanza abierta
con un TSC

v3.0.0 (diciembre), el cambio
mayor: se separan canales y
operaciones

v3.1.0 (enero), versión menor;
añade bindings para ROS 2

Mantenedores actuales: Lukasz Gornicki · Jonas Lagoni · Sergio Moya · Vladimír Gorej · Dale Lane · Maciej Urbańczyk


---

## Diapositiva 6

DE FI N I C IÓ N

Qué es y qué no es

ES

NO ES

Un documento YAML o JSON, legible por humanos y
por máquinas, que describe qué mensajes
intercambia una aplicación, por dónde circulan y con
qué forma.

Un framework, un broker ni un runtime. No ejecuta
nada, no valida nada por sí solo y no se instala en
producción.

Es una descripción. Todo lo que hace por ti lo hacen las herramientas que la leen.


---

## Diapositiva 7

Cómo se lee el documento, de arriba abajo
info

Nombre, versión y descripción de la aplicación descrita

servers

Broker, protocolo y bindings específicos (MQTT, Kafka, AMQP…)

channels

El dónde: la dirección real del topic, la cola o el subject

operations

send o receive, siempre desde la perspectiva de esta aplicación

messages

El sobre y su payload descrito con JSON Schema, Avro o Protobuf

components

Piezas reutilizables referenciadas con $ref: schemas, traits, headers

correlationId · un identificador que viaja en las cabeceras de todos los eventos de una misma transacción: trazabilidad distribuida.


---

## Diapositiva 8

El cambio en la especificación v3
v2 (20 20 )

publish

v3 (20 23 )

/

subscribe

¿Publica la aplicación descrita, o publicas tú que lees el
documento? Ambigüedad que producía contratos leídos al
revés.

send

/

receive

Sin ambigüedad: la acción se declara siempre desde la
perspectiva de la aplicación que el documento describe.

Y además: el canal deja de estar atado a una operación y pasa a ser una entidad independiente y reutilizable. Un documento
AsyncAPI describe UNA aplicación: el servicio de pagos tendría el suyo, con las acciones invertidas.


---

## Diapositiva 9

Agnóstico de protocolo
Kafka

AMQP / RabbitMQ

MQTT

WebSockets

NATS

Redis

Pulsar

SNS / SQS

Google Pub/Sub

JMS

STOMP

Solace

ROS 2

La estructura del documento no cambia entre protocolos. Los detalles propios de cada uno (qos y retain en MQTT, particiones y
grupos en Kafka) se aíslan en el bloque bindings.
En la demostración de hoy: MQTT con Eclipse Mosquitto.


---

## Diapositiva 10

El contrato solo vale por lo que se deriva de él

AsyncAPI CLI

Studio

Generator

Modelina

Validar, generar y comparar
versiones

Editor web con vista previa en
vivo

Documentación HTML y código
Node, Java, Python

Modelos de datos desde los
esquemas

Parser

Microcks

Springwolf

Spectral

Leer el contrato desde tu propia
aplicación

Mocks y pruebas de contrato

Genera el documento desde
código Spring

Linting y gobernanza en el
pipeline de CI

La demostración de hoy usa cuatro de ellas: CLI, Generator, Modelina y Parser.


---

## Diapositiva 11

Casos de uso
1

Diseño contract-first en arquitecturas orientadas a eventos

5

Detección de cambios incompatibles antes del merge

2

Documentación viva y catálogos de eventos en organizaciones
grandes

6

Mocks para que un equipo avance sin esperar al otro

3

Generación de código y modelos de datos

7

IoT y telemetría: miles de dispositivos, un mismo contrato

4

Gobernanza automatizada en CI: convenciones, correlationId
obligatorio


---

## Diapositiva 12

Ventajas
✓

✓

✓

Contrato único

Equipos desacoplados

Una sola fuente

Versionable en Git y revisable en un pull
request como cualquier código

El consumidor programa contra el contrato,
no contra el código ajeno

Documentación y modelos se derivan del
mismo archivo: no se contradicen

✓

✓

✓

Portable

Gobernanza abierta

Sin lenguaje nuevo

La misma estructura sirve para MQTT, Kafka,
AMQP o WebSockets

Linux Foundation desde 2021: no depende
de un único proveedor

Reutiliza JSON Schema, que el equipo ya
conoce por OpenAPI


---

## Diapositiva 13

Desventajas y trade-offs
Spec drift

Fragmentación 2.x / 3.x

El YAML se desactualiza respecto al código si no se valida en CI. Es el
riesgo número uno.

Buena parte de los ejemplos en internet usan la sintaxis antigua.

Sin enforcement en runtime

No reemplaza un Schema Registry

AsyncAPI describe, no obliga. La validación la aplica el código que tú
escribes.

Detecta el cambio incompatible, pero no gestiona versiones conviviendo
en producción.

Los bindings acoplan

Costo inicial

El documento es agnóstico… hasta que declaras qos o particiones.

Un equipo pequeño puede percibirlo como burocracia antes de ver el
beneficio.

Tooling desigual
Generadores de calidad variable; varias plantillas siguen en la v2.

Vale la pena cuando varios equipos publican y consumen entre sí. En
un sistema de un solo equipo, el costo puede superar al beneficio.


---

## Diapositiva 14

Implementaciones reales y casos de uso
Los tres casos de estudio publicados por la iniciativa

Adeo Group

HDI Global SE

TransferGo

Retail · Leroy Merlin · Kafka

Seguros · Azure Service Bus (AMQP)

Fintech · pagos internacionales

•

Contrato AsyncAPI 3.0 guardado junto
al código fuente

•

OpenAPI para lo síncrono, AsyncAPI
para lo asíncrono

•

Catálogo de eventos y documentación
renderizada

•

Documentación HTML generada en el
pipeline de release

•

Contratos generados desde la
configuración GitOps de topics

•

Servicios legados: el contrato se
genera desde el código

•

Payloads en Avro, publicados en
Confluent Schema Registry

•

Validados con la CLI y publicados como
wiki interna

•

Servicios nuevos: el contrato es
obligatorio y genera clases PHP

Fuente: asyncapi.com/casestudies


---

## Diapositiva 15

Para qué la usan: adoptantes agrupados por patrón
El contrato aprovisiona la infraestructura

Gobernanza y descubrimiento de eventos

LEGO Group

subir el documento crea los topics y los
accesos

Walmart

API Hub central para los equipos internos

Raiffeisen Bank

despliega la topología en Pulsar con GitOps

Bank of New Zealand

gobernanza descentralizada y autoservicio

Kuehne+Nagel

Kafka en autoservicio, gobernado en cada PR

LEGO Group

consistencia al definir y distribuir APIs

Postman

Synapse: el contrato como fuente de verdad

Adidas

estándar oficial para sus APIs sobre Kafka

Generación de código y clientes

APIs públicas, IoT y estándares

Adobe

clases generadas desde los payloads

Zora Robotics

APIs MQTT públicas y portal de desarrolladores

Oracle

librerías cliente en varios lenguajes

Morgan Stanley

estándar en FINOS: arquitectura como código

eBay

integración de partners con contratos públicos

UOC + Prodevelop

UML → AsyncAPI → modelos, con SLA

Fuente: asyncapi.com/casestudies


---

## Diapositiva 16

PRUEB A DE CONCEPTO

Demostración: Order Tracking Service sobre MQTT
01

02

03

04

El contrato

Validación

Documentación

Modelos

asyncapi.yaml en AsyncAPI Studio

Rompo el YAML y la CLI lo detecta

HTML generado sin escribir una
línea

Clases TypeScript con Modelina

05

06

07

Ejecución

Contract-first en vivo

El cierre

Mensaje válido vs. mensajes que
rompen el contrato

Cambio el canal en el YAML; el
código se adapta solo

asyncapi diff detecta el cambio
incompatible

Ni un topic ni un esquema
escrito a mano: todo se lee
del contrato en tiempo de
ejecución.


---

## Diapositiva 17

CIERR E

Conclusiones
1

El valor de AsyncAPI no es la documentación bonita: es detectar el cambio incompatible antes de que llegue a
producción.

2

Solo funciona si se integra en el pipeline. Fuera de CI es un archivo más que envejece.

3

Los bindings son a la vez su fortaleza y su punto débil: precisión a cambio de portabilidad.

4

Complementa, no reemplaza, a un Schema Registry.


---

## Diapositiva 18 [VISUAL]

> Imagen: `img/async-api/p-18.png`

Muchas gracias!
RE FE REN C I A S

asyncapi.com/docs

github.com/asyncapi/spec
studio.asyncapi.com


---

## Diapositiva 19 [VISUAL]

> Imagen: `img/async-api/p-19.png`

RE S UL TA DO S · V A LI DA C I Ó N 1

El contrato se valida a sí mismo
Contrato original · npm run validate

Contrato roto a propósito · action: send → action: enviar

La CLI señala la línea (53:13), la regla incumplida y los valores válidos. En un pipeline, este error impide integrar el cambio.


---

## Diapositiva 20 [VISUAL]

> Imagen: `img/async-api/p-20.png`

RE S UL TA DO S · V A LI DA C I Ó N 2

El contrato en tiempo de ejecución
P RODU C TOR · Orde r T racki ng Se rvi ce

C O NS U M I D O R · P a y m en t S er v i c e

1

pedido válido, aceptado en ambos extremos

2

mensajes bloqueados antes de salir a la red

1

correlationId compartido por los tres eventos

El consumidor nunca vio los mensajes rechazados: el contrato los frenó en la frontera del productor.


---

## Diapositiva 21

RE S UL TA DO S · V A LI DA C I Ó N 3

Código generado desde el contrato
VIAJ A A L CÓD IG O

$ npm run models
class OrderCreatedPayload {
private _orderId: string;

private _customerId: string;

•
•
•
•

Tipos de cada campo
Los enum como enum de TypeScript
Los obligatorios, en el constructor
Nombres tomados del title del schema

private _totalAmount: number;
private _currency: Currency;
private _reservedStatus: OrderStatus;
private _createdAt: string;

private _items: OrderItem[];
…
}

SE P IER D E PO R EL C AMI NO

•
•
•

format: uuid → string
pattern ^CUST-[0-9]{5}$ → string
integer con minimum: 1 → number

enum Currency { COP = "COP", USD = "USD", EUR = "EUR" }

Los tipos garantizan la forma al compilar, no el contenido que llega por la red. Por eso valido en runtime con Ajv y el JSON Schema completo.


---

## Diapositiva 22

RE S UL TA DO S · V A LI DA C I Ó N 4

Detección de cambios incompatibles
$ npm run diff

1

remove

…/properties/totalAmount

edit

…/required/2

remove

…/currency/enum/2

EUR

edit

…/currency/enum/1

USD → EUR

edit

…/currency/enum/0

COP → USD

add

…/required/7

edit

/channels/pedidosCreados/address

edit

/info/version

totalAmount → total

channelOrigin

2

3

Campo renombrado
totalAmount → total

Enum recortado
se eliminó COP

Campo obligatorio nuevo
channelOrigin

1.0.0 → 2.0.0

DiffBreakingChangeError: Breaking changes detected

Salida resumida · todas las entradas con type: breaking

4

Canal movido
tienda/v2/pedidos/creados

El comando termina con error: en CI, el merge queda
bloqueado.


---

## Diapositiva 23

LEC C I O N ES DE L A I M P LEM E NT A C I Ó N

Lo que encontré al construirla
Las herramientas solo derivan lo que el contrato declara

El diff no juzga los esquemas por defecto

Sin title en los schemas, Modelina generó
AnonymousSchema_4, AnonymousSchema_8… Añadí los títulos
y los modelos salieron con nombres útiles.

Solo la dirección del canal y la versión salían como breaking.
Escribí diff-overrides.json con mis propias reglas de
compatibilidad.

La validación también es gobernanza

El entorno también es parte de la PoC

Además de la sintaxis, la CLI recomendó migrar a la versión 3.1.0
de la especificación, como observación informativa.

Docker Desktop debe estar abierto, y las versiones recientes de
npm bloquean los scripts de instalación de la CLI con un aviso.
