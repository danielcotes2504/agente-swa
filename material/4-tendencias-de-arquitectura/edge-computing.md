# edge-computing

Fuente: `resources/4-tendencias-de-arquitectura/edge-computing.pdf` · 18 diapositivas


---

## Diapositiva 1

EDGE
COMPUTING
La ubicación del cómputo como decisión de arquitectura

¿Dónde debería analizar una cámara sus imágenes?
Mahbub y Shubair (2023), §3.4

/

Lea (2020), cap. 8, Edge use cases

01


---

## Diapositiva 2

Qué significa Edge Computing

Procesar cerca de donde
se generan o usan los datos
Cerca del dato

Cerca del usuario

Cámara o servidor de una planta

Nodo de la red de un proveedor

Mahbub y Shubair (2023), §3.4, p. 10

/

Lea (2020), cap. 8, pp. 2–5 del capítulo

02


---

## Diapositiva 3

Origen y principales contribuciones

2009

2012

2014

Cloudlets

Fog computing

MEC

M. Satyanarayanan
P. Bahl, R. Cáceres
y N. Davies

F. Bonomi, R. Milito,
J. Zhu y S. Addepalli (Cisco)

ETSI y su grupo
de estandarización

Cómputo cercano
para móviles

Servicios entre
dispositivos y nube

Aplicaciones en
la red de acceso

Satyanarayanan et al. (2009), pp. 14–16

/

Bonomi et al. (2012), pp. 13–14

ETSI (2014), anuncio del grupo MEC, 30/10/2014

03


---

## Diapositiva 4 [VISUAL]

> Imagen: `img/edge-computing/p-04.png`

Arquitectura: dispositivos, edge y cloud
Dispositivos
Capturan datos y pueden actuar

Nodos edge
Filtran, procesan y responden cerca

Cloud
Integra históricos y análisis global
Lea (2020), cap. 8, fig. 1, p. 2 del capítulo. Imagen original de 2020

/

Mahbub y Shubair (2023), §4

04


---

## Diapositiva 5

Cloud, edge, fog y MEC
Concepto

Qué destaca

Ejemplo

Cloud

Recursos y servicios compartidos

Región de un proveedor

Edge

Proximidad del procesamiento

Servidor de una planta

Fog

Coordinación de nodos distribuidos

Gateways y nodos intermedios

MEC

Cómputo en redes de acceso

Aplicación junto a la red móvil

Cloudlet: pequeño centro de cómputo cercano al usuario
Mahbub y Shubair (2023), §3–4

/

NIST (2018), §2

/

Lea (2020), cap. 8, pp. 3–4 del capítulo

05


---

## Diapositiva 6 [VISUAL]

> Imagen: `img/edge-computing/p-06.png`

CDN y ejecución de código en el edge
Reutilizar contenido
Copia disponible
en caché

Ejecutar lógica
Decisión por
solicitud
Caché y cómputo pueden convivir
Cloudflare, What is a CDN?, imagen original

/

Cloudflare, How Workers works, Compute per request

06


---

## Diapositiva 7

La latencia depende del recorrido completo
Red + espera + ejecución + dependencias
Si la operación…

La ubicación candidata es…

Resuelve con datos disponibles cerca

Próxima al usuario o dispositivo

Consulta repetidamente una base
central

Próxima a esa base de datos

Usa copias locales del estado

Edge, con sincronización explícita

La ubicación de los datos también importa
Mahbub y Shubair (2023), §6.1 y §10

/

Russo Russo et al. (2023), §VI.C

/

Cloudflare, Placement

07


---

## Diapositiva 8

Runtime y compatibilidad
Entorno

Ejemplo de plataforma

Qué verificar

Contenedores

Serverledge / Docker

Imagen, recursos y arranque

Isolates V8

Cloudflare Workers

APIs y dependencias

WebAssembly

FunLess / Wasmtime

Lenguaje, runtime e interfaces

WinterTC / Ecma TC55

Vercel: recomendación documentada

Interoperabilidad entre runtimes

Migrar Edge Runtime a Node.js

Russo Russo et al. (2023), §V

/

Cloudflare, Node.js compatibility

De Palma et al. (2024), pp. 39–40
/

WinterTC, FAQ

/

/

Cloudflare, How Workers works

Vercel, Edge Runtime, consulta 29/09/2026

08


---

## Diapositiva 9

Dónde resulta útil el edge
Necesidad

Aplicación

Procesamiento local

Respuesta rápida

Inspección industrial

Analizar imágenes y emitir alertas

Conexión
intermitente

Transporte y logística

Guardar datos y sincronizar después

Minimizar datos
enviados

Video y monitoreo

Filtrar antes de transmitir

Interacción fluida

Realidad aumentada

Procesar parte de la experiencia

Cada caso requiere validar sus condiciones
Mahbub y Shubair (2023), §8, pp. 37–39

/

Lea (2020), cap. 8, pp. 4–7 del capítulo

09


---

## Diapositiva 10 [VISUAL]

> Imagen: `img/edge-computing/p-10.png`

Implementaciones reales en la web
Canva
Redirecciones, cabeceras
y filtros con Workers

Stack Overflow

Captura y limpieza de cabeceras
para telemetría
Lógica concreta antes del backend

Cloudflare, caso Canva

/

Cloudflare, caso Stack Overflow, casos del proveedor, consulta 29/09/2026

10


---

## Diapositiva 11

Beneficios y trade-offs
Beneficio posible

Costo o condición

Menor latencia

Capacidad local y dependencias remotas

Menos tráfico a cloud

Infraestructura local y mantenimiento

Menor exposición de datos

Más nodos, accesos y secretos que proteger

Continuidad durante
desconexiones

Persistencia y reconciliación del estado

Ejecución distribuida

Observabilidad, versiones y coordinación

Mahbub y Shubair (2023), §3.4 y §§9–10

/

Lea (2020), cap. 8, pp. 4–7

/

Russo Russo et al. (2023), §VI.C

11


---

## Diapositiva 12 [VISUAL]

> Imagen: `img/edge-computing/p-12.png`

Serverledge: ejecución local y delegación
Horizontal
Delegar a otro nodo edge

Vertical
Delegar a la nube

AWS en dos regiones
Cloud con más recursos
Russo Russo et al. (2023), fig. 1, p. 133; método, p. 136. Imagen original

12


---

## Diapositiva 13 [VISUAL]

> Imagen: `img/edge-computing/p-13.png`

Más cerca no siempre termina antes
Tarea ligera
Validar JSON
Favorece la ejecución local

Tarea intensiva
Clasificar imágenes
Favorece cloud con más cómputo

Russo Russo et al. (2023), fig. 7, p. 138; análisis, p. 139. Recortes originales; escalas distintas

13


---

## Diapositiva 14

FunLess: tamaño del artefacto y latencia
Tamaño medio de artefactos (MB)
60.00

47,94
40.00

Binario Wasm
de FunLess

33,64
20,63

20.00

0.00

0,94 MB

0,94
FunLess

OpenFaaS

Fission*

Knative

La latencia depende
de la carga y
del runtime

* Fission: tamaño del contenedor de entorno como cota inferior
De Palma et al. (2024), pp. 40–43. Gráfico propio a partir de las medias publicadas

14


---

## Diapositiva 15

¿Dónde ejecutarías cada operación?

A

Redirección por idioma

B

Cierre contable

C

Inspección industrial

Usuarios globales, sin consulta remota

Escrituras coordinadas en una base central

Debe continuar durante cortes de Internet

Mahbub y Shubair (2023), §6.1 y §10

/

Russo Russo et al. (2023), §VI.C

/

Lea (2020), cap. 8, Edge use cases. Casos hipotéticos

15


---

## Diapositiva 16

De la teoría a la demostración

La ubicación se elige
con requisitos y mediciones
Latencia completa

Datos y consistencia

Capacidad disponible

Operación y seguridad

Mahbub y Shubair (2023), §10

/

Russo Russo et al. (2023), §VI.C

/

De Palma et al. (2024), resultados, pp. 41–43

16


---

## Diapositiva 17

Misma lógica, menor latencia observada
Entre 27,39 % y 38,35 % menos tiempo en la mediana
Workers frente a Render, en las tres ejecuciones de esta PoC
Edge

Regional

149,10

Ejecución 1

241,85
147,95

Ejecución 2

203,75
140,95

Ejecución 3

218,05
0.00

50.00

100.00

150.00

200.00

250.00

300.00

Mediana (p50), milisegundos

180 solicitudes principales · 90 pares equivalentes · 0 errores observados
Popayán · cable · sin VPN · 30 muestras por servicio y ejecución.
Mediciones propias, 30/09/2026; activación y calentamiento excluidos.

17


---

## Diapositiva 18

Acercar el cómputo ayuda;
las dependencias condicionan
DATOS DISPONIBLES
EN EL EDGE

DATOS Y ESCRITURAS
CENTRALES

CARGA
INTENSIVA

Escenario medido

Implicación teórica · no medida

Implicación teórica · no medida

Resolver sin viajes
a un backend

Evaluar ejecución
cerca de la base

Evaluar capacidad
y runtime

Menor latencia observada
en Workers

Viajes remotos
y consistencia

Más cerca no siempre
termina antes

Distribuir ejecución exige observabilidad, versiones y seguridad.

La ubicación se elige con requisitos y mediciones.
Una conexión y dos despliegues no representan todos los escenarios.
Mediciones propias (30/09/2026) / Mahbub y Shubair (2023), §10 / Serverledge, §VI.C / FunLess, pp. 41–43

18
