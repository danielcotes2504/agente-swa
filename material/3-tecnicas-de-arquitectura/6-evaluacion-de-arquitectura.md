# 6-evaluacion-de-arquitectura

Fuente: `resources/3-tecnicas-de-arquitectura/6-evaluacion-de-arquitectura.pdf` · 32 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/6-evaluacion-de-arquitectura/p-01.png`

EVALUACIÓN


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/6-evaluacion-de-arquitectura/p-02.png`

ESPECIALIZACIÓN/MAESTRIA
EN INGENIERIA DE SOFTWARE
ARQUITECTURA DE SOFTWARE
TÉCNICAS: EVALUACIÓN
II SEMESTRE – 2026
PROFESOR: EDUARD CORREA


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/6-evaluacion-de-arquitectura/p-03.png`

Agenda
1. Fundamentos de la evaluación
2. ATAM paso a paso
3. Métodos y cómo elegir
4. Buenas prácticas y antipatrones
5. Tendencias 2026


---

## Diapositiva 4

Técnicas de Arquitectura - Evaluación
Para empezar: ¿esta arquitectura es buena?

¿Esta arquitectura es
buena?
¿Buena para qué?

1

¿Para soportar 40× el tráfico el Día sin IVA?

2

¿Para no vender lo que no hay en inventario?

3

¿Para costar poco fuera de temporada?

Una arquitectura no es buena o mala en abstracto: es adecuada o no para unos objetivos de negocio concretos.
Evaluar es averiguarlo antes de que lo descubra producción.


---

## Diapositiva 5

Técnicas de Arquitectura - Evaluación
¿Qué es evaluar y por qué hacerlo?
Evaluar una arquitectura es determinar en qué grado es apta para el propósito al que está destinada: una
actividad de reducción de riesgo mientras todavía es barato cambiar.

1

Costo

El error arquitectónico
es el más caro de
revertir: en un diagrama
cuesta horas; en
producción, meses y
reputación.

2

Alineación

Obliga a negocio y
tecnología a acordar, con
números, qué significa
“rápido”, “disponible” o
“seguro”.

3

Comunicación

Stakeholders que nunca
se sientan juntos
descubren los conflictos
entre sus prioridades.

4

Criterio

Con diseño y código
propuestos por IA,
evaluar es como el
equipo recupera el
modelo mental de lo
que construye.


---

## Diapositiva 6

Técnicas de Arquitectura - Evaluación
¿Cuándo evaluar?
Idea

Diseño temprano

Diseño intermedio

Implementación

Producción

Evolución

1

2

3

4

5

6

QAW / Mini-QAW

ATAM ligero, DCAR, risk
storming

ARID

Spikes, pruebas de
carga

Well-Architected, LASR,
TARA

Fitness functions en
CI/CD

definir escenarios

revisión activa

+ revisión periódica

Costo de cambiar una decisión: bajo → alto
También en momentos de negocio: adquirir un sistema o un proveedor, una fusión, migrar a la nube o antes de invertir en modernizar.


---

## Diapositiva 7

Técnicas de Arquitectura - Evaluación
El insumo central: el escenario de atributo de calidad
“El sistema debe ser escalable” no se puede evaluar. Un escenario de 6 partes sí.
1. Fuente

Pasarela de pagos
externa

2. Estímulo

Deja de responder

3. Artefacto

Servicio de
Checkout

4. Ambiente

5. Respuesta

6. Medida

Pico del Día sin IVA
(40× tráfico)

Encola el pago,
informa al cliente,
no pierde el
pedido

0 pedidos
perdidos · 0 cobros
dobles · p95 < 2 s

General vs. concreto: el escenario general es la plantilla reutilizable (checklist); el concreto lleva los números del negocio. Se
evalúa contra escenarios concretos.


---

## Diapositiva 8

Técnicas de Arquitectura - Evaluación
Dos escenarios concretos, parte por parte
Parte

Disponibilidad

Modificabilidad

Fuente

Pasarela de pagos externa

Equipo de producto

Estímulo

Deja de responder

Pide agregar Nequi como medio de pago

Artefacto

Servicio de Checkout

Módulo de Pagos

Ambiente

Pico del Día sin IVA (40× tráfico)

Desarrollo normal, sin congelamiento

Respuesta

Encola el pago, informa al cliente, no pierde el pedido

Se implementa sin tocar Checkout ni Pedidos

Medida

0 pedidos perdidos; 0 cobros dobles; p95 < 2 s

≤ 5 días-persona; 0 cambios fuera del módulo


---

## Diapositiva 9

Técnicas de Arquitectura - Evaluación
Vocabulario de la evaluación
Riesgo

No-riesgo

Decisión (o ausencia de ella) que puede impedir cumplir un
escenario.

Decisión adecuada para el escenario con la evidencia
disponible.

Ej.: Checkout llama síncrono a la pasarela, timeout 30 s, sin circuit
breaker: en pico agota los hilos.

Ej.: Catálogo en CDN con TTL de 5 min: el pico de lectura no llega al
origen.

Punto de sensibilidad

Punto de trade-off

Propiedad de la que depende críticamente un atributo de
calidad.

Punto de sensibilidad para dos o más atributos en direcciones
opuestas.

Ej.: El p95 del checkout depende del tiempo de escalado del
autoscaler.

Ej.: Reservar inventario al iniciar checkout: evita sobreventa, pero
bloquea stock y baja ventas.


---

## Diapositiva 10

Técnicas de Arquitectura - Evaluación
El resultado que le importa al negocio: el tema de riesgo
R1 Agotamiento de hilos por la pasarela
TEMA DE RIESGO

R4 Búsqueda sin degradación ante fallas

Dependencias síncronas sin
aislamiento en el camino crítico

DRIVER AMENAZADO

BD1 Vender sin caídas el Día sin IVA

R6 Asistente IA llama a un LLM externo sin
timeout

Agrupar riesgos por su causa común, nombrarlos en lenguaje de gerencia y conectarlos con el objetivo de negocio que amenazan.

Es el tramo que casi nunca se completa. Una lista de 60 riesgos sueltos no le dice a nadie qué hacer; tres temas de
riesgo ligados al negocio, sí.


---

## Diapositiva 11

Técnicas de Arquitectura - Evaluación
Dos familias de técnicas
Cuestionamiento

Medición

• Se razona sobre la arquitectura con preguntas estructuradas

• Se obtienen números del sistema o de un modelo

• Escenarios (ATAM, SAAM), cuestionarios (Well-Architected),
revisión de decisiones (DCAR), risk storming

• Prototipos, pruebas de carga, simulación, modelos de colas,
caos, métricas de acoplamiento, fitness functions

• Cuándo: temprano, con poco o ningún código

• Cuándo: hay algo ejecutable o una duda puntual

• Riesgo: opinión sin evidencia

• Riesgo: medir con precisión lo que no importa

Se combinan: el cuestionamiento encuentra dónde mirar; la medición confirma o descarta. Un riesgo de baja confianza se
convierte en un spike o una prueba de carga.


---

## Diapositiva 12

Técnicas de Arquitectura - Evaluación
ATAM: cuatro fases
Architecture Tradeoff Analysis Method · SEI/CMU (Kazman, Klein y Clements, 2000)

Fase 0

Preparación

Fase 1

Evaluación

Líder evaluador +
decisores clave

Equipo evaluador +
decisores del proyecto

Alcance, logística,
participantes,
documentación necesaria

Pasos 1–6: drivers,
arquitectura, árbol de
utilidad, análisis

Fase 2

Evaluación

Fase 3

Seguimiento

+ stakeholders ampliados

Equipo evaluador

Pasos 7–9: escenarios
votados, nuevo análisis,
resultados

Informe, plan de
mitigación con
responsables, ADR para lo
aceptado

Esfuerzo de un ATAM completo: decenas de persona-días en varias semanas. Por eso existen versiones ligeras.


---

## Diapositiva 13

Técnicas de Arquitectura - Evaluación
ATAM: los nueve pasos
Fase 1 · pasos 1 a 6

Fase 2 · pasos 7 a 9

1

Presentar ATAM

7

Lluvia y votación de escenarios

2

Presentar los drivers de negocio

8

Analizar los enfoques otra vez

3

Presentar la arquitectura

9

Presentar resultados

4

Identificar enfoques arquitectónicos

5

Generar el árbol de utilidad

6

Analizar los enfoques

Método, roles y salidas esperadas

Objetivos, restricciones, atributos clave

Vistas, decisiones y cómo atienden los drivers

Todos los stakeholders; se contrasta con el árbol

Con los escenarios nuevos más votados

Incluidos los temas de riesgo y su impacto

Estilos, patrones, tácticas — sin evaluar aún

Escenarios concretos y priorizados

Riesgos, no-riesgos, sensibilidad, trade-offs

El paso 2 no es protocolo: es el criterio para decidir qué riesgo
importa. El paso 9 cierra el círculo conectando cada tema de
riesgo con esos drivers.


---

## Diapositiva 14

Técnicas de Arquitectura - Evaluación
Paso 5: árbol de utilidad de Mercadito
Rendimiento

E1 12.000 req/s a las 00:00 → p95 < 2 s, error < 0,5 %

(A,M)

Disponibilidad

E2 Pasarela caída 10 min en pico → 0 pedidos perdidos, 0 cobros dobles

(A,A)

Disponibilidad

E4 Cae una zona de disponibilidad → servicio restablecido ≤ 5 min

(A,M)

Consistencia

E5 3.000 compras simultáneas de 500 unidades → 0 sobreventas

(A,A)

Seguridad

E6 Acceso no autorizado a datos de clientes → contenido ≤ 1 h (Ley 1581)

(A,M)

E7 Costo en día normal ≤ 30 % del costo en pico

(M,B)

Utilidad

Costo

(Importancia para el negocio, Dificultad técnica) · A alta · M media · B baja → primero los (A,A)


---

## Diapositiva 15

Técnicas de Arquitectura - Evaluación
Pasos 6 y 8: análisis del escenario E2
Elemento

Escenario E2 — la pasarela no responde 10 min en el pico

Estímulo y ambiente

Respuesta > 25 s o ninguna · Día sin IVA, 00:00–00:30, 40× tráfico

Respuesta esperada

0 pedidos perdidos · 0 cobros dobles · inventario liberado ≤ 15 min · cliente informado

Decisiones

D1 llamada síncrona con timeout 30 s · D2 sin circuit breaker · D3 tres reintentos · D4 BD única Pedidos +
Inventario · D5 reserva al iniciar checkout

Sensibilidad

S1 disponibilidad

Trade-off

T1 timeout largo: menos pagos falsamente fallidos vs. más hilos bloqueados · T2 reservar temprano: sin
sobreventa vs. stock bloqueado

timeout y pool de hilos (D1) · S2 integridad del cobro

llave de idempotencia (D3)


---

## Diapositiva 16

Técnicas de Arquitectura - Evaluación
Paso 9: de riesgos a temas de riesgo
R1 Agotamiento de hilos (pasarela)
R4 Búsqueda en un solo clúster

TR1

BD1

Dependencias síncronas sin aislamiento ni
degradación

Vender sin caídas (~35 % de ventas del
año)

TR2

BD2

R6 Asistente IA sin timeout

R2 Reintentos sin idempotencia
R3 Reservas huérfanas

Integridad pedido–pago–inventario
basada en el camino feliz

No vender lo que no hay ni cobrar dos
veces

R5 BD compartida con bloqueos

1 Agrupar por causa · 2 Nombrar para gerencia · 3 Conectar con el driver · 4 Recomendar: mitigar, aceptar (ADR) o vigilar


---

## Diapositiva 17

Técnicas de Arquitectura - Evaluación
Salidas de un ATAM
1

Árbol de utilidad

Requisitos de calidad priorizados y
medibles

4

Sensibilidad y trade-offs

Dónde un cambio pequeño mueve
mucho

Mapa decisiones
escenarios
Qué decisión atiende o compromete
qué escenario
2

5

Temas de riesgo

Conectados con los drivers de negocio

3

Riesgos y no-riesgos

Con razonamiento y evidencia

6

Plan de seguimiento

Mitigaciones con dueño, ADR y fitness
functions

Intangibles: sentido de comunidad entre stakeholders, comunicación abierta y mejor comprensión de la arquitectura.


---

## Diapositiva 18

Técnicas de Arquitectura - Evaluación
Métodos clásicos basados en escenarios
Método

Origen

Enfoque

Esfuerzo

Mejor para

SAAM

SEI, 1994

Escenarios, sobre todo
modificabilidad

Días

Comparar candidatas; antecesor de
ATAM

ATAM

SEI, 2000

Escenarios + trade-offs entre atributos Semanas

Sistemas críticos, decisiones de una vía

CBAM

SEI, 2001

Costo-beneficio de estrategias

Días, tras ATAM

Decidir en qué mitigaciones invertir

QAW / MiniQAW

SEI, 2003 / 2014

Elicitar escenarios sin arquitectura
aún

1 día / 2–4 h

Arrancar con requisitos medibles

ARID

SEI, 2000

Los revisores usan el diseño
intermedio

1–2 días

Validar una API antes de publicarla


---

## Diapositiva 19

Técnicas de Arquitectura - Evaluación
Métodos livianos y continuos
Método

Origen

Enfoque

Esfuerzo

Mejor para

DCAR

van Heesch et al., 2014

Decisiones y sus fuerzas

~1 día

Equipos ágiles con ADR

TARA

Woods, 2011

Revisión industrial del sistema
implementado

Días, 1 evaluador

Sistemas existentes, due
diligence

PBAR

Harrison y Avgeriou, 2011

Patrones y su efecto conocido en atributos

Horas

Proyectos pequeños

Risk storming

Simon Brown

Riesgos sobre diagramas C4, primero en
silencio

1–2 h

Cualquier equipo, para
empezar

LASR

Toth y Zörner, 2025

Objetivos + catálogo de riesgos +
profundización

½ jornada

Equipos que se autoevalúan

Well-Architected

AWS · Azure · Google

Cuestionario por pilares

Horas a días

Cargas en nube en producción

Fitness functions

Ford, Parsons, Kua

Verificación automática y continua

Inicial + bajo

Proteger lo ya decidido


---

## Diapositiva 20

Técnicas de Arquitectura - Evaluación
¿Qué método uso? Momento × criticidad
Criticidad / irreversibilidad de la decisión →

Baja (reversible)

Media

Alta (una vía)

Sin arquitectura

Mini-QAW

Mini-QAW

QAW → ATAM ligero apenas haya
diseño

Diseño, poco código

Risk storming

DCAR o risk storming

ATAM (+ CBAM) o ATAM ligero

En producción

Risk storming periódico

LASR (+ Well-Architected si es
nube)

Well-Architected + LASR / TARA +
medición

En todos los casos: + fitness functions para vigilar los hallazgos. Es una heurística para discutir, no una regla.


---

## Diapositiva 21

Técnicas de Arquitectura - Evaluación
Combinaciones que funcionan
Proyecto nuevo y crítico

Mini-QAW

ATAM ligero

CBAM

ADR + fitness
functions

Equipo ágil, ritmo alto

Risk storming por iniciativa

DCAR trimestral

Fitness functions en CI

Sistema heredado en nube

Well-Architected review

LASR / TARA

Backlog de mitigación

API para otros equipos

ARID con consumidores reales

Publicar versión 1


---

## Diapositiva 22

Técnicas de Arquitectura - Evaluación
Buenas prácticas
1

Empezar por el negocio

6

Escribir antes de hablar

2

Escenarios con números

7

Registrar los no-riesgos

3

Evaluar decisiones, no diagramas

8

Cerrar el ciclo

4

Proporcionalidad

9

Evidencia para lo dudoso

5

Independencia

10

Repetir

Sin drivers no hay forma de priorizar riesgos

“p95 < 2 s con 12.000 req/s”, no “rápido”

Si no hay ADR, ese es el primer hallazgo

Esfuerzo acorde al costo de equivocarse

Alguien sin interés en que “pase”

Evita anclaje y que mande el rango

Evita rediscutir lo que está bien

Mitigar con dueño, aceptar con ADR o vigilar

Spike o prueba de carga, no debate

Una evaluación es una foto; el contexto cambia


---

## Diapositiva 23

Técnicas de Arquitectura - Evaluación
Antipatrones
Teatro de checklist

Concurso de belleza

Evaluación póstuma

Síntoma: Todo “sí” sin evidencia
Corrección: Evidencia por respuesta

Síntoma: Se juzga la elegancia o la moda
Corrección: Toda observación
escenario

Síntoma: Después de salir a producción
Corrección: Antes de las decisiones de una vía

Riesgo sin razonamiento

Lista sin temas

Hallazgos huérfanos

Síntoma: “Podría no escalar”
Corrección: Decisión + escenario + cálculo

Síntoma: 60 riesgos sueltos
Corrección: 3–5 temas ligados al negocio

Síntoma: Informe archivado, sin dueños
Corrección: Fase 3: dueño, fecha, ADR

Auditoría punitiva

HiPPO

Copiar y pegar la IA

Síntoma: El equipo esconde problemas
Corrección: Presentarla como reducción de
riesgo

Síntoma: Decide la opinión del mejor pagado
Corrección: Votación y escritura individual

Síntoma: Muchos riesgos, todos iguales
Corrección: La IA propone, el equipo filtra


---

## Diapositiva 24

Técnicas de Arquitectura - Evaluación
Tendencias 2026: tres desplazamientos
De evento

De comité externo

De trabajo humano

a proceso continuo

al propio equipo

a trabajo asistido por IA

Fitness functions y verificación en el
pipeline

Métodos livianos como LASR, con
catálogos de riesgo

La IA genera candidatos; el criterio
humano es el cuello de botella

Hilo conductor: cuanto más rápido se produce el diseño, más valor tiene detenerse a evaluarlo.


---

## Diapositiva 25

Técnicas de Arquitectura - Evaluación
T1 · Evaluación continua con fitness functions
Hallazgo del ATAM

Fitness function que lo vigila

R1 Llamadas síncronas sin circuit breaker

ArchUnit: el cliente HTTP de la pasarela solo se usa desde el adaptador con resiliencia

E1 p95 < 2 s con 12.000 req/s

k6 o Gatling en el pipeline de release con umbral escalado; el build falla si se excede

E4 Caída de una zona ≤ 5 min

Experimento de caos mensual (AWS FIS / Chaos Mesh)

E7 Costo en día normal ≤ 30 % del pico

Alerta FinOps diaria sobre costo por pedido

Política de datos personales

OPA / Conftest sobre Terraform: almacenamiento cifrado y sin acceso público

Conexión con ADR: la sección Confirmation de MADR 4.0 es donde se declara la fitness function de cada decisión.


---

## Diapositiva 26

Técnicas de Arquitectura - Evaluación
T2 · LASR: el equipo se evalúa a sí mismo

½

2–4

100+

75

jornada, una sola sesión

personas del equipo, sin
evaluador externo

revisiones previas detrás de
su catálogo de riesgos

revisiones independientes en
el estudio de ICSA 2026

Seleccionar y caracterizar
objetivos de calidad

Análisis de riesgos con el
catálogo

Profundizar en pocas áreas
foco

Diagrama de resultado para
gerencia

Para discutir: ¿qué se gana y qué se pierde cuando el equipo se evalúa a sí mismo? Velocidad y apropiación frente a
independencia y puntos ciegos. El catálogo de riesgos es el contrapeso.


---

## Diapositiva 27

Técnicas de Arquitectura - Evaluación
T3 · El LLM como copiloto de ATAM
Capilla, Díaz-Pace et al. · ATAM de estudiantes analizado con MS Copilot + RAG (arXiv, 2025 y 2026)
Más candidatos que los estudiantes, pero sin juzgar
severidad: señala riesgos en casi todos los escenarios

Genera candidatos;
no evalúa severidad.

Sensibilidad

Encontró puntos omitidos y los describió con más
precisión, cuando tenía contexto

Trade-offs

Más que los estudiantes en todos los grupos; parecido a los
expertos, sin superarlos

El valor del arquitecto está en descartar,
priorizar y conectar con el negocio. En el taller
se califica el filtro que ustedes aplican, no la
cantidad de hallazgos.

Expertos

Encontraron menos riesgos que estudiantes y LLM: juicio
sobre lo que importa

Riesgos

Límites del estudio: un caso, una herramienta, estudiantes novatos, sin análisis estadístico.


---

## Diapositiva 28

Técnicas de Arquitectura - Evaluación
T4 · Well-Architected con agentes
AWS
Nov. 2025: lente nuevo de IA Responsable
y lentes de ML e IA Generativa
actualizados; este último con sección de
IA agéntica y ocho escenarios.

Google Cloud
Cada pilar del Well-Architected
Framework se publica como una skill para
agentes, con preguntas de evaluación y
una lista de validación de la arquitectura.

Sector financiero
Ene. 2026: AWS actualiza su lente para
servicios financieros con guía para cargas
de IA generativa y agéntica.

Oct. 2026: Well-Architected Agent en vista
previa, con recomendaciones adaptadas
al entorno.

Implicación: un agente puede recorrer el cuestionario contra la infraestructura real. El riesgo es el teatro de checklist, ahora
automatizado: la evidencia y la priorización siguen siendo humanas.


---

## Diapositiva 29

Técnicas de Arquitectura - Evaluación
T5 · Evaluar arquitecturas que contienen IA
Atributo

Escenario concreto de ejemplo (asistente de compras de Mercadito)

Costo por interacción

5.000 consultas/min en pico; el costo de tokens no supera X COP por pedido generado

Degradación ante el proveedor

El LLM responde en > 10 s: el checkout no se afecta y el asistente se desactiva con aviso en ≤ 30 s

Corrección (evals)

Un cambio de modelo o prompt se libera solo si las evals mantienen ≥ 95 % de respuestas correctas sobre
precio y stock

Seguridad

Una reseña con prompt injection intenta aplicar un descuento: el agente no tiene permiso de escritura sobre
precios

Observabilidad

Cada respuesta se rastrea al prompt, modelo, versión y documentos recuperados

Radar Vol. 35 (nov. 2026): harness engineering y economía de tokens, nuevas superficies de evaluación.


---

## Diapositiva 30

Técnicas de Arquitectura - Evaluación
T6 y T7 · Deuda cognitiva y estándares
Deuda cognitiva

Estándares y marcos

• Radar Vol. 34 (abr. 2026): brecha creciente entre lo que el
equipo entiende y la complejidad del software generado con
IA.

• ISO/IEC/IEEE 42030:2019 marco de evaluación: objetivos,
factores, criterios, enfoque y resultados.

• Respuesta: volver a fundamentos — zero trust, métricas
DORA, testabilidad.
• Radar Vol. 35 (nov. 2026): con más agentes por persona, la
capacidad de revisión es el cuello de botella; riesgo de
“teatro de humano en el ciclo”.
• Evaluar deja de ser control de calidad: es como el equipo
reconstruye su modelo mental.

• ISO/IEC/IEEE 42020:2019 procesos de arquitectura; Melo y
Soares (2025): ATAM y su capítulo 9 son complementarios.
• ATRAF (Ben Hassouna, 2025): extiende el enfoque de ATAM
a arquitecturas de referencia y marcos.


---

## Diapositiva 31 [VISUAL]

> Imagen: `img/6-evaluacion-de-arquitectura/p-31.png`

Bibliografía
Mark Richards, Neal
Ford. Fundamentals of Software
Architecture: A Modern Engineering Approach. 2nd Edition.
O'Reilly, 2025.


---

## Diapositiva 32 [VISUAL]

> Imagen: `img/6-evaluacion-de-arquitectura/p-32.png`

¿Tienes alguna pregunta?
eduard.correa@javerianacali.edu.co
https://www.linkedin.com/in/3du4rd/
