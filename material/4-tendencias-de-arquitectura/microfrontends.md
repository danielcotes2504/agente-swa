# microfrontends

Fuente: `resources/4-tendencias-de-arquitectura/microfrontends.pdf` · 20 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/microfrontends/p-01.png`

A R Q U I T E C T U R A D E S O F T WA R E

NeuroMFE Lab

Micro Frontends + Brain Computer Interface
Una prueba de concepto para explorar arquitectura frontend distribuida sobre un
caso de uso de señales EEG sintéticas.


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/microfrontends/p-02.png`

C O N T E X TO

El frontend también puede
convertirse en un monolito

Más funciones




Más código




Más equipos




Mayor complejidad

Cuando una aplicación crece, dividir componentes ya no siempre es suficiente.


---

## Diapositiva 3 [VISUAL]

> Imagen: `img/microfrontends/p-03.png`

ARQUITECTURA

Una experiencia.
Múltiples aplicaciones.
Micro Frontends es un enfoque arquitectónico que divide una aplicación en unidades
funcionales independientes que pueden desarrollarse, evolucionar y desplegarse
con mayor autonomía.

A P L I C AC I Ó N U N I F I C A DA ( U S UA R I O )

SHELL (HOST)
MFE A

MFE B

 No son simplemente componentes React separados.

MFE C


---

## Diapositiva 4 [VISUAL]

> Imagen: `img/microfrontends/p-04.png`

PA R A D I G M A S

Monolito vs Micro Frontends
Frontend Monolítico

Micro Frontends
SHELL

Frontend (A + B + C)

MFE A

MFE B

 Un proyecto principal

 Aplicaciones independientes

 Alto acoplamiento potencial

 Límites funcionales definidos

 Un único ciclo de despliegue

 Despliegues separados

MFE C


---

## Diapositiva 5 [VISUAL]

> Imagen: `img/microfrontends/p-05.png`

ESTRUCTURA

Anatomía del Sistema




Shell / Host

Remotes

Orquesta la experiencia final, gestiona el
enrutamiento principal, layouts globales y captura
de errores.

Micro Frontends que implementan capacidades
independientes o dominios funcionales
específicos.





Shared Dependencies

Contracts

Librerías comunes (React, DOM) compartidas en
tiempo de ejecución para evitar descargas
duplicadas.

Definición estricta (tipados, props, eventos) de
cómo se comunican y exponen los módulos entre sí.


---

## Diapositiva 6 [VISUAL]

> Imagen: `img/microfrontends/p-06.png`

R U N T I M E I N T E G R AT I O N

Integración
Dinámica

SHELL (HOST)

RUNTIME FETCH

El Shell no necesita contener el código
fuente de los remotes en build-time. Los
resuelve y descarga en tiempo de ejecución.
REMOTE A

@module-federation/vite

REMOTE B

REMOTE C


---

## Diapositiva 7 [VISUAL]

> Imagen: `img/microfrontends/p-07.png`

D E S AC O P L A M I E N TO

Comunicación por Eventos
Compartir información sin crear dependencia directa entre módulos.
BODY MFE (Publisher)

EVENT BUS







BRAIN MFE

SIGNAL MFE

DECODER MFE

MOTOR_TASK_SELECTED

EEG_WINDOW_READY


---

## Diapositiva 8 [VISUAL]

> Imagen: `img/microfrontends/p-08.png`

C R I T E R I O A R Q U I T E C TÓ N I C O

Beneficios y Trade-offs
+

Lo que ganamos



Lo que cuesta

Autonomía de equipos

Mayor configuración

Despliegue independiente

Gestión de contratos estricta

Aislamiento de fallos

Complejidad de integración

Separación de responsabilidades

Gobernanza global

Micro Frontends no elimina la complejidad. La redistribuye.


---

## Diapositiva 9 [VISUAL]

> Imagen: `img/microfrontends/p-09.png`

H I S TO R I A · M I C R O F R O N T E N D S

De la composición web a una arquitectura
con nombre propio
Micro Frontends no nació como una invención aislada. Es la convergencia de prácticas previas de composición web,
diseño por dominios, sistemas autocontenidos, microservicios y autonomía de equipos.
ANTES DE 2015

2015

JUN. 2016

NOV. 2016

2019

2020–2021

ERA WEBPACK 5+

Antecedentes

single-spa

Zalando Tailor

ThoughtWorks

Cam Jackson

Consolidación

Composición web,
DDD, contextos
delimitados y
Sistemas
Autocontenidos.

Joel Denning inicia
una propuesta para
cargar múltiples
aplicaciones
frontend en una
misma página.

Andrey Kuzmin y
Vignesh
Shanmugam
publican
composición por
streaming para
“microservicios
frontend”.

Technology Radar
introduce
públicamente el
término micro
frontends.

Publica la definición
moderna más
citada y una
taxonomía práctica
de integración.

Michael Geers y
Luca Mezzalira
sistematizan
patrones,
migración,
gobierno y
organización.

Module
Federation

Idea clave: no existe un único “inventor”; hubo antecedentes, formalización y posteriormente herramientas que facilitaron su
adopción.

Zackary Jackson
impulsa el
intercambio de
módulos entre
builds
independientes en
tiempo de
ejecución.

Fuente base: investigación histórica adjunta


---

## Diapositiva 10 [VISUAL]

> Imagen: `img/microfrontends/p-10.png`

AC TO R E S · M I C R O F R O N T E N D S

¿Quiénes construyeron la historia?
NOMBRE Y FORMALIZACIÓN

DEFINICIÓN CANÓNICA

PRECURSORES OPERATIVOS

ThoughtWorks

Cam Jackson

Joel Denning · Zalando

Sus equipos y comunidad de
arquitectura introdujeron públicamente
el término micro frontends en 2016 y lo
asociaron con propiedad de extremo a
extremo por equipos autónomos.

En 2019 articuló la definición moderna
más difundida y describió técnicas de
integración, comunicación, despliegue y
composición.

single-spa mostró orquestación de
múltiples aplicaciones; Tailor mostró
composición por fragmentos y
streaming antes de que el término se
consolidara.

ANTECEDENTE ARQUITECTÓNICO

SISTEMATIZACIÓN

HERRAMIENTAS HABILITADORAS

Comunidad INNOQ

Geers · Mezzalira

Zackary Jackson

Los Sistemas Autocontenidos
reforzaron la idea de unidades verticales
autónomas que poseen interfaz, lógica y
datos.

Consolidaron patrones, límites de
dominio, migración, automatización y
gobierno para entornos de múltiples
equipos.

Creador de Module Federation, una
tecnología que redujo la fricción para
compartir y cargar módulos entre builds
independientes.

Atribución correcta: ThoughtWorks nombró y formalizó inicialmente el enfoque; múltiples comunidades ya venían construyendo sus ideas y
herramientas.


---

## Diapositiva 11 [VISUAL]

> Imagen: `img/microfrontends/p-11.png`

CAMBIO DE DOMINIO

Brain Computer Interface
¿Cómo convertir actividad cerebral en una orden
digital?


---

## Diapositiva 12 [VISUAL]

> Imagen: `img/microfrontends/p-12.png`

C O N C E P TO

Brain → Signal → Computer
Interpretación de patrones para interactuar con sistemas externos.



Cerebro


EEG







DSP


Clasificación

N OTA : N O S I G N I F I C A " L E E R P E N S A M I E N TO S " .



Comando


---

## Diapositiva 13 [VISUAL]

> Imagen: `img/microfrontends/p-13.png`

F U N DA M E N TO S

EEG y Motor Imagery
Imaginar un movimiento produce variaciones
(ERD/ERS) en ritmos sensoriomotores.

C3

Cz

C4

Banda Mu

Banda Beta

≈ 8–13 Hz

≈ 13–30 Hz

Mano derecha → Supresión predominante en C3
Mano izquierda → Supresión predominante en C4
Pies → Supresión predominante en Cz


---

## Diapositiva 14 [VISUAL]

> Imagen: `img/microfrontends/p-14.png`

P R O C E S A M I E N TO

Del EEG Sintético al Comando
RAW EEG



Remoción DC



Filtro 8-30 Hz



FFT



Mu / Beta



Clasificador



COMANDO

El clasificador utilizado en la prueba es heurístico
heurístico, no un modelo de Machine Learning. Demuestra el pipeline
completo.


---

## Diapositiva 15 [VISUAL]

> Imagen: `img/microfrontends/p-15.png`

H I S TO R I A · B R A I N C O M P U T E R I N T E R FAC E

Más de un siglo: de medir el cerebro a
controlar sistemas
La historia de BCI es mucho más larga que la de Micro Frontends: comienza con la electrofisiología, pasa por el EEG
humano y se convierte en un campo formal de comunicación cerebro-computador en la década de 1970.
1875

1920s / 1929

1969

1973

1988–1990s

1998–2012

2021–HOY

Richard Caton

Hans Berger

Eberhard Fetz

Jacques J. Vidal

BCI no invasiva

Control invasivo

Reporta corrientes
eléctricas
registradas en
cerebros de
animales.

Registra actividad
eléctrica cerebral
humana y publica el
primer EEG humano.

Demuestra control
aprendido de la
actividad de
neuronas corticales
registradas.

Formaliza “braincomputer interface”
como programa de
comunicación
directa cerebrocomputador.

P300, ritmos
sensoriomotores y
motor imagery se
convierten en
paradigmas
operativos.

Implantes humanos,
control de cursor,
decodificación
neuronal y brazos
robóticos.

Comunicación
avanzada
Escritura, habla,
avatares y nuevas
estrategias
implantables y
endovasculares
siguen en
investigación.

La BCI moderna no proviene de una sola invención: es una cadena de descubrimientos científicos, paradigmas experimentales y traducción clínica.


---

## Diapositiva 16 [VISUAL]

> Imagen: `img/microfrontends/p-16.png`

AC TO R E S · B R A I N C O M P U T E R I N T E R FAC E

Pioneros que marcaron cada etapa
FORMALIZACIÓN DEL CAMPO

FUNDAMENTO ELÉCTRICO

EEG HUMANO

CONTROL NEURONAL

Richard Caton

Hans Berger

Eberhard Fetz

En 1875 aportó evidencia
temprana de actividad eléctrica
cerebral medible.

Registró y publicó el EEG
humano, base de gran parte de
la BCI no invasiva.

Demostró que la actividad
neuronal registrada podía
ponerse bajo control aprendido
mediante retroalimentación.

En 1973 dio forma explícita al
programa de comunicación
directa entre cerebro y
computador.

COMUNICACIÓN NO INVASIVA

MOTOR IMAGERY

BCI INTRACORTICAL

FRONTERA CONTEMPORÁNEA

Farwell · Donchin

Wolpaw ·
Pfurtscheller ·
Birbaumer

Kennedy · Nicolelis ·
BrainGate

Oxley · Willett ·
Chang y otros

Impulsaron implantes crónicos,
decodificación poblacional y
control humano de cursores y
dispositivos robóticos.

Avanzan BCI endovascular,
escritura y habla decodificada.
Las compañías actuales
participan en traducción e
ingeniería, no originaron el
campo.

Su sistema P300 de 1988 se
convirtió en un hito para
seleccionar caracteres usando
respuestas cerebrales.

Sus laboratorios establecieron
paradigmas clave de control
EEG, ritmos sensoriomotores y
comunicación.

Jacques J. Vidal

Atribución más defendible: Vidal formalizó BCI como campo; Caton, Berger y Fetz construyeron fundamentos esenciales y múltiples
laboratorios desarrollaron sus paradigmas operativos.


---

## Diapositiva 17 [VISUAL]

> Imagen: `img/microfrontends/p-17.png`

ARQUITECTURA

MICRO FRONTENDS




CASO DE USO BCI
DOMINIO


---

## Diapositiva 18 [VISUAL]

> Imagen: `img/microfrontends/p-18.png`

I M P L E M E N TAC I Ó N

Arquitectura de la PoC
SHELL
:3000
Module Federation

BODY MFE

BRAIN MFE

SIGNAL MFE

DECODER MFE

:3001

:3002

:3003

:3004

Interacción

Visualización

EEG sintético

Procesamiento

EVENT BUS CUSTOM EVENT


---

## Diapositiva 19 [VISUAL]

> Imagen: `img/microfrontends/p-19.png`

E N AC C I Ó N

Validación de la Prueba
01

02

Modo Explorar

Modo BCI Ciego

Mano derecha → Cerebro → EEG → Clasificación

Clase secreta → EEG → Decoder → Ground Truth

03

04

Architecture Mode

Tolerancia a Fallos

Límites visuales → Puertos → Event Monitor

Fallo en un remote ≠ Caída total de la aplicación.


---

## Diapositiva 20 [VISUAL]

> Imagen: `img/microfrontends/p-20.png`

R E S U LTA D O S

Conclusiones
Validamos


Integración real MFE



Comunicación por eventos



Ejecución independiente



Procesamiento EEG

Encontramos
Micro Frontends mejora
radicalmente la autonomía de los
equipos, pero aumenta
significativamente la complejidad de
integración, despliegue y operación.

Limitaciones


EEG 100% sintético



Clasificador heurístico



Sin hardware real



PoC educativa

Una aplicación puede verse como una sola experiencia y, al mismo
tiempo, estar construida por sistemas frontend independientes.
