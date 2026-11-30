# 1-fundamentos-de-estilos

Fuente: `resources/5-estilos-de-arquitectura/1-fundamentos-de-estilos.pdf` · 31 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-01.png`

ESTILOS DE ARQUITECTURA


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-02.png`

ESPECIALIZACIÓN/MAESTRIA
EN INGENIERIA DE SOFTWARE
ARQUITECTURA DE SOFTWARE
ESTILOS DE ARQUITECTURA
FUNDAMENTOS

II SEMESTRE – 2026 / PROFESOR: EDUARD CORREA


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-03.png`

Agenda
1. Introducción
2. Patrones Fundamentales
3. Arquitecturas
Monolíticas
vs
Distribuidas
4. Falacias de la Arquitectura Distribuida


---

## Diapositiva 4 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-04.png`

Estilos de Arquitectura - Fundamentos


---

## Diapositiva 5

Estilos de Arquitectura - Fundamentos
Introducción
La diferencia entre un estilo de arquitectura y un patrón de arquitectura puede
resultar confusa. Definimos un estilo de arquitectura como la estructura general de
cómo se organizan la interfaz de usuario y el código fuente del backend (por
ejemplo, dentro de las capas de un despliegue monolítico o de servicios
desplegados por separado) y cómo interactúa ese código fuente con un almacén
de datos. Los patrones de arquitectura, por otro lado, son estructuras de diseño de
nivel inferior que ayudan a dar forma a soluciones específicas dentro de un estilo de
arquitectura (por ejemplo, cómo lograr una alta escalabilidad o un alto rendimiento
dentro de un conjunto de operaciones o entre conjuntos de servicios).


---

## Diapositiva 6 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-06.png`

Estilos de Arquitectura - Fundamentos
Introducción

**Contenido visual (transcrito de la imagen):**

**Jerarquía estilo → patrón → patrón de diseño** (diagrama de cajas anidadas):

- **Architecture style** (Microservices)
  - **Architecture pattern** (CQRS)
    - Design pattern (Builder)
    - Design pattern (Template)
  - **Architecture pattern** (Event forward)
    - Design pattern (Factory)
    - Design pattern (Builder)

El estilo es la estructura general; dentro de él se aplican patrones de arquitectura, y dentro de estos, patrones de diseño.


---

## Diapositiva 7

Estilos de Arquitectura - Fundamentos
Introducción
Comprender los estilos de arquitectura ocupa gran parte del tiempo y el esfuerzo de
los nuevos arquitectos porque comparten importancia y abundancia. Los arquitectos
deben comprender los distintos estilos y los trade-offs que encierra cada uno de
ellos para tomar decisiones eficaces; cada estilo de arquitectura encarna un
conjunto bien conocido de trade-offs que ayudan a un arquitecto a tomar la
decisión correcta para un problema empresarial concreto.


---

## Diapositiva 8

Estilos de Arquitectura - Fundamentos
Introducción
Los estilos de arquitectura, a veces llamados patrones de arquitectura, describen
una relación nombrada de componentes que cubren una variedad de características
de arquitectura. Un nombre de estilo de arquitectura, similar a los patrones de
diseño, crea un nombre único que actúa como abreviatura entre arquitectos
experimentados. Por lo tanto, los arquitectos deben estar familiarizados con los
nombres básicos de los estilos arquitectónicos genéricos fundamentales. Cada
nombre captura una gran cantidad de detalles entendidos, uno de los propósitos de
los patrones de diseño. Un estilo de arquitectura describe la topología, las
características de arquitectura asumidas y predeterminadas, tanto beneficiosas
como perjudiciales.


---

## Diapositiva 9

Estilos de Arquitectura - Patrones
Gran Bola de Barro - Big Ball of Mud
Los arquitectos se refieren a la ausencia de cualquier estructura arquitectónica
perceptible como una Gran Bola de Barro, llamada así por el anti patrón definido en
un artículo publicado en 1997 por Brian Foote y Joseph Yoder:

"A Big Ball of Mud es una jungla de código de espagueti estructurada al azar, en
expansión, descuidada, con cinta adhesiva y alambre para embalar. Estos sistemas
muestran signos inequívocos de crecimiento no regulado y reparaciones repetidas y
convenientes. La información se comparte promiscuamente entre elementos
distantes del sistema, a menudo hasta el punto en que casi toda la información
importante se vuelve global o se duplica..."


---

## Diapositiva 10 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-10.png`

Estilos de Arquitectura - Patrones
Big Ball of Mud
El cliente (cuyo nombre se oculta por razones
obvias) creó una aplicación web basada en Java
lo más rápido posible durante varios años. La
visualización técnica muestra su acoplamiento
arquitectónico: cada punto en el perímetro del
círculo representa una clase y cada línea
representa conexiones entre las clases, donde
las líneas más gruesas indican conexiones más
fuertes. En esta base de código, cualquier
cambio en una clase hace que sea difícil predecir
los efectos secundarios en otras clases, lo que
hace que el cambio sea un asunto aterrador.

**Contenido visual (transcrito de la imagen):**

Visualización de acoplamiento de una *Big Ball of Mud*: un círculo cuyo perímetro son las clases, completamente cubierto de líneas rojas (conexiones entre clases). Casi todas las clases se conectan con casi todas.


---

## Diapositiva 11

Estilos de Arquitectura - Patrones
Arquitectura Unitaria - Unitary Architecture
Cuando se originó el software, solo existía la computadora y el software
se ejecutaba en ella. A través de las diversas eras de la evolución del
hardware y el software, los dos comenzaron como una sola entidad,
luego se dividieron a medida que crecía la necesidad de capacidades
más sofisticadas.


---

## Diapositiva 12

Estilos de Arquitectura - Patrones
Arquitectura Unitaria - Unitary Architecture
De manera similar, cuando aparecieron por primera vez las
computadoras personales, gran parte del desarrollo comercial se centró
en máquinas individuales. A medida que las PC en red se volvieron
comunes, aparecieron los sistemas distribuidos (como cliente/servidor).


---

## Diapositiva 13

Estilos de Arquitectura - Patrones
Arquitectura Unitaria - Unitary Architecture
Existen pocas arquitecturas unitarias fuera de los sistemas integrados y
otros entornos altamente restringidos. En general, los sistemas de
software tienden a crecer en funcionalidad con el tiempo, lo que
requiere la separación de preocupaciones para mantener las
características de la arquitectura operativa, como el rendimiento y la
escala.


---

## Diapositiva 14

Estilos de Arquitectura - Patrones
Cliente/Servidor - Client/Server
Con el tiempo, varias fuerzas requirieron la partición de un solo sistema;
cómo hacerlo forma la base de muchos de estos estilos. Muchos estilos
de arquitectura se ocupan de cómo separar eficientemente las partes
del sistema. Un estilo fundamental en la arquitectura separa la
funcionalidad técnica entre el frontend y el backend, lo que se
denomina arquitectura de dos niveles o cliente/servidor. Existen muchos
sabores diferentes de esta arquitectura, según la era y las capacidades
informáticas.


---

## Diapositiva 15

Estilos de Arquitectura - Patrones
Cliente/Servidor - Client/Server
Escritorio + Servidor de base de datos
Una de las primeras arquitecturas de computadoras personales alentó a los
desarrolladores a escribir aplicaciones de escritorio enriquecidas en interfaces de
usuario como Windows, separando los datos en un servidor de base de datos. Esta
arquitectura coincidió con la aparición de servidores de bases de datos
independientes que podían conectarse a través de protocolos de red estándar.
Permitió que la lógica de presentación residiera en el escritorio, mientras que la
acción computacionalmente más intensa (tanto en volumen como en complejidad)
ocurría en servidores de bases de datos más robustos.


---

## Diapositiva 16

Estilos de Arquitectura - Patrones
Cliente/Servidor - Client/Server
Navegador + Servidor Web
Una vez que llegó el desarrollo web moderno, la división común se convirtió en un
navegador web conectado al servidor web (que a su vez estaba conectado a un
servidor de base de datos). La separación de responsabilidades era similar a la
variante de escritorio pero con clientes aún más ligeros como navegadores, lo que
permitía una distribución más amplia tanto dentro como fuera de los firewalls.
Aunque la base de datos está separada del servidor web, los arquitectos a menudo
aún consideran que se trata de una arquitectura de dos niveles porque los
servidores web y de base de datos se ejecutan en una clase de máquina dentro del
centro de operaciones y la interfaz de usuario se ejecuta en el navegador del
usuario.


---

## Diapositiva 17

Estilos de Arquitectura - Patrones
Cliente/Servidor - Client/Server
Tres niveles
Una arquitectura que se volvió bastante popular a fines de la década de 1990 fue la
arquitectura de tres niveles, que proporcionaba aún más capas de separación. A
medida que herramientas como los servidores de aplicaciones se hicieron populares
en Java y .NET, las empresas comenzaron a crear aún más capas en su topología: un
nivel de base de datos que usa un servidor de base de datos de potencia industrial,
un nivel de aplicación administrado por un servidor de aplicaciones, frontend
codificado en HTML generado y cada vez más, JavaScript. La arquitectura de tres
niveles se correspondía con protocolos de nivel de red como Common Object
Request Broker Architecture (CORBA) y Distributed Component Object Model
(DCOM) que facilitaban la construcción de arquitecturas distribuidas.


---

## Diapositiva 18

Estilos de Arquitectura
Arquitectura Monolíticas vs Arquitecturas Distribuidas
Los estilos de arquitectura se pueden clasificar en dos tipos principales: monolíticos
(unidad única de implementación de todo el código) y distribuidos (múltiples
unidades de implementación conectadas a través de protocolos de acceso remoto).

Si bien ningún esquema de clasificación es perfecto, todas las arquitecturas
distribuidas comparten un conjunto común de desafíos y problemas que no se
encuentran en los estilos de arquitectura monolítica, lo que hace que este esquema
de clasificación sea una buena separación entre los diversos estilos de arquitectura.


---

## Diapositiva 19 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-19.png`

Estilos de Arquitectura
Arquitectura Monolíticas vs Arquitecturas Distribuidas

**Contenido visual (transcrito de la imagen):**

**Monolítica vs. distribuida** (dos diagramas):
- **Monolítica:** una sola caja con la *User interface* y todos los componentes dentro → una sola *Database*.
- **Distribuida:** *User interface* separada → 3 *Service* desplegados por separado → una *Database* (compartida en el dibujo).


---

## Diapositiva 20

Estilos de Arquitectura
Arquitectura Monolíticas vs Arquitecturas Distribuidas
Monolíticas:
• Arquitectura en Capas (Layered)
• Arquitectura de Canalización (Pipeline)
• Arquitectura de Microkernel
Distribuidas:
• Arquitectura basada en servicios
• Arquitectura impulsada por eventos
• Arquitectura basada en el espacio
• Arquitectura orientada a servicios
• Arquitectura de microservicios


---

## Diapositiva 21

Estilos de Arquitectura
Arquitectura Monolíticas vs Arquitecturas Distribuidas
Los estilos de arquitectura distribuida, si bien son mucho más potentes en términos
de rendimiento, escalabilidad y disponibilidad que los estilos de arquitectura
monolítica, tienen importantes trade-offs por esta potencia. El primer grupo de
problemas que enfrentan todas las arquitecturas distribuidas se describe en las
falacias de la computación distribuida, acuñadas por primera vez por L. Peter
Deutsch y otros colegas de Sun Microsystems en 1994.
Una falacia es algo que se cree o se supone que es cierto pero no lo es. Las ocho
falacias de la computación distribuida se aplican a las arquitecturas distribuidas en la
actualidad.


---

## Diapositiva 22 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-22.png`

Estilos de Arquitectura
Arquitectura Monolíticas vs Arquitecturas Distribuidas
Falacia #1: La red es confiable

Tanto los desarrolladores como los arquitectos
asumen que la red es confiable, pero no es así.
Si bien las redes se han vuelto más confiables
con el tiempo, el hecho es que, en general, las
redes siguen siendo poco confiables. Esto es
importante para todas las arquitecturas
distribuidas porque todos los estilos de
arquitectura distribuida dependen de la red
para la comunicación hacia y desde los
servicios, así como entre servicios. Cuanto
más depende un sistema de la red (como la
arquitectura de microservicios), menos fiable
se vuelve potencialmente.

**Contenido visual (transcrito de la imagen):**

Diagrama: *Service A* y *Service B*, cada uno con 4 componentes, se llaman por REST en ambos sentidos; las dos flechas están cortadas con una ✗ roja (la llamada falla).


---

## Diapositiva 23 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-23.png`

Estilos de Arquitectura
Arquitectura Monolíticas vs Arquitecturas Distribuidas
Falacia #2: La latencia es cero
Como muestra la Figura, cuando se realiza una
llamada local a otro componente a través de una
llamada de método o función, ese tiempo
(t_local) se mide en nanosegundos o
microsegundos. Sin embargo, cuando esa misma
llamada se realiza a través de un protocolo de
acceso remoto (como REST, mensajería o RPC), el
tiempo medido para acceder a ese servicio
(t_remote) se mide en milisegundos. Por tanto,
t_remote siempre será mayor que t_local. La
latencia en cualquier arquitectura distribuida no
es cero, sin embargo, la mayoría de los
arquitectos ignoran esta falacia e insisten en que
tienen redes rápidas.


---

## Diapositiva 24 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-24.png`

Estilos de Arquitectura
Arquitectura Monolíticas vs Arquitecturas Distribuidas
Falacia #3: El ancho de banda es infinito
El ancho de banda generalmente no es una
preocupación en las arquitecturas monolíticas,
porque una vez que el procesamiento se realiza
en un monolito, se requiere poco o ningún ancho
de banda para procesar esa solicitud comercial.
Sin embargo, como se muestra en la Figura, una
vez que los sistemas se dividen en unidades de
implementación más pequeñas (servicios) en una
arquitectura distribuida como microservicios, la
comunicación hacia y entre estos servicios utiliza
significativamente el ancho de banda, lo que hace
que las redes se ralenticen, lo que afecta la
latencia ( falacia #2) y confiabilidad (falacia #1).


---

## Diapositiva 25 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-25.png`

Estilos de Arquitectura
Arquitectura Monolíticas vs Arquitecturas Distribuidas
Falacia #4: La red es segura

La mayoría de los arquitectos y desarrolladores se
sienten tan cómodos usando redes privadas
virtuales (VPN), redes confiables y firewalls que
tienden a olvidarse de esta falacia de la
computación distribuida: la red no es segura. La
seguridad se vuelve mucho más desafiante en una
arquitectura distribuida. Como se muestra en la
Figura, todos y cada uno de los puntos finales de
cada unidad de implementación distribuida deben
protegerse para que las solicitudes desconocidas
o incorrectas no lleguen a ese servicio. El área de
superficie para amenazas y ataques aumenta en
magnitudes cuando se pasa de una arquitectura
monolítica a una distribuida.


---

## Diapositiva 26 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-26.png`

Estilos de Arquitectura
Arquitectura Monolíticas vs Arquitecturas Distribuidas
Falacia #5: La topología nunca cambia
Esta falacia se refiere a la topología general de la
red,
incluidos
todos
los
enrutadores,
concentradores, conmutadores, firewalls, redes y
dispositivos utilizados dentro de la red general.
Los arquitectos asumen que la topología es fija y
nunca cambia. Por supuesto que cambia. Cambia
todo el tiempo. Los arquitectos deben estar en
comunicación constante con los administradores
de red y operaciones para saber qué está
cambiando y cuándo, de modo que puedan hacer
los ajustes correspondientes para reducir el tipo
de sorpresa descrita anteriormente. Esto puede
parecer obvio y fácil, pero no lo es.


---

## Diapositiva 27 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-27.png`

Estilos de Arquitectura
Arquitectura Monolíticas vs Arquitecturas Distribuidas
Falacia #6: Solo hay un administrador
Los arquitectos siempre caen en esta falacia, asumiendo
que solo necesitan colaborar y comunicarse con un
administrador. Como se muestra en la Figura, hay
docenas de administradores de red en una empresa
grande típica. ¿Con quién debería hablar el arquitecto
con respecto a la latencia o los cambios de topología ?
Esta falacia apunta a la complejidad de la arquitectura
distribuida y la cantidad de coordinación que debe
ocurrir para que todo funcione correctamente. Las
aplicaciones monolíticas no requieren este nivel de
comunicación y colaboración debido a las características
de unidad de implementación única de esos estilos de
arquitectura.


---

## Diapositiva 28 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-28.png`

Estilos de Arquitectura
Arquitectura Monolíticas vs Arquitecturas Distribuidas
Falacia #7: El costo de transporte es cero
Muchos arquitectos de software confunden esta falacia
con la latencia ("Falacia #2: La latencia es cero"). El costo
de transporte aquí no se refiere a la latencia, sino al
costo real en términos de dinero asociado con hacer una
"llamada RESTful simple". Los arquitectos asumen
(incorrectamente) que la infraestructura necesaria está
en su lugar y es suficiente para realizar una llamada
RESTful simple o dividir una aplicación monolítica. Por lo
general, no lo es. Las arquitecturas distribuidas cuestan
significativamente más que las arquitecturas monolíticas,
principalmente debido a la mayor necesidad de hardware
adicional, servidores, puertas de enlace, firewalls, nuevas
subredes, proxies, etc.


---

## Diapositiva 29 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-29.png`

Estilos de Arquitectura
Arquitectura Monolíticas vs Arquitecturas Distribuidas
Falacia #8: La red es homogénea
La mayoría de los arquitectos y desarrolladores asumen
que una red es homogénea, compuesta por un solo
proveedor de hardware de red. Nada podría estar más
lejos de la verdad. La mayoría de las empresas tienen
múltiples proveedores de hardware de red en su
infraestructura, si no más. Esta falacia se relaciona con
todas las demás falacias, formando un ciclo
interminable de confusión y frustración cuando se trata
de redes (lo cual es necesario cuando se usan
arquitecturas distribuidas).


---

## Diapositiva 30 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-30.png`

Bibliografía
Mark Richards & Neal
Ford. Fundamentals of Software
Architecture: A Modern Engineering Approach. 2nd Edition.
O'Reilly, 2025.


---

## Diapositiva 31 [VISUAL]

> Imagen: `img/1-fundamentos-de-estilos/p-31.png`

¿Tienes alguna pregunta?
eduard.correa@javerianacali.edu.co
https://www.linkedin.com/in/3du4rd/
