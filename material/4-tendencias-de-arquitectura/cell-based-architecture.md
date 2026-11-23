# cell-based-architecture

Fuente: `resources/4-tendencias-de-arquitectura/cell-based-architecture.pdf` · 28 diapositivas


---

## Diapositiva 1

TENDENCIAS DE ARQUITECTURA · 400CIS002

Cell-Based
Architecture
Partir un sistema en réplicas autónomas
para que una falla nunca derribe el 100% del
servicio.
Andres Felipe Gomez Bravo ·


---

## Diapositiva 2

AGENDA

¿De qué vamos a hablar?
01

Origen

02

Creadores

03

Conceptos básicos

04

Casos de uso

05

Ventajas y desventajas

06

Implementaciones reales

07

Demo en vivo

08

Conclusiones


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/cell-based-architecture/p-03.png`

EL PROBLEMA

100%

de los clientes, con un solo fallo
bug de software

despliegue defectuoso

¿Cómo limitamos el blast radius?

poison pill


---

## Diapositiva 4 [VISUAL]

> Imagen: `img/cell-based-architecture/p-04.png`

EL PROBLEMA, VISUALMENTE

¿A cuántos afecta el mismo fallo?
Infraestructura compartida

Cell-based · 10 celdas

100%

10%

afectado

afectado


---

## Diapositiva 5

1 · ORIGEN

La metáfora naval:
Bulkhead
Una vía de agua inunda una sección, no
hunde el barco.
Michael Nygard · Release It! (2007)

1

2

3

4

5


---

## Diapositiva 6

1 · ORIGEN

De “pool de recursos” a “réplica completa”
CELDA · RÉPLICA END-TO-END
BULKHEAD · UN PROCESO

Cómputo
Pool de hilos
Pool de conexiones
Pool …

AWS lo usa hace más de 10 años en S3, DynamoDB y EBS.

Datos
Dependencias


---

## Diapositiva 7

2 · CREADORES / IMPULSORES

¿Quién está detrás del patrón?
2007

+10 años

Shuffle sharding

NSDI ’20

REL10-BP04

Hoy

Michael Nygard

Equipos internos de
AWS

Colm MacCárthaigh

Brooker, Chen, Ping

Aislamiento fino entre
clientes

Millions of Tiny
Databases

AWS WellArchitected

Slack · DoorDash ·
Uber · Prime Video

Formalización pública
del patrón

Adopción fuera de AWS

Patrón Bulkhead,
Release It!

S3, DynamoDB, EBS,
Route 53, CloudFront


---

## Diapositiva 8

2 · FUNDAMENTO ACADÉMICO

No es solo un blog post
de ingeniería
Millions of Tiny Databases
Brooker, Chen y Ping (AWS) ·
USENIX NSDI ’20
Physalia · control plane de EBS
Alta disponibilidad + consistencia fuerte

La celda como unidad lógica, incluso ante particiones de red
(Teorema CAP).


---

## Diapositiva 9

3 · CONCEPTOS BÁSICOS

¿Qué es una celda?
CELDA A

CELDA B

Cómputo

Cómputo

Datos

Datos
shared-nothing

Dependencias

aislamiento

Dependencias

estado particionado

partition key: customer_id · tenant_id


---

## Diapositiva 10

3 · CONCEPTOS BÁSICOS

Cell Router + Celdas + Control Plane
Cell A

Clientes

Cell Router

Cell B

único endpoint

clientes 1000–1999

Control plane

clientes 0–999

Cell C
clientes 2000–2999

Cada celda: su propia API + su propia base de datos. El router solo enruta; el control plane crea y gestiona celdas.


---

## Diapositiva 11

Cliente

3 · CONCEPTOS BÁSICOS

R O U T I N G L AY E R

Cell Router

Arquitectura en 3 capas
Cada capa sigue operando aunque las otras
fallen.

C E L L L AY E R

Cell A

En AWS: una cuenta separada por celda como límite físico de
aislamiento.

Cell B

Cell C

aprovisiona / despliega
PROVISION & DEPLOY

CI/CD + IaC · separada del tráfico


---

## Diapositiva 12

3 · CONCEPTOS BÁSICOS

Dentro del Cell Router
Orchestrator
AWS Step Functions

Dispatcher

Mapper

Scaler

Validator

asigna celda

usuario → celda

monitorea capacidad

valida endpoints

RoutingDB (DynamoDB) ↔ Celdas

500

20%

70%

usuarios máx. por celda

de capacidad en buffer

de ocupación → nueva celda

Parámetros de referencia: AWS Prescriptive Guidance.


---

## Diapositiva 13

3 · CONCEPTOS BÁSICOS

Ruteo estático: el router no es un SPOF
Router
1

Pregunta su celda una sola vez, al iniciar sesión

2

Cachea el endpoint con un TTL y habla directo con
su celda

3

Si el router cae, el tráfico establecido ni se entera

Cliente

Celda


---

## Diapositiva 14

4 · CASOS DE USO / APLICABILIDAD

¿Cuándo sí, cuándo no?
Aplica bien

No conviene

Multi-tenant con partition key natural

Sistema pequeño / bajo tráfico

Costo de falla total inaceptable

Sin partition key clara

RTO muy bajo

Sin plataforma madura para N celdas

Despliegues progresivos
Fallos “grises” difíciles de detectar


---

## Diapositiva 15

4 · C O M PA R A C I Ó N C O N PAT R O N E S R E L A C I O N A D O S

No reemplaza — integra
Bulkhead

Sharding

precursor directo

aísla todo el stack, no solo datos

Cell-Based
aísla todo el stack

Microservicios

Multi-tenancy aislado

se agrupan en una réplica

aislamiento en toda la infra


---

## Diapositiva 16

5 · V E N TA J A S Y D E S V E N TA J A S

Ventajas
Blast radius reducido
1 de 10 celdas caída ≈ 10% de impacto

Despliegues progresivos
celda canaria primero, reversión local

Escala predecible
crecer = agregar celdas
v1

Aísla fallos “grises”
poison pills, corrupción silenciosa

Encaja con AZs y Regiones
ruteo por zona = menos costo de transferencia

v2

canario primero


---

## Diapositiva 17

5 · V E N TA J A S Y D E S V E N TA J A S

Trade-offs reales
CARGA POR CELDA

Costo subestimado

cliente ballena

la observabilidad por celda puede duplicar ancho de banda y logs

Inversión organizacional
capacidad

a veces, un equipo dedicado a la plataforma

N despliegues en vez de 1
CI/CD, alertas y on-call por celda

Desbalance de carga
si la partition key no distribuye parejo

No es bala de plata
solo se justifica por escala y criticidad

A

B

C

D


---

## Diapositiva 18

GUÍA DE ADOPCIÓN

Cómo migrar sin romper todo
1

2

3

4

5

Preguntar

Migrar incremental

Un equipo dueño

Automatizar

Medir

¿A cuántas celdas afecta
este recurso compartido?

Celda 1 = sistema actual +
router nuevo. Pelar servicios
con DDD.

Por celda, o de la plataforma
de celdas.

Crear, desplegar y escalar
desde el día uno.

MTTR, error rate,
p75/p95/p99, costo por
celda.


---

## Diapositiva 19

6 · I M P L E M E N TA C I O N E S R E A L E S

Quién lo usa en producción
AWS

Route 53 / CloudFront

Slack

S3, DynamoDB, EBS (Physalia) · +10 años

Shuffle sharding para aislar clientes

Celdas por AZ · tráfico al 1% tras el incidente
de 2021

DoorDash

Amazon Prime Video

Uber (DOMA)

“Project SuperCell” · ruteo por zona

Celdas para entrega de video a escala

Celdas como bounded contexts de negocio


---

## Diapositiva 20

6 · I M P L E M E N TA C I O N E S R E A L E S

Caso Slack: celdas por Availability Zone
Envoy · xDS

AZ 1

AZ 2

AZ 3

Cell · API + DB

Cell · API + DB

Cell · API + DB

33%

33%

33%

Tras el incidente de 2021, Slack desplaza tráfico fuera de la AZ afectada con granularidad del 1%, en segundos.


---

## Diapositiva 21

7 · DEMO EN VIVO

Nuestra PoC: Router + 3 celdas aisladas
3 celdas

Router

Docker Compose

Cada una con su propia API y su
propia base de datos. Shared-nothing
real.

Enruta cada solicitud hacia la celda
correcta.

Orquesta todo. Cada celda con su
propio volumen.

por customer_id

1 volumen por celda

FastAPI + SQLite


---

## Diapositiva 22

7 · DEMO EN VIVO

Lo que vamos a mostrar
1

Tráfico normal: cada cliente en su celda

2

Creamos un pedido a través del router

3

Apagamos cell-b

4

cell-b responde 503 — a y c siguen normal

5

Reiniciamos cell-b: sin pérdida de datos

cell-a
FastAPI · SQLite

Cliente

Router

cell-b
FastAPI · SQLite

cell-c
FastAPI · SQLite


---

## Diapositiva 23

7 · DEMO EN VIVO

Arquitectura real de la PoC
Host · localhost:8080

red: poc_default

service: router
FastAPI + httpx · :8000

service: cell-a

service: cell-b

service: cell-c

FastAPI · :8000

FastAPI · :8000

FastAPI · :8000

volume: cell-a-data

volume: cell-b-data

volume: cell-c-data

4 contenedores. Cada celda: su propio volumen = su propia base SQLite, sin compartir estado.


---

## Diapositiva 24 [VISUAL]

> Imagen: `img/cell-based-architecture/p-24.png`

7 · DEMO EN VIVO

Dashboard en vivo

100%

afectado · réplicas + ALB con BD compartida

~33%

afectado · celdas con BD propia
Mismo tráfico simulado, mismo fallo (docker
compose stop cell-b), resultados muy
distintos.


---

## Diapositiva 25

7 · DEMO EN VIVO

Resultado: blast radius contenido
GET /orders/1001

→ HTTP 503

{"error":"cell_unavailable","cell_id":"cell-b",
"affected_customer_range":[1000,1999]}
GET /orders/1

→ HTTP 200 cell-a

GET /orders/2001

→ HTTP 200 cell-c

33%
1 de 3 celdas. El resto no se enteró.


---

## Diapositiva 26

CONCLUSIONES

Lo que nos llevamos
1

Contiene, no elimina

2

Router mínimo

3

Shared-nothing

4

Tiene un costo real

los fallos catastróficos afectan una fracción de clientes

concentra el riesgo residual; el ruteo estático lo desacopla

simplifica razonar sobre fallos y recuperarse

se justifica por escala y criticidad, no por defecto


---

## Diapositiva 27

FUENTES

Referencias
AWS Well-Architected — Reducing the Scope of Impact with Cell-Based Architecture
M. Pyatishev — An overview of cell-based architecture (Medium)
Brooker, Chen, Ping — Millions of Tiny Databases, USENIX NSDI ’20
AWS Prescriptive Guidance — Serverless cell router architecture
Slack Engineering — Slack’s Migration to a Cellular Architecture
InfoQ — Cell-Based Architecture Adoption Guidelines
TechTarget — The basics, benefits and risks of cell-based architecture
Listado completo con enlaces en docs/teoria-cell-based-architecture.md


---

## Diapositiva 28 [VISUAL]

> Imagen: `img/cell-based-architecture/p-28.png`

Gracias
Preguntas / discusión.
