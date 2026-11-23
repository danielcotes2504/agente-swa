# policy-as-code

Fuente: `resources/4-tendencias-de-arquitectura/policy-as-code.pdf` · 18 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/policy-as-code/p-01.png`

POLICY AS CODE

Reglas convertidas en
decisiones
automáticas
Una práctica para aplicar políticas en
aplicaciones, APIs, datos, plataformas e
infraestructura

Diego Alejandro Paz Gómez
Presentación académica


---

## Diapositiva 2

Policy as Code en un ejemplo

02

Una regla escrita en lenguaje cotidiano se convierte en una condición evaluable

Regla de la empresa

“Una compra superior a
$10 millones necesita
aprobación de un
gerente”

Policy as Code

Policy as Code

Regla evaluable

Decisión automática
Gerente + $15 millones

PERMITI
R

Analista + $15 millones

BLOQUEA
R

permitir si:
rol = gerente
y monto > 10 millones

expresa una regla en un formato que un motor puede evaluar y convertir en una
decisión.


---

## Diapositiva 3

Quién participa en la decisión

03

La regla, el motor y el sistema cumplen funciones diferentes

Responsable de la política

Política

Motor de evaluación

Sistema que aplica

Define la regla y sus excepciones

Condición escrita en un formato
evaluable

Compara la entrada con la política

Permite, advierte o bloquea

Ejemplos del sistema que aplica la decisión
API

Kubernetes

Pipeline

Aplicación

Autoriza una operación

Acepta o rechaza un recurso

Detiene un despliegue

Aprueba una compra

El motor decide. El sistema ejecuta la decisión.
Policy as Code


---

## Diapositiva 4

Cómo apareció Policy as Code

04

La práctica evolucionó a medida que aumentó la automatización

Evolución de la práctica

Políticas en documentos

Sistemas como código

Políticas evaluables

Una persona interpreta y revisa cada caso

Configuración, infraestructura y despliegues
se automatizan

Los controles deben responder al ritmo de la
automatización

Policy as Code no tiene un único creador. Reúne ideas de configuración como código, IaC, DevOps, seguridad
y autorización.

OPA dentro de esta historia

2016

2018

2021

Comienza OPA

Entra a CNCF

Proyecto graduado

Creadores vinculados a OPA: Tim Hinrichs, Teemu Koponen y Torin Sandall

Policy as Code


---

## Diapositiva 5

05

OPA
Open Policy Agent

Entrada

OPA

Plan de Terraform, solicitud de
API o recurso de Kubernetes

Evalúa reglas escritas en Rego

Una herramienta para Policy as Code

OPA recibe información, evalúa reglas y
devuelve una decisión. Es un motor general,
pero no es la única alternativa. El sistema
que lo llama aplica el resultado.

ALLOW

WARNING

DENY

Permitir

Advertir

Bloquear

La PoC usa OPA. Otras herramientas cubren necesidades similares o más
específicas.


---

## Diapositiva 6

Cómo funciona

06

La decisión se calcula en cinco pasos

1 Entrada

2 Reglas

3 Evaluación

4 Resultado

5 Aplicación

Identidad, configuración o
plan en JSON

Políticas y datos de apoyo

OPA compara la entrada
con las reglas

Permitir, advertir, bloquear
o devolver JSON

El pipeline, API o
controlador actúa

Ejemplo

“Solo un gerente puede aprobar una compra superior al límite”
La aplicación envía el usuario, su rol y el valor de la compra. El motor responde si la operación está permitida.

Policy as Code


---

## Diapositiva 7

Conceptos básicos

07

Solo los términos necesarios para entender la prueba

Política

Rego

Regla que define qué puede o no puede hacer el sistema.

Lenguaje en el que se escriben las reglas de OPA.

Motor de decisión (PDP)

Punto de aplicación (PEP)

Componente que analiza la entrada y responde.

Componente que permite o bloquea según la respuesta.

Policy Gate

Shift left

Control automático dentro del pipeline.

Revisar seguridad antes del despliegue.

Policy as Code


---

## Diapositiva 8

Dónde se puede usar

08

Ejemplos concretos dentro y fuera de la infraestructura

Infraestructura
Impedir SSH público o exigir discos cifrados

Kubernetes
Aceptar solo imágenes firmadas y recursos
seguros

APIs y aplicaciones
Decidir quién puede ejecutar cada operación

Policy as Code
Reglas evaluables y decisiones
automáticas

CI/CD
Promover solo artefactos aprobados y verificados

Policy as Code

Datos
Restringir datos sensibles por región o función

Reglas de negocio
Aplicar límites, horarios y niveles de aprobación


---

## Diapositiva 9

Motores y servicios de evaluación

09

Cada opción cubre un entorno o tipo de decisión diferente

Categoría

Motores o servicios

Dónde se usan

Característica

Propósito general

OPA + Rego

APIs, aplicaciones, CI/CD, datos e IaC

Decisiones portables con entrada
estructurada

Ecosistema HashiCorp

Sentinel

Terraform, Vault, Nomad y Consul

Integración directa con productos HashiCorp

Kubernetes

Kyverno y Gatekeeper

Admisión, auditoría e imágenes de contenedor

Kyverno usa YAML/CEL. Gatekeeper usa OPA

Autorización de aplicaciones

Cedar y AWS Verified Permissions

Permisos de usuarios, recursos y acciones

Especializados en allow o deny

Gobierno de nube

Azure Policy, AWS Config y Google
Organization Policy

Recursos y cumplimiento en cada proveedor

Servicios administrados y específicos de
plataforma

Selección para la PoC

Policy as Code

Se eligió OPA por su alcance general y porque evalúa directamente el JSON producido por Terraform.


---

## Diapositiva 10

Ventajas y desventajas

10

Cada beneficio necesita una práctica de control

Ventajas

Desventajas

✓

Decisiones consistentes

!

Curva de aprendizaje de Rego

✓

Cambios controlados y trazables

!

Falsos positivos y exceso de alertas

✓

Respuesta antes del despliegue

!

Dependencia del formato de entrada

✓

Evidencia para auditoría

!

Excepciones que pueden durar demasiado

✓

Autoservicio con límites claros

!

Mantenimiento continuo de las reglas

La gobernanza define severidades, pruebas, responsables y excepciones con fecha de vencimiento.
Policy as Code


---

## Diapositiva 11

Ejemplos de uso de OPA

11

Casos públicos de una herramienta concreta dentro de Policy as Code

Netflix y Pinterest

CNCF los identifica como usuarios de OPA en producción.

T-Mobile

Políticas aplicadas en distintas partes de su plataforma.

Intuit

Reglas declarativas para seguridad de clusters y auditoría.

Verizon Media

Validación de objetos de Kubernetes con menos lógica central.

Apple

OPA como parte de infraestructura de autorización en la nube.

Estos casos muestran la adopción de OPA. No representan todas las implementaciones posibles de Policy as Code.

Policy as Code


---

## Diapositiva 12

PRUEBA DE CONCEPTO

12

Descripción y objetivos
1. Descripción de la prueba

Se crea un plan de infraestructura con
Terraform. Para esta PoC se eligió OPA,
que evalúa tres reglas de seguridad antes
de permitir que el flujo continúe.

La prueba ejecuta plan y evaluación. No crea
recursos en AWS.

PoC = prueba de concepto

2. Objetivos de la prueba
1

Detectar configuraciones inseguras antes del
despliegue.

2

Diferenciar errores que bloquean de advertencias.

3

Dejar evidencia automática en GitHub Actions.


---

## Diapositiva 13

3. Pasos implementados

13

Del cambio propuesto a la decisión automática

1

2

3

4

5

Definir infraestructura

Crear el plan

Convertir a JSON

Evaluar reglas

Aplicar el control

VPC, subnet, security group,
EC2 y EBS

Terraform produce tfplan

Terraform genera tfplan.json

OPA ejecuta las políticas
Rego

El pipeline bloquea si existe
DENY

El control usa el mismo plan que Terraform preparó. Así evita revisar una versión distinta del cambio.

Policy as Code


---

## Diapositiva 14

4. Tecnologías usadas

14

Lenguajes, formatos y herramientas de la PoC

Terraform

HCL

AWS

Servicios cloud

Define la infraestructura y genera el plan

VPC, subnet, security group, EC2 y EBS

Rego

GitHub Actions

Lenguaje

Expresa las tres reglas de seguridad

Motor elegido

Evalúa las decisiones de política en esta PoC

YAML

Ejecuta el flujo y aplica el Policy Gate

OPA

JSON

Formato

Transporta el plan hacia OPA

Arquitectura de la prueba

Terraform

tfplan.json

OPA + Rego

Policy Gate

GitHub Actions

Infraestructura

Entrada

Evaluación

Control

Evidencia

Policy as Code


---

## Diapositiva 15

Políticas evaluadas

15

Dos reglas críticas bloquean y una regla de calidad advierte

ID

Condición evaluada

Severidad

Decisión

SEC-INF-001

SSH 22 abierto a 0.0.0.0/0

Alta

DENY

SEC-INF-002

Disco EBS con encrypted = false

Alta

DENY

SEC-INF-003

Nombre de EC2 sin prefijo Demo-

Media

WARNING

DENY detiene el workflow. WARNING queda visible para que el equipo lo corrija, pero no causa el fallo por sí
solo.

Policy as Code


---

## Diapositiva 16

5. Resultados

16

El Policy Gate detectó los incumplimientos antes de crear recursos

2

1

1

0

DENY

WARNING

EXIT CODE

RECURSOS AWS

El fallo del workflow confirma que el control funcionó como estaba diseñado.

Policy as Code

Primera ejecución

Después de corregir

Configuración insegura
2 DENY + 1 WARNING
Salida 1

Cero DENY
Salida 0 esperada


---

## Diapositiva 17

Uso en una organización

17

Responsabilidades claras y promoción controlada entre ambientes

Equipos de producto

Equipo de plataforma

Seguridad y riesgo

Usan módulos y corrigen hallazgos

Administra Terraform, módulos y
pipelines

Define controles y aprueba excepciones

Promoción entre ambientes

DEV

QA

PREPROD

PROD

Estado y rol OIDC propios

Estado y rol OIDC propios

Estado y rol OIDC propios

Estado y rol OIDC propios

Controles transversales: estados separados, credenciales temporales, revisión por pares y excepciones con vencimiento.

Policy as Code


---

## Diapositiva 18

6. Conclusiones
1

Policy as Code convierte reglas repetibles en decisiones que se pueden
comprobar.

2

Los motores cambian según el entorno. OPA destaca por su alcance general y
portabilidad.

3

Policy as Code también se aplica a APIs, aplicaciones, Kubernetes, datos y
reglas de negocio.

4

La PoC con OPA detectó 2 DENY y 1 WARNING antes de crear recursos en AWS.

Gracias

18

Entrega del código
Repositorio de la
asignatura
Rama: policy-as-code

No publicar

Credenciales
.tfstate
tfplan o tfplan.json
