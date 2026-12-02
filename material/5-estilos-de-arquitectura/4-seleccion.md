# 4-seleccion

Fuente: `resources/5-estilos-de-arquitectura/4-seleccion.pdf` · 22 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/4-seleccion/p-01.png`

SELECCIONANDO EL ESTILO DE
ARQUITECTURA APROPIADO


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/4-seleccion/p-02.png`

ESPECIALIZACIÓN/MAESTRIA
EN INGENIERIA DE SOFTWARE
ARQUITECTURA DE SOFTWARE
ESTILOS DE ARQUITECTURA
SELECCIÓN DEL ESTILO APROPIADO
II SEMESTRE – 2026 / PROFESOR: EDUARD CORREA


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/4-seleccion/p-03.png`

Agenda
1. Introducción y rompehielo
2. Arquitecturas cambiantes
3. Criterios de decisión
4. Método práctico y buenas prácticas
5. Tendencias 2026


---

## Diapositiva 4

No existe el mejor estilo: existe el menos malo
Introducción

“

Elegir un estilo es la culminación
del análisis de trade-offs, no el
punto de partida.

Características
¿Qué atributos de calidad importan
de verdad?

Dominio
¿Qué forma tiene el problema de
negocio?

Estilo
apropiado

Contexto
Equipos, datos, costos, madurez,
regulación
Richards & Ford, 2025
“Least worst architecture”

Regla de oro: si no puedes nombrar el trade-off que aceptas, todavía no
has elegido.

**Contenido visual (transcrito de la imagen):**

Diagrama: tres entradas apuntan a **Estilo apropiado**: *Características* (¿qué atributos de calidad importan de verdad?), *Dominio* (¿qué forma tiene el problema de negocio?) y *Contexto* (equipos, datos, costos, madurez, regulación). Cita destacada: "Elegir un estilo es la culminación del análisis de trade-offs, no el punto de partida" (*least worst architecture*, Richards & Ford, 2025).


---

## Diapositiva 5

Actividad: ¿por qué tu sistema tiene esa arquitectura?
Introducción

A

B

C

Por requisitos medibles

Por moda o proveedor

Nadie lo sabe

Alguien analizó características, datos
y equipos… y lo documentó.

“Todos usan microservicios”, “el
partner lo recomendó”.

Se heredó; las razones se perdieron
con quien lo diseñó.

Pregunta para el debate: ¿qué te habría costado descubrir el “por qué” si existiera un ADR?


---

## Diapositiva 6

Los estilos “de moda” cambian por seis fuerzas
Arquitecturas cambiantes

Observaciones del pasado
Cada estilo nuevo corrige los dolores del
anterior.

Aceleración
No solo cambia todo: cambia cada vez más
rápido.

Cambios en el ecosistema
Kubernetes: de desconocido a estándar en
pocos años.

Cambios de dominio
Fusiones, nuevos productos, nueva
regulación.

Nuevas capacidades
Contenedores ayer, LLM y agentes hoy:
cambian paradigmas.

Factores externos
Licencias, costos de nube, salida de un
proveedor.


---

## Diapositiva 7

Cada estilo nace del dolor del anterior
Arquitecturas cambiantes

1990s

2000s

2014

2017

2023

2026

Cliente-servidor y
capas

SOA + ESB

Microservicios

Serverless y EDA

Monolito modular

Sistemas agénticos

Separar UI, lógica y datos

Reutilizar en toda la
empresa

Desplegar y escalar por
dominio

Pagar por uso, reaccionar a
eventos

Recuperar simplicidad y
costo

Software que razona y
actúa

Prime Video (2023): su monitor de streams pasó de serverless distribuido a un solo proceso y redujo el costo ~90%. El estilo no
fallaba: no encajaba con el problema.

**Contenido visual (transcrito de la imagen):**

Línea de tiempo (cada estilo y el dolor que corrige):

| Año | Estilo | Para qué |
|---|---|---|
| 1990s | Cliente-servidor y capas | Separar UI, lógica y datos |
| 2000s | SOA + ESB | Reutilizar en toda la empresa |
| 2014 | Microservicios | Desplegar y escalar por dominio |
| 2017 | Serverless y EDA | Pagar por uso, reaccionar a eventos |
| 2023 | Monolito modular | Recuperar simplicidad y costo |
| 2026 | Sistemas agénticos | Software que razona y actúa |


---

## Diapositiva 8

Cinco insumos alimentan la decisión
Criterios de decisión
Dominio

Lo que afecta la operación

1

¿Monolito o distribuido?

2

¿Dónde viven los datos?

3

¿Síncrono o asíncrono?

Características

Top 3–7 atributos de calidad

Arquitectura de datos

Esquemas, legados, ownership

Decisión
de estilo

Factores organizacionales
Costos, presupuesto

Procesos y equipos

Madurez DevOps, Conway

**Contenido visual (transcrito de la imagen):**

Cinco insumos → **Decisión de estilo** → tres preguntas.

| Insumo | Detalle |
|---|---|
| Dominio | Lo que afecta la operación |
| Características | Top 3–7 atributos de calidad |
| Arquitectura de datos | Esquemas, legados, ownership |
| Factores organizacionales | Costos, presupuesto |
| Procesos y equipos | Madurez DevOps, Conway |

Salidas: (1) ¿monolito o distribuido?, (2) ¿dónde viven los datos?, (3) ¿síncrono o asíncrono?


---

## Diapositiva 9

Isomorfismo: la forma del problema sugiere el estilo
Criterios de decisión

Encaja

No encaja

Personalización por cliente

→

Microkernel (plugins)

Alta concurrencia

≠

Monolito muy acoplado

Miles de cálculos discretos

→

Basada en espacio

Formularios encadenados
(seguros)

≠

Microservicios

Transformación secuencial
(ETL)

→

Tuberías y filtros

Equipo pequeño sin
plataforma

≠

40 servicios

Reaccionar a hechos del
negocio

→

Orientada a eventos

Transacciones fuertemente
acopladas

≠

Coreografía de eventos

**Contenido visual (transcrito de la imagen):**

| Encaja: problema → estilo | No encaja: problema ≠ estilo |
|---|---|
| Personalización por cliente → Microkernel (plugins) | Alta concurrencia ≠ Monolito muy acoplado |
| Miles de cálculos discretos → Basada en espacio | Formularios encadenados (seguros) ≠ Microservicios |
| Transformación secuencial (ETL) → Tuberías y filtros | Equipo pequeño sin plataforma ≠ 40 servicios |
| Reaccionar a hechos del negocio → Orientada a eventos | Transacciones fuertemente acopladas ≠ Coreografía de eventos |


---

## Diapositiva 10

Tres decisiones definen la forma del sistema
Criterios de decisión

1

2

3

¿Monolito o distribuido?

¿Dónde viven los datos?

¿Síncrono o asíncrono?

¿Un solo conjunto de características
basta para todo el sistema?

¿Quién es dueño de cada dato y cómo
fluye entre partes?

¿Cada interacción necesita respuesta
inmediata?

Regla: Sí → monolito (modular). No →
distribuido.

Regla: Partición de datos antes que
partición de servicios.

Regla: Síncrono por defecto; asíncrono
cuando escala o resiliencia lo exijan.

**Contenido visual (transcrito de la imagen):**

| Decisión | Pregunta clave | Regla |
|---|---|---|
| 1. ¿Monolito o distribuido? | ¿Un solo conjunto de características basta para todo el sistema? | Sí → monolito (modular). No → distribuido |
| 2. ¿Dónde viven los datos? | ¿Quién es dueño de cada dato y cómo fluye entre partes? | Partición de datos antes que partición de servicios |
| 3. ¿Síncrono o asíncrono? | ¿Cada interacción necesita respuesta inmediata? | Síncrono por defecto; asíncrono cuando escala o resiliencia lo exijan |


---

## Diapositiva 11

Decisión 1: cuenta tus cuantos de arquitectura
Criterios de decisión
Escenario A · un solo conjunto

Escenario B · conjuntos distintos
Catálogo

Pagos

Escalabilidad

Seguridad

Elasticidad

Auditabilidad

1 cuanto

1 cuanto

Disponibilidad

Seguridad

1
cuanto

Mantenibilidad

Monolito (modular) es suficiente
Cuanto = unidad desplegable independiente, de alta cohesión funcional y acoplamiento síncrono.

2+ cuantos → arquitectura distribuida

**Contenido visual (transcrito de la imagen):**

- **Escenario A, un solo conjunto:** Disponibilidad, Seguridad y Mantenibilidad para todo el sistema → **1 cuanto** → un monolito (modular) es suficiente.
- **Escenario B, conjuntos distintos:** *Catálogo* (Escalabilidad, Elasticidad) = 1 cuanto; *Pagos* (Seguridad, Auditabilidad) = 1 cuanto → **2+ cuantos → arquitectura distribuida**.


---

## Diapositiva 12

Decisión 2: ¿dónde viven los datos?
Criterios de decisión

BD única

BD única, esquema por
módulo

BD por dominio

BD por servicio + eventos

Capas, monolito clásico

Monolito modular

Basada en servicios

Microservicios, EDA

Más simple · consistencia fuerte
Pregunta guía: ¿qué dato necesita consistencia inmediata y cuál tolera llegar unos segundos tarde?

Más autonomía · consistencia eventual

**Contenido visual (transcrito de la imagen):**

Espectro de izquierda ("más simple · consistencia fuerte") a derecha ("más autonomía · consistencia eventual"):

| BD única | BD única, esquema por módulo | BD por dominio | BD por servicio + eventos |
|---|---|---|---|
| Capas, monolito clásico | Monolito modular | Basada en servicios | Microservicios, EDA |


---

## Diapositiva 13

Decisión 3: síncrono por defecto, asíncrono por necesidad
Criterios de decisión
Criterio

Síncrona

Asíncrona

Simplicidad de diseño

Alta

Baja

Depuración y trazabilidad

Fácil

Difícil (requiere tracing)

Escalabilidad y throughput

Limitada por la cadena

Alta

Fallas en cascada

Absorbe caídas (colas)

Consistencia de datos

Inmediata

Eventual

Acoplamiento temporal

Alto: ambos deben estar arriba

Bajo

Tolerancia a fallos

Ejemplo
Radicar solicitud: síncrono, el
usuario espera.

Consultar centrales y notificar:
asíncrono, puede tardar.

**Contenido visual (transcrito de la imagen):**

| Criterio | Síncrona | Asíncrona |
|---|---|---|
| Simplicidad de diseño | **Alta** | Baja |
| Depuración y trazabilidad | **Fácil** | Difícil (requiere tracing) |
| Escalabilidad y throughput | Limitada por la cadena | **Alta** |
| Tolerancia a fallos | Fallas en cascada | **Absorbe caídas (colas)** |
| Consistencia de datos | **Inmediata** | Eventual |
| Acoplamiento temporal | Alto: ambos deben estar arriba | **Bajo** |

(En negrita, la celda resaltada como favorable.)


---

## Diapositiva 14

Método práctico en seis pasos
Método de selección
1

2

3

4

5

6

Descubrir drivers

Contar cuantos

Filtrar estilos

Datos y
comunicación

Documentar

Validar y evolucionar

Top 3–7 características,
no 15

¿Uno o varios
conjuntos?

Matriz → 2 candidatos

Dueños de datos,
sync/async

ADR + fitness functions

Escenarios, spike,
métricas

Iterativo, no lineal. Si en el paso 4 los datos no encajan, vuelve al paso 2. Los pasos 5 y 6 convierten una opinión en una decisión
verificable.

**Contenido visual (transcrito de la imagen):**

| Paso | Qué se hace |
|---|---|
| 1. Descubrir drivers | Top 3–7 características, no 15 |
| 2. Contar cuantos | ¿Uno o varios conjuntos? |
| 3. Filtrar estilos | Matriz → 2 candidatos |
| 4. Datos y comunicación | Dueños de datos, sync/async |
| 5. Documentar | ADR + fitness functions |
| 6. Validar y evolucionar | Escenarios, spike, métricas |


---

## Diapositiva 15

Matriz de estilos: compara antes de elegir
Método de selección
Estilo

Costo

Simplicidad

Escalab.

Elasticidad

Despliegue

Toler. fallos

Evolución

Rendim.

Capas

5

5

1

1

1

1

1

2

Monolito modular

5

4

1

1

2

1

3

3

Tuberías y filtros

5

5

1

1

2

1

3

2

Microkernel

5

4

1

1

3

1

3

3

Basada en servicios

4

3

3

2

4

4

3

3

Orientada a eventos

3

1

5

3

3

5

5

5

Basada en espacio

1

1

5

5

3

3

3

5

SOA orquestada

1

1

3

3

1

3

1

2

Microservicios

1

1

5

5

4

4

5

2

Adaptado de Richards & Ford (2025). 1 = débil · 5 = fuerte · Costo: 5 = más económico. Valores orientativos.

**Contenido visual (transcrito de la imagen):**

Escala 1 = débil, 5 = fuerte; en Costo, 5 = más económico. Valores orientativos, adaptados de Richards & Ford (2025).

| Estilo | Costo | Simplicidad | Escalab. | Elasticidad | Despliegue | Toler. fallos | Evolución | Rendim. |
|---|---|---|---|---|---|---|---|---|
| Capas | 5 | 5 | 1 | 1 | 1 | 1 | 1 | 2 |
| Monolito modular | 5 | 4 | 1 | 1 | 2 | 1 | 3 | 3 |
| Tuberías y filtros | 5 | 5 | 1 | 1 | 2 | 1 | 3 | 2 |
| Microkernel | 5 | 4 | 1 | 1 | 3 | 1 | 3 | 3 |
| Basada en servicios | 4 | 3 | 3 | 2 | 4 | 4 | 3 | 3 |
| Orientada a eventos | 3 | 1 | 5 | 3 | 3 | 5 | 5 | 5 |
| Basada en espacio | 1 | 1 | 5 | 5 | 3 | 3 | 3 | 5 |
| SOA orquestada | 1 | 1 | 3 | 3 | 1 | 3 | 1 | 2 |
| Microservicios | 1 | 1 | 5 | 5 | 4 | 4 | 5 | 2 |


---

## Diapositiva 16

Un árbol para arrancar la conversación (no para cerrarla)
Método de selección
¿Las partes del sistema necesitan características distintas?
No

Sí

¿Personalización por cliente o plugins?

Microkernel

¿Picos extremos de concurrencia?

Basada en espacio

¿Procesamiento secuencial de datos?

Tuberías y filtros

¿Flujos reactivos de alto throughput?

Orientada a eventos

Ninguna de las anteriores

Monolito modular

¿Equipos autónomos y plataforma
madura?

Microservicios

Opción por defecto en 2026

Ninguna de las anteriores

Basada en servicios

**Contenido visual (transcrito de la imagen):**

Árbol de decisión. Raíz: **¿Las partes del sistema necesitan características distintas?**
- **No** (monolítico)
  - ¿Personalización por cliente o plugins? → Microkernel
  - ¿Procesamiento secuencial de datos? → Tuberías y filtros
  - Ninguna de las anteriores → **Monolito modular** (opción por defecto en 2026)
- **Sí** (distribuido)
  - ¿Picos extremos de concurrencia? → Basada en espacio
  - ¿Flujos reactivos de alto throughput? → Orientada a eventos
  - ¿Equipos autónomos y plataforma madura? → Microservicios
  - Ninguna de las anteriores → Basada en servicios


---

## Diapositiva 17

Buenas prácticas para elegir bien
Buenas prácticas
Drivers antes que
tecnología
Escenarios de calidad medibles, priorizados.

Conway y Team Topologies
Diseña equipos y arquitectura juntos.

Monolito modular primero
Extrae solo con una razón con nombre.

ADR con opciones
descartadas
El “por qué” sobrevive a las personas.

Datos primero
La partición de datos guía la de servicios.

Fitness functions
Pruebas automáticas que protegen la
decisión.


---

## Diapositiva 18

Antipatrones: cómo se elige mal
Buenas prácticas

Resume-driven
Elegir lo que luce bien en el CV.

Copiar a Netflix
Su escala y presupuesto no son los tuyos.

Microservicios por defecto
Se subestima el costo operativo.

Ignorar el costo operativo
Observabilidad, plataforma, on-call, nube.

Monolito distribuido
Servicios que se despliegan juntos y
comparten BD.

Decidir sin datos
Sin drivers ni ADR es solo una opinión.


---

## Diapositiva 19

Tendencias 2026 que cambian la decisión
Tendencias 2026

Monolito modular primero

Consolidación selectiva

Límites verificados (p. ej. Spring Modulith).

Fusionar servicios que cambian juntos.

Platform engineering
Prerrequisito para operar lo distribuido.

Costo y sostenibilidad
FinOps y Green Software como drivers.

Agentes de código
Bases navegables favorecen la modularidad.

Sistemas agénticos
EDA + MCP / A2A para coordinar agentes.


---

## Diapositiva 20

La IA propone opciones; el arquitecto elige
Tendencias 2026

Contexto

IA genera

Tú evalúas

Tú decides

Drivers, restricciones, equipos,
presupuesto

3 opciones con trade-offs y costo

Matriz, datos, supuestos ocultos

ADR firmado por un humano

Prompt de control: “¿Cuál es la alternativa más simple que cumple estos drivers? ¿Qué tendría que ser cierto
para que cada opción sea la correcta?”

**Contenido visual (transcrito de la imagen):**

Flujo: **Contexto** (drivers, restricciones, equipos, presupuesto) → **IA genera** (3 opciones con trade-offs y costo) → **Tú evalúas** (matriz, datos, supuestos ocultos) → **Tú decides** (ADR firmado por un humano).


---

## Diapositiva 21 [VISUAL]

> Imagen: `img/4-seleccion/p-21.png`

Bibliografía
• Richards, M. & Ford, N. (2025). Fundamentals of Software Architecture, 2nd ed.
O’Reilly.
• Bass, L., Clements, P. & Kazman, R. (2021). Software Architecture in Practice, 4th ed.
Addison-Wesley.
• Ford, N., Parsons, R., Kua, P. & Sadalage, P. (2022). Building Evolutionary
Architectures, 2nd ed. O’Reilly.
• Skelton, M. & Pais, M. (2025). Team Topologies, 2nd ed. IT Revolution.
• Thoughtworks (2025). Technology Radar, Vol. 32–33.
• Prime Video Tech (2023). Scaling up the Prime Video audio/video monitoring service
and reducing costs by 90%.
• Richards, M. Architecture Styles Worksheet. developertoarchitect.com.


---

## Diapositiva 22 [VISUAL]

> Imagen: `img/4-seleccion/p-22.png`

¿Tienes alguna pregunta?
eduard.correa@javerianacali.edu.co
https://www.linkedin.com/in/3du4rd/
