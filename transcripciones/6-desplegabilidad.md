## 12
**Escenario concreto de desplegabilidad:** Source = marketplace de componentes; Stimulus = sale una nueva versión del servicio de autenticación/autorización y el product owner decide incorporarla; Artifact = servicio de autenticación/autorización; Environment = producción; Response = el nuevo servicio se prueba internamente y se despliega en los servidores de producción; Response Measure = en máximo 40 horas y no más de 120 horas-persona de esfuerzo; sin defectos introducidos; sin violar ningún SLA.

## 14
**Árbol de tácticas de desplegabilidad** (Bass et al.):
- **Manage Deployment Pipeline:** Scale Rollouts, Script Deployment Commands, Rollback.
- **Manage Deployed System:** Manage Service Interactions, Package Dependencies, Toggle Features.

## 21
**Feature toggles (Martin Fowler):** en el código se ponen **toggle points** que cambian el comportamiento para la nueva funcionalidad; varios toggle points de la misma funcionalidad consultan un único **toggle router** que determina su estado; el router puede considerar un **toggle context** (p. ej. qué usuario hace la solicitud) para decidir; y el router se controla mediante la **toggle configuration** de cada entorno.

## 22
**Categorías de feature toggles** según longevidad (días → años) y dinamismo (cambia con un despliegue → con reconfiguración en runtime → con cada solicitud):
- **Release Toggles:** vida corta (días–semanas), cambian con un despliegue.
- **Experiment Toggles:** semanas–meses, cambian con cada solicitud (A/B).
- **Ops Toggles:** meses–años, cambian con reconfiguración en runtime.
- **Permission Toggles:** larga vida (años), cambian con cada solicitud (según el usuario).

## 33
**Blue/green:** un load balancer dirige el tráfico al entorno **Blue** (Service 1, 2, 3 + base de datos); existe un entorno **Green** idéntico con la nueva versión. Para desplegar se cambia el balanceador de Blue a Green de una sola vez (y se puede volver atrás).

## 35
**Rolling Upgrade (flujo de Asgard, Netflix):** Update Auto Scaling Group (ASG) → Sort Instances → Confirm Upgrade Spec → [ciclo por instancia: Remove and de-register old instance from ELB → Terminate old instance → Wait for ASG to start new instance → Register new instance with ELB] → repetir hasta reemplazar todas → fin.

## 36
Comparación visual: **Blue/green** = dos grupos completos de instancias (azul y verde) y el load balancer apunta a uno de ellos; **Rolling upgrade** = un solo grupo de instancias detrás del load balancer que se reemplazan una a una.

## 45
**Canary testing:** el load balancer envía a **la mayoría de usuarios** a la versión antigua (Service 1–3 + BD) y a **algunos usuarios** a la nueva versión; si la nueva se comporta bien, se aumenta gradualmente su tráfico.

## 49
**4 pasos para montar una prueba A/B (NN/g):** 1. Partir de una hipótesis ("___ aumentará la tasa de conversión de este CTA, llevando a ___"); 2. Definir los cambios (variante A vs B, p. ej. botón "Learn more" vs "Explore Our Courses"); 3. Elegir métricas de resultado (p. ej. click rate); 4. Determinar la duración de la prueba.

## 50
Ejemplo A/B en el sitio de Nielsen Norman Group: diseño original del botón "All Courses" (rojo) vs variante de prueba (botón con otro estilo), comparando su desempeño.
