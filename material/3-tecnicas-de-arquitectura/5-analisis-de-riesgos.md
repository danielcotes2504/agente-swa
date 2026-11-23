# 5-analisis-de-riesgos

Fuente: `resources/3-tecnicas-de-arquitectura/5-analisis-de-riesgos.pdf` · 39 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/5-analisis-de-riesgos/p-01.png`

ANÁLISIS DE RIESGOS


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/5-analisis-de-riesgos/p-02.png`

ESPECIALIZACIÓN/MAESTRIA
EN INGENIERIA DE SOFTWARE
ARQUITECTURA DE SOFTWARE
TÉCNICAS: ANÁLISIS DE RIESGOS
II SEMESTRE – 2026
PROFESOR: EDUARD CORREA


---

## Diapositiva 3

Agenda
1. Introducción y definiciones
2. Tipos de riesgo y ciclo de gestión
3. Matriz de Riesgos
4. Evaluación de Riesgos
5. Lluvia de Riesgos (Risk Storming)
6. Métodos complementarios
7. Tendencias 2026
8. Buenas prácticas y Antipatrones


---

## Diapositiva 4

Técnicas de Arquitectura - Análisis de Riesgos
Introducción
Cada arquitectura tiene un riesgo asociado, ya sea un riesgo
relacionado con la disponibilidad, la escalabilidad o la
integridad de los datos. Analizar el riesgo de la arquitectura es
una de las actividades clave de la arquitectura. Al analizar
continuamente el riesgo, el arquitecto puede abordar las
deficiencias dentro de la arquitectura y tomar medidas
correctivas para mitigar el riesgo.


---

## Diapositiva 5

Técnicas de Arquitectura - Análisis de Riesgos
Definiciones clave
Riesgo: “efecto de la incertidumbre sobre los objetivos”
ISO 31000:2018. Un efecto es una desviación respecto a lo previsto: puede ser negativo (amenaza) o positivo
(oportunidad).

Riesgo de arquitectura

Probabilidad

Impacto

Exposición y apetito

Posibilidad de que una
decisión estructural (o su
ausencia) impida cumplir
un atributo de calidad o
un objetivo de negocio.

Qué tan posible es que el
evento ocurra en el
horizonte analizado.
Idealmente basada en
datos: incidentes, carga,
historial.

Consecuencia si ocurre:
clientes afectados, dinero,
cumplimiento regulatorio,
reputación, tiempo de
recuperación.

Exposición ≈ probabilidad
× impacto. El apetito
(cuánto riesgo se acepta)
lo define el negocio, no el
arquitecto.


---

## Diapositiva 6

Técnicas de Arquitectura - Análisis de Riesgos
Riesgo, problema y deuda técnica
Riesgo

Problema (issue)

Deuda técnica

Incierto y futuro

Cierto y presente

Decisión con intereses

Se gestiona con probabilidad e
impacto: se evita, mitiga, transfiere
o acepta.

Ya ocurrió (probabilidad = 1). Se
resuelve; no se ‘mitiga’.

Atajo consciente o inadvertido cuyo
costo crece con el tiempo. Es una
fuente de riesgos.

“La base de datos primaria podría
saturarse en la quincena de
diciembre.”

“La base de datos se satura todos los
días 15 y 30.”

“Cinco servicios comparten el mismo
esquema de base de datos.”

Regla práctica: un riesgo materializado se convierte en problema; la deuda técnica no gestionada es una fábrica de
riesgos.


---

## Diapositiva 7

Técnicas de Arquitectura - Análisis de Riesgos
Vocabulario de ATAM (SEI)
Riesgo

No-riesgo

Decisión
arquitectónica
potencialmente
problemática frente
a un atributo de
calidad.

Decisión buena, con
su supuesto
explícito.

Ej.: Una sola instancia de
broker de mensajes.

Ej.: Caché local válido si
el catálogo cambia < 1
vez/hora.

Punto de
sensibilidad
Parámetro o
decisión que afecta
notablemente a un
atributo de calidad.
Ej.: Tamaño del pool de
conexiones → latencia.

Punto de trade-off

Tema de riesgo

Punto de
sensibilidad que
afecta a dos o más
atributos en
direcciones
opuestas.

Agrupación de
riesgos que revela
una debilidad
sistémica ligada a
los objetivos de
negocio.

Ej.: Cifrar cada mensaje:
↑ seguridad, ↓
rendimiento.

Ej.: “Sin estrategia de
recuperación de datos.”

Clave: ATAM no termina en la lista de riesgos; los temas de riesgo se conectan con los drivers de negocio y priorizan la
inversión.


---

## Diapositiva 8

Técnicas de Arquitectura - Análisis de Riesgos
¿De dónde vienen los riesgos de arquitectura?
1

Atributos de calidad

2

Disponibilidad, rendimiento,
escalabilidad, integridad de
datos, seguridad.

4

Datos
Pérdida, consistencia,
residencia y privacidad (en
Colombia, Ley 1581 de 2012).

Tecnología no probada

3

Frameworks nuevos, primera
vez del equipo con un estilo o
plataforma.

5

Organización
Ley de Conway, conocimiento
concentrado (bus factor),
capacidad y carga cognitiva
del equipo.

Dependencias y terceros
Proveedores cloud, APIs
externas, dependencias
transitivas, cadena de
suministro (SBOM).

6

IA y agentes
No determinismo, inyección
de prompts, exceso de
autonomía, costo de
inferencia.


---

## Diapositiva 9

Técnicas de Arquitectura - Análisis de Riesgos
Ciclo de gestión del riesgo
Identificar

Analizar

Evaluar y
priorizar

Monitorear
y revisar

Tratar

El ciclo es continuo: cada incremento de la arquitectura reabre la identificación. (Adaptado de ISO 31000:2018)

Estrategias de tratamiento

Evitar

Mitigar

Transferir

Aceptar

Cambiar el diseño para
eliminar la causa.

Reducir probabilidad o
impacto.

Trasladar la consecuencia
financiera.

Asumirlo de forma
consciente.

Ej.: eliminar el punto único de
falla.

Ej.: réplicas, colas, circuit
breakers.

Ej.: SLA, seguros, servicio
gestionado. La responsabilidad
no se transfiere.

Documentado en un ADR, con
dueño y disparador de revisión.


---

## Diapositiva 10

Técnicas de Arquitectura - Análisis de Riesgos
Matriz de Riesgos
El primer problema que surge al evaluar el riesgo de la arquitectura es
determinar si el riesgo debe clasificarse como bajo, medio o alto. Por lo
general, entra demasiada subjetividad en esta clasificación, lo que
genera confusión sobre qué partes de la arquitectura son realmente de
riesgo alto y cuáles son de riesgo medio. Afortunadamente, existe una
matriz de riesgo que los arquitectos pueden aprovechar para ayudar a
reducir el nivel de subjetividad y calificar el riesgo asociado con un área
particular de la arquitectura.


---

## Diapositiva 11 [VISUAL]

> Imagen: `img/5-analisis-de-riesgos/p-11.png`

Técnicas de Arquitectura - Análisis de Riesgos
Matriz de Riesgos
La matriz de riesgo de la arquitectura
utiliza dos dimensiones para calificar el
riesgo: el impacto general del riesgo y la
probabilidad de que ese riesgo ocurra.
Cada dimensión tiene una calificación
baja (1), media (2) y alta (3). Estos
números se multiplican dentro de cada
cuadrícula de la matriz, proporcionando
un número objetivo que representa ese
riesgo. Los números 1 y 2 se consideran
de bajo riesgo (verde), los números 3 y
4 se consideran de riesgo medio
(amarillo) y los números 6 a 9 se
consideran de alto riesgo (rojo).

**Contenido visual (transcrito de la imagen):**

**Matriz de riesgos** (eje vertical: *Overall impact of risk*; eje horizontal: *Likelihood of risk occurring*; cada uno Low (1), Medium (2), High (3)). Valor de la celda = impacto × probabilidad:

| Impacto \ Probabilidad | Low (1) | Medium (2) | High (3) |
|---|---|---|---|
| **Low (1)** | 1 🟩 | 2 🟩 | 3 🟨 |
| **Medium (2)** | 2 🟩 | 4 🟨 | 6 🟥 |
| **High (3)** | 3 🟨 | 6 🟥 | 9 🟥 |

1–2 = bajo (verde) · 3–4 = medio (amarillo) · 6–9 = alto (rojo).


---

## Diapositiva 12

Técnicas de Arquitectura - Análisis de Riesgos
Matriz de Riesgos
Para ver cómo se puede utilizar la matriz de riesgos, suponga que existe una
preocupación acerca de la disponibilidad con respecto a una base de datos central
primaria utilizada en la aplicación. Primero, considere la dimensión del impacto:
¿cuál es el impacto general si la base de datos deja de funcionar o deja de estar
disponible? Aquí, un arquitecto podría considerar ese riesgo alto, haciendo que ese
riesgo sea un 3 (medio), 6 (alto) o 9 (alto). Sin embargo, después de aplicar la
segunda dimensión (probabilidad de que ocurra el riesgo), el arquitecto se da cuenta
de que la base de datos se encuentra en servidores de alta disponibilidad en una
configuración en clúster, por lo que la probabilidad de que la base de datos deje de
estar disponible es baja. Por lo tanto, la intersección entre el alto impacto y la baja
probabilidad da una calificación de riesgo general de 3 (riesgo medio).


---

## Diapositiva 13

Técnicas de Arquitectura - Análisis de Riesgos
Evaluaciones de Riesgos
La Matriz de Riesgos descrita previamente se puede utilizar para construir lo que se
denomina la Evaluación de riesgos. Una evaluación de riesgos es un informe
resumido del riesgo general de una arquitectura con respecto a algún tipo de criterio
de evaluación contextual y significativo. Las evaluaciones de riesgos pueden variar
mucho, pero en general contienen el riesgo (calificado de la matriz de riesgos) de
algunos criterios de evaluación basados en servicios o áreas de dominio de una
aplicación.


---

## Diapositiva 14 [VISUAL]

> Imagen: `img/5-analisis-de-riesgos/p-14.png`

Técnicas de Arquitectura - Análisis de Riesgos
Evaluaciones de Riesgos
Convenciones: El gris claro (1-2)
es de bajo riesgo, el gris medio (34) es de riesgo medio y el gris
oscuro (6-9) es de alto riesgo. Por
lo general, estos están codificados
por colores como verde (bajo),
amarillo (medio) y rojo (alto), pero
el sombreado puede ser útil para
la representación en blanco y
negro y para el daltonismo.

**Contenido visual (transcrito de la imagen):**

**Evaluación de riesgos completa** (criterios de riesgo × áreas de dominio):

| Risk criteria | Customer registration | Catalog checkout | Order fulfillment | Order shipment | Total risk |
|---|---|---|---|---|---|
| Scalability | 2 | 6 | 1 | 2 | 11 |
| Availability | 3 | 4 | 2 | 1 | 10 |
| Performance | 4 | 2 | 3 | 6 | 15 |
| Security | 6 | 3 | 1 | 1 | 11 |
| Data integrity | 9 | 6 | 1 | 1 | 17 |
| **Total risk** | **24** | **21** | **8** | **11** | |


---

## Diapositiva 15

Técnicas de Arquitectura - Análisis de Riesgos
Evaluaciones de Riesgos
El riesgo cuantificado de la matriz de riesgo puede ser acumulado por los criterios de
riesgo y también por el área de servicio o dominio. Por ejemplo, en la figura anterior
el riesgo acumulado para la integridad de los datos es el área de mayor riesgo con
un total de 17, mientras que el riesgo acumulado para la disponibilidad es solo 10
(la menor cantidad de riesgo). El riesgo relativo de cada área de dominio también se
puede determinar mediante la evaluación de riesgos del ejemplo. Aquí, el registro
de clientes conlleva el área de riesgo más alta, mientras que el cumplimiento de
pedidos conlleva el riesgo más bajo. Luego, estos números relativos pueden
rastrearse para demostrar mejoras o degradación del riesgo dentro de una categoría
de riesgo o área de dominio en particular.


---

## Diapositiva 16

Técnicas de Arquitectura - Análisis de Riesgos
Evaluaciones de Riesgos
Aunque el ejemplo anterior de evaluación de riesgos contiene todos los resultados
del análisis de riesgos, rara vez se presenta como tal. El filtrado es esencial para
indicar visualmente un mensaje particular dentro de un contexto dado. Por ejemplo,
suponga que un arquitecto está en una reunión con el fin de presentar áreas del
sistema que son de alto riesgo. En lugar de presentar la evaluación de riesgos
completa, el filtrado se puede usar para mostrar solo las áreas de alto riesgo,
mejorando la relación señal-ruido general y presentando una imagen clara del
estado del sistema (bueno o malo).


---

## Diapositiva 17 [VISUAL]

> Imagen: `img/5-analisis-de-riesgos/p-17.png`

Técnicas de Arquitectura - Análisis de Riesgos
Evaluaciones de Riesgos

Filtrar la evaluación de riesgos

**Contenido visual (transcrito de la imagen):**

**Evaluación de riesgos filtrada** (solo riesgos altos, 6–9):

| Risk criteria | Customer registration | Catalog checkout | Order fulfillment | Order shipment | Total risk |
|---|---|---|---|---|---|
| Scalability | | 6 | | | 6 |
| Availability | | | | | 0 |
| Performance | | | | 6 | 6 |
| Security | 6 | | | | 6 |
| Data integrity | 9 | 6 | | | 15 |
| **Total risk** | **15** | **12** | **0** | **6** | |


---

## Diapositiva 18

Técnicas de Arquitectura - Análisis de Riesgos
Evaluaciones de Riesgos: del informe al registro vivo
ID

Riesgo

Dimensión

P×I

Tend. Dueño

Mitigación (ADR)

Verificación

R-01

BD primaria es punto único
de falla

Disponibilidad

3×2=6

↓

Líder
plataforma

ADR-012: réplica multi-AZ

Prueba de failover mensual

R-02

Latencia del proveedor
antifraude

Rendimiento

2×3=6

→

Arq. pagos

ADR-015: timeout + circuit
breaker

p95 < 300 ms en prueba de
carga del pipeline

R-03

Agente IA con escritura en
producción

Seguridad

2×3=6

↑

Arq. IA

ADR-021: sandbox +
aprobación por niveles

Prueba automática de
mínimo privilegio

R-04

Equipo sin experiencia en
Kafka

Tecnología

2×2=4

↓

Tech lead

Spike + pairing con
plataforma

Game day trimestral

Práctica 2026: versionar el registro junto al código (p. ej. docs/risks/ en Markdown o YAML, como los ADR), enlazar cada
riesgo con su ADR y con una fitness function, y revisarlo en cada incremento, no una vez al año.


---

## Diapositiva 19

Técnicas de Arquitectura - Análisis de Riesgos
Lluvia de Riesgos
Ningún arquitecto puede determinar por sí solo el riesgo general de un sistema. La
razón de esto es doble. Primero, un solo arquitecto puede pasar por alto o pasar por
alto un área de riesgo, y muy pocos arquitectos tienen pleno conocimiento de cada
parte del sistema. Aquí es donde la lluvia de riesgos puede ayudar.
La tormenta de riesgos es un ejercicio de colaboración utilizado para determinar el
riesgo arquitectónico dentro de una dimensión específica. Las dimensiones comunes
(áreas de riesgo) incluyen tecnología no probada, rendimiento, escalabilidad,
disponibilidad (incluidas las dependencias transitivas), pérdida de datos, puntos
únicos de falla y seguridad.


---

## Diapositiva 20

Técnicas de Arquitectura - Análisis de Riesgos
Lluvia de Riesgos
El esfuerzo de la lluvia de riesgos implica tanto una parte individual como una parte
colaborativa. En la parte individual, todos los participantes individualmente (sin
colaboración) asignan riesgo a las áreas de la arquitectura utilizando la matriz de
riesgo descrita en la sección anterior. Esta parte no colaborativa de la tormenta de
riesgos es esencial para que los participantes no influyan ni desvíen la atención de
áreas particulares de la arquitectura.
En la parte colaborativa de la tormenta de riesgos, todos los participantes trabajan
juntos para lograr un consenso sobre las áreas de riesgo, discutir el riesgo y formar
soluciones para mitigar el riesgo.


---

## Diapositiva 21

Técnicas de Arquitectura - Análisis de Riesgos
Lluvia de Riesgos
Se utiliza un diagrama de arquitectura para ambas partes del esfuerzo de la lluvia de
riesgos. Para las evaluaciones de riesgos holísticas, generalmente se usa un diagrama
de arquitectura integral, mientras que la lluvia de riesgos dentro de áreas específicas
de la aplicación usaría un diagrama de arquitectura contextual. Es responsabilidad
del arquitecto que realiza el esfuerzo de análisis de riesgos asegurarse de que estos
diagramas estén actualizados y disponibles para todos los participantes.


---

## Diapositiva 22 [VISUAL]

> Imagen: `img/5-analisis-de-riesgos/p-22.png`

Técnicas de Arquitectura - Análisis de Riesgos
Lluvia de Riesgos
En el ejemplo se muestra una
arquitectura con un Elastic Load
Balancer en frente de cada instancia
EC2 que contiene los servidores web
(Nginx) y los servicios de aplicaciones.
Los servicios de la aplicación realizan
llamadas a una base de datos MySQL,
un caché Redis y una base de datos
MongoDB para los Logs. También
realizan llamadas a los servidores de
expansión de inserción. Los servidores
de expansión, a su vez, interactúan con
la base de datos MySQL, el caché de
Redis y la instalación de registro de
MongoDB.

**Contenido visual (transcrito de la imagen):**

Diagrama de arquitectura para la lluvia de riesgos: **Elastic Load Balancer** → instancias **EC2** con **Web Servers (Nginx)** → tres **Application Services**. Los Application Services llaman a **MySQL Database**, **Redis Cache** y **MongoDB Logging**, y a los **Push Expansion Servers**. Junto a estos están los **iOS Push Servers** y **Android Push Servers**; los servidores de expansión también escriben en MySQL, Redis y MongoDB.


---

## Diapositiva 23

Técnicas de Arquitectura - Análisis de Riesgos
Lluvia de Riesgos
La Lluvia de riesgos se divide en tres actividades principales:
• Identificación
• Consenso
• Mitigación

La identificación es siempre una actividad individual, no colaborativa, mientras que
el consenso y la mitigación siempre son colaborativos e involucran a todos los
participantes trabajando juntos en la misma sala (al menos virtualmente).


---

## Diapositiva 24

Técnicas de Arquitectura - Análisis de Riesgos
Lluvia de Riesgos
Identificación: La identificación
implica que cada participante identifique
individualmente áreas de riesgo dentro de la arquitectura. Los siguientes pasos
describen la actividad:
• El arquitecto que realiza la lluvia de riesgos envía una invitación a todos los
participantes uno o dos días antes de la parte colaborativa del esfuerzo. La
invitación contiene el diagrama de la arquitectura, las dimensiones, la fecha en
que se llevará a cabo la parte colaborativa y la ubicación.
• Usando la matriz de riesgo, los participantes analizan individualmente la
arquitectura y clasifican el riesgo como bajo (1-2), medio (3-4) o alto (6-9).
• Los participantes preparan pequeñas notas Post-it con los colores
correspondientes (verde, amarillo y rojo) y escriben el número de riesgo
correspondiente (que se encuentra en la matriz de riesgo).


---

## Diapositiva 25

Técnicas de Arquitectura - Análisis de Riesgos
Lluvia de Riesgos
Consenso: Esta actividad es altamente colaborativa con el objetivo de obtener
consenso entre todos los participantes con respecto al riesgo dentro de la
arquitectura. Esta actividad es más eficaz cuando se dispone de una versión impresa
grande del diagrama de arquitectura y se cuelga en la pared. En lugar de una versión
impresa grande, se puede mostrar una versión electrónica en una pantalla grande.

Al llegar a la sesión de análisis de riesgos, los participantes comienzan a colocar sus
notas Post-it en el diagrama de la arquitectura en el área donde individualmente
encontraron el riesgo. Si se utiliza una versión electrónica, el arquitecto que realiza
la sesión de evaluación de riesgos consulta a cada participante y coloca
electrónicamente el riesgo en el diagrama en el área de la arquitectura donde se
identificó el riesgo.


---

## Diapositiva 26 [VISUAL]

> Imagen: `img/5-analisis-de-riesgos/p-26.png`

Técnicas de Arquitectura - Análisis de Riesgos
Lluvia de Riesgos
Una vez que todas las notas Post-it
estén en su lugar, puede comenzar la
parte colaborativa de la lluvia de
riesgos. El objetivo de esta actividad
de análisis de riesgos es analizar las
áreas de riesgo en equipo y lograr
un consenso en cuanto a la
calificación del riesgo. Observe que
se identificaron varias áreas de
riesgo en la arquitectura.

**Contenido visual (transcrito de la imagen):**

El mismo diagrama con los Post-it de la fase de identificación: Elastic Load Balancer con 3, 3 y 6; Push Expansion Servers con 9; Redis Cache con 9; MongoDB Logging con 2, 2 y 2; MySQL Database con 3, 3 y 3. Los participantes no coinciden en el ELB (3 vs. 6).


---

## Diapositiva 27 [VISUAL]

> Imagen: `img/5-analisis-de-riesgos/p-27.png`

Técnicas de Arquitectura - Análisis de Riesgos
Lluvia de Riesgos

**Contenido visual (transcrito de la imagen):**

Resultado tras el **consenso**: una sola calificación por área. Elastic Load Balancer = 3 (medio), MySQL Database = 3 (medio), Redis Cache = 9 (alto), Push Expansion Servers = 9 (alto), MongoDB Logging = 2 (bajo).


---

## Diapositiva 28

Técnicas de Arquitectura - Análisis de Riesgos
Lluvia de Riesgos
Mitigación: Una vez que todos los participantes acuerdan la calificación de las áreas
de riesgo de la arquitectura, se produce la actividad final y más importante: la
mitigación de riesgos.

Mitigar el riesgo dentro de una arquitectura generalmente implica cambios o
mejoras en ciertas áreas de la arquitectura que, de otro modo, podrían haberse
considerado perfectas tal como eran. Esta actividad, que también suele ser
colaborativa, busca formas de reducir o eliminar el riesgo identificado en la primera
actividad.


---

## Diapositiva 29

Técnicas de Arquitectura - Análisis de Riesgos
Lluvia de Riesgos
Mitigación:
Puede haber casos en los que la arquitectura original deba cambiarse por completo
en función de la identificación del riesgo, mientras que otros pueden ser una
refactorización de la arquitectura sencilla, como agregar una cola para
la contrapresión para reducir un problema de cuello de botella en el rendimiento.
Independientemente de los cambios requeridos en la arquitectura, esta actividad
suele tener un costo adicional. Por esa razón, las partes interesadas clave suelen
decidir si el costo supera el riesgo.


---

## Diapositiva 30

Técnicas de Arquitectura - Análisis de Riesgos
Lluvia de Riesgos en 2026: pasos y variantes
Técnica propuesta por Simon Brown (riskstorming.com), en 4 pasos:

1. Dibujar

2. Identificar

3. Converger

4. Revisar y mitigar

Diagramas C4 (contexto y
contenedores) de lo que se
va a construir o cambiar.

Cada persona, en silencio,
anota riesgos con su
calificación de la matriz.

Se ubican las notas sobre el
diagrama; se agrupan las
coincidencias.

Se discuten los riesgos altos,
se acuerda la calificación y
las acciones.

Remoto / híbrido

Pre-mortem

IA como participante extra

Pizarras digitales (Miro, IcePanel)
con votación anónima para evitar el
sesgo de autoridad.

“Es diciembre de 2027 y el sistema
falló: ¿por qué?”. Revela riesgos no
técnicos y supuestos ocultos.

Genera riesgos candidatos desde
diagramas y ADR después de la
ronda individual. El equipo califica y
decide.


---

## Diapositiva 31

Técnicas de Arquitectura - Análisis de Riesgos
Verificar en lugar de suponer
Riesgo identificado

Mitigación
decidida
(ADR)

Fitness
function o
experimento

Monitoreo
con SLO

Re-evaluar

Fitness functions

Chaos engineering

SLO y presupuesto de error

Convierten una mitigación en una
prueba automatizada del pipeline.
Ej.: regla de dependencias
(ArchUnit), p95 en prueba de carga,
verificación de cifrado.

Hipótesis de estado estable,
inyección controlada de fallas y
radio de impacto mínimo. Prueba
que el failover o el circuit breaker
realmente funcionan.

Cuantifican el apetito de riesgo
operacional: cuando se agota el
presupuesto, se prioriza la
confiabilidad sobre las
funcionalidades.

Ford, Parsons, Kua y Sadalage (2022)

Principles of Chaos Engineering

Google SRE


---

## Diapositiva 32 [VISUAL]

> Imagen: `img/5-analisis-de-riesgos/p-32.png`

TENDENCIAS 2026


---

## Diapositiva 33

Técnicas de Arquitectura - Análisis de Riesgos
Tendencias 2026: la IA amplifica… también el riesgo

≈ 90 %
de profesionales usa IA en su
trabajo (DORA 2025)

Implicaciones para el análisis de riesgos
• Más throughput suele traer más inestabilidad: el volumen de cambios crece
más rápido que la capacidad de revisión.
• Arquitecturas débilmente acopladas y con retroalimentación rápida capturan
el beneficio; las fuertemente acopladas acumulan riesgo.
• Aparecen riesgos nuevos: código y dependencias generadas sin revisar,
agentes con permisos amplios, costos de inferencia.

Amplificador
magnifica las fortalezas y las
disfunciones de cada
organización

Tesis del curso: la IA abarata generar opciones y listas de riesgos; el criterio
para calificarlos, priorizarlos y decidir sigue siendo humano.


---

## Diapositiva 34

Técnicas de Arquitectura - Análisis de Riesgos
Tendencias 2026: OWASP Top 10 for Agentic Applications
ASI01

Secuestro del objetivo del agente: instrucciones
ocultas lo redirigen

ASI06

Envenenamiento de memoria y contexto: efectos
persistentes en el tiempo

ASI02

Mal uso de herramientas: herramientas legítimas
con efectos destructivos

ASI07

Comunicación insegura entre agentes: mensajes
suplantados

ASI03

Abuso de identidad y privilegios: el agente opera
fuera de su alcance

ASI08

Fallas en cascada: errores que se propagan por
pipelines automáticos

ASI04

Cadena de suministro agéntica: componentes MCP
/ A2A envenenados

ASI09

Explotación de la confianza humano-agente:
explicaciones convincentes que logran
aprobaciones dañinas

ASI05

Ejecución inesperada de código: rutas en lenguaje
natural que terminan en RCE

ASI10

Agentes deshonestos (rogue): desalineación,
ocultamiento, acción autodirigida

Principio rector: “mínima agencia”: solo la autonomía necesaria para tareas acotadas. (OWASP GenAI, dic. 2025)


---

## Diapositiva 35

Técnicas de Arquitectura - Análisis de Riesgos
Tendencias 2026: Technology Radar Vol. 35
Técnica

Anillo

Idea clave para el arquitecto

Agent sandboxing

Adopt

Aislar a los agentes con privilegios restringidos, por defecto.

Threat modeling

Adopt

Práctica regular, humana, apoyada por agentes.

Post-quantum cryptography

Adopt

Migrar primero el intercambio de llaves (‘capturar hoy, descifrar mañana’).

Toxic flow analysis for AI

Trial

Detectar la ‘trifecta letal’: datos privados + contenido no confiable + comunicación
externa.

Risk-tiered human oversight

Trial

Profundidad de revisión proporcional al impacto del cambio.

MITRE ATLAS

Assess

Taxonomía de tácticas adversarias contra sistemas de IA.

Human-in-the-loop theater

Caution

Aprobaciones humanas que nadie puede evaluar de verdad.

Fuente: Thoughtworks Technology Radar, Vol. 35, noviembre de 2026 (cuadrante de técnicas).


---

## Diapositiva 36

Técnicas de Arquitectura - Análisis de Riesgos
Buenas prácticas
1

Hazlo continuo: en cada incremento, no una
vez al año.

2

Ancla cada riesgo a un escenario de atributo
de calidad y a un objetivo de negocio.

3

Acuerda escalas con criterios observables
antes de calificar.

4

Identificación individual antes de la discusión
grupal.

5

Cada riesgo con dueño, disparador y fecha de
revisión.

6

Mitigación con costo explícito; decide el
negocio y queda en un ADR.

7

Verifica las mitigaciones: fitness functions,
caos, SLO.

8

Comunica filtrado y con tendencia: menos es
más.


---

## Diapositiva 37

Técnicas de Arquitectura - Análisis de Riesgos
Antipatrones frecuentes
✕

✕

✕

Teatro de riesgos

Riesgo huérfano

Todo es “medio”

La matriz se llena para cumplir y
nadie la vuelve a mirar.

Sin dueño ni fecha de revisión: nadie
actúa.

Escalas ambiguas que esconden los
riesgos reales.

✕

✕

✕

El arquitecto solitario

Problemas disfrazados

Human-in-the-loop theater

Una sola persona califica sin otras
perspectivas.

Se registran incidentes actuales
como si fueran riesgos.

Aprobaciones humanas que nadie
puede evaluar.


---

## Diapositiva 38 [VISUAL]

> Imagen: `img/5-analisis-de-riesgos/p-38.png`

Bibliografía
Mark Richards, Neal
Ford. Fundamentals of Software
Architecture: A Modern Engineering Approach. 2nd Edition.
O'Reilly, 2025.


---

## Diapositiva 39 [VISUAL]

> Imagen: `img/5-analisis-de-riesgos/p-39.png`

¿Tienes alguna pregunta?
eduard.correa@javerianacali.edu.co
https://www.linkedin.com/in/3du4rd/
