# platform-architecture

Fuente: `resources/4-tendencias-de-arquitectura/platform-architecture.pdf` · 19 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/platform-architecture/p-01.png`

Arquitectura de Software · PUJ

Platform
Architecture

API Gateway
key-auth · rate limiting · timeouts

Chasis
logs · métricas · errores

Trade-offs

Demo en vivo

Prueba de concepto
users

Farid Soto Vargas
Arquitectura de Software · Pontificia Universidad Javeriana

orders

payments


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/platform-architecture/p-02.png`

¿Por qué implementar Platform Architecture?
Velocidad

Consistencia

Resiliencia

Un servicio nuevo
nace listo.

Todos los servicios se
comportan igual.

Una protección
para todos.

En nuestro proyecto

En nuestro proyecto

En nuestro proyecto

payments se crea con un
comando: 401 sin key, 201
con key

users, orders y payments
tienen el mismo /health,
/metrics y formato de error

Los timeouts del gateway
bajaron la espera de 75 s a
4 s (medido con users caído)

Menos
repetición
Lo transversal se
escribe una vez.
En nuestro proyecto

Seguridad, logs, métricas,
errores y despliegue viven
en la plataforma

Quien crea un servicio solo escribe lógica de negocio: menos carga cognitiva para los equipos

Platform Architecture · 2 / 20


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/platform-architecture/p-03.png`

Origen: de dónde viene Platform Architecture
2014

Patrón

2019

2020

Microservicios

Microservice Chassis

Team Topologies

Backstage

James Lewis y Martin
Fowler describen el estilo.

Chris Richardson lo
describe en
microservices.io.

Matthew Skelton y Manuel
Pais: la plataforma reduce
la carga cognitiva.

Spotify libera su portal
interno de desarrolladores.

En el proyecto

Base de users y orders

En el proyecto
En el proyecto

En el proyecto

Origen de nuestro chasis

Rol del equipo de
plataforma

Nuestro caso real

Platform Architecture · 3 / 20


---

## Diapositiva 4 [VISUAL]

> Imagen: `img/platform-architecture/p-04.png`

Definiciones: plataforma frente a aplicación
Plataforma

Aplicación

Núcleo estable que resuelve lo transversal
En nuestra PoC: API Gateway + chasis

Interfaces
/health · /metrics
· errores

Complemento que solo trae lógica
de negocio
En nuestra PoC: users, orders, payments

Modularidad

Desacoplamiento

Abstracción

Dividir en piezas con una responsabilidad

Las piezas cambian sin romper a
las otras

Las interfaces ocultan los detalles

Platform Architecture · 4 / 20


---

## Diapositiva 5 [VISUAL]

> Imagen: `img/platform-architecture/p-05.png`

Las 4 propiedades de Platform Architecture
Simplicidad

Resiliencia

Contrato mínimo entre plataforma y aplicaciones

Una falla queda dentro de su módulo

Mantenibilidad

Evolutividad

El núcleo cambia detrás de interfaces fijas

Admite complementos que no estaban planeados

Platform Architecture · 5 / 20


---

## Diapositiva 6 [VISUAL]

> Imagen: `img/platform-architecture/p-06.png`

Capas y patrones que usamos
API Gateway

Microservice Chassis

Entrada única: seguridad y límites

Librería con lo transversal

gateway/kong.yml

chassis/

Database per Service

Plantilla y generador

Cada servicio, su propio repositorio

Un servicio nuevo con un comando

ADR 0004

new-service.sh

Platform Architecture · 6 / 20


---

## Diapositiva 7 [VISUAL]

> Imagen: `img/platform-architecture/p-07.png`

Implementaciones reales
Spotify · Backstage

Netflix · Zuul

Kong

Portal interno de desarrolladores,
liberado en 2020. Según Spotify,
más de 3.000 empresas lo usan.

Gateway de borde de código
abierto: enrutamiento, monitoreo,
resiliencia y seguridad.

El API Gateway que usa nuestra
PoC (v3.7, modo DB-less).

Nuestra PoC aplica la misma idea a escala pequeña.

Platform Architecture · 7 / 20


---

## Diapositiva 8 [VISUAL]

> Imagen: `img/platform-architecture/p-08.png`

Nuestra PoC: contenedores (C4)
Chasis: logs · métricas
· errores

users-service
/api/users

Cliente

API Gateway

apikey

Kong 3.7 · DB-less

orders-service

Prometheus

/api/orders

+ Grafana

payments-service
Solo el gateway publica puertos. orders llama a users y
propaga el x-request-id.

scrape /metrics

generado en vivo

Platform Architecture · 8 / 20


---

## Diapositiva 9 [VISUAL]

> Imagen: `img/platform-architecture/p-09.png`

¿Cumple nuestra PoC las 4 propiedades?
Propiedad

Veredicto

Evidencia

Simplicidad

Cumple

createService({ name, routes })

Resiliencia

Parcial

Falta circuit breaker y replicar el gateway

Mantenibilidad

Cumple

Interfaces idénticas y chasis versionado

Evolutividad

Parcial

payments en un comando; faltan /api/v1 y eventos

Platform Architecture · 9 / 20


---

## Diapositiva 10 [VISUAL]

> Imagen: `img/platform-architecture/p-10.png`

Demo en vivo
Objetivo: probar que un servicio nuevo hereda seguridad, logs y métricas sin escribir código para ello.

1

2

3

4

5

Plataforma viva

Orden y
trazabilidad

Servicio nuevo

Aislamiento

Rate limiting

users detenido

65 peticiones

POST /api/orders

new-service
payments

201

401 → 201

502 · 504
· 200

429

GET /api/users

401 → 200

Platform Architecture · 10 / 20


---

## Diapositiva 11 [VISUAL]

> Imagen: `img/platform-architecture/p-11.png`

Sin Platform Architecture vs con Platform Architecture
Sin plataforma (hipótesis)

Con plataforma (nuestro proyecto)

users

orders

payments

Su propia
seguridad, logs,
métricas, errores y
despliegue

Su propia
seguridad, logs,
métricas, errores y
despliegue

Su propia
seguridad, logs,
métricas, errores y
despliegue

5 cosas

5 cosas

5 cosas

3 servicios × 5 cosas = 15 versiones

Gateway (Kong)

Chasis

Seguridad

Logs · métricas
· errores

Dockerfile +
Compose + CI
Despliegue

↓ lo heredan ↓
users

orders

payments

Solo lógica de
negocio

Solo lógica de
negocio

Solo lógica de
negocio

Cada una distinta, y cada servicio nuevo parte de cero.

5 cosas, 1 sola vez
Prueba real: payments nació con 1 comando y ya traía las cinco.

Platform Architecture · 11 / 20


---

## Diapositiva 12 [VISUAL]

> Imagen: `img/platform-architecture/p-12.png`

Trade-off 1 · API Gateway único (ADR 0001)
Ganamos

Pagamos

401 → 200

1 sola puerta

Ningún servicio implementa seguridad: la pone
el gateway.

Si el gateway cae, nadie entra: punto único de falla
y un salto extra en cada petición.

curl /api/users sin y con apikey

docker compose stop gateway

⇄

Platform Architecture · 12 / 20


---

## Diapositiva 13 [VISUAL]

> Imagen: `img/platform-architecture/p-13.png`

Trade-off 2 · Chasis compartido (ADR 0002)
Ganamos

Pagamos

1 comando

Todos a la vez

payments nace con seguridad, logs y métricas:
401 sin key, 201 con key.

Un cambio incompatible en el chasis afecta a
users, orders y payments. Y el stack queda fijo:
Node.js y Express.

npm run new-service -- payments

⇄

createService({ name, routes })

Platform Architecture · 13 / 20


---

## Diapositiva 14 [VISUAL]

> Imagen: `img/platform-architecture/p-14.png`

Trade-off 3 · Orders llama a Users, de forma síncrona
Ganamos

Pagamos

Ana Gómez

502 en 15 ms

orders valida al usuario en users y la orden sale
con el cliente: 201, total 90000.

Con users caído no se pueden crear órdenes. El
error es controlado, pero no hay reintentos ni
circuit breaker.

POST /api/orders

⇄

docker compose stop users-service

Platform Architecture · 14 / 20


---

## Diapositiva 15 [VISUAL]

> Imagen: `img/platform-architecture/p-15.png`

Trade-off 4 · Tres decisiones de la PoC
ADR 0004

ADR 0003

Seguridad de la demo

Datos en memoria

Kong DB-less

API key estática

Ganamos

Ganamos

Ganamos

Demo sin dependencias; pruebas en
milisegundos

La configuración es un archivo:
kong.yml, versionado en Git

Simple de probar: demo-key-123
Pagamos

Pagamos

Pagamos

Los datos se pierden al reiniciar
un contenedor

Cada cambio exige reiniciar
el gateway (lo hacemos al
crear payments)

Después: PostgreSQL, misma interfaz
de repositorio

No es seguridad real: está en
el repositorio
Después: JWT u OAuth2

Después: Redis para el rate limiting con
varias réplicas

Platform Architecture · 16 / 20


---

## Diapositiva 16 [VISUAL]

> Imagen: `img/platform-architecture/p-16.png`

Cada decisión tiene un precio
Decisión (ADR)

Ganamos

Pagamos

Mitigación

0001 · Gateway único

Seguridad uniforme, una
sola URL

Punto único de falla, un salto extra

Réplicas y balanceador

0002 · Chasis como
paquete

Servicio nuevo en minutos

Un cambio incompatible afecta a todos

Versionado semántico y CI

0003 · Kong DB-less

Configuración como código

Recarga; rate limit por instancia

Redis para el contador

0004 · Repositorio

Demo sin dependencias

Datos volátiles, sin transacciones

PostgreSQL, misma interfaz

0005 · Timeouts

504 en ~4 s, no 75 s

Se corta lo que tarde más de 5 s

read_timeout por servicio

Alternativas descartadas
Service mesh
complejidad operativa

Gateway propio
reinventar lo resuelto

Copiar y pegar
las copias divergen

Sidecar
más complejidad

Platform Architecture · 17 / 20


---

## Diapositiva 17 [VISUAL]

> Imagen: `img/platform-architecture/p-17.png`

¿Cuándo sí y cuándo no?
Conviene si…
hay muchos servicios o equipos
lo transversal es estable
se necesitan políticas uniformes
hay un equipo que la mantenga

No conviene si…
son uno o dos servicios
los requisitos cambian por servicio
el producto está en exploración
nadie puede mantenerla

Regla práctica: una función entra a la plataforma cuando su reutilización es alta y su variabilidad
es baja.

Platform Architecture · 18 / 20


---

## Diapositiva 18 [VISUAL]

> Imagen: `img/platform-architecture/p-18.png`

Limitaciones y trabajo futuro






Un solo gateway

→ Replicar tras un balanceador

API key estática

→ JWT u OAuth2

Rate limiting local

→ Redis para el contador

Trazabilidad limitada

→ OpenTelemetry






Admin API expuesta (:8001)

→ No publicarla

Llamada síncrona sin circuit breaker

→ Circuit breaker y eventos

Datos en memoria

→ PostgreSQL

Un solo stack

→ Un chasis por lenguaje o service mesh

Platform Architecture · 19 / 20


---

## Diapositiva 19 [VISUAL]

> Imagen: `img/platform-architecture/p-19.png`

Conclusiones
Separar plataforma de aplicaciones
Produce simplicidad, resiliencia, mantenibilidad y evolutividad.

Con costos conscientes
Los medimos, los documentamos y los mitigamos.

Y límites honestos
Es una PoC: sabemos qué falta para producción.

Conclusión

Platform Architecture
cambia flexibilidad por
consistencia.
¿Preguntas?

Fuentes: martinfowler.com · microservices.io · engineering.atspotify.com · github.com/Netflix/zuul · 20 / 20
