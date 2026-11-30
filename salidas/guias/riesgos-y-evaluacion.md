# Guía de estudio: análisis de riesgos y evaluación de arquitectura

Fuentes: `material/3-tecnicas-de-arquitectura/5-analisis-de-riesgos.md` y `6-evaluacion-de-arquitectura.md`. Las dos se complementan: **evaluar** es comprobar si la arquitectura sirve para los objetivos de negocio, y el **riesgo** es el lenguaje con el que se expresa el resultado.

---

## Parte A. Análisis de riesgos (`5-analisis-de-riesgos`)

### Definiciones (diap. 5-7)
- **Riesgo (ISO 31000:2018):** efecto de la incertidumbre sobre los objetivos. Puede ser negativo (amenaza) o positivo (oportunidad).
- **Riesgo de arquitectura:** posibilidad de que una decisión estructural, o la falta de ella, impida cumplir un atributo de calidad o un objetivo de negocio.
- **Exposición ≈ probabilidad × impacto.** El **apetito** de riesgo lo define el **negocio**, no el arquitecto.
- **Riesgo, problema y deuda técnica:**

| | Riesgo | Problema (issue) | Deuda técnica |
|---|---|---|---|
| Naturaleza | Incierto y futuro | Cierto y presente (P = 1) | Decisión que acumula intereses |
| Se… | evita, mitiga, transfiere o acepta | resuelve (no se "mitiga") | paga; genera riesgos |
| Ejemplo | "La BD podría saturarse en diciembre" | "La BD se satura los días 15 y 30" | "Cinco servicios comparten el esquema" |

- **Vocabulario ATAM:** riesgo · **no-riesgo** (decisión buena con su supuesto explícito) · **punto de sensibilidad** (parámetro que mueve un atributo) · **punto de trade-off** (mueve 2 o más atributos en sentidos opuestos) · **tema de riesgo** (agrupación ligada al negocio).

### De dónde vienen los riesgos (diap. 8)
Atributos de calidad · tecnología no probada · datos (Ley 1581 de 2012) · organización (Conway, bus factor, carga cognitiva) · dependencias y terceros (SBOM) · IA y agentes.

### Ciclo de gestión y tratamiento (diap. 9)
**Identificar → Analizar → Evaluar y priorizar → Tratar → Monitorear y revisar**, en ciclo continuo.

| Estrategia | Qué hace | Ejemplo |
|---|---|---|
| **Evitar** | Cambia el diseño para eliminar la causa | Quitar el punto único de falla |
| **Mitigar** | Reduce la probabilidad o el impacto | Réplicas, colas, circuit breakers |
| **Transferir** | Traslada la consecuencia financiera | SLA, seguros, servicio gestionado (la responsabilidad **no** se transfiere) |
| **Aceptar** | Lo asume de forma consciente | Se documenta en un **ADR** con dueño y disparador de revisión |

### Matriz de riesgos (diap. 11-12)

| Impacto \ Probabilidad | Baja (1) | Media (2) | Alta (3) |
|---|---|---|---|
| **Bajo (1)** | 1 | 2 | 3 |
| **Medio (2)** | 2 | 4 | 6 |
| **Alto (3)** | 3 | 6 | 9 |

**1-2 bajo (verde) · 3-4 medio (amarillo) · 6-9 alto (rojo).** El 5, el 7 y el 8 no existen.
Ejemplo del curso: una BD central tiene impacto alto, pero está en un clúster de alta disponibilidad (probabilidad baja), así que 3 × 1 = **3, riesgo medio**.

### Evaluación de riesgos (diap. 13-17)
- Es un informe resumen: criterios (escalabilidad, disponibilidad, desempeño, seguridad, integridad de datos) frente a áreas de dominio.
- En el ejemplo, el criterio con más riesgo es **integridad de datos (17)** y el que menos tiene es disponibilidad (10). El dominio con más riesgo es **customer registration (24)** y el que menos, order fulfillment (8).
- **Filtrar** (por ejemplo, mostrar solo los riesgos altos) mejora la relación señal-ruido.
- **Registro vivo (diap. 18):** ID · riesgo · dimensión · P×I · tendencia · dueño · mitigación (ADR) · verificación. Se versiona junto al código (`docs/risks/`).

### Lluvia de riesgos / risk storming (diap. 19-30)
- Es colaborativa porque **ningún arquitecto ve todo el sistema**.
- Usa un **diagrama de arquitectura actualizado**: integral para evaluaciones holísticas y contextual para un área concreta.
- Tiene 3 actividades:
  1. **Identificación**: siempre **individual**. Se envía la invitación 1-2 días antes y cada persona prepara post-its de colores con el número de la matriz.
  2. **Consenso**: colaborativa. Se ponen las notas sobre el diagrama y se acuerda una calificación. En el ejemplo, el ELB tenía votos de 3 y 6 y quedó en 3; Redis y Push Expansion quedaron en 9.
  3. **Mitigación**: colaborativa. Suele tener costo, así que **los stakeholders deciden si el costo supera al riesgo**.
- **Versión de Simon Brown (2026):** dibujar (C4) → identificar en silencio → converger → revisar y mitigar. Variantes: remoto con voto anónimo, **pre-mortem** e IA como participante extra (solo después de la ronda individual).

### Verificar en lugar de suponer (diap. 31)
Para comprobar que una mitigación funciona: **fitness functions** (pruebas en el pipeline, por ejemplo ArchUnit o p95 en una prueba de carga), **chaos engineering** y **SLO con presupuesto de error**.

### Tendencias 2026 (diap. 33-35)
- La IA es un **amplificador**: genera más cambios que el equipo alcanza a revisar.
- **OWASP Top 10 para aplicaciones agénticas:** ASI01 secuestro del objetivo… ASI10 agentes deshonestos. Principio: **mínima agencia**.
- **Tech Radar Vol. 35:**
  - Adopt: agent sandboxing, threat modeling, criptografía post-cuántica.
  - Trial: toxic flow analysis (la **trifecta letal**: datos privados + contenido no confiable + comunicación externa).
  - Caution: **human-in-the-loop theater**.

### Buenas prácticas y antipatrones (diap. 36-37)
- **Buenas prácticas:** análisis continuo, cada riesgo anclado a un escenario y a un objetivo de negocio, escalas acordadas, identificación individual primero, dueño y fecha para cada riesgo, mitigación con costo en un ADR, verificar, comunicar filtrado.
- **Antipatrones:** teatro de riesgos · **riesgo huérfano** · todo es "medio" · arquitecto solitario · **problemas disfrazados** de riesgos · human-in-the-loop theater.

---

## Parte B. Evaluación de arquitectura (`6-evaluacion-de-arquitectura`)

### Ideas base (diap. 4-11)
- Una arquitectura no es buena o mala en abstracto: es **adecuada o no para objetivos concretos**.
- Evaluar es **reducir el riesgo mientras cambiar todavía es barato**. Aporta en costo, alineación, comunicación y criterio.
- **Cuándo evaluar:**

| Momento | Método |
|---|---|
| Idea | QAW / Mini-QAW |
| Diseño temprano | ATAM ligero, DCAR, risk storming |
| Diseño intermedio | ARID |
| Implementación | Spikes, pruebas de carga |
| Producción | Well-Architected, LASR, TARA |
| Evolución | Fitness functions en CI/CD |

- **Insumo central:** el **escenario de 6 partes** (fuente, estímulo, artefacto, ambiente, respuesta, medida). Se evalúa contra **escenarios concretos**, no generales.
- Vocabulario: riesgo, no-riesgo, sensibilidad y trade-off. El resultado que le importa al negocio es el **tema de riesgo**.
- **Dos familias de técnicas:**
  - **Cuestionamiento:** escenarios, cuestionarios, DCAR. Se usa temprano. Riesgo: opinión sin evidencia.
  - **Medición:** carga, caos, fitness functions. Se usa cuando ya hay algo ejecutable. Riesgo: medir lo que no importa.
  - Se combinan: un riesgo de baja confianza se convierte en un spike.

### ATAM (diap. 12-17)
- **4 fases:**
  - **0 Preparación:** líder evaluador y decisores clave.
  - **1 Evaluación:** pasos 1-6.
  - **2 Evaluación con stakeholders ampliados:** pasos 7-9.
  - **3 Seguimiento:** informe, plan de mitigación y ADR.
- **9 pasos:**
  1. Presentar ATAM
  2. Presentar los **drivers de negocio**
  3. Presentar la arquitectura
  4. Identificar enfoques (estilos, patrones y tácticas, sin evaluarlos todavía)
  5. **Árbol de utilidad**
  6. Analizar los enfoques
  7. **Lluvia y votación de escenarios** (con todos los stakeholders)
  8. Analizar otra vez
  9. Presentar resultados (con los temas de riesgo)
- **Árbol de utilidad:** cada escenario se califica con (importancia para el negocio, dificultad técnica) en escala A/M/B. **Primero los (A,A).**
- **De riesgos a temas:** agrupar por causa → nombrar en lenguaje de gerencia → conectar con el driver → recomendar mitigar, aceptar (ADR) o vigilar.
- **6 salidas:** árbol de utilidad · mapa de decisiones y escenarios · riesgos y no-riesgos · sensibilidad y trade-offs · temas de riesgo · plan de seguimiento. Intangibles: sentido de comunidad y mejor comprensión de la arquitectura.
- **Esfuerzo:** un ATAM completo cuesta decenas de persona-días; por eso existen las versiones ligeras.

### Métodos (diap. 18-21)

| Método | Para qué | Esfuerzo |
|---|---|---|
| **SAAM** (1994) | Escenarios, sobre todo de modificabilidad; comparar candidatas | Días |
| **ATAM** (2000) | Trade-offs entre atributos; sistemas críticos | Semanas |
| **CBAM** (2001) | **Costo-beneficio**: en qué mitigaciones invertir, después de un ATAM | Días |
| **QAW / Mini-QAW** | Elicitar escenarios **sin arquitectura** | 1 día / 2-4 h |
| **ARID** | Revisar un **diseño intermedio**, por ejemplo una API antes de publicarla | 1-2 días |
| **DCAR** | Revisar decisiones y sus fuerzas; equipos ágiles con ADR | ~1 día |
| **TARA** | Revisión industrial de un sistema ya implementado, con 1 evaluador | Días |
| **PBAR** | Patrones y su efecto en los atributos; proyectos pequeños | Horas |
| **Risk storming** | Riesgos sobre diagramas C4 | 1-2 h |
| **LASR** | El equipo **se autoevalúa** con un catálogo de riesgos | ½ jornada |
| **Well-Architected** | Cuestionario por pilares para cargas en la nube | Horas a días |
| **Fitness functions** | Verificación automática y continua | Inicial, luego bajo |

**Heurística (diap. 20):** el método depende del momento (sin arquitectura → diseño → producción) y de la criticidad (reversible → una vía). En todos los casos se agregan fitness functions.

### Buenas prácticas y antipatrones (diap. 22-23)
- **Buenas prácticas:**
  - Empezar por el negocio.
  - Escenarios con números.
  - Evaluar decisiones, no diagramas (si no hay ADR, ese es el primer hallazgo).
  - Esfuerzo proporcional al costo de equivocarse.
  - Evaluador independiente.
  - Escribir antes de hablar.
  - Registrar también los no-riesgos.
  - Cerrar el ciclo.
  - Buscar evidencia para lo dudoso.
  - Repetir la evaluación.
- **Antipatrones:**
  - Teatro de checklist
  - Concurso de belleza
  - **Evaluación póstuma**
  - Riesgo sin razonamiento
  - **Lista sin temas**
  - Hallazgos huérfanos
  - Auditoría punitiva
  - **HiPPO**
  - Copiar y pegar lo que dice la IA

### Tendencias 2026 (diap. 24-30)
- **Tres desplazamientos:**
  - De evento a proceso continuo.
  - De comité externo al propio equipo.
  - De trabajo humano a trabajo asistido por IA.
- **T1:** cada hallazgo del ATAM se vigila con una fitness function. En MADR 4.0 se declara en la sección **Confirmation**.
- **T2:** LASR, donde el equipo se evalúa a sí mismo.
- **T3:** el LLM como copiloto de ATAM. Genera candidatos pero no juzga severidad; el valor del arquitecto está en filtrar.
- **T4:** Well-Architected con agentes.
- **T5:** escenarios para evaluar sistemas con IA: costo por interacción, degradación, evals, prompt injection, observabilidad.
- **T6:** deuda cognitiva.
- **T7:** ISO/IEC/IEEE 42030.

---

## Preguntas tipo parcial para practicar
1. Diferencia un riesgo de un problema y de una deuda técnica con un ejemplo de un sistema de pagos.
2. Califica con la matriz: "la pasarela de pagos podría caerse en el pico; es probable y deja sin ventas". ¿Qué valor y qué color le corresponden? ¿Qué estrategia de tratamiento propones?
3. ¿Por qué la identificación en la lluvia de riesgos es individual?
4. Nombra las 4 fases y los 9 pasos de ATAM. ¿En cuál se construye el árbol de utilidad y en cuál entran los stakeholders ampliados?
5. ¿Qué es un tema de riesgo y por qué vale más que una lista de 60 riesgos?
6. Elige un método de evaluación para (a) un proyecto nuevo y crítico, (b) un equipo ágil con ADR, (c) un sistema heredado en la nube. Justifica cada elección.
