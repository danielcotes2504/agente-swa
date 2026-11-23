# monolitos-modulares

Fuente: `resources/4-tendencias-de-arquitectura/monolitos-modulares.pdf` · 12 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/monolitos-modulares/p-01.png`

ARQUITECTURA DE SOFTWARE

Monolitos Modulares
Una evolución del monolito hacia una arquitectura
orientada al dominio

Tendencia de Arquitectura de Software
Liza Maria Cerinza Salazar


---

## Diapositiva 2

Antecedentes y Referentes
Difusión y
aplicación práctica
del enfoque.

Descomposición de
sistemas en módulo

Simon Brown

David Parnas

Software Architecture for
Developers (Leanpub) y su
charla/publicación Modular
Monoliths (InfoQ, 2018).

On the Criteria To Be
Used in Decomposing
Systems into Modules
(CACM, 1972).
Eric Evans —
2003

Domain - Driven Design
Enfoque de diseño de
software que centra la
estructura del sistema en
el dominio del negocio

Tratamiento del Monolito
Modular como estilo
arquitectónico.

Mark Richards &
Neal Ford
Fundamentals of Software
Architecture, 2nd Edition
(O’Reilly, 2025


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/monolitos-modulares/p-03.png`

Origen del Monolito Modular
El Monolito Modular ganó popularidad con la adopción de Domain-Driven Design (DDD) y el creciente
enfoque en la partición del dominio. Este enfoque mantiene una única unidad de despliegue, pero
organiza la funcionalidad alrededor de dominios y subdominios. (Richards, M. & Ford, N. (2025).
Fundamentals of Software Architecture, 2nd ed., Cap. 11.)

Monolito Tradicional

Monolito Modular

Presentación

Lógica de Negocio

Pedidos

Pagos

Inventario

Persistencia

Organización por responsabilidades
técnicas.

Organización por áreas de negocio.


---

## Diapositiva 4

Crisis de Crecimiento
Problemas que motivan la transición a módulos.

Cambios Frágiles
Modificaciones afectan
múltiples áreas.

Mantenimiento
Código complejo de
localizar.

Equipos

Despliegues

Desarrolladores
bloqueados por
dependencias.

Cambios y despliegues
afectan la unidad
completa.


---

## Diapositiva 5 [VISUAL]

> Imagen: `img/monolitos-modulares/p-05.png`

CARACTERÍSTICAS DE UN MONOLITO MODULAR

1

Despliegue
Único
Una única unidad
de despliegue.

2

Partición
Los dominios y
subdominios se
representan
como módulos

3

MÓDULOS
AUTOCONTENIDOS
Cada módulo
agrupa la
funcionalidad
relacionada con
su dominio.

4

Límites

Los módulos
deben
mantener
límites claros y
una
comunicación
controlada


---

## Diapositiva 6 [VISUAL]

> Imagen: `img/monolitos-modulares/p-06.png`

Dos Alternativas Estructurales

Estructura Monolítica

Estructura Modular

Código fuente unificado.

Artefactos independientes (JAR/DLL).

Delimitación por paquetes.

Combinados en despliegue final.

Módulos dentro del mismo código
fuente.

Módulos como artefactos
independientes.


---

## Diapositiva 7 [VISUAL]

> Imagen: `img/monolitos-modulares/p-07.png`

Patrones de Interacción Interna

Peer - to - Peer
Riesgo Puede aumentar el acoplamiento y erosionar los límites.
.

Comunicación directa entre módulos

Es sencilla de
implementar
Demasiadas dependencias directas pueden
debilitar los límites de los módulos

Mediador
Riesgo de lógica concentrada.

El mediador coordina la interacción
Todos terminan dependiendo del
mediador


---

## Diapositiva 8 [VISUAL]

> Imagen: `img/monolitos-modulares/p-08.png`

Topologías de Datos
Base Compartida
Única fuente para todos los módulos.
OPCIÓN FRECUENTE Y SIMPLE

Datos por Módulo
Los módulos pueden mantener sus propios datos o
bases de datos
MAYOR INDEPENDENCIA, MAYOR COMPLEJIDAD


---

## Diapositiva 9

Trade - offs Monolito modular

Simplicidad - Una única unidad de despliegue.

Escalabilidad limitada - No permite escalar
módulos de forma independiente.

Modularidad - Funcionalidad organizada por dominios.

Tolerancia a fallos limitada - Una falla grave puede
afectar toda la aplicación.

Costo - Menores costos de infraestructura y operación.

Dependencias entre módulos - Demasiada
comunicación puede erosionar los límites.

Evolución - Puente hacia microservicios.

Crecimiento del monolito - puede volverse difícil de
mantener, probar y desplegar.


---

## Diapositiva 10

El Escenario Ideal
Tiempo y presupuesto limitados
Permite comenzar con una arquitectura más simple.

CUÁNDO NO
UTILIZARLO
Requisitos elevados de escalabilidad o
elasticidad

Equipos de Dominio
Trabajo orientado al negocio.

Cuando se requiere un alto nivel de tolerancia
a fallos.

Dirección arquitectónica incierta

Cuando las modificaciones se centran en
tecnologías.

Cuando aún no está clara la arquitectura futura.


---

## Diapositiva 11 [VISUAL]

> Imagen: `img/monolitos-modulares/p-11.png`

CASO
PRÁCTICO

Flujo Tarjetas

**Contenido visual (transcrito de la imagen):**

**Caso práctico: "Flujo Tarjetas".** Proyecto `POC-monolitos-modulares` (Gradle) con módulos `app`, `cards`, `card-fulfillment`, `frontend`, `mcp-adapter` y `shared-kernel`. La interfaz "Monolito modular — una capacidad por módulo, conectada por eventos de dominio" muestra el flujo: Frontend → REST; **Cards → PhysicalCardRequested**; **Card Fulfillment → ActivationCodeGenerated**; Cards → activación con código; AI Client → MCP. Pasos: (1) Solicitar tarjeta (el módulo cards registra la solicitud y emite un evento), (2) Generar tarjeta física (card-fulfillment escucha el evento, crea la orden física y genera un código), (3) Activar tarjeta (cards recibe el código mediante un evento y valida la activación). "Estado por módulo": cada módulo mantiene su propia información en memoria. Además, activación mediante **MCP** (herramienta `activate_credit_card` vía JSON-RPC).


---

## Diapositiva 12

REFERENCIAS
• Richards, M., & Ford, N. (2025). Fundamentals of Software Architecture: An
Engineering Approach (2nd ed.). O’Reilly Media. Cap. 11: The Modular Monolith
Architecture Style.
• Parnas, D. L. (1972). On the criteria to be used in decomposing systems into
modules. Communications of the ACM, 15(12), 1053–1058.
https://doi.org/10.1145/361598.361623
• Evans, E. (2003). Domain-Driven Design: Tackling Complexity in the Heart of
Software. Addison-Wesley Professional.
• Brown, S. Modular Monolith. Simon Brown. https://simonbrown.je/modularmonolith/
• Spring Team. Spring Modulith Reference Documentation. Spring.
https://docs.spring.io/spring-modulith/reference/
