# 5-seguridad

Fuente: `resources/2-atributos-de-calidad/5-seguridad.pdf` · 68 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/5-seguridad/p-01.png`

SEGURIDAD
(SECURITY)


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/5-seguridad/p-02.png`

ESPECIALIZACIÓN/MAESTRIA
EN INGENIERIA DE SOFTWARE
ARQUITECTURA DE SOFTWARE
SEGURIDAD - SECURITY
II SEMESTRE – 2026
PROFESOR: EDUARD CORREA


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/5-seguridad/p-03.png`

Agenda
1. Definición
2. Privacidad
3. Escenarios
4. Tácticas
5. Patrones
6. Extras


---

## Diapositiva 4

Seguridad - Security
Definición
La Seguridad es una medida de la capacidad del sistema
para proteger los datos y la información del acceso no
autorizado y al mismo tiempo proporcionar acceso a las
personas y los sistemas que están autorizados.


---

## Diapositiva 5

Seguridad - Security
Definición
Un ataque, es decir, una acción realizada contra un sistema
informático con la intención de causar daño, puede tomar
varias formas. Puede tratarse de un intento no autorizado
de acceder a datos o servicios o de modificar datos, o puede
tener la intención de denegar servicios a usuarios legítimos.


---

## Diapositiva 6 [VISUAL]

> Imagen: `img/5-seguridad/p-06.png`

Seguridad - Security
Conceptos Fundamentales

**Contenido visual (transcrito de la imagen):**

**Conceptos fundamentales de seguridad** (tabla):
- **Definición tradicional (CIA):** Confidentiality, Integrity, Availability.
- **DevSecOps:** responsabilidad compartida, pruebas de seguridad, monitoreo continuo de seguridad.
- **Conceptos relacionados:** Reliability, Robustness, Resilience.
- **Seguridad en IA:** consideraciones adicionales por una superficie de ataque más amplia.


---

## Diapositiva 7

Seguridad - Security
Conceptos Fundamentales
El enfoque más simple para caracterizar la seguridad se centra en tres
características: Confidencialidad, Integridad y Disponibilidad:
• La confidencialidad es la propiedad de que los datos o servicios están
protegidos contra el acceso no autorizado. Por ejemplo, un pirata informático
no puede acceder a sus declaraciones de impuestos sobre la renta en una
computadora del gobierno.
• La integridad es la propiedad de que los datos o servicios no están sujetos a
manipulación no autorizada. Por ejemplo, su calificación no ha cambiado
desde que su instructor la asignó.
• La disponibilidad es la propiedad de que el sistema estará disponible para un
uso legítimo. Por ejemplo, un ataque de denegación de servicio no le
impedirá pedir este libro en una librería en línea.


---

## Diapositiva 8

Seguridad - Security
Privacidad
Un tema muy relacionado con la seguridad es la calidad de la privacidad. Las
preocupaciones sobre la privacidad se han vuelto más importantes en los
últimos años y están consagradas en la ley en la Unión Europea a través del
Reglamento General de Protección de Datos (GDPR). Otras jurisdicciones han
adoptado regulaciones similares.
Lograr la privacidad se trata de limitar el acceso a la información, lo que a su vez
se trata de qué información se debe limitar el acceso y a quién se debe permitir
el acceso. El término general para la información que debe mantenerse privada
es información de identificación personal (PII).


---

## Diapositiva 9

Seguridad - Security
Privacidad
El Instituto Nacional de Estándares y Tecnología (NIST) define la PII como
“cualquier información sobre una persona mantenida por una agencia, incluida
(1) cualquier información que pueda usarse para distinguir o rastrear la
identidad de una persona, como nombre, número de seguro social, fecha y lugar
de nacimiento, apellido de soltera de la madre o registros biométricos; y (2)
cualquier otra información que esté vinculada o pueda vincularse a un individuo,
como información médica, educativa, financiera y laboral”.


---

## Diapositiva 10 [VISUAL]

> Imagen: `img/5-seguridad/p-10.png`

ESCENARIO


---

## Diapositiva 11

Seguridad - Security
Escenario General
Portion of Scenario

Description

Possible Values

Source

The attack may be from outside
the organization or from inside
the organization. The source of
the attack may be either a
human or another system. It
may have been previously
identified (either correctly or
incorrectly) or may be currently
unknown.

• Human
• Another system
which is:
• Inside the organization
• Outside the organization
• Previously identified
• Unknown

Stimulus

The stimulus is an attack.

An unauthorized attempt to:
• Display data
• Capture data
• Change or delete data
• Access system services
• Change the system’s behavior
• Reduce availability


---

## Diapositiva 12

Seguridad - Security
Escenario General
Portion of Scenario

Description

Possible Values

Artifacts

What is the target of the attack?

•
•
•
•

Environment

What is the state of the system
when the attack occurs?

The system is:
• Online or offline
• Connected to or disconnected from a network
• Behind a firewall or open to a network
• Fully operational
• Partially operational
• Not operational

Response

The system ensures that
confidentiality, integrity, and
availability are maintained.

Transactions are carried out in a fashion such that

System services
Data within the system
A component or resources of the system
Data produced or consumed by the system


---

## Diapositiva 13

Seguridad - Security
Escenario General
Portion of Scenario

Description

Possible Values

Response

The system ensures that
confidentiality, integrity, and
availability are maintained.

Transactions are carried out in a fashion such that
• Data or services are protected from
unauthorized access
• Data or services are not being manipulated
without authorization
• Parties to a transaction are identified with
assurance
• The parties to the transaction cannot
repudiate their involvements
• The data, resources, and system services will
be available for legitimate use


---

## Diapositiva 14

Seguridad - Security
Escenario General
Portion of Scenario

Description

Possible Values

Response

The system ensures that
confidentiality, integrity, and
availability are maintained.

The system tracks activities within it by
• Recording access or modification
• Recording attempts to access data, resources,
or services
• Notifying appropriate entities (people or
systems) when an apparent attack is occurring


---

## Diapositiva 15

Seguridad - Security
Escenario General
Portion of Scenario

Description

Possible Values

Response measure

Measures of a system’s response
are related to the frequency of
successful attacks, the time and
cost to resist and repair attacks,
and the consequential damage
of those attacks.

One or more of the following:
• How much of a resource is compromised or
ensured
• Accuracy of attack detection
• How much time passed before an attack was
detected
• How many attacks were resisted
• How long it takes to recover from a successful
attack
• How much data is vulnerable to a particular
attack


---

## Diapositiva 16 [VISUAL]

> Imagen: `img/5-seguridad/p-16.png`

Seguridad - Security
Ejemplo de un Escenario concreto

Un empleado descontento en una ubicación remota intenta modificar incorrectamente la tabla de
tasas de pago durante las operaciones normales. Se detecta el acceso no autorizado, el sistema
mantiene un registro de auditoría y los datos correctos se restauran en un día.

**Contenido visual (transcrito de la imagen):**

**Escenario concreto de seguridad:** Source = un empleado descontento en una ubicación remota; Stimulus = intenta modificar indebidamente la tabla de tasas de pago; Artifact = base de datos; Environment = operación normal; Response = se detecta el acceso no autorizado y el sistema mantiene un registro de auditoría; Response Measure = los datos correctos se restauran en un día.


---

## Diapositiva 17 [VISUAL]

> Imagen: `img/5-seguridad/p-17.png`

TÁCTICAS


---

## Diapositiva 18 [VISUAL]

> Imagen: `img/5-seguridad/p-18.png`

Seguridad - Security
Tácticas
Un método para pensar en cómo lograr la Seguridad en un sistema es centrarse en la seguridad física.
Las instalaciones seguras solo permiten un acceso limitado a ellas (p. ej., mediante el uso de vallas y
puntos de control de seguridad), tienen medios para detectar intrusos (p. ej., exigiendo que los
visitantes legítimos lleven insignias), tienen mecanismos de disuasión (p. ej., con guardias armados),
tienen capacidad de reacción (p. ej., cierre automático de puertas) y mecanismos de recuperación (p.
ej., copia de seguridad fuera del sitio). Estos conducen a nuestras cuatro categorías de tácticas:
detectar, resistir, reaccionar y recuperarse.


---

## Diapositiva 19 [VISUAL]

> Imagen: `img/5-seguridad/p-19.png`

Seguridad - Security
Tácticas

**Contenido visual (transcrito de la imagen):**

**Árbol de tácticas de seguridad** (Bass et al.):
- **Detect Attacks:** Detect Intrusion, Detect Service Denial, Verify Message Integrity, Detect Message Delivery Anomalies.
- **Resist Attacks:** Identify Actors, Authenticate Actors, Authorize Actors, Limit Access, Limit Exposure, Encrypt Data, Separate Entities, Validate Input, Change Credential Settings.
- **React to Attacks:** Revoke Access, Restrict Login, Inform Actors.
- **Recover from Attacks:** Audit, Nonrepudiation.


---

## Diapositiva 20

Seguridad - Security
Tácticas - Detectar Ataques
Detectar intrusión. Esta táctica compara el tráfico de red o los patrones de solicitud
de servicios dentro de un sistema con un conjunto de firmas o patrones conocidos
de comportamiento malicioso almacenados en una base de datos. Las firmas se
pueden basar en las características del protocolo, las características de la solicitud,
los tamaños de la carga útil, las aplicaciones, la dirección de origen o destino o el
número de puerto.


---

## Diapositiva 21

Seguridad - Security
Tácticas - Detectar Ataques
Detectar denegación de servicio. Esta táctica compara el patrón o la firma del tráfico
de red que ingresa a un sistema con perfiles históricos de ataques de denegación de
servicio (DoS) conocidos.


---

## Diapositiva 22

Seguridad - Security
Tácticas - Detectar Ataques
Verificar la integridad del mensaje. Esta táctica emplea técnicas como sumas de
verificación o valores hash para verificar la integridad de los mensajes, archivos de
recursos, archivos de implementación y archivos de configuración. Una suma de
verificación es un mecanismo de validación en el que el sistema mantiene por
separado información redundante para archivos y mensajes, y utiliza esta
información redundante para verificar el archivo o mensaje. Un valor hash es una
cadena única generada por una función hash, cuya entrada puede ser archivos o
mensajes. Incluso un ligero cambio en los archivos o mensajes originales da como
resultado un cambio significativo en el valor hash.


---

## Diapositiva 23

Seguridad - Security
Tácticas - Detectar Ataques
Detectar anomalías en la entrega de mensajes. Esta táctica busca detectar posibles
ataques de intermediarios, en los que una parte malintencionada intercepta (y
posiblemente modifica) los mensajes. Si los tiempos de entrega de mensajes son
normalmente estables, al verificar el tiempo que lleva entregar o recibir un mensaje,
es posible detectar un comportamiento de tiempo sospechoso. Del mismo modo, un
número anormal de conexiones y desconexiones puede indicar un ataque de este
tipo.


---

## Diapositiva 24

Seguridad - Security
Tácticas - Resistir Ataques
Identificar actores. La identificación de actores (usuarios o computadoras remotas)
se enfoca en identificar la fuente de cualquier entrada externa al sistema. Los
usuarios generalmente se identifican a través de ID de usuario. Otros sistemas
pueden ser "identificados" a través de códigos de acceso, direcciones IP, protocolos,
puertos o algún otro medio.


---

## Diapositiva 25

Seguridad - Security
Tácticas - Resistir Ataques
Autenticar actores. La autenticación significa garantizar que un actor es realmente
quien o lo que pretende ser. Las contraseñas, las contraseñas de un solo uso, los
certificados digitales, la autenticación de dos factores y la identificación biométrica
proporcionan un medio para la autenticación. Otro ejemplo es CAPTCHA (Prueba de
Turing pública completamente automatizada para diferenciar a las computadoras de
los humanos), un tipo de prueba de desafío-respuesta que se utiliza para determinar
si el usuario es humano. Los sistemas pueden requerir una reautenticación
periódica, como cuando su teléfono inteligente se bloquea automáticamente
después de un período de inactividad.


---

## Diapositiva 26

Seguridad - Security
Tácticas - Resistir Ataques
Autorizar actores. Autorización significa garantizar que un actor autenticado tiene
los derechos para acceder y modificar datos o servicios. Este mecanismo
generalmente se habilita al proporcionar algunos mecanismos de control de acceso
dentro de un sistema. El control de acceso se puede asignar por actor, por clase de
actor o por función.


---

## Diapositiva 27

Seguridad - Security
Tácticas - Resistir Ataques
Acceso limitado. Esta táctica consiste en limitar el acceso a los recursos
informáticos. Limitar el acceso puede significar restringir la cantidad de puntos de
acceso a los recursos o restringir el tipo de tráfico que puede pasar a través de los
puntos de acceso. Ambos tipos de límites minimizan la superficie de ataque de un
sistema. Por ejemplo, una zona desmilitarizada (DMZ) se usa cuando una
organización quiere permitir que los usuarios externos accedan a ciertos servicios
pero no a otros. La DMZ se encuentra entre Internet y una intranet, y está protegida
por un par de firewalls, uno a cada lado. El cortafuegos interno es un único punto de
acceso a la intranet; funciona como un límite para el número de puntos de acceso y
controla el tipo de tráfico permitido a través de la intranet.


---

## Diapositiva 28

Seguridad - Security
Tácticas - Resistir Ataques
Limite la exposición. Esta táctica se enfoca en minimizar los efectos del daño
causado por una acción hostil. Es una defensa pasiva ya que no evita de forma
proactiva que los atacantes hagan daño. La limitación de la exposición generalmente
se realiza al reducir la cantidad de datos o servicios a los que se puede acceder a
través de un único punto de acceso y, por lo tanto, se ven comprometidos en un solo
ataque.


---

## Diapositiva 29

Seguridad - Security
Tácticas - Resistir Ataques
Cifrar datos. La confidencialidad generalmente se logra aplicando alguna forma de
encriptación a los datos y la comunicación. El cifrado brinda protección adicional a
los datos mantenidos de manera persistente más allá de la que está disponible a
partir de la autorización. Los enlaces de comunicación, en comparación, pueden no
tener controles de autorización. En tales casos, el cifrado es la única protección para
pasar datos a través de enlaces de comunicación de acceso público. El cifrado puede
ser simétrico (los lectores y escritores usan la misma clave) o asimétrico (los lectores
y escritores usan claves públicas y privadas emparejadas).


---

## Diapositiva 30

Seguridad - Security
Tácticas - Resistir Ataques
Entidades separadas. La separación de diferentes entidades limita el alcance de un
ataque. La separación dentro del sistema se puede realizar a través de la separación
física en diferentes servidores conectados a diferentes redes, el uso de máquinas
virtuales o un "espacio de aire", es decir, al no tener una conexión electrónica entre
las diferentes partes de un sistema. Finalmente, los datos confidenciales se separan
con frecuencia de los datos no confidenciales para reducir la posibilidad de ataques
por parte de los usuarios que tienen acceso a datos no confidenciales.


---

## Diapositiva 31

Seguridad - Security
Tácticas - Resistir Ataques
Validar entrada. Limpiar y verificar la entrada a medida que la recibe un sistema, o
parte de un sistema, es una importante línea de defensa inicial para resistir los
ataques. Esto a menudo se implementa mediante el uso de un marco de seguridad o
una clase de validación para realizar acciones como el filtrado, la canonicalización y
la desinfección de la entrada. La validación de datos es la principal forma de defensa
contra ataques como la inyección SQL, en la que se inserta código malicioso en
sentencias SQL, y el cross-site scripting (XSS), en el que el código malicioso de un
servidor se ejecuta en un cliente.


---

## Diapositiva 32

Seguridad - Security
Tácticas - Resistir Ataques
Cambiar la configuración de credenciales. Muchos sistemas tienen configuraciones
de seguridad predeterminadas asignadas cuando se entrega el sistema. Obligar al
usuario a cambiar esa configuración evitará que los atacantes obtengan acceso al
sistema a través de configuraciones que pueden estar disponibles públicamente. De
manera similar, muchos sistemas requieren que los usuarios elijan una nueva
contraseña después de un período de tiempo máximo.


---

## Diapositiva 33

Seguridad - Security
Tácticas - Reaccionar a Ataques
Revocar el acceso. Si el sistema o un administrador del sistema cree que se está
produciendo un ataque, el acceso puede verse severamente limitado a recursos
confidenciales, incluso para usuarios y usos normalmente legítimos. Por ejemplo, si
su escritorio se vio comprometido por un virus, su acceso a ciertos recursos puede
estar limitado hasta que elimine el virus de su sistema.


---

## Diapositiva 34

Seguridad - Security
Tácticas - Reaccionar a Ataques
Restringir inicio de sesión. Los intentos fallidos repetitivos de inicio de sesión
pueden indicar un posible ataque. Muchos sistemas limitan el acceso desde una
computadora en particular si hay repetidos intentos fallidos de acceder a una cuenta
desde esa computadora. Por supuesto, los usuarios legítimos pueden cometer
errores al intentar iniciar sesión, por lo que el acceso limitado puede durar solo un
cierto período de tiempo. En algunos casos, los sistemas duplican el período de
tiempo de bloqueo después de cada intento fallido de inicio de sesión.


---

## Diapositiva 35

Seguridad - Security
Tácticas - Reaccionar a Ataques
Informar a los actores. Los ataques en curso pueden requerir la acción de los
operadores, otro personal o sistemas cooperantes. Dicho personal o sistemas, el
conjunto de actores relevantes, deben ser notificados cuando el sistema ha
detectado un ataque.


---

## Diapositiva 36

Seguridad - Security
Tácticas - Recuperarse de Ataques
Auditoría. Auditamos los sistemas, es decir, mantenemos un registro de las acciones
del usuario y del sistema y sus efectos, para ayudar a rastrear las acciones de un
atacante e identificarlo. Podemos analizar las pistas de auditoría para intentar
enjuiciar a los atacantes o crear mejores defensas en el futuro.


---

## Diapositiva 37

Seguridad - Security
Tácticas - Recuperarse de Ataques
No repudio. Esta táctica garantiza que el remitente de un mensaje no pueda negar
posteriormente haber enviado el mensaje y que el destinatario no pueda negar
haber recibido el mensaje. Por ejemplo, no puede negarse a pedir algo por Internet,
y el comerciante no puede negarse a recibir su pedido. Esto podría lograrse con
alguna combinación de firmas digitales y autenticación por parte de terceros
confiables.


---

## Diapositiva 38 [VISUAL]

> Imagen: `img/5-seguridad/p-38.png`

PATRONES


---

## Diapositiva 39

Seguridad - Security
Patrones - Intercepting Validator
Validador interceptor. Este patrón inserta un elemento de software, un envoltorio,
entre el origen y el destino de los mensajes. Este enfoque adquiere mayor
importancia cuando la fuente de los mensajes está fuera del sistema. La
responsabilidad más común de este patrón es implementar la táctica de verificación
de la integridad del mensaje, pero también puede incorporar tácticas como detectar
intrusiones y detectar denegación de servicio (al comparar mensajes con patrones
de intrusión conocidos) o detectar anomalías en la entrega de mensajes.


---

## Diapositiva 40

Seguridad - Security
Patrones – Intercepting Validator
Beneficios
Según el validador específico que cree e implemente, este patrón puede cubrir la
mayor parte de la línea de costa de la categoría de tácticas de "detección de
ataques", todo en un solo paquete.


---

## Diapositiva 41

Seguridad - Security
Patrones – Intercepting Validator
Tradeoffs
Como siempre, la introducción de un intermediario exige un precio de rendimiento.
Los patrones de intrusión cambian y evolucionan con el tiempo, por lo que este
componente debe mantenerse actualizado para que mantenga su eficacia. Esto
impone una obligación de mantenimiento a la organización responsable del sistema.


---

## Diapositiva 42

Seguridad - Security
Patrones - Intrusion Prevention System (IPS)
Sistema de Prevención de Intrusión. Un sistema de prevención de intrusiones (IPS)
es un elemento independiente cuyo objetivo principal es identificar y analizar
cualquier actividad sospechosa. Si la actividad se considera aceptable, se permite.
Por el contrario, si es sospechosa, la actividad se previene y denuncia. Estos sistemas
buscan patrones sospechosos de uso general, no solo mensajes anómalos.


---

## Diapositiva 43 [VISUAL]

> Imagen: `img/5-seguridad/p-43.png`

Seguridad - Security
Patrones - Intrusion Prevention System (IPS)

**Contenido visual (transcrito de la imagen):**

**IDS vs IPS:**
- **IDS (Intrusion Detection System):** Internet → Firewall → Switch → red corporativa (web server, e-mail server). El IDS está **conectado al lado** del switch (fuera de la línea de tráfico, recibe una copia), junto con el management system: **detecta y alerta**, no bloquea.
- **IPS (Intrusion Prevention System):** Internet → Firewall → **IPS en línea** → Switch → red corporativa. Al estar en el camino del tráfico, puede **bloquear** activamente.


---

## Diapositiva 44

Seguridad - Security
Patrones - Intrusion Prevention System (IPS)
Beneficios
Estos sistemas pueden abarcar la mayoría de las tácticas de "detectar ataques" y
"reaccionar a los ataques".


---

## Diapositiva 45

Seguridad - Security
Patrones - Intrusion Prevention System (IPS)
Tradeoffs
• Los patrones de actividad que busca un IPS cambian y evolucionan con el tiempo,
por lo que la base de datos de patrones debe estar constantemente actualizada.
• Los sistemas que emplean un IPS incurren en un costo de rendimiento.
• Los IPS están disponibles como componentes comerciales listos para usar, lo que
hace que no sea necesario desarrollarlos, pero quizás no se adapten del todo a
una aplicación específica.


---

## Diapositiva 46

Seguridad - Security
Patrones - Security Gateway
El Security Gateway es un patrón de arquitectura que introduce un punto
centralizado de control de seguridad entre los consumidores (clientes, usuarios,
sistemas externos) y los servicios internos de la organización.
Objetivos:
• Centralizar políticas de seguridad en un único punto de entrada.
• Reducir superficie de ataque: los clientes nunca acceden directamente a los
servicios.
• Uniformizar controles de autenticación, autorización, validación y auditoría.
• Facilitar cumplimiento de normativas (PCI DSS, HIPAA, GDPR).


---

## Diapositiva 47

Seguridad - Security
Patrones - Security Gateway
Tácticas Implementadas:
Resistir ataques
• Validación de entrada (parámetros, payloads).
• Limitación de la exposición (solo el gateway es accesible desde fuera).
• Encriptación en tránsito (TLS, mTLS).
Detectar ataques
• Monitoreo centralizado (logs, métricas).
• Alertas ante anomalías (ataques de fuerza bruta, DDoS).


---

## Diapositiva 48

Seguridad - Security
Patrones - Security Gateway
Tácticas Implementadas:
Recuperarse de ataques
• Puede aislar tráfico malicioso antes de que llegue a servicios internos.
• Permite failover a instancias de respaldo si un servicio protegido cae.


---

## Diapositiva 49

Seguridad - Security
Patrones - Security Gateway
Ejemplos:
• API Gateway con módulos de seguridad (Kong, Apigee, AWS API Gateway).
• WAF integrado como parte del gateway.
• Reverse Proxy seguro (Nginx/Envoy con políticas de seguridad).


---

## Diapositiva 50

Seguridad - Security
Patrones - Security Gateway
Beneficios
Centralización simplifica gestión de seguridad.
Reduce riesgos al exponer un único punto controlado.
Tradeoffs
Si no está bien diseñado, puede convertirse en un Single Point of Failure.
Puede añadir latencia en validaciones y verificación de tokens.


---

## Diapositiva 51 [VISUAL]

> Imagen: `img/5-seguridad/p-51.png`

EXTRAS


---

## Diapositiva 52 [VISUAL]

> Imagen: `img/5-seguridad/p-52.png`

Seguridad - Security
WAF - Web Application Firewall
Un WAF es un cortafuegos
para aplicaciones web.
Aplica un conjunto de
reglas a una conversación
HTTP. Por lo general, estas
reglas cubren ataques
comunes como el Crosssite Scripting (XSS) y la
inyección SQL.

**Contenido visual (transcrito de la imagen):**

**WAF:** varias fuentes de tráfico HTTP pasan por el Web Application Firewall antes de llegar al servidor destino; el tráfico malicioso (atacante) es bloqueado y el legítimo pasa.


---

## Diapositiva 53 [VISUAL]

> Imagen: `img/5-seguridad/p-53.png`

Seguridad - Security
Encripción Simétrica vs Asimétrica

**Contenido visual (transcrito de la imagen):**

**Encripción simétrica vs asimétrica** (ByteByteGo):
- **Simétrica:** la **misma llave** cifra y descifra. Caso de uso: cifrado/tokenización de datos personales (PII), p. ej. reemplazar número PAN y email por tokens. Pros: más rápida y eficiente, cifrado masivo. Contras: gestión de llaves, agotamiento de llaves.
- **Asimétrica:** se cifra con la **llave pública** y se descifra con la **llave privada**. Caso de uso: **TLS handshake** (TCP handshake → el servidor envía el certificado → intercambio de la llave de sesión). Pros: mayor seguridad, transparencia. Contras: procesamiento lento, riesgo si se pierde la llave privada.
_Nota (no está en la diapositiva):_ en la práctica se combinan: la asimétrica sirve para intercambiar una llave de sesión simétrica.


---

## Diapositiva 54

Seguridad - Security
Zero Trust Architecture (ZTA)
Confianza Cero (ZT) es el término para un conjunto de paradigmas de ciberseguridad
en evolución que trasladan las defensas de los perímetros estáticos basados en la
red para centrarse en los usuarios, los activos y los recursos. Una Arquitectura de
Confianza Cero (ZTA) utiliza principios de confianza cero para planificar la
infraestructura industrial y empresarial y los flujos de trabajo. La confianza cero
supone que no se concede confianza implícita a los activos o cuentas de usuario
basándose únicamente en su ubicación física o en la red (es decir, redes de área local
frente a Internet) o basada en la propiedad de los activos (empresa o propiedad
personal). La autenticación y la autorización tanto del sujeto como del dispositivo)
son funciones discretas que se realizan antes de que se establezca una sesión en un
recurso de la empresa.


---

## Diapositiva 55

Seguridad - Security
Zero Trust Architecture (ZTA)
La Confianza Cero es una respuesta a las tendencias de las redes empresariales, que
incluyen usuarios remotos su propio dispositivo (BYOD) y activos basados en la nube
que no se encuentran dentro de los límites de una red propiedad de la empresa. La
confianza cero se centra en proteger los recursos (activos, servicios, flujos de
trabajo, cuentas de red, etc.), no segmentos de red, ya que la ubicación de la red ya
no se considera el componente principal de la seguridad del recurso.
NIST Special Publicacion 800-207 - Agosto 2020


---

## Diapositiva 56 [VISUAL]

> Imagen: `img/5-seguridad/p-56.png`

Seguridad - Security
Zero Trust Architecture

**Contenido visual (transcrito de la imagen):**

**Zero Trust Architecture (Gartner):** usuarios (user identity) y dispositivos (no gestionados, gestionados, IoT → identity, con revisión de higiene del dispositivo) pasan por un punto de **Decision** que consulta al Identity Provider, Behavior Analytics, Threat Intelligence, Access Policy y Network Analytics; luego un punto de **Enforcement** permite o niega el acceso a cada servidor de aplicación. Nada se confía por defecto: cada acceso se evalúa.


---

## Diapositiva 57 [VISUAL]

> Imagen: `img/5-seguridad/p-57.png`

Seguridad - Security
Modelo de Responsabilidad Compartida

Fuente: AWS – Shared Responsability Model

**Contenido visual (transcrito de la imagen):**

**Modelo de responsabilidad compartida (AWS):**
- **Cliente — seguridad "EN" la nube:** datos del cliente; plataforma, aplicaciones, gestión de identidad y accesos (IAM); configuración del sistema operativo, red y firewall; cifrado del lado cliente e integridad de datos/autenticación; cifrado del lado servidor (file system y/o datos); protección del tráfico de red (cifrado, integridad, identidad).
- **AWS — seguridad "DE" la nube:** software (compute, storage, database, networking); hardware/infraestructura global (regiones, zonas de disponibilidad, edge locations).


---

## Diapositiva 58 [VISUAL]

> Imagen: `img/5-seguridad/p-58.png`

Seguridad - Security
OWASP - The Open Web Application Security Project


---

## Diapositiva 59 [VISUAL]

> Imagen: `img/5-seguridad/p-59.png`

Seguridad - Security
OWASP - The Open Web Application Security Project 2025

**Contenido visual (transcrito de la imagen):**

**OWASP Top 10: cambios de 2021 a 2025:**

| 2025 | Viene de (2021) |
|---|---|
| A01 Broken Access Control | A01 (igual) |
| A02 Security Misconfiguration | A05 (sube) |
| A03 Software Supply Chain Failures | **Nuevo** (amplía A06 Vulnerable and Outdated Components) |
| A04 Cryptographic Failures | A02 (baja) |
| A05 Injection | A03 (baja) |
| A06 Insecure Design | A04 (baja) |
| A07 Authentication Failures | A07 Identification and Authentication Failures |
| A08 Software or Data Integrity Failures | A08 |
| A09 Security Logging & Alerting Failures | A09 Security Logging and Monitoring Failures |
| A10 Mishandling of Exceptional Conditions | **Nuevo** |

SSRF (A10:2021) se integra en Broken Access Control (A01:2025).


---

## Diapositiva 60 [VISUAL]

> Imagen: `img/5-seguridad/p-60.png`

Seguridad - Security
OWASP - Top 10 Risk & Mitigations for LLMs and Gen AI Apps

**Contenido visual (transcrito de la imagen):**

**OWASP Top 10 para LLMs y apps de IA generativa (2025):** LLM01 Prompt Injection; LLM02 Sensitive Information Disclosure; LLM03 Supply Chain; LLM04 Data and Model Poisoning; LLM05 Improper Output Handling; LLM06 Excessive Agency; LLM07 System Prompt Leakage; LLM08 Vector and Embedding Weaknesses; LLM09 Misinformation; LLM10 Unbounded Consumption.


---

## Diapositiva 61 [VISUAL]

> Imagen: `img/5-seguridad/p-61.png`

Seguridad - Security
Security Testing: SAST vs DAST

**Contenido visual (transcrito de la imagen):**

SAST (Static Application Security Testing) y DAST (Dynamic Application Security Testing) son ambos métodos de prueba de vulnerabilidades, pero se usan de forma muy distinta.


---

## Diapositiva 62 [VISUAL]

> Imagen: `img/5-seguridad/p-62.png`

Seguridad - Security
Security Testing: SAST vs DAST

**Contenido visual (transcrito de la imagen):**

**SAST vs DAST (1):**
- SAST = **caja blanca**: el tester tiene acceso al framework, diseño e implementación; prueba de adentro hacia afuera; enfoque del desarrollador. **Requiere código fuente**, no requiere aplicación desplegada; analiza código o binario sin ejecutarlo.
- DAST = **caja negra**: el tester no conoce las tecnologías; prueba de afuera hacia adentro; enfoque del hacker. **Requiere la aplicación corriendo**, no requiere código; analiza ejecutando la aplicación.


---

## Diapositiva 63 [VISUAL]

> Imagen: `img/5-seguridad/p-63.png`

Seguridad - Security
Security Testing: SAST vs DAST

**Contenido visual (transcrito de la imagen):**

**SAST vs DAST (2):**
- SAST encuentra vulnerabilidades **temprano** en el SDLC (en cuanto el código está completo) → **más barato** de corregir (antes de QA).
- DAST las encuentra **hacia el final** del SDLC → **más caro** de corregir (se empujan al siguiente ciclo o requieren release de emergencia).


---

## Diapositiva 64 [VISUAL]

> Imagen: `img/5-seguridad/p-64.png`

Seguridad - Security
Security Testing: SAST vs DAST

**Contenido visual (transcrito de la imagen):**

**SAST vs DAST (3):**
- SAST **no puede** descubrir problemas de tiempo de ejecución ni del entorno (solo analiza código estático); soporta todo tipo de software (web, servicios, clientes pesados).
- DAST **sí** descubre problemas de runtime y del entorno; típicamente solo escanea aplicaciones web y servicios web.


---

## Diapositiva 65 [VISUAL]

> Imagen: `img/5-seguridad/p-65.png`

Seguridad - Security
Security Testing: SAST vs DAST

**Contenido visual (transcrito de la imagen):**

SAST y DAST se complementan: ambos son necesarios para pruebas completas.


---

## Diapositiva 66 [VISUAL]

> Imagen: `img/5-seguridad/p-66.png`

Seguridad - Security
Security Testing

**Contenido visual (transcrito de la imagen):**

**10 tipos de pruebas de seguridad:** 1. Vulnerability Scanning, 2. Security Scanning, 3. Penetration Testing, 4. Risk Assessment, 5. Security Auditing, 6. Ethical Hacking, 7. Posture Assessment, 8. Application Security Testing, 9. Network Security Testing, 10. Social Engineering Testing.


---

## Diapositiva 67

Seguridad - Security
Lecturas Recomendadas
•
•
•
•
•
•
•
•

OWASP Top Ten 2021
CWE/SANS TOP 25 Most Dangerous Software Errors
Fundamental Practices for Secure Software Development, Third Edition
Awesome Penetration Testing
Zero Trust Architecture (NIST Special Publication 2020)
What is a WAF?
SAST vs DAST What they are and when to use them
SAST vs. DAST: What’s the best method for application security testing?


---

## Diapositiva 68 [VISUAL]

> Imagen: `img/5-seguridad/p-68.png`

¿Tienes alguna pregunta?
eduard.correa@javerianacali.edu.co
https://www.linkedin.com/in/3du4rd/
