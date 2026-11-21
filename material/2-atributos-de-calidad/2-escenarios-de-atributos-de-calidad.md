# 2-escenarios-de-atributos-de-calidad

Fuente: `resources/2-atributos-de-calidad/2-escenarios-de-atributos-de-calidad.pdf` · 14 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/2-escenarios-de-atributos-de-calidad/p-01.png`

ESCENARIOS DE
ATRIBUTOS DE CALIDAD


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/2-escenarios-de-atributos-de-calidad/p-02.png`

ESPECIALIZACIÓN/MAESTRIA
EN INGENIERIA DE SOFTWARE
ARQUITECTURA DE SOFTWARE

ESCENARIOS DE ATRIBUTOS DE CALIDAD
II SEMESTRE – 2026
PROFESOR: EDUARD CORREA


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/2-escenarios-de-atributos-de-calidad/p-03.png`

Agenda
1. Introducción
2. Escenarios de Atributos de Calidad
3. Diseñando a través de Tácticas


---

## Diapositiva 4

Atributos de Calidad
Introducción
Muchos factores determinan las cualidades que se deben proporcionar en la arquitectura de
un sistema. Estas cualidades van más allá de la funcionalidad*, que es la declaración básica de
las capacidades, servicios y comportamiento del sistema.
Con frecuencia, los sistemas se rediseñan no porque sean funcionalmente deficientes (los
reemplazos suelen ser funcionalmente idénticos), sino porque son difíciles de mantener,
adaptar o escalar; o son demasiado lentos; o han sido comprometidos por piratas informáticos
Un Atributo de Calidad (QA) es una propiedad medible o comprobable de un sistema que se
utiliza para indicar qué tan bien el sistema satisface las necesidades de sus partes interesadas
más allá de la función básica del sistema.
*La funcionalidad es la capacidad del sistema para realizar el trabajo para el que fue diseñado. De todos los requisitos,
la funcionalidad tiene la relación más extraña con la arquitectura.


---

## Diapositiva 5

Atributos de Calidad
Consideraciones
Los Atributos de Calidad han sido estudiados por la comunidad de software al menos desde la
década de 1970. Sin embargo, hay tres problemas que hoy todavía existen en la mayoría de las
discusiones sobre los atributos de calidad:
1.

Las definiciones proporcionadas para un atributo no son comprobables.

2.

La discusión a menudo se centra en la cualidad a la que pertenece un tema en particular. ¿Es
un ataque de denegación de servicio en un sistema un aspecto de la disponibilidad, un
aspecto del rendimiento, un aspecto de la seguridad o un aspecto de la usabilidad?

3.

Cada comunidad de atributos ha desarrollado su propio vocabulario. La comunidad de
rendimiento tiene "eventos" que llegan a un sistema, la comunidad de seguridad tiene
"ataques" que llegan a un sistema, la comunidad de disponibilidad tiene "fallas" que llegan y la
comunidad de usabilidad tiene "entradas de usuario".


---

## Diapositiva 6

Atributos de Calidad
Escenarios
Los escenarios de atributos de calidad tienen seis partes:
• Estímulo. Usamos el término “estímulo” para describir un evento que llega al sistema o al proyecto.
El estímulo puede ser un evento para la comunidad de rendimiento, una operación de usuario para la
comunidad de usabilidad o un ataque a la comunidad de seguridad, etc.
• Fuente de estímulo. Un estímulo debe tener una fuente, debe provenir de alguna parte. Alguna
entidad (un ser humano, un sistema informático o cualquier otro actor) debe haber generado el
estímulo. La fuente del estímulo puede afectar la forma en que el sistema lo trata.
• Respuesta. La respuesta es la actividad que se produce como consecuencia de la llegada del
estímulo. La respuesta es algo que el arquitecto se compromete a satisfacer. Consiste en las
responsabilidades que el sistema o los desarrolladores deben realizar en respuesta al estímulo.


---

## Diapositiva 7

Atributos de Calidad
Escenarios
• Medida de respuesta. Cuando ocurre la respuesta, debe ser medible de alguna manera
para que el escenario pueda probarse, es decir, para que podamos determinar si el
arquitecto lo logró.
• Ambiente. El entorno es el conjunto de circunstancias en las que se desarrolla el escenario.
A menudo, esto se refiere a un estado de tiempo de ejecución: el sistema puede estar en
una condición de sobrecarga o en funcionamiento normal, o en algún otro estado relevante.
• Artefacto. El estímulo llega a algún objetivo. Esto a menudo se captura solo como el
sistema o proyecto en sí mismo, pero es útil ser más preciso si es posible. El artefacto
puede ser una colección de sistemas, el sistema completo o una o más partes del sistema.


---

## Diapositiva 8 [VISUAL]

> Imagen: `img/2-escenarios-de-atributos-de-calidad/p-08.png`

Atributos de Calidad
Escenarios

Partes de un Escenario de Atributo de Calidad

**Contenido visual (transcrito de la imagen):**

**Partes de un escenario de atributo de calidad** (6 partes, Bass et al.):
1. **Source** (fuente) → 2. **Stimulus** (estímulo) → 3. **Artifact** (artefacto), dentro de un 4. **Environment** (entorno) → 5. **Response** (respuesta) → 6. **Response Measure** (medida de la respuesta).


---

## Diapositiva 9 [VISUAL]

> Imagen: `img/2-escenarios-de-atributos-de-calidad/p-09.png`

Atributos de Calidad
Escenarios

**Contenido visual (transcrito de la imagen):**

**Escenario general de Disponibilidad** (ejemplo de valores para cada parte):
- **Source:** interna/externa — personas, hardware, software, infraestructura física, entorno físico.
- **Stimulus:** falla (fault): omisión, caída (crash), tiempo incorrecto (incorrect timing), respuesta incorrecta.
- **Artifact:** procesadores, canales de comunicación, almacenamiento, procesos, artefactos afectados en el entorno del sistema.
- **Environment:** operación normal, arranque (startup), apagado (shutdown), modo de reparación, operación degradada, operación sobrecargada.
- **Response:** evitar que la falla se convierta en fallo (failure); detectar la falla; recuperarse de la falla.
- **Response Measure:** tiempo o intervalo en que el sistema debe estar disponible; porcentaje de disponibilidad; tiempo para detectar la falla.


---

## Diapositiva 10

Atributos de Calidad
Logrando los QAs a través de Patrones y Tácticas
Las técnicas que un arquitecto puede usar para lograr los atributos de calidad
requeridos son: patrones y tácticas arquitectónicas.
Una Táctica es una decisión de diseño que influye en el logro de una respuesta
de atributo de calidad: afecta directamente la respuesta del sistema a algún
estímulo.


---

## Diapositiva 11 [VISUAL]

> Imagen: `img/2-escenarios-de-atributos-de-calidad/p-11.png`

Atributos de Calidad
Logrando los QAs a través de Patrones y Tácticas
Un Patrón Arquitectónico describe un
problema de diseño recurrente particular
que surge en contextos de diseño
específicos y presenta una solución
arquitectónica probada para el problema.

Los patrones generalmente comprenden
múltiples decisiones de diseño y, de
hecho, a menudo comprenden múltiples
tácticas de atributos de calidad.

**Contenido visual (transcrito de la imagen):**

Portada del libro *Design Patterns: Elements of Reusable Object-Oriented Software* (Gamma, Helm, Johnson, Vlissides — "Gang of Four").


---

## Diapositiva 12 [VISUAL]

> Imagen: `img/2-escenarios-de-atributos-de-calidad/p-12.png`

Atributos de Calidad
Logrando los QAs a través de Patrones y Tácticas

**Contenido visual (transcrito de la imagen):**

**Jerarquía estilo → patrón arquitectónico → patrón de diseño**: un **Architecture style** (ej. Microservices) contiene **Architecture patterns** (ej. CQRS, Event forward), y cada patrón arquitectónico se implementa con **Design patterns** (CQRS → Builder, Template; Event forward → Factory, Builder).


---

## Diapositiva 13 [VISUAL]

> Imagen: `img/2-escenarios-de-atributos-de-calidad/p-13.png`

Atributos de Calidad
Diseñando con Tácticas
El diseño de un sistema consiste en una colección de decisiones. Algunas de
estas decisiones ayudan a controlar las respuestas de los atributos de calidad;
otros aseguran el logro de la funcionalidad del sistema. ¿Por qué enfocarse en
las tácticas?

**Contenido visual (transcrito de la imagen):**

Diagrama: **Stimulus → [Tactics to Control Response] → Response**. Las tácticas son decisiones de diseño que controlan la respuesta del sistema ante un estímulo de un atributo de calidad.


---

## Diapositiva 14 [VISUAL]

> Imagen: `img/2-escenarios-de-atributos-de-calidad/p-14.png`

¿Tienes alguna pregunta?
eduard.correa@javerianacali.edu.co
https://www.linkedin.com/in/3du4rd/
