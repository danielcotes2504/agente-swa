# graphql

Fuente: `resources/4-tendencias-de-arquitectura/graphql.pdf` · 13 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/graphql/p-01.png`

GRAPHQL
POR: ISABELLA CALDAS


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/graphql/p-02.png`

¿Qué es graphql?

ÍNDICE

Historia

Pilares de GraphQL
API Rest Vs GraphQL


---

## Diapositiva 3

QUÉ ES

HISTORIA

PILARES

VS

¿QUÉ ES GRAPHQL?
Es un lenguaje de consulta para APIs y un entorno de ejecución que
resuelve esas consultas con los datos existentes.
El cliente pide exactamente los campos que necesita, ni más ni
menos.
Un único endpoint (normalmente /graphql) para toda la API.
Se apoya en un esquema fuertemente tipado que describe qué
datos existen y cómo se relacionan.
Es independiente del lenguaje y de la base de datos: es una capa
entre el cliente y las fuentes de datos.


---

## Diapositiva 4

QUÉ ES

HISTORIA

PILARES

VS

HISTORIA
2012: Facebook lo desarrolla internamente para resolver los
problemas de su APP móvil, ya que hacía demasiadas peticiones REST
Creadores: Lee Byron, Nick Schrock y Dan Schafer
2015: Se publica como proyecto Open Source y aparece la primera
especificación pública
2016: Sale de fase experimental. Nacen herramientas como Apollo y
Relay que impulsan su adopción
2018: Facebook cede GraphQL a la GraphQL Fundation, asegurando
gobernanza neutral
Hoy: estandar consolidado, usado po GitHub, Shopify, Netflix, etc.


---

## Diapositiva 5

PILARES DE GRAPHQL
Esquema y tipos

Consultas
declarativas

Un
schema
fuertemente
tipado define qué datos
existen. Es el contrato entre
cliente y servidor

El cliente declara qué quiere,
la respuesta tiene la misma
forma que la consulta

Resolvers

Instrospección

Funciones que resuelven cada
campo,
conectando
el
esquema con las fuentes de
datos reales

La API se autodescribe, se
puede consultar el propio
esquema, lo que habilita
herramientas
de
autocompletado


---

## Diapositiva 6 [VISUAL]

> Imagen: `img/graphql/p-06.png`

QUÉ ES

HISTORIA

PILARES

CASOS DE USO Y APLICABILIDAD
APPs Móviles
Agregación de
microservicios
Backend for Frontend
Dashboards y datos
relacionados

VS


---

## Diapositiva 7

IMPLEMENTACIONES REALES
Empresas que lo
usan
GitHub
Shopify
Meta
Netflix
Airbnb
PayPal
Twitter (X)

Tecnologías /
Herramientas
Apollo Server
Relay
Apollo Federation
Hasura
GraphQL Yoga


---

## Diapositiva 8

TRADE-OFFS DE GRAPHQL
VENTAJAS
El cliente solo pide lo que
necesita
Relaciones anidadas en
una sola petición
Esquema fuertemente
tipado y autodescriptivo
Evoluciona sin versionar la
API
Un solo endpoint para
todos los clientes

DESVENTAJAS
Caché HTTP más compleja
Mayor curva de
aprendizaje
Las consultas profundas
son muy costosas,
causando riesgo en el
rendimiento
Problema N+1
Overhead


---

## Diapositiva 9

LO QUE PIDO
query {
book(id: "1") {
title
author {
name
}
}
}

LO QUE RECIBO
{
"book": {
"title": "Cien años...",
"author": {
"name": "García Márquez"
}
}
}

La respuesta tiene la misma forma que la pregunta. El libro y su autor llegan en
una misma petición.


---

## Diapositiva 10

API REST VS GRAPHQL
API REST
Un endpoint por recurso
El servidor decide qué campos
devuelve
Over-fetching y under-fetching
frecuentes
Caché HTTP nativa por URL y
método
Versionado habitual (/v1,/v2)

GRAPHQL
Un solo endpoint para todo
El cliente elige exactamente
los campos
Se evita el over/under fetching
Relaciones anidadas en una
petición
Caché más compleja
Se evoluciona el esquema, sin
versionar


---

## Diapositiva 11

API REST VS GRAPHQL
Caso: Consultar un autor y sus libros

REST - 2 PETICIONES
GET / autors/2
GET /autors/books

GRAPHQL - 1 PETICIÓN
query {
author(id: "2") {
name
books { title }
}
}

La respuesta tiene la misma forma que la pregunta. El libro y su autor llegan en
una misma petición.


---

## Diapositiva 12

¿CUANDO ELEGIR CADA UNO?
GRAPHQL CUANDO...
Hay muchos datos
relacionados y anidados
Clientes diversos con
necesidades distintas
Quieres minimizar
peticiones y datos en
redes lentas
La API evoluciona rápido y
quieres evitar versionar

API REST CUANDO...
Recursos simples y bien
definidos
La caché HTTP nativa es
importante
Quieres menor
complejidad
Operaciones tipo CRUD
directas


---

## Diapositiva 13 [VISUAL]

> Imagen: `img/graphql/p-13.png`

¡GRACIAS!
