## 8
**Partes de un escenario de atributo de calidad** (6 partes, Bass et al.):
1. **Source** (fuente) → 2. **Stimulus** (estímulo) → 3. **Artifact** (artefacto), dentro de un 4. **Environment** (entorno) → 5. **Response** (respuesta) → 6. **Response Measure** (medida de la respuesta).

## 9
**Escenario general de Disponibilidad** (ejemplo de valores para cada parte):
- **Source:** interna/externa — personas, hardware, software, infraestructura física, entorno físico.
- **Stimulus:** falla (fault): omisión, caída (crash), tiempo incorrecto (incorrect timing), respuesta incorrecta.
- **Artifact:** procesadores, canales de comunicación, almacenamiento, procesos, artefactos afectados en el entorno del sistema.
- **Environment:** operación normal, arranque (startup), apagado (shutdown), modo de reparación, operación degradada, operación sobrecargada.
- **Response:** evitar que la falla se convierta en fallo (failure); detectar la falla; recuperarse de la falla.
- **Response Measure:** tiempo o intervalo en que el sistema debe estar disponible; porcentaje de disponibilidad; tiempo para detectar la falla.

## 11
Portada del libro *Design Patterns: Elements of Reusable Object-Oriented Software* (Gamma, Helm, Johnson, Vlissides — "Gang of Four").

## 12
**Jerarquía estilo → patrón arquitectónico → patrón de diseño**: un **Architecture style** (ej. Microservices) contiene **Architecture patterns** (ej. CQRS, Event forward), y cada patrón arquitectónico se implementa con **Design patterns** (CQRS → Builder, Template; Event forward → Factory, Builder).

## 13
Diagrama: **Stimulus → [Tactics to Control Response] → Response**. Las tácticas son decisiones de diseño que controlan la respuesta del sistema ante un estímulo de un atributo de calidad.
