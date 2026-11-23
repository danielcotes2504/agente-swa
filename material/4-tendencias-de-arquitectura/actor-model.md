# actor-model

Fuente: `resources/4-tendencias-de-arquitectura/actor-model.pdf` · 19 diapositivas


---

## Diapositiva 1

Actor Model
Tendencia de arquitectura, con prueba de concepto

Concurrencia sin locks y sistemas que se
reparan solos

I

AJ

VE

NA CA
A
I
R
L

2
6
2
0
2
2
400CIS0

Juan Manuel Canchala

Arquitectura de Software (400CIS002), Prof. Eduard Correa
Pontificia Universidad Javeriana Cali, 2026-2

0

A K KA . N E T


---

## Diapositiva 2

Agenda
1 El problema

5 Implementaciones reales

2 Origen y creadores

6 Trade-offs

3 Conceptos y definiciones

7 Prueba
de concepto y demo en
vivo

Estado compartido y varios hilos

De 1973 a hoy

Actor, buzón y supervisión

WhatsApp, Discord, Halo

A favor, en contra y cómo mitigar

Casa de subastas con Akka.NET

4 Casos de uso

Cuándo sí y cuándo no

Actor Model, Juan Manuel Canchala

2 / 19


---

## Diapositiva 3

El problema: hilos que
comparten estado
La solución clásica: locks
Hilo A

Hilo B

lee precio = 5

lee precio = 5

valida

escribe 9

valida (más lento)

Si alguien olvida uno, vuelve la condición
de carrera
escribe 7

tiempo

Precio final: 7. La puja de 9 se perdió: es un lost update. Ningún test
funcional lo detecta, porque es intermitente.

Actor Model, Juan Manuel Canchala

Con dos locks hay riesgo de deadlock
Contención: los hilos se quedan
esperando
No cruza la frontera de una máquina

«Concurrency is about dealing with lots of
things at once.»
Rob Pike, visto en la clase de performance

3 / 19


---

## Diapositiva 4

Origen: 50 años de una idea
1973

1986

1986

2009

2010–15 2022

Hewitt, Bishop y
Steiger
Publican «A Universal
Modular ACTOR
Formalism» (IJCAI,
MIT).

Gul Agha
Formaliza la
semántica: «Actors: A
Model of Concurrent
Computation».

Ericsson crea
Erlang
Armstrong, Virding y
Williams, para
centrales telefónicas.
Open source en 1998.

Jonas Bonér lanza
Akka
Para la JVM, en Scala
y Java.

Microsoft Orleans
Actores virtuales, usado
en Halo. Open source
en 2015.

Akka pasa a
licencia BSL
Nace Apache Pekko.
Akka.NET sigue en
Apache 2.0.

Hoy aparece en el InfoQ Software Architecture & Design Trends Report 2025 que vimos en clase, y lo usan WhatsApp, Discord y
Xbox.
Actor Model, Juan Manuel Canchala

4 / 19


---

## Diapositiva 5

Quiénes lo crearon y
lo volvieron industrial
Carl Hewitt

Gul Agha

Joe
Armstrong

Jonas
Bonér

MIT, 1945–2022

MIT y Universidad de Illinois

Ericsson, 1950–2019

Creador de Akka

Creó el modelo.

Le dio la semántica
formal y el modelo de
buzones y
comportamientos.

Co-creador de Erlang y
de la filosofía del fallo
controlado.

Llevó el modelo a la
JVM y al mundo
empresarial
(Lightbend).

«El actor es la unidad
universal de cómputo
concurrente.»

Actor Model, Juan Manuel Canchala

«Let it crash.»

5 / 19


---

## Diapositiva 6

¿Qué es un actor?
Un actor es la unidad primitiva de cómputo
concurrente: encapsula un estado privado
y un comportamiento, tiene un buzón, y
solo se comunica enviando mensajes
asíncronos.
Nada se comparte
Nadie toca el estado de otro actor.
Un mensaje a la vez
Dentro del actor no hay concurrencia, así que no hay locks.
Asíncrono
Enviar (tell) no bloquea al emisor.

Actor Model, Juan Manuel Canchala

Buzón (mailbox)
FIFO, de a uno

Estado privado
precio, líder, historial
nadie más lo puede leer ni escribir

mensajes

Comportamiento
qué hacer con cada mensaje

Dirección: lo único que otros conocen

6 / 19


---

## Diapositiva 7

Al recibir un mensaje, un actor
solo puede hacer tres cosas

1

2

A actores cuya dirección conoce,
incluida la suya.

Nuevos hijos: así se arman jerarquías y
árboles de supervisión.

Enviar mensajes

Crear actores

3

Cambiar su
comportamiento

Definir cómo tratará el siguiente
mensaje, como una máquina de
estados.

Todo lo demás (routers, clusters, persistencia) se construye combinando estas tres primitivas. Son los axiomas de Hewitt.
Actor Model, Juan Manuel Canchala

7 / 19


---

## Diapositiva 8

Conceptos clave
Buzón y orden

FIFO. El orden se garantiza entre un
emisor y un receptor, no de forma
global.

Jerarquía y supervisión

Cada actor tiene un padre que decide
qué hacer cuando falla.

Actor Model, Juan Manuel Canchala

Tell y Ask

Tell dispara y olvida. Ask espera
respuesta, y cuesta un actor
temporal.

Entrega at-most-once
Por defecto un mensaje puede
perderse: hacen falta acuses e
idempotencia.

Transparencia de
ubicación

Da igual si el actor está en este
proceso o en otro nodo.

Actores virtuales

En Orleans y Dapr el actor «siempre
existe» y el runtime lo activa.

8 / 19


---

## Diapositiva 9

Supervisión: «let it crash»
Supervisor

Cuadro

Reloj

sigue atendiendo

falla

Moto
sigue atendiendo

Reloj nuevo

Solo el hijo que falla se reinicia (OneForOne); sus
hermanos siguen atendiendo.

Actor Model, Juan Manuel Canchala

Resume

Ignora el mensaje y conserva el estado

Restart

Crea una instancia nueva, con el estado recuperado
de la persistencia

Stop

Detiene el actor para siempre

Escalate Le pasa el problema a su propio padre
El actor no se defiende con try/catch en todas partes: la política de
recuperación vive en el supervisor.

9 / 19


---

## Diapositiva 10

Casos de uso: cuándo
sí y cuándo no
Encaja muy bien
Muchas entidades con estado propio y mucha
concurrencia: subastas, carritos, cuentas, sesiones
de juego
IoT y gemelos digitales: un actor por dispositivo
Chat, presencia y notificaciones en tiempo real
Telecomunicaciones, trading y sistemas que no se
pueden caer

Actor Model, Juan Manuel Canchala

Mejor otra herramienta
CRUD simple sobre una base de datos: agrega
complejidad sin beneficio
Cálculo masivo en paralelo sobre datos: mejor Spark
o SIMD
Transacciones fuertes entre muchas entidades a la
vez: requieren sagas
Equipos sin experiencia en asincronía ni
observabilidad

10 / 19


---

## Diapositiva 11

Implementaciones reales
WhatsApp Erlang/OTP

Discord Elixir (BEAM)

Halo y Xbox Microsoft Orleans

PayPal Akka (squbs)

Más de 2 millones de conexiones por servidor ya en
2012, con un equipo de ingeniería pequeño.

Servicios en la nube de Halo 4 y 5: jugadores y partidas
como actores virtuales.

Presencia y chat en tiempo real. Su blog cuenta cómo
escaló Elixir a 5 millones de usuarios concurrentes.

Su plataforma de servicios squbs está construida sobre
Akka y Akka Streams.

Frameworks: Erlang/OTP, Elixir, Akka y Apache Pekko (JVM), Akka.NET, Orleans, Proto.Actor (Go y .NET), Dapr Actors, Ray (Python).
Actor Model, Juan Manuel Canchala

11 / 19


---

## Diapositiva 12

Trade-offs

Todo en arquitectura es un trade-off.
A favor

En contra

Sin condiciones de carrera por diseño: no hay locks

Curva de aprendizaje: es otro paradigma

Escala hacia arriba (núcleos) y hacia afuera (nodos)

Depurar flujos asíncronos es difícil y exige trazas

Aísla y recupera fallas con la supervisión

Con buzones sin límite, la latencia y la memoria se
disparan

Modela el dominio de forma natural: una entidad es
un actor
Throughput del mismo orden que un lock fino, sin
escribirlo

Entrega at-most-once: acuses e idempotencia a
mano
Un actor caliente (muy disputado) es un cuello de
botella secuencial
Si el estado vive en memoria y no se persiste, se
pierde

Actor Model, Juan Manuel Canchala

12 / 19


---

## Diapositiva 13

No se renuncia al modelo:
se compensan los trade-offs
Buzón sin límite

Backpressure y buzones acotados (Akka Streams)

Mensajes perdidos

Acuses, reintentos e idempotencia (at-least-once)

Estado volátil

Event sourcing con snapshots (Akka.Persistence)

Actor caliente

Dividir la entidad o aplicar CQRS en las lecturas

Depuración difícil

Trazas distribuidas (OpenTelemetry) y métricas de buzón

Escalar a varios nodos

Cluster Sharding y rebalanceo automático

Actor Model, Juan Manuel Canchala

13 / 19


---

## Diapositiva 14

Prueba de concepto: ¿actores
o locks para un motor de pujas?
Con miles de postores pujando a la vez, ¿los actores dan corrección, throughput y
tolerancia a fallos sin locks? ¿Qué cuestan?
Seis variantes con las mismas pujas (semilla fija)

1

Hilos sin sincronizar

2 Hilos con lock global
3 Hilos con lock por subasta
4 Actores, fire-and-forget
5 Actores con backpressure

Stack y medición

C# 14, .NET 10 y Akka.NET 1.5.71 (Apache 2.0)
xUnit y Akka.TestKit: 5 pruebas, una de ellas fitness
function
Mide pujas por segundo, latencia p50, p95 y p99, y lost
updates
7 repeticiones con mediana y rango, GC de servidor

6 Actores vía un enrutador único
Actor Model, Juan Manuel Canchala

14 / 19


---

## Diapositiva 15

Resultado: carga
repartida en 20 subastas
Sin sincronizar

incorrecto: pierde pujas

4,76

Lock global

0,23

Lock por subasta

2,13

Actores

1,58

Actores con backpressure

1,00

Actores vía enrutador

0,48

Millones de pujas por segundo, mediana de 7 corridas. 800.000 pujas de 32 postores.

Actor Model, Juan Manuel Canchala

6,9×

más throughput que el lock global, con la
misma corrección y sin escribir un lock

−26 %

frente a un lock por subasta bien hecho: es el
costo de encolar y despachar mensajes

240 → 0,09 ms
latencia p50 de los actores al aplicar
backpressure, a cambio de un 37 % de
throughput

15 / 19


---

## Diapositiva 16

Demo en vivo: casa de subastas
Acto 1

Acto 2

Acto 3

Acto 4

Tres subastas en vivo

Cuadro-Botero, Moto-Clasica y Reloj-Suizo: cada una es
un actor.

Mensaje venenoso

Llega una puja negativa: el supervisor aplica Resume y el
estado queda intacto.

Bug interno

Reloj-Suizo se cae: Restart y estado recuperado del diario.
Las otras siguen.

$ dotnet test
Passed! 5 / 5
$ dotnet run -c Release \
--project src/SubastasActores \
-- demo --pausa
$ dotnet run ... -- bench
20 subastas, 800.000 pujas

Repositorio 400CIS002-20262-trends, rama actor-model

¡Vendido!

Ganadores correctos, reinicios contados y ni un solo lock.

Actor Model, Juan Manuel Canchala

16 / 19


---

## Diapositiva 17

Escenarios de calidad
que la POC valida
Fuente

Estímulo

Artefacto

Entorno

Respuesta

Medida

Disponibilidad Dependencia

de reputación

Falla interna
al procesar
una puja

Actor
Reloj-Suizo

Operación
normal, 3
subastas
activas

El supervisor reinicia
el actor y recupera el
estado del diario

0 pujas aceptadas
perdidas; las otras
subastas sin
interrupción

Desempeño

32 postores

800.000 pujas
concurrentes

Motor de
pujas (20
actores)

Pico de
subastas
simultáneas

Procesa todas y
gana la mayor

≥ 1,3 M pujas/s en la

peor de 7 corridas; 0
lost updates

El arquitecto controla la respuesta y la medida (en azul); por eso son lo que se prueba.
Actor Model, Juan Manuel Canchala

17 / 19


---

## Diapositiva 18

Conclusiones
Elimina las carreras por diseño

No se comparte estado: cada entidad procesa sus mensajes
de a uno.

No es gratis

−26 % frente a un lock fino, y obliga a diseñar backpressure,
idempotencia y observabilidad.

Su mayor aporte es la
disponibilidad

Supervisión y event sourcing: detectar, recuperar y
reintroducir.

Decidir con datos

Una sola corrida dio 2,99 M pujas/s y ponía a los actores por
encima del lock por subasta; la mediana de siete fue 1,58 M.
Medir cambió la conclusión.

«Programmers know the benefits of everything and the trade-offs of nothing. Architects need to
understand both.»
Mark Richards y Neal Ford

Actor Model, Juan Manuel Canchala

18 / 19


---

## Diapositiva 19

Referencias
Hewitt, C., Bishop, P. y Steiger, R. (1973). A Universal Modular ACTOR Formalism for
Artificial Intelligence. IJCAI.
Agha, G. (1986). Actors: A Model of Concurrent Computation in Distributed Systems.
MIT Press.
Armstrong, J. (2003). Making reliable distributed systems in the presence of software
errors. Tesis doctoral, KTH.
Bass, L., Clements, P. y Kazman, R. (2021). Software Architecture in Practice
(4.ª ed.). Addison-Wesley.
Richards, M. y Ford, N. (2025). Fundamentals of Software Architecture (2.ª ed.).
O'Reilly.
Bernstein, P. et al. (2014). Orleans: Distributed Virtual Actors for Programmability and
Scalability. Microsoft Research.
Akka.NET, documentación oficial: getakka.net. Apache Pekko: pekko.apache.org.
InfoQ (2025). Software Architecture and Design Trends Report.
Discord Engineering (2017). How Discord Scaled Elixir to 5,000,000 Concurrent
Users.

Actor Model, Juan Manuel Canchala

¿Preguntas?
El código, los resultados y el ADR están en la rama
actor-model del repositorio del curso.

19 / 19
