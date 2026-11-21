// Generado por scripts/kahoot_banco.py desde banco.json. No editar.
window.BANCO_PREGUNTAS = [
 {
  "mazo": "1-fundamentos",
  "diap": 12,
  "pregunta": "Según Richards & Ford, ¿cuáles son las 4 dimensiones de una arquitectura?",
  "opciones": [
   "Características, estilo, componentes lógicos y decisiones",
   "Requisitos, diseño, código y pruebas",
   "Vistas lógica, proceso, física y desarrollo",
   "Contexto, contenedores, componentes y código"
  ],
  "correcta": 0,
  "explicacion": "Estilo como punto de partida + características + componentes lógicos + decisiones que lo justifican.",
  "id": 1,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "1-fundamentos",
  "diap": 16,
  "pregunta": "En el marco de 4 dimensiones, las decisiones de arquitectura son…",
  "opciones": [
   "Las '-ilidades' del sistema",
   "Reglas para construir sistemas",
   "Los dominios, entidades y workflows",
   "El tipo de estilo usado"
  ],
  "correcta": 1,
  "explicacion": "Las decisiones de arquitectura son reglas (p. ej. qué capas pueden acceder a persistencia).",
  "id": 2,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "1-fundamentos",
  "diap": 14,
  "pregunta": "¿Qué definen los componentes lógicos?",
  "opciones": [
   "Las restricciones de despliegue",
   "Las '-ilidades' que debe soportar",
   "El comportamiento: dominios, entidades y workflows",
   "Las reglas de acceso entre capas"
  ],
  "correcta": 2,
  "explicacion": "Los componentes lógicos definen el comportamiento del sistema.",
  "id": 3,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "1-fundamentos",
  "diap": 16,
  "pregunta": "En una arquitectura en capas, ¿qué significa que una capa esté 'abierta'?",
  "opciones": [
   "Que expone una API pública",
   "Que no tiene pruebas",
   "Que es accesible desde Internet",
   "Que las solicitudes pueden saltársela"
  ],
  "correcta": 3,
  "explicacion": "Una capa abierta puede ser atravesada; una cerrada obliga a pasar por ella.",
  "id": 4,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "1-fundamentos",
  "diap": 17,
  "pregunta": "La Ley de Conway dice que los diseños de un sistema copian…",
  "opciones": [
   "La estructura de comunicación de la organización",
   "El modelo de datos del negocio",
   "La infraestructura disponible",
   "Las preferencias del arquitecto"
  ],
  "correcta": 0,
  "explicacion": "Las organizaciones producen diseños que copian sus estructuras de comunicación.",
  "id": 5,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "1-fundamentos",
  "diap": 19,
  "pregunta": "Primera ley de la arquitectura de software (Richards & Ford):",
  "opciones": [
   "El cómo es más importante que el porqué",
   "Todo en arquitectura es un trade-off",
   "Toda decisión es binaria",
   "La arquitectura no cambia"
  ],
  "correcta": 1,
  "explicacion": "'Everything in software architecture is a trade-off'. Segunda: el porqué importa más que el cómo.",
  "id": 6,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "1-fundamentos",
  "diap": 19,
  "pregunta": "Según las leyes vistas, la mayoría de decisiones de arquitectura…",
  "opciones": [
   "Son binarias (sí/no)",
   "Las toma el desarrollador",
   "Están en un espectro entre extremos",
   "No se documentan"
  ],
  "correcta": 2,
  "explicacion": "'Most architecture decisions aren't binary but rather exist on a spectrum between extremes'.",
  "id": 7,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "1-fundamentos",
  "diap": 9,
  "pregunta": "Bass et al.: la arquitectura es el conjunto de estructuras necesarias para…",
  "opciones": [
   "Desplegar el sistema",
   "Escribir el código",
   "Estimar el costo",
   "Razonar sobre el sistema"
  ],
  "correcta": 3,
  "explicacion": "Estructuras = elementos de software, relaciones entre ellos y propiedades de ambos.",
  "id": 8,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "1-fundamentos",
  "diap": 11,
  "pregunta": "¿Cuál de estos es un antipatrón en el mapa del alcance del arquitecto?",
  "opciones": [
   "Big Design Up Front",
   "Fitness function",
   "Microkernel",
   "Deployment Pipelines"
  ],
  "correcta": 0,
  "explicacion": "Antipatrones: Architecture by implication, Witches brew, Big Design Up Front, Last 10% Trap.",
  "id": 9,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "2-fundamentos",
  "diap": 12,
  "pregunta": "Enfoque con diseño inicial moderado y luego esfuerzo decreciente por ciclo:",
  "opciones": [
   "BDUF",
   "Iteration 0",
   "Emergente",
   "Waterfall"
  ],
  "correcta": 1,
  "explicacion": "BDUF = gran pico inicial; Emergente = diseño pequeño en cada ciclo; Iteration 0 = intermedio.",
  "id": 10,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "2-fundamentos",
  "diap": 13,
  "pregunta": "Continuous Architecture: ¿cuándo deben tomarse las decisiones?",
  "opciones": [
   "Al inicio del proyecto",
   "Cuando lo pida el cliente",
   "En el último momento responsable",
   "Después del despliegue"
  ],
  "correcta": 2,
  "explicacion": "Retrasarlas hasta que sean absolutamente necesarias.",
  "id": 11,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "2-fundamentos",
  "diap": 13,
  "pregunta": "Según el Continuous Architecture Manifesto, la arquitectura se valida…",
  "opciones": [
   "Con documentos aprobados",
   "Por el comité de cambios",
   "Con diagramas UML",
   "Implementándola"
  ],
  "correcta": 3,
  "explicacion": "'Prove (validate) the architecture by implementing it, not by validating documents'.",
  "id": 12,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "2-fundamentos",
  "diap": 17,
  "pregunta": "Dominios de arquitectura empresarial según TOGAF:",
  "opciones": [
   "Negocio, datos, aplicaciones y tecnología",
   "Contexto, contenedores, componentes y código",
   "Lógica, proceso, física y desarrollo",
   "Seguridad, datos, redes y nube"
  ],
  "correcta": 0,
  "explicacion": "TOGAF divide la arquitectura empresarial en 4 dominios, sostenidos por gobierno y estándares.",
  "id": 13,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "2-fundamentos",
  "diap": 18,
  "pregunta": "Rol con foco tecnológico máximo y foco estratégico mínimo:",
  "opciones": [
   "Business architect",
   "Enterprise architect",
   "Solution architect",
   "Technical architect"
  ],
  "correcta": 3,
  "explicacion": "Technical Architect: experticia profunda y entrega de productos funcionales.",
  "id": 14,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "2-fundamentos",
  "diap": 21,
  "pregunta": "En el espectro arquitectura vs diseño, la arquitectura se asocia con…",
  "opciones": [
   "Trade-offs insignificantes y bajo esfuerzo",
   "Trade-offs significativos, alto esfuerzo, estratégico",
   "Decisiones tácticas del desarrollador",
   "Solo diagramas de clases"
  ],
  "correcta": 1,
  "explicacion": "Diseño = trade-offs insignificantes, bajo esfuerzo, táctico.",
  "id": 15,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "2-fundamentos",
  "diap": 25,
  "pregunta": "Para el rol de arquitecto, la pirámide de conocimiento debe tener…",
  "opciones": [
   "Más profundidad y menos amplitud",
   "Solo profundidad en un lenguaje",
   "Más amplitud y profundidad reducida",
   "Ni amplitud ni profundidad"
  ],
  "correcta": 2,
  "explicacion": "Amplitud técnica mejorada con algunas áreas de especialización.",
  "id": 16,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "2-fundamentos",
  "diap": 28,
  "pregunta": "Subastas: un productor publica una vez y 3 consumidores se suscriben. Es…",
  "opciones": [
   "Un tópico (pub/sub)",
   "Tres colas punto a punto",
   "Una llamada REST",
   "Un batch nocturno"
  ],
  "correcta": 0,
  "explicacion": "Tópico = publish-subscribe; colas = un canal punto a punto por consumidor.",
  "id": 17,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "2-fundamentos",
  "diap": 31,
  "pregunta": "¿Qué busca un POC (Proof of Concept)?",
  "opciones": [
   "Atraer inversionistas con algo visual",
   "Encontrar product-market fit",
   "Probar en contexto real con usuarios",
   "Demostrar la factibilidad de la idea"
  ],
  "correcta": 3,
  "explicacion": "POC: días a semanas, para el equipo de desarrollo e investigación.",
  "id": 18,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "2-fundamentos",
  "diap": 31,
  "pregunta": "¿Qué artefacto busca el product-market fit con feedback real?",
  "opciones": [
   "POC",
   "Prototipo",
   "MVP",
   "Piloto"
  ],
  "correcta": 2,
  "explicacion": "MVP: varios meses, usuarios finales, el producto se adapta al feedback.",
  "id": 19,
  "modulo": "1-fundamentos"
 },
 {
  "mazo": "1-caracteristicas-de-arquitectura",
  "diap": 5,
  "pregunta": "¿Cuál NO es un criterio de una característica de arquitectura?",
  "opciones": [
   "Especifica una consideración de diseño sin dominio",
   "Influye en algún aspecto estructural del diseño",
   "Es crítica o importante para el éxito",
   "Describe una regla de negocio del dominio"
  ],
  "correcta": 3,
  "explicacion": "Las características son consideraciones que NO son del dominio.",
  "id": 20,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "1-caracteristicas-de-arquitectura",
  "diap": 13,
  "pregunta": "En ISO 25010, 'Time behaviour' pertenece a…",
  "opciones": [
   "Reliability",
   "Performance Efficiency",
   "Usability",
   "Compatibility"
  ],
  "correcta": 1,
  "explicacion": "Performance Efficiency: Time Behaviour, Resource Utilization, Capacity.",
  "id": 21,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "1-caracteristicas-de-arquitectura",
  "diap": 13,
  "pregunta": "En ISO 25010, 'Non-repudiation' es subcaracterística de…",
  "opciones": [
   "Security",
   "Reliability",
   "Maintainability",
   "Portability"
  ],
  "correcta": 0,
  "explicacion": "Security: Confidentiality, Integrity, Non-repudiation, Authenticity, Accountability.",
  "id": 22,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "1-caracteristicas-de-arquitectura",
  "diap": 13,
  "pregunta": "En ISO 25010, Availability y Fault Tolerance pertenecen a…",
  "opciones": [
   "Security",
   "Performance Efficiency",
   "Reliability",
   "Usability"
  ],
  "correcta": 2,
  "explicacion": "Reliability: Maturity, Availability, Fault Tolerance, Recoverability.",
  "id": 23,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "1-caracteristicas-de-arquitectura",
  "diap": 13,
  "pregunta": "En ISO 25010, Modularity y Testability pertenecen a…",
  "opciones": [
   "Portability",
   "Compatibility",
   "Functional Suitability",
   "Maintainability"
  ],
  "correcta": 3,
  "explicacion": "Maintainability: Modularity, Reusability, Analysability, Modifiability, Testability.",
  "id": 24,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "1-caracteristicas-de-arquitectura",
  "diap": 29,
  "pregunta": "En la hoja de trabajo de características, ¿cuántas se marcan como top?",
  "opciones": [
   "1",
   "5",
   "3",
   "7"
  ],
  "correcta": 2,
  "explicacion": "Se listan driving characteristics y se marcan las Top 3.",
  "id": 25,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "1-caracteristicas-de-arquitectura",
  "diap": 29,
  "pregunta": "¿Cuál viene como característica implícita en la hoja de trabajo?",
  "opciones": [
   "Elasticity",
   "Observability",
   "Scalability",
   "Learnability"
  ],
  "correcta": 1,
  "explicacion": "Implícitas: Feasibility (cost/time), Security, Maintainability, Observability.",
  "id": 26,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "1-caracteristicas-de-arquitectura",
  "diap": 14,
  "pregunta": "En el cheatsheet, Circuit Breaker y Bulkhead aparecen bajo…",
  "opciones": [
   "Resiliency",
   "Usability",
   "Consistency",
   "Extensibility"
  ],
  "correcta": 0,
  "explicacion": "Resiliency → Design Patterns: Bulkhead, Circuit Breaker, Leader Election.",
  "id": 27,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "2-escenarios-de-atributos-de-calidad",
  "diap": 8,
  "pregunta": "¿Cuántas partes tiene un escenario de atributo de calidad?",
  "opciones": [
   "4",
   "5",
   "6",
   "8"
  ],
  "correcta": 2,
  "explicacion": "Fuente, estímulo, artefacto, entorno, respuesta y medida de la respuesta.",
  "id": 28,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "2-escenarios-de-atributos-de-calidad",
  "diap": 8,
  "pregunta": "La parte del escenario que debe ser cuantificable es…",
  "opciones": [
   "La medida de la respuesta",
   "El estímulo",
   "La fuente",
   "El artefacto"
  ],
  "correcta": 0,
  "explicacion": "Response Measure: p. ej. latencia promedio de 2 s, 99,99%, sin downtime.",
  "id": 29,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "2-escenarios-de-atributos-de-calidad",
  "diap": 9,
  "pregunta": "En el escenario general de disponibilidad, 'operación degradada' es un…",
  "opciones": [
   "Estímulo",
   "Entorno (environment)",
   "Artefacto",
   "Medida"
  ],
  "correcta": 1,
  "explicacion": "Entornos: normal, startup, shutdown, reparación, degradado, sobrecargado.",
  "id": 30,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "2-escenarios-de-atributos-de-calidad",
  "diap": 9,
  "pregunta": "En disponibilidad, 'omisión, crash, timing o respuesta incorrecta' son…",
  "opciones": [
   "Respuestas",
   "Entornos",
   "Medidas",
   "Estímulos (tipos de falla)"
  ],
  "correcta": 3,
  "explicacion": "El estímulo de disponibilidad es una falla (fault) de alguno de esos tipos.",
  "id": 31,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "2-escenarios-de-atributos-de-calidad",
  "diap": 12,
  "pregunta": "Orden correcto de mayor a menor alcance:",
  "opciones": [
   "Patrón de diseño > patrón arq. > estilo",
   "Estilo > patrón de arquitectura > patrón de diseño",
   "Patrón de arquitectura > estilo > táctica",
   "Táctica > estilo > patrón de diseño"
  ],
  "correcta": 1,
  "explicacion": "Ej.: Microservicios (estilo) > CQRS (patrón arq.) > Builder (patrón de diseño).",
  "id": 32,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "2-escenarios-de-atributos-de-calidad",
  "diap": 13,
  "pregunta": "Las tácticas son decisiones de diseño que…",
  "opciones": [
   "Definen el modelo de datos",
   "Reemplazan a los patrones",
   "Controlan la respuesta ante un estímulo de QA",
   "Documentan los requisitos funcionales"
  ],
  "correcta": 2,
  "explicacion": "Stimulus → [Tactics to Control Response] → Response. Los patrones suelen agrupar varias tácticas.",
  "id": 33,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "3-desempeno",
  "diap": 7,
  "pregunta": "Dos CPUs ejecutando una tarea cada una al mismo tiempo es…",
  "opciones": [
   "Paralelismo",
   "Concurrencia en una CPU",
   "Throttling",
   "Time slicing"
  ],
  "correcta": 0,
  "explicacion": "Concurrencia = una CPU alterna tareas; paralelismo = varias CPUs a la vez.",
  "id": 34,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "3-desempeno",
  "diap": 11,
  "pregunta": "Número de peticiones que el sistema gestiona por unidad de tiempo:",
  "opciones": [
   "Latencia",
   "Tasa de errores",
   "Throughput",
   "Tiempo de respuesta"
  ],
  "correcta": 2,
  "explicacion": "Throughput ayuda a entender capacidad y escalabilidad.",
  "id": 35,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "3-desempeno",
  "diap": 32,
  "pregunta": "Las dos ramas del árbol de tácticas de desempeño son:",
  "opciones": [
   "Detectar y recuperar",
   "Resistir y reaccionar",
   "Pipeline y sistema desplegado",
   "Controlar demanda y gestionar recursos"
  ],
  "correcta": 3,
  "explicacion": "Control Resource Demand / Manage Resources.",
  "id": 36,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "3-desempeno",
  "diap": 32,
  "pregunta": "'Introduce Concurrency' es una táctica de…",
  "opciones": [
   "Manage Resources",
   "Control Resource Demand",
   "Detect Faults",
   "Resist Attacks"
  ],
  "correcta": 0,
  "explicacion": "Manage Resources: Increase Resources, Introduce Concurrency, copias de cómputo/datos, Bound Queue Sizes, Schedule.",
  "id": 37,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "3-desempeno",
  "diap": 32,
  "pregunta": "'Prioritize Events' es una táctica de…",
  "opciones": [
   "Manage Resources",
   "Control Resource Demand",
   "Prevent Faults",
   "Recover from Attacks"
  ],
  "correcta": 1,
  "explicacion": "Control Resource Demand: Manage Work Requests, Limit Event Response, Prioritize Events…",
  "id": 38,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "3-desempeno",
  "diap": 57,
  "pregunta": "Throttling es un paquete de la táctica…",
  "opciones": [
   "Increase Resources",
   "Introduce Concurrency",
   "Manage Work Requests",
   "Maintain Multiple Copies of Data"
  ],
  "correcta": 2,
  "explicacion": "Un regulador intermedio decide si se atiende cada solicitud entrante.",
  "id": 39,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "3-desempeno",
  "diap": 50,
  "pregunta": "En un service mesh, ¿qué gestiona la comunicación junto a cada servicio?",
  "opciones": [
   "El load balancer",
   "El API gateway",
   "La base de datos",
   "Un sidecar (proxy)"
  ],
  "correcta": 3,
  "explicacion": "Sidecars + control plane que intercambia políticas y telemetría.",
  "id": 40,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "3-desempeno",
  "diap": 73,
  "pregunta": "En CQRS avanzado, lecturas y escrituras usan…",
  "opciones": [
   "Almacenes de datos separados",
   "La misma tabla",
   "Solo caché",
   "Un único modelo"
  ],
  "correcta": 0,
  "explicacion": "Permite escalar cada modelo según su carga y usar tecnologías distintas.",
  "id": 41,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "3-desempeno",
  "diap": 64,
  "pregunta": "En MapReduce, la fase que suma los valores por clave es…",
  "opciones": [
   "Split",
   "Map",
   "Reduce",
   "Partition"
  ],
  "correcta": 2,
  "explicacion": "Map emite pares (clave,1); Reduce los agrega (A,2 · B,3…).",
  "id": 42,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "3-desempeno",
  "diap": 79,
  "pregunta": "Umbral 'bueno' de LCP (Largest Contentful Paint):",
  "opciones": [
   "≤ 200 ms",
   "≤ 0,1",
   "≤ 4,0 s",
   "≤ 2,5 s"
  ],
  "correcta": 3,
  "explicacion": "LCP ≤ 2,5 s; INP ≤ 200 ms; CLS ≤ 0,1.",
  "id": 43,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "3-desempeno",
  "diap": 79,
  "pregunta": "¿Qué Web Vital mide la interactividad?",
  "opciones": [
   "INP",
   "LCP",
   "CLS",
   "TTFB"
  ],
  "correcta": 0,
  "explicacion": "INP (Interaction to Next Paint): bueno ≤ 200 ms.",
  "id": 44,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "3-desempeno",
  "diap": 80,
  "pregunta": "Prueba que mantiene carga durante muchas horas para ver la estabilidad:",
  "opciones": [
   "Stress test",
   "Endurance test",
   "Peak test",
   "Load test"
  ],
  "correcta": 1,
  "explicacion": "Endurance (~5 h). Stress = buscar el punto de quiebre; Peak = picos.",
  "id": 45,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "3-desempeno",
  "diap": 23,
  "pregunta": "En el escenario LLM+RAG, ¿qué mide TTFT?",
  "opciones": [
   "Tokens por segundo totales",
   "Usuarios concurrentes",
   "Tiempo hasta el primer token",
   "Tiempo por token de salida"
  ],
  "correcta": 2,
  "explicacion": "TTFT ≤ 1,5 s; TPOT ≤ 45 ms/token.",
  "id": 46,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "4-disponibilidad",
  "diap": 6,
  "pregunta": "La causa de una falla (failure) se llama…",
  "opciones": [
   "Error",
   "Incidente",
   "Defecto (fault)",
   "Riesgo"
  ],
  "correcta": 2,
  "explicacion": "Fault → (estados intermedios = errores) → failure visible externamente.",
  "id": 47,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "4-disponibilidad",
  "diap": 10,
  "pregunta": "MTTR va desde que ocurre la falla hasta…",
  "opciones": [
   "Que se reanuda la operación normal",
   "Que empieza la reparación",
   "La siguiente falla",
   "Que se detecta la falla"
  ],
  "correcta": 0,
  "explicacion": "MTTR = MTTD + tiempo de reparación. MTBF = entre recuperación y la siguiente falla.",
  "id": 48,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "4-disponibilidad",
  "diap": 12,
  "pregunta": "99,99% de disponibilidad permite aprox. ¿cuánto downtime al año?",
  "opciones": [
   "8,76 horas",
   "5,26 minutos",
   "3,65 días",
   "52,56 minutos"
  ],
  "correcta": 3,
  "explicacion": "3 nueves = 8,76 h/año; 4 nueves = 52,56 min; 5 nueves = 5,26 min.",
  "id": 49,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "4-disponibilidad",
  "diap": 12,
  "pregunta": "'Alta disponibilidad' suele referirse a diseños que apuntan a…",
  "opciones": [
   "99%",
   "99,9%",
   "99,999% (5 nueves)",
   "90%"
  ],
  "correcta": 2,
  "explicacion": "5 nueves ≈ 5,26 min de downtime al año.",
  "id": 50,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "4-disponibilidad",
  "diap": 21,
  "pregunta": "Ping/Echo y Heartbeat son tácticas de…",
  "opciones": [
   "Detect Faults",
   "Prevent Faults",
   "Reintroduction",
   "Resist Attacks"
  ],
  "correcta": 0,
  "explicacion": "Detect Faults: Monitor, Ping/Echo, Heartbeat, Timestamp, Voting, Self-Test…",
  "id": 51,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "4-disponibilidad",
  "diap": 21,
  "pregunta": "'Redundant Spare' y 'Rollback' pertenecen a…",
  "opciones": [
   "Detect Faults",
   "Preparation and Repair",
   "Prevent Faults",
   "Reintroduction"
  ],
  "correcta": 1,
  "explicacion": "Recover from Faults → Preparation and Repair.",
  "id": 52,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "4-disponibilidad",
  "diap": 21,
  "pregunta": "'Removal from Service' y 'Transactions' son tácticas de…",
  "opciones": [
   "Detect Faults",
   "Reintroduction",
   "Prevent Faults",
   "Preparation and Repair"
  ],
  "correcta": 2,
  "explicacion": "Prevent Faults: Removal from Service, Transactions, Predictive Model…",
  "id": 53,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "4-disponibilidad",
  "diap": 21,
  "pregunta": "'Shadow' y 'Escalating Restart' son tácticas de…",
  "opciones": [
   "Detect Faults",
   "Prevent Faults",
   "Resist Attacks",
   "Reintroduction"
  ],
  "correcta": 3,
  "explicacion": "Reintroduction: Shadow, State Resynchronization, Escalating Restart, Nonstop Forwarding.",
  "id": 54,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "4-disponibilidad",
  "diap": 51,
  "pregunta": "Circuit breaker: tras el reset timeout en estado Open pasa a…",
  "opciones": [
   "Half Open",
   "Closed",
   "Open de nuevo",
   "Failed"
  ],
  "correcta": 0,
  "explicacion": "En Half Open: si hay éxito → Closed; si falla → Open.",
  "id": 55,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "4-disponibilidad",
  "diap": 51,
  "pregunta": "Circuit breaker: ¿qué pasa en estado Open?",
  "opciones": [
   "Las llamadas pasan normalmente",
   "Falla de inmediato sin llamar al proveedor",
   "Se reinicia el servicio",
   "Se duplican las llamadas"
  ],
  "correcta": 1,
  "explicacion": "Responde 'circuit open' sin llegar al supplier hasta el reset timeout.",
  "id": 56,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "4-disponibilidad",
  "diap": 56,
  "pregunta": "El RPO responde a la pregunta…",
  "opciones": [
   "¿Qué tan rápido debo recuperarme?",
   "¿Cuántos servidores necesito?",
   "¿Cuántos datos puedo permitirme perder?",
   "¿Cuánto cuesta el downtime?"
  ],
  "correcta": 2,
  "explicacion": "RPO = pérdida de datos tolerable; RTO = tiempo de recuperación.",
  "id": 57,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "4-disponibilidad",
  "diap": 57,
  "pregunta": "Estrategia de DR con datos vivos y servicios inactivos (RPO/RTO: 10s de min):",
  "opciones": [
   "Backup & Restore",
   "Warm Standby",
   "Multi-site activo/activo",
   "Pilot Light"
  ],
  "correcta": 3,
  "explicacion": "Backup&Restore = horas; Pilot Light = decenas de min; Warm Standby = min; Multi-site ≈ tiempo real.",
  "id": 58,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "4-disponibilidad",
  "diap": 57,
  "pregunta": "Estrategia de DR más costosa, con RPO/RTO casi en tiempo real:",
  "opciones": [
   "Multi-site activo/activo",
   "Pilot Light",
   "Warm Standby",
   "Backup & Restore"
  ],
  "correcta": 0,
  "explicacion": "Ambas regiones reciben tráfico activo (p. ej. DynamoDB global tables).",
  "id": 59,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "4-disponibilidad",
  "diap": 14,
  "pregunta": "En AWS S3, durabilidad y disponibilidad…",
  "opciones": [
   "Son lo mismo",
   "Son distintas: 11 nueves de durabilidad vs 99,9–99,99%",
   "Solo aplican a Glacier",
   "Siempre tienen el mismo SLA"
  ],
  "correcta": 1,
  "explicacion": "Durabilidad ≠ disponibilidad, y el SLA es menor que la disponibilidad de diseño.",
  "id": 60,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "5-seguridad",
  "diap": 6,
  "pregunta": "La definición tradicional de seguridad (CIA) es…",
  "opciones": [
   "Control, Integración, Auditoría",
   "Cifrado, Identidad, Acceso",
   "Confidencialidad, Integridad, Disponibilidad",
   "Cumplimiento, Inspección, Autorización"
  ],
  "correcta": 2,
  "explicacion": "Confidentiality, Integrity, Availability.",
  "id": 61,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "5-seguridad",
  "diap": 19,
  "pregunta": "¿Cuál NO es una rama del árbol de tácticas de seguridad?",
  "opciones": [
   "Detect Attacks",
   "Resist Attacks",
   "React to Attacks",
   "Prevent Faults"
  ],
  "correcta": 3,
  "explicacion": "Ramas: Detect, Resist, React to y Recover from Attacks.",
  "id": 62,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "5-seguridad",
  "diap": 19,
  "pregunta": "'Encrypt Data' y 'Validate Input' son tácticas de…",
  "opciones": [
   "Resist Attacks",
   "Detect Attacks",
   "React to Attacks",
   "Recover from Attacks"
  ],
  "correcta": 0,
  "explicacion": "Resist: identificar, autenticar, autorizar, limitar acceso/exposición, cifrar…",
  "id": 63,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "5-seguridad",
  "diap": 19,
  "pregunta": "'Audit' y 'Nonrepudiation' son tácticas de…",
  "opciones": [
   "Detect Attacks",
   "Recover from Attacks",
   "Resist Attacks",
   "React to Attacks"
  ],
  "correcta": 1,
  "explicacion": "Recover from Attacks: Audit, Nonrepudiation.",
  "id": 64,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "5-seguridad",
  "diap": 19,
  "pregunta": "'Revoke Access' y 'Restrict Login' son tácticas de…",
  "opciones": [
   "Resist Attacks",
   "Detect Attacks",
   "React to Attacks",
   "Recover from Attacks"
  ],
  "correcta": 2,
  "explicacion": "React to Attacks: Revoke Access, Restrict Login, Inform Actors.",
  "id": 65,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "5-seguridad",
  "diap": 43,
  "pregunta": "Diferencia clave entre IDS e IPS:",
  "opciones": [
   "El IDS cifra el tráfico",
   "El IPS solo genera alertas",
   "Son lo mismo",
   "El IPS va en línea y puede bloquear; el IDS detecta"
  ],
  "correcta": 3,
  "explicacion": "El IDS va al lado del switch y alerta; el IPS está en el camino del tráfico.",
  "id": 66,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "5-seguridad",
  "diap": 52,
  "pregunta": "Un WAF protege principalmente contra…",
  "opciones": [
   "XSS e inyección SQL en tráfico HTTP",
   "Fallas de disco",
   "Picos de CPU",
   "Errores de despliegue"
  ],
  "correcta": 0,
  "explicacion": "Aplica reglas a la conversación HTTP.",
  "id": 67,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "5-seguridad",
  "diap": 53,
  "pregunta": "Caso de uso típico de la encripción asimétrica:",
  "opciones": [
   "Tokenizar PII en bloque",
   "TLS handshake",
   "Cifrar discos rápidamente",
   "Comprimir datos"
  ],
  "correcta": 1,
  "explicacion": "Simétrica: rápida y masiva; asimétrica: llave pública/privada (TLS).",
  "id": 68,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "5-seguridad",
  "diap": 57,
  "pregunta": "En la responsabilidad compartida de AWS, ¿qué le toca al cliente?",
  "opciones": [
   "Hardware y regiones",
   "Edge locations",
   "Configuración de SO, red y firewall",
   "Zonas de disponibilidad"
  ],
  "correcta": 2,
  "explicacion": "Cliente = seguridad EN la nube; AWS = seguridad DE la nube.",
  "id": 69,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "5-seguridad",
  "diap": 59,
  "pregunta": "OWASP Top 10 2025: ¿qué ocupa el puesto A01?",
  "opciones": [
   "Injection",
   "Cryptographic Failures",
   "Security Misconfiguration",
   "Broken Access Control"
  ],
  "correcta": 3,
  "explicacion": "A01 se mantiene; A02 Security Misconfiguration; A03 Software Supply Chain (nuevo).",
  "id": 70,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "5-seguridad",
  "diap": 59,
  "pregunta": "Categoría NUEVA en el OWASP Top 10 2025:",
  "opciones": [
   "Software Supply Chain Failures",
   "Injection",
   "Insecure Design",
   "Broken Access Control"
  ],
  "correcta": 0,
  "explicacion": "Nuevas: A03 Software Supply Chain Failures y A10 Mishandling of Exceptional Conditions.",
  "id": 71,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "5-seguridad",
  "diap": 62,
  "pregunta": "SAST es una prueba de…",
  "opciones": [
   "Caja negra con la app corriendo",
   "Caja blanca sobre el código, sin ejecutar",
   "Ingeniería social",
   "Carga sobre el servidor"
  ],
  "correcta": 1,
  "explicacion": "DAST es caja negra y necesita la aplicación corriendo.",
  "id": 72,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "5-seguridad",
  "diap": 63,
  "pregunta": "¿Cuál encuentra vulnerabilidades más temprano y más barato de corregir?",
  "opciones": [
   "DAST",
   "Pentesting",
   "SAST",
   "Auditoría"
  ],
  "correcta": 2,
  "explicacion": "SAST encuentra temprano en el SDLC; DAST hacia el final.",
  "id": 73,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "5-seguridad",
  "diap": 60,
  "pregunta": "OWASP para LLMs: LLM01 (2025) es…",
  "opciones": [
   "Excessive Agency",
   "Misinformation",
   "Unbounded Consumption",
   "Prompt Injection"
  ],
  "correcta": 3,
  "explicacion": "LLM01 Prompt Injection; LLM02 Sensitive Information Disclosure…",
  "id": 74,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "6-desplegabilidad",
  "diap": 14,
  "pregunta": "Las ramas del árbol de tácticas de desplegabilidad son:",
  "opciones": [
   "Gestionar el pipeline y el sistema desplegado",
   "Detectar y recuperarse",
   "Controlar demanda y recursos",
   "Resistir y reaccionar"
  ],
  "correcta": 0,
  "explicacion": "Manage Deployment Pipeline / Manage Deployed System.",
  "id": 75,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "6-desplegabilidad",
  "diap": 14,
  "pregunta": "'Rollback' en desplegabilidad pertenece a…",
  "opciones": [
   "Manage Deployed System",
   "Manage Deployment Pipeline",
   "Prevent Faults",
   "Resist Attacks"
  ],
  "correcta": 1,
  "explicacion": "Pipeline: Scale Rollouts, Script Deployment Commands, Rollback.",
  "id": 76,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "6-desplegabilidad",
  "diap": 14,
  "pregunta": "'Toggle Features' pertenece a…",
  "opciones": [
   "Manage Deployment Pipeline",
   "Control Resource Demand",
   "Manage Deployed System",
   "Detect Faults"
  ],
  "correcta": 2,
  "explicacion": "Deployed System: Manage Service Interactions, Package Dependencies, Toggle Features.",
  "id": 77,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "6-desplegabilidad",
  "diap": 21,
  "pregunta": "En feature toggles, ¿qué decide el estado de varios toggle points?",
  "opciones": [
   "El load balancer",
   "El pipeline de CI",
   "El usuario final",
   "El toggle router"
  ],
  "correcta": 3,
  "explicacion": "El router usa el toggle context y la toggle configuration del entorno.",
  "id": 78,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "6-desplegabilidad",
  "diap": 22,
  "pregunta": "Toggles de vida corta que cambian con un despliegue:",
  "opciones": [
   "Release toggles",
   "Ops toggles",
   "Permission toggles",
   "Experiment toggles"
  ],
  "correcta": 0,
  "explicacion": "Permission = larga vida, por solicitud; Experiment = por solicitud (A/B).",
  "id": 79,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "6-desplegabilidad",
  "diap": 33,
  "pregunta": "Blue/green consiste en…",
  "opciones": [
   "Reemplazar instancias una por una",
   "Tener 2 entornos completos y cambiar el tráfico de uno a otro",
   "Enviar un % de usuarios a la versión nueva",
   "Probar dos diseños de UI"
  ],
  "correcta": 1,
  "explicacion": "Cambio total e instantáneo, con vuelta atrás sencilla.",
  "id": 80,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "6-desplegabilidad",
  "diap": 45,
  "pregunta": "Enviar solo a algunos usuarios a la versión nueva y aumentar gradualmente:",
  "opciones": [
   "Blue/green",
   "Rolling upgrade",
   "Canary",
   "Big bang"
  ],
  "correcta": 2,
  "explicacion": "Canary es un patrón de reemplazo parcial del servicio.",
  "id": 81,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "6-desplegabilidad",
  "diap": 35,
  "pregunta": "Rolling upgrade (Asgard de Netflix) reemplaza instancias…",
  "opciones": [
   "Todas a la vez",
   "Duplicando el entorno",
   "Solo en un entorno de pruebas",
   "Una a una detrás del balanceador"
  ],
  "correcta": 3,
  "explicacion": "Saca una instancia del ELB, la termina, el ASG crea otra y se registra.",
  "id": 82,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "6-desplegabilidad",
  "diap": 49,
  "pregunta": "Primer paso para montar una prueba A/B:",
  "opciones": [
   "Partir de una hipótesis",
   "Elegir el tiempo",
   "Definir métricas",
   "Desplegar las dos versiones"
  ],
  "correcta": 0,
  "explicacion": "Hipótesis → cambios → métricas de resultado → duración.",
  "id": 83,
  "modulo": "2-atributos-de-calidad"
 },
 {
  "mazo": "1-asr",
  "diap": 10,
  "pregunta": "Un ASR es un requisito que…",
  "opciones": [
   "Siempre es funcional",
   "Viene del documento de requisitos",
   "Tiene un efecto profundo en la arquitectura",
   "Solo lo define el cliente"
  ],
  "correcta": 2,
  "explicacion": "Sin él, la arquitectura podría ser dramáticamente diferente.",
  "id": 84,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "1-asr",
  "diap": 5,
  "pregunta": "Según Nygard, una decisión significativa NO necesariamente afecta…",
  "opciones": [
   "La estructura",
   "Las interfaces",
   "Las dependencias",
   "El color de la interfaz de usuario"
  ],
  "correcta": 3,
  "explicacion": "Estructura, características no funcionales, dependencias, interfaces, técnicas de construcción.",
  "id": 85,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "1-asr",
  "diap": 17,
  "pregunta": "¿Qué es el QAW?",
  "opciones": [
   "Un taller con stakeholders para generar y priorizar escenarios de QA",
   "Una herramienta de pruebas",
   "Un estilo de arquitectura",
   "Un tipo de ADR"
  ],
  "correcta": 0,
  "explicacion": "Quality Attribute Workshop: centrado en stakeholders, antes de completar la arquitectura.",
  "id": 86,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "1-asr",
  "diap": 12,
  "pregunta": "Las arquitecturas son 'moldeadas' principalmente por…",
  "opciones": [
   "Los requisitos funcionales",
   "Los requisitos de atributos de calidad",
   "El presupuesto",
   "El lenguaje de programación"
  ],
  "correcta": 1,
  "explicacion": "La mayor parte de una especificación de requisitos no afecta la arquitectura.",
  "id": 87,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "1-asr",
  "diap": 32,
  "pregunta": "En el árbol de utilidad, cada hoja se prioriza con…",
  "opciones": [
   "Story points",
   "Costo en dólares",
   "(importancia de negocio, impacto técnico) en H/M/L",
   "Un puntaje de 1 a 100"
  ],
  "correcta": 2,
  "explicacion": "Los ASR más críticos son los (H, H).",
  "id": 88,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "1-asr",
  "diap": 32,
  "pregunta": "¿Qué va en la raíz del árbol de utilidad?",
  "opciones": [
   "El sistema",
   "Los stakeholders",
   "Los riesgos",
   "Utility"
  ],
  "correcta": 3,
  "explicacion": "Utility → atributo de calidad → refinamiento → escenario.",
  "id": 89,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "2-diseño-add",
  "diap": 6,
  "pregunta": "¿Cuál NO es un architectural driver en ADD?",
  "opciones": [
   "Diagrama de clases",
   "Funcionalidad primaria",
   "Atributos de calidad",
   "Restricciones"
  ],
  "correcta": 0,
  "explicacion": "Drivers: design purpose, funcionalidad primaria, QA, restricciones y concerns.",
  "id": 90,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "2-diseño-add",
  "diap": 6,
  "pregunta": "Tácticas, patrones y arquitecturas de referencia son en ADD…",
  "opciones": [
   "Drivers",
   "Design concepts",
   "Structures",
   "Restricciones"
  ],
  "correcta": 1,
  "explicacion": "El arquitecto selecciona e instancia design concepts para producir estructuras.",
  "id": 91,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "2-diseño-add",
  "diap": 8,
  "pregunta": "Paso 2 de ADD:",
  "opciones": [
   "Revisar entradas",
   "Elegir conceptos de diseño",
   "Establecer el objetivo de la iteración eligiendo drivers",
   "Bosquejar vistas"
  ],
  "correcta": 2,
  "explicacion": "1 revisar entradas · 2 objetivo de la iteración · 3 elegir elementos a refinar…",
  "id": 92,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "2-diseño-add",
  "diap": 8,
  "pregunta": "En ADD, ¿en qué paso se registran las decisiones de diseño?",
  "opciones": [
   "Paso 1",
   "Paso 4",
   "Paso 7",
   "Paso 6"
  ],
  "correcta": 3,
  "explicacion": "Paso 6: Sketch views and record design decisions.",
  "id": 93,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "2-diseño-add",
  "diap": 7,
  "pregunta": "Antes de diseñar con ADD conviene definir el alcance con un…",
  "opciones": [
   "Diagrama de contexto del sistema",
   "Diagrama de clases",
   "Plan de pruebas",
   "Backlog"
  ],
  "correcta": 0,
  "explicacion": "Qué está dentro y fuera del sistema y con qué entidades externas interactúa.",
  "id": 94,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "3-diagramacion",
  "diap": 21,
  "pregunta": "Los 4 niveles del modelo C4 son:",
  "opciones": [
   "Lógico, proceso, desarrollo, físico",
   "Contexto, contenedores, componentes, código",
   "Negocio, datos, aplicación, tecnología",
   "Sistema, módulo, clase, método"
  ],
  "correcta": 1,
  "explicacion": "Zoom progresivo desde el contexto hasta el código.",
  "id": 95,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "3-diagramacion",
  "diap": 24,
  "pregunta": "En C4, una base de datos MySQL o una SPA en Angular es un…",
  "opciones": [
   "Componente",
   "Sistema de software",
   "Contenedor",
   "Elemento de código"
  ],
  "correcta": 2,
  "explicacion": "Contenedores = aplicaciones y almacenes de datos.",
  "id": 96,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "3-diagramacion",
  "diap": 25,
  "pregunta": "En C4, un Spring bean 'Security component' dentro del Backend es un…",
  "opciones": [
   "Contenedor",
   "Sistema",
   "Persona",
   "Componente"
  ],
  "correcta": 3,
  "explicacion": "Nivel 3: componentes dentro de un contenedor.",
  "id": 97,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "3-diagramacion",
  "diap": 16,
  "pregunta": "En 4+1, la vista para integradores, desempeño y escalabilidad es…",
  "opciones": [
   "Process View",
   "Logical View",
   "Physical View",
   "Development View"
  ],
  "correcta": 0,
  "explicacion": "Physical = topología; Development = programadores; Logical = funcionalidad.",
  "id": 98,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "3-diagramacion",
  "diap": 17,
  "pregunta": "En 4+1, el diagrama UML de la vista física es…",
  "opciones": [
   "Class",
   "Deployment",
   "Sequence",
   "Use Case"
  ],
  "correcta": 1,
  "explicacion": "Scenarios → Use Case; Logical → Class/Object/Component/Package.",
  "id": 99,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "3-diagramacion",
  "diap": 16,
  "pregunta": "¿Qué es el '+1' en el modelo 4+1?",
  "opciones": [
   "La vista de seguridad",
   "La vista de datos",
   "Los escenarios (casos de uso)",
   "La vista de despliegue"
  ],
  "correcta": 2,
  "explicacion": "Los escenarios conectan y validan las otras 4 vistas.",
  "id": 100,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "3-diagramacion",
  "diap": 8,
  "pregunta": "¿Cuál es un diagrama de comportamiento (behaviour) en UML?",
  "opciones": [
   "Class",
   "Deployment",
   "Package",
   "Sequence"
  ],
  "correcta": 3,
  "explicacion": "Sequence es de interacción, subtipo de behaviour.",
  "id": 101,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "3-diagramacion",
  "diap": 35,
  "pregunta": "Las capas núcleo de ArchiMate son:",
  "opciones": [
   "Business, Application, Technology",
   "Presentation, Business, Data",
   "Context, Container, Component",
   "Strategy, Motivation, Migration"
  ],
  "correcta": 0,
  "explicacion": "Cruzadas con 3 aspectos: estructura pasiva, comportamiento y estructura activa.",
  "id": 102,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "3-diagramacion",
  "diap": 36,
  "pregunta": "En ArchiMate, un Data object es un elemento de…",
  "opciones": [
   "Estructura activa",
   "Estructura pasiva",
   "Comportamiento",
   "Motivación"
  ],
  "correcta": 1,
  "explicacion": "Activas realizan comportamiento, que actúa sobre las pasivas.",
  "id": 103,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "3-diagramacion",
  "diap": 10,
  "pregunta": "¿Qué diagrama UML expresa concurrencia con fork/join?",
  "opciones": [
   "Class",
   "Deployment",
   "Activity",
   "Package"
  ],
  "correcta": 2,
  "explicacion": "Activity: flujos tipo diagrama de flujo, ramificación y concurrencia.",
  "id": 104,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "4-decisiones-de-arquitectura",
  "diap": 13,
  "pregunta": "Las 5 secciones principales de un ADR son:",
  "opciones": [
   "Título, estado, contexto, decisión, consecuencias",
   "Problema, alternativas, costo, riesgo, plan",
   "Resumen, diagrama, código, pruebas, despliegue",
   "Autor, fecha, versión, aprobación, notas"
  ],
  "correcta": 0,
  "explicacion": "Se suelen agregar Cumplimiento (Compliance) y Notas.",
  "id": 105,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "4-decisiones-de-arquitectura",
  "diap": 13,
  "pregunta": "¿Qué responde la sección CONTEXT de un ADR?",
  "opciones": [
   "¿Cuál es el impacto?",
   "¿Qué me obliga a tomar esta decisión?",
   "¿Cómo aseguro el cumplimiento?",
   "¿Quién la aprobó?"
  ],
  "correcta": 1,
  "explicacion": "Consequences = impacto; Compliance = cómo asegurar cumplimiento.",
  "id": 106,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "4-decisiones-de-arquitectura",
  "diap": 13,
  "pregunta": "Estados típicos de un ADR:",
  "opciones": [
   "Open, Closed, Half-open",
   "Draft, Review, Merged",
   "Proposed, Accepted, Superseded",
   "To do, Doing, Done"
  ],
  "correcta": 2,
  "explicacion": "El proceso de AWS también contempla Rejected.",
  "id": 107,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "4-decisiones-de-arquitectura",
  "diap": 7,
  "pregunta": "Antipatrón: el arquitecto evita o difiere decidir por miedo a equivocarse.",
  "opciones": [
   "Groundhog Day",
   "Email-Driven Architecture",
   "Big Ball of Mud",
   "Covering Your Assets"
  ],
  "correcta": 3,
  "explicacion": "Groundhog Day = rediscutir siempre; Email-Driven = decisiones perdidas en correos.",
  "id": 108,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "4-decisiones-de-arquitectura",
  "diap": 8,
  "pregunta": "Antipatrón: la decisión se discute una y otra vez porque nadie sabe por qué se tomó.",
  "opciones": [
   "Groundhog Day",
   "Covering Your Assets",
   "Last 10% Trap",
   "Witches brew"
  ],
  "correcta": 0,
  "explicacion": "Se evita documentando el porqué (justificación).",
  "id": 109,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "4-decisiones-de-arquitectura",
  "diap": 35,
  "pregunta": "ADR 76 (subastas) eligió pub/sub asíncrono entre servicios de pujas porque…",
  "opciones": [
   "Era más barato que REST",
   "Mejora desempeño, extensibilidad y preserva el orden de bids",
   "Lo exigía el proveedor",
   "Elimina la necesidad de colas"
  ],
  "correcta": 1,
  "explicacion": "Bid Capture no necesita respuesta y el Streamer necesita los bids en orden.",
  "id": 110,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "4-decisiones-de-arquitectura",
  "diap": 36,
  "pregunta": "Consecuencia aceptada en el ADR 76:",
  "opciones": [
   "Mayor latencia",
   "Pérdida de orden",
   "Eventos internos sin los chequeos de seguridad de la capa API",
   "Migrar a REST"
  ],
  "correcta": 2,
  "explicacion": "El ARB lo aceptó como trade-off; también se requiere HA de las colas.",
  "id": 111,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "4-decisiones-de-arquitectura",
  "diap": 28,
  "pregunta": "En el proceso de AWS, un ADR nuevo se crea en estado…",
  "opciones": [
   "Accepted",
   "Rejected",
   "Superseded",
   "Proposed"
  ],
  "correcta": 3,
  "explicacion": "Luego se revisa en reunión de equipo: Accepted, Rejected o con puntos de acción.",
  "id": 112,
  "modulo": "3-tecnicas-de-arquitectura"
 }
];
