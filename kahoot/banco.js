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
 },
 {
  "mazo": "5-analisis-de-riesgos",
  "diap": 11,
  "pregunta": "En la matriz de riesgos, impacto alto (3) y probabilidad baja (1) dan un riesgo…",
  "opciones": [
   "Bajo (1)",
   "Medio (3)",
   "Alto (6)",
   "Alto (9)"
  ],
  "correcta": 1,
  "explicacion": "3 × 1 = 3: los valores 3–4 son riesgo medio (amarillo).",
  "id": 113,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "5-analisis-de-riesgos",
  "diap": 11,
  "pregunta": "¿Qué rango de la matriz de riesgos se considera riesgo ALTO?",
  "opciones": [
   "3 a 4",
   "5 a 9",
   "6 a 9",
   "4 a 9"
  ],
  "correcta": 2,
  "explicacion": "1–2 bajo (verde), 3–4 medio (amarillo), 6–9 alto (rojo). El 5 no existe en la matriz.",
  "id": 114,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "5-analisis-de-riesgos",
  "diap": 6,
  "pregunta": "\"La BD se satura todos los días 15 y 30\" es un ejemplo de…",
  "opciones": [
   "Riesgo",
   "Deuda técnica",
   "No-riesgo",
   "Problema (issue)"
  ],
  "correcta": 3,
  "explicacion": "Ya ocurre (probabilidad = 1): es un problema y se resuelve, no se 'mitiga'.",
  "id": 115,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "5-analisis-de-riesgos",
  "diap": 7,
  "pregunta": "En ATAM, un punto de sensibilidad que afecta 2+ atributos en direcciones opuestas es un…",
  "opciones": [
   "Punto de trade-off",
   "Tema de riesgo",
   "No-riesgo",
   "Riesgo"
  ],
  "correcta": 0,
  "explicacion": "Ej.: cifrar cada mensaje sube seguridad y baja rendimiento.",
  "id": 116,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "5-analisis-de-riesgos",
  "diap": 9,
  "pregunta": "Contratar un SLA o un servicio gestionado es la estrategia de tratamiento…",
  "opciones": [
   "Evitar",
   "Mitigar",
   "Transferir",
   "Aceptar"
  ],
  "correcta": 2,
  "explicacion": "Transferir traslada la consecuencia financiera; la responsabilidad no se transfiere.",
  "id": 117,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "5-analisis-de-riesgos",
  "diap": 9,
  "pregunta": "Aceptar un riesgo de forma consciente debe quedar…",
  "opciones": [
   "Solo en el acta de la reunión",
   "En un ADR con dueño y disparador de revisión",
   "En el backlog de bugs",
   "En el SLA del proveedor"
  ],
  "correcta": 1,
  "explicacion": "Aceptar es una decisión: se documenta en un ADR con dueño y disparador.",
  "id": 118,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "5-analisis-de-riesgos",
  "diap": 23,
  "pregunta": "En la lluvia de riesgos, ¿qué actividad es SIEMPRE individual?",
  "opciones": [
   "Consenso",
   "Mitigación",
   "Identificación",
   "Priorización"
  ],
  "correcta": 2,
  "explicacion": "Identificar en silencio evita que unos participantes sesguen a otros.",
  "id": 119,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "5-analisis-de-riesgos",
  "diap": 17,
  "pregunta": "¿Para qué se filtra una evaluación de riesgos al presentarla?",
  "opciones": [
   "Para ocultar riesgos al negocio",
   "Para mejorar la relación señal-ruido",
   "Porque la matriz no admite totales",
   "Para recalcular la probabilidad"
  ],
  "correcta": 1,
  "explicacion": "Mostrar solo lo relevante (p. ej. riesgos altos) da una imagen clara del estado.",
  "id": 120,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "5-analisis-de-riesgos",
  "diap": 5,
  "pregunta": "Según el material, el apetito de riesgo (cuánto riesgo se acepta) lo define…",
  "opciones": [
   "El arquitecto",
   "El equipo de QA",
   "El proveedor cloud",
   "El negocio"
  ],
  "correcta": 3,
  "explicacion": "Exposición ≈ P × I; el apetito lo define el negocio, no el arquitecto.",
  "id": 121,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "5-analisis-de-riesgos",
  "diap": 31,
  "pregunta": "¿Qué convierte una mitigación en una prueba automatizada del pipeline?",
  "opciones": [
   "Una fitness function",
   "Un pre-mortem",
   "Un tema de riesgo",
   "La matriz de riesgos"
  ],
  "correcta": 0,
  "explicacion": "Ej.: regla ArchUnit, p95 en prueba de carga, verificación de cifrado.",
  "id": 122,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "5-analisis-de-riesgos",
  "diap": 37,
  "pregunta": "Antipatrón: riesgo sin dueño ni fecha de revisión, así que nadie actúa.",
  "opciones": [
   "Teatro de riesgos",
   "Todo es 'medio'",
   "Riesgo huérfano",
   "Problemas disfrazados"
  ],
  "correcta": 2,
  "explicacion": "Cada riesgo necesita dueño, disparador y fecha de revisión.",
  "id": 123,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "5-analisis-de-riesgos",
  "diap": 30,
  "pregunta": "¿Quién propuso la técnica de risk storming en 4 pasos (dibujar, identificar, converger, revisar)?",
  "opciones": [
   "Rick Kazman",
   "Simon Brown",
   "Michael Nygard",
   "Neal Ford"
  ],
  "correcta": 1,
  "explicacion": "Simon Brown (riskstorming.com), sobre diagramas C4.",
  "id": 124,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "6-evaluacion-de-arquitectura",
  "diap": 12,
  "pregunta": "¿Cuántas fases tiene ATAM?",
  "opciones": [
   "3",
   "9",
   "6",
   "4 (0 a 3)"
  ],
  "correcta": 3,
  "explicacion": "Fase 0 preparación, 1 y 2 evaluación, 3 seguimiento. Los 9 son pasos, no fases.",
  "id": 125,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "6-evaluacion-de-arquitectura",
  "diap": 13,
  "pregunta": "En ATAM, ¿en qué paso se genera el árbol de utilidad?",
  "opciones": [
   "Paso 5",
   "Paso 2",
   "Paso 7",
   "Paso 9"
  ],
  "correcta": 0,
  "explicacion": "Paso 5: escenarios concretos y priorizados. El 7 es lluvia y votación de escenarios.",
  "id": 126,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "6-evaluacion-de-arquitectura",
  "diap": 13,
  "pregunta": "Los pasos 7 a 9 de ATAM (Fase 2) se distinguen porque…",
  "opciones": [
   "Los hace solo el líder evaluador",
   "Se suman los stakeholders ampliados",
   "Se escribe el código del prototipo",
   "Se calcula el costo-beneficio"
  ],
  "correcta": 1,
  "explicacion": "Fase 2 agrega stakeholders: lluvia/votación de escenarios, nuevo análisis, resultados.",
  "id": 127,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "6-evaluacion-de-arquitectura",
  "diap": 14,
  "pregunta": "En el árbol de utilidad, ¿qué escenarios se atienden primero?",
  "opciones": [
   "Los (B,A)",
   "Los (M,M)",
   "Los (A,A)",
   "Los de costo"
  ],
  "correcta": 2,
  "explicacion": "(Importancia para el negocio, Dificultad técnica): primero los (A,A).",
  "id": 128,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "6-evaluacion-de-arquitectura",
  "diap": 10,
  "pregunta": "Agrupar riesgos por causa común y ligarlos a un objetivo de negocio produce un…",
  "opciones": [
   "Tema de riesgo",
   "Punto de sensibilidad",
   "No-riesgo",
   "Escenario general"
  ],
  "correcta": 0,
  "explicacion": "Tres temas de riesgo ligados al negocio dicen qué hacer; 60 riesgos sueltos, no.",
  "id": 129,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "6-evaluacion-de-arquitectura",
  "diap": 18,
  "pregunta": "Método del SEI para decidir en qué mitigaciones invertir, tras un ATAM:",
  "opciones": [
   "SAAM",
   "ARID",
   "CBAM",
   "QAW"
  ],
  "correcta": 2,
  "explicacion": "CBAM = Cost Benefit Analysis Method: costo-beneficio de estrategias.",
  "id": 130,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "6-evaluacion-de-arquitectura",
  "diap": 18,
  "pregunta": "¿Qué método sirve para elicitar escenarios cuando aún no hay arquitectura?",
  "opciones": [
   "ARID",
   "QAW / Mini-QAW",
   "TARA",
   "ATAM"
  ],
  "correcta": 1,
  "explicacion": "QAW (1 día) o Mini-QAW (2–4 h): arrancar con requisitos medibles.",
  "id": 131,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "6-evaluacion-de-arquitectura",
  "diap": 18,
  "pregunta": "Validar una API antes de publicarla con revisores que usan el diseño intermedio:",
  "opciones": [
   "ARID",
   "DCAR",
   "PBAR",
   "SAAM"
  ],
  "correcta": 0,
  "explicacion": "ARID: Active Reviews for Intermediate Designs.",
  "id": 132,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "6-evaluacion-de-arquitectura",
  "diap": 11,
  "pregunta": "Las pruebas de carga, el caos y las fitness functions pertenecen a la familia de…",
  "opciones": [
   "Cuestionamiento",
   "Elicitación",
   "Escenarios",
   "Medición"
  ],
  "correcta": 3,
  "explicacion": "Medición obtiene números; cuestionamiento razona con preguntas (ATAM, DCAR…).",
  "id": 133,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "6-evaluacion-de-arquitectura",
  "diap": 19,
  "pregunta": "Método liviano en el que el propio equipo se autoevalúa en ½ jornada con un catálogo de riesgos:",
  "opciones": [
   "TARA",
   "LASR",
   "CBAM",
   "Well-Architected"
  ],
  "correcta": 1,
  "explicacion": "LASR (Toth y Zörner, 2025). TARA es revisión industrial con 1 evaluador.",
  "id": 134,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "6-evaluacion-de-arquitectura",
  "diap": 23,
  "pregunta": "Antipatrón 'HiPPO' en una evaluación:",
  "opciones": [
   "Decide la opinión del mejor pagado",
   "Se evalúa después de producción",
   "Todo 'sí' sin evidencia",
   "Se juzga la elegancia o la moda"
  ],
  "correcta": 0,
  "explicacion": "Corrección: votación y escritura individual.",
  "id": 135,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "6-evaluacion-de-arquitectura",
  "diap": 25,
  "pregunta": "¿En qué sección de MADR 4.0 se declara la fitness function de cada decisión?",
  "opciones": [
   "Consequences",
   "Context",
   "Confirmation",
   "Status"
  ],
  "correcta": 2,
  "explicacion": "Confirmation: cómo se verificará que la decisión se cumple.",
  "id": 136,
  "modulo": "3-tecnicas-de-arquitectura"
 },
 {
  "mazo": "actor-model",
  "diap": 6,
  "pregunta": "¿Cómo se comunica un actor con otros actores?",
  "opciones": [
   "Memoria compartida con locks",
   "Solo con mensajes asíncronos",
   "Llamadas síncronas RPC",
   "Variables globales atómicas"
  ],
  "correcta": 1,
  "explicacion": "Estado privado + buzón; nada se comparte.",
  "id": 137,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "actor-model",
  "diap": 6,
  "pregunta": "¿Por qué dentro de un actor no hacen falta locks?",
  "opciones": [
   "Procesa un mensaje a la vez",
   "Usa transacciones ACID",
   "El runtime bloquea la memoria",
   "Solo corre en un núcleo"
  ],
  "correcta": 0,
  "explicacion": "Dentro del actor no hay concurrencia: el buzón FIFO se procesa de a uno.",
  "id": 138,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "actor-model",
  "diap": 7,
  "pregunta": "¿Cuál NO es una de las 3 cosas que un actor puede hacer al recibir un mensaje?",
  "opciones": [
   "Enviar mensajes",
   "Crear actores",
   "Cambiar su comportamiento",
   "Leer el estado de otro actor"
  ],
  "correcta": 3,
  "explicacion": "Los axiomas de Hewitt: enviar, crear, cambiar comportamiento.",
  "id": 139,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "actor-model",
  "diap": 9,
  "pregunta": "Filosofía de Erlang en la que la recuperación de fallas vive en el supervisor:",
  "opciones": [
   "Fail fast",
   "Let it crash",
   "Retry forever",
   "Circuit breaker"
  ],
  "correcta": 1,
  "explicacion": "El actor no se defiende con try/catch por todas partes; decide el supervisor.",
  "id": 140,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "actor-model",
  "diap": 9,
  "pregunta": "Estrategia de supervisión que crea una instancia nueva con el estado recuperado:",
  "opciones": [
   "Resume",
   "Stop",
   "Restart",
   "Escalate"
  ],
  "correcta": 2,
  "explicacion": "Resume ignora el mensaje; Stop detiene; Escalate pasa el problema al padre.",
  "id": 141,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "actor-model",
  "diap": 8,
  "pregunta": "¿Qué garantía de entrega tienen por defecto los mensajes entre actores?",
  "opciones": [
   "Exactly-once",
   "At-least-once",
   "Ordenada global",
   "At-most-once"
  ],
  "correcta": 3,
  "explicacion": "Un mensaje puede perderse: hacen falta acuses e idempotencia.",
  "id": 142,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "actor-model",
  "diap": 8,
  "pregunta": "En Orleans y Dapr, los actores que 'siempre existen' y el runtime activa se llaman…",
  "opciones": [
   "Actores virtuales",
   "Actores supervisores",
   "Actores efímeros",
   "Actores calientes"
  ],
  "correcta": 0,
  "explicacion": "Orleans (usado en Halo) popularizó los actores virtuales.",
  "id": 143,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "actor-model",
  "diap": 4,
  "pregunta": "¿Quién formuló el Actor Model en 1973?",
  "opciones": [
   "Joe Armstrong",
   "Jonas Bonér",
   "Carl Hewitt",
   "Gul Agha"
  ],
  "correcta": 2,
  "explicacion": "Hewitt, Bishop y Steiger. Agha formalizó la semántica en 1986.",
  "id": 144,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "actor-model",
  "diap": 13,
  "pregunta": "Mitigación propuesta para buzones sin límite que disparan latencia y memoria:",
  "opciones": [
   "Backpressure y buzones acotados",
   "Más hilos por actor",
   "Locks finos",
   "Ask en vez de Tell"
  ],
  "correcta": 0,
  "explicacion": "Akka Streams; en la PoC la p50 bajó de 240 a 0,09 ms con backpressure.",
  "id": 145,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "actor-model",
  "diap": 10,
  "pregunta": "¿Cuándo NO conviene usar el Actor Model según el material?",
  "opciones": [
   "Subastas con mucha concurrencia",
   "IoT con un actor por dispositivo",
   "CRUD simple sobre una BD",
   "Chat y presencia en tiempo real"
  ],
  "correcta": 2,
  "explicacion": "En CRUD simple agrega complejidad sin beneficio.",
  "id": 146,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "actor-model",
  "diap": 18,
  "pregunta": "Conclusión de la PoC: el mayor aporte del Actor Model es al atributo…",
  "opciones": [
   "Disponibilidad",
   "Seguridad",
   "Modificabilidad",
   "Usabilidad"
  ],
  "correcta": 0,
  "explicacion": "Supervisión + event sourcing: detectar, recuperar y reintroducir.",
  "id": 147,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "async-api",
  "diap": 3,
  "pregunta": "AsyncAPI es para las APIs asíncronas lo que ___ es para REST.",
  "opciones": [
   "GraphQL",
   "OpenAPI",
   "gRPC",
   "JSON Schema"
  ],
  "correcta": 1,
  "explicacion": "Se diseñó como 'hermana' de OpenAPI: misma filosofía, mismo JSON Schema.",
  "id": 148,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "async-api",
  "diap": 6,
  "pregunta": "¿Qué ES AsyncAPI?",
  "opciones": [
   "Un broker de mensajes",
   "Un runtime que valida eventos",
   "Un documento YAML/JSON que describe mensajes",
   "Un framework de mensajería"
  ],
  "correcta": 2,
  "explicacion": "Es una descripción; lo que hace por ti lo hacen las herramientas que la leen.",
  "id": 149,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "async-api",
  "diap": 4,
  "pregunta": "En contract-first…",
  "opciones": [
   "Se pacta el contrato antes de programar",
   "El contrato se genera del código",
   "No hay contrato",
   "Solo el consumidor define el contrato"
  ],
  "correcta": 0,
  "explicacion": "Productor y consumidor avanzan en paralelo; code-first describe lo que se hizo.",
  "id": 150,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "async-api",
  "diap": 8,
  "pregunta": "En AsyncAPI v3, publish/subscribe se reemplazó por…",
  "opciones": [
   "produce / consume",
   "emit / listen",
   "push / pull",
   "send / receive"
  ],
  "correcta": 3,
  "explicacion": "Siempre desde la perspectiva de la aplicación descrita: elimina la ambigüedad.",
  "id": 151,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "async-api",
  "diap": 7,
  "pregunta": "¿Qué sección del documento indica la dirección real del topic o la cola?",
  "opciones": [
   "servers",
   "operations",
   "channels",
   "components"
  ],
  "correcta": 2,
  "explicacion": "channels = el dónde; operations = send/receive; messages = el sobre y payload.",
  "id": 152,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "async-api",
  "diap": 9,
  "pregunta": "¿Dónde aísla AsyncAPI los detalles propios de cada protocolo (qos MQTT, particiones Kafka)?",
  "opciones": [
   "En bindings",
   "En info",
   "En traits",
   "En el payload"
  ],
  "correcta": 0,
  "explicacion": "Los bindings dan precisión a cambio de portabilidad.",
  "id": 153,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "async-api",
  "diap": 13,
  "pregunta": "Según el material, el riesgo número uno de AsyncAPI es…",
  "opciones": [
   "Vendor lock-in",
   "Spec drift",
   "Latencia del broker",
   "Costo de licencias"
  ],
  "correcta": 1,
  "explicacion": "El YAML se desactualiza respecto al código si no se valida en CI.",
  "id": 154,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "async-api",
  "diap": 13,
  "pregunta": "AsyncAPI frente a un Schema Registry:",
  "opciones": [
   "Lo reemplaza",
   "Es lo mismo",
   "Lo complementa, no lo reemplaza",
   "Lo hace innecesario en Kafka"
  ],
  "correcta": 2,
  "explicacion": "Detecta el cambio incompatible, pero no gestiona versiones conviviendo en producción.",
  "id": 155,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "async-api",
  "diap": 17,
  "pregunta": "Según la conclusión, el valor principal de AsyncAPI es…",
  "opciones": [
   "Documentación bonita",
   "Ejecutar los eventos",
   "Reemplazar el broker",
   "Detectar cambios incompatibles antes de producción"
  ],
  "correcta": 3,
  "explicacion": "Y solo funciona si se integra en el pipeline.",
  "id": 156,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "async-api",
  "diap": 7,
  "pregunta": "Identificador que viaja en las cabeceras de todos los eventos de una transacción:",
  "opciones": [
   "correlationId",
   "messageId",
   "traceparent",
   "operationId"
  ],
  "correcta": 0,
  "explicacion": "Habilita la trazabilidad distribuida.",
  "id": 157,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "cell-based-architecture",
  "diap": 3,
  "pregunta": "¿Qué busca limitar principalmente la arquitectura basada en celdas?",
  "opciones": [
   "La latencia",
   "El blast radius de una falla",
   "El costo de nube",
   "El acoplamiento de código"
  ],
  "correcta": 1,
  "explicacion": "Que un fallo afecte a una fracción de clientes, no al 100%.",
  "id": 158,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "cell-based-architecture",
  "diap": 5,
  "pregunta": "Patrón precursor de cell-based, con la metáfora naval de Nygard (Release It!):",
  "opciones": [
   "Sharding",
   "Circuit breaker",
   "Bulkhead",
   "Strangler fig"
  ],
  "correcta": 2,
  "explicacion": "Bulkhead aísla pools en un proceso; la celda aísla todo el stack.",
  "id": 159,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "cell-based-architecture",
  "diap": 9,
  "pregunta": "Una celda es…",
  "opciones": [
   "Una réplica completa: cómputo, datos y dependencias",
   "Un pool de hilos",
   "Un microservicio",
   "Una zona de disponibilidad"
  ],
  "correcta": 0,
  "explicacion": "Shared-nothing, con estado particionado por una partition key.",
  "id": 160,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "cell-based-architecture",
  "diap": 10,
  "pregunta": "¿Qué componente crea y gestiona las celdas?",
  "opciones": [
   "El cell router",
   "Cada celda",
   "El balanceador",
   "El control plane"
  ],
  "correcta": 3,
  "explicacion": "El router solo enruta; el control plane crea y gestiona.",
  "id": 161,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "cell-based-architecture",
  "diap": 13,
  "pregunta": "¿Por qué con ruteo estático el router no es un SPOF?",
  "opciones": [
   "Está replicado en cada celda",
   "El cliente cachea su celda con TTL",
   "Usa consistencia fuerte",
   "No guarda estado"
  ],
  "correcta": 1,
  "explicacion": "Se pregunta la celda una vez; si el router cae, el tráfico establecido no se entera.",
  "id": 162,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "cell-based-architecture",
  "diap": 9,
  "pregunta": "Ejemplos de partition key en cell-based:",
  "opciones": [
   "customer_id, tenant_id",
   "timestamp, region",
   "request_id, trace_id",
   "IP del cliente"
  ],
  "correcta": 0,
  "explicacion": "Se necesita una partition key natural para repartir clientes.",
  "id": 163,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "cell-based-architecture",
  "diap": 14,
  "pregunta": "¿Cuándo NO conviene cell-based?",
  "opciones": [
   "Multi-tenant con partition key natural",
   "RTO muy bajo",
   "Sistema pequeño o de bajo tráfico",
   "Costo de falla total inaceptable"
  ],
  "correcta": 2,
  "explicacion": "Se justifica por escala y criticidad, no por defecto.",
  "id": 164,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "cell-based-architecture",
  "diap": 17,
  "pregunta": "Trade-off: un cliente 'ballena' en una celda causa…",
  "opciones": [
   "Desbalance de carga",
   "Menos despliegues",
   "Pérdida de datos",
   "Mayor aislamiento"
  ],
  "correcta": 0,
  "explicacion": "Si la partition key no distribuye parejo, una celda se sobrecarga.",
  "id": 165,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "cell-based-architecture",
  "diap": 16,
  "pregunta": "Con 10 celdas y una caída, ¿qué impacto aproximado se espera?",
  "opciones": [
   "100%",
   "50%",
   "~10%",
   "0%"
  ],
  "correcta": 2,
  "explicacion": "1 de 10 celdas ≈ 10% de los clientes afectados.",
  "id": 166,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "cell-based-architecture",
  "diap": 8,
  "pregunta": "Paper de AWS (NSDI '20) que da fundamento académico a las celdas:",
  "opciones": [
   "Release It!",
   "Millions of Tiny Databases",
   "Dynamo",
   "Spanner"
  ],
  "correcta": 1,
  "explicacion": "Brooker, Chen y Ping: Physalia, control plane de EBS.",
  "id": 167,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "cell-based-architecture",
  "diap": 20,
  "pregunta": "Tras su incidente de 2021, Slack organizó sus celdas por…",
  "opciones": [
   "Cliente",
   "Región",
   "Equipo",
   "Availability Zone"
  ],
  "correcta": 3,
  "explicacion": "Puede sacar tráfico de una AZ con granularidad del 1% en segundos.",
  "id": 168,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "edge-computing",
  "diap": 2,
  "pregunta": "Edge computing significa…",
  "opciones": [
   "Procesar cerca de donde se generan o usan los datos",
   "Mover todo a la nube",
   "Usar solo CDN",
   "Ejecutar en el navegador"
  ],
  "correcta": 0,
  "explicacion": "Cerca del dato (cámara, planta) o del usuario (nodo del proveedor).",
  "id": 169,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "edge-computing",
  "diap": 5,
  "pregunta": "¿Qué concepto destaca la coordinación de nodos distribuidos (gateways, nodos intermedios)?",
  "opciones": [
   "Cloud",
   "MEC",
   "Fog",
   "Cloudlet"
  ],
  "correcta": 2,
  "explicacion": "Fog (Cisco, 2012). MEC = cómputo en la red de acceso móvil.",
  "id": 170,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "edge-computing",
  "diap": 3,
  "pregunta": "¿Quién propuso los cloudlets (2009)?",
  "opciones": [
   "Cisco",
   "M. Satyanarayanan",
   "ETSI",
   "Cloudflare"
  ],
  "correcta": 1,
  "explicacion": "Cloudlet: pequeño centro de cómputo cercano al usuario móvil.",
  "id": 171,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "edge-computing",
  "diap": 7,
  "pregunta": "Si una operación consulta repetidamente una base central, su ubicación candidata es…",
  "opciones": [
   "El dispositivo",
   "La CDN",
   "El edge, sin sincronizar",
   "Próxima a esa base de datos"
  ],
  "correcta": 3,
  "explicacion": "La latencia depende del recorrido completo: la ubicación de los datos importa.",
  "id": 172,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "edge-computing",
  "diap": 13,
  "pregunta": "Clasificar imágenes (tarea intensiva) en Serverledge favoreció…",
  "opciones": [
   "Cloud con más cómputo",
   "El nodo edge local",
   "El navegador",
   "Un isolate V8"
  ],
  "correcta": 0,
  "explicacion": "Más cerca no siempre termina antes; validar JSON sí favorece lo local.",
  "id": 173,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "edge-computing",
  "diap": 8,
  "pregunta": "Cloudflare Workers ejecuta código en…",
  "opciones": [
   "Contenedores Docker",
   "Máquinas virtuales",
   "Isolates V8",
   "Wasmtime"
  ],
  "correcta": 2,
  "explicacion": "Serverledge usa contenedores; FunLess, WebAssembly.",
  "id": 174,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "edge-computing",
  "diap": 11,
  "pregunta": "Trade-off de 'menor exposición de datos' en el edge:",
  "opciones": [
   "Más latencia",
   "Más nodos, accesos y secretos que proteger",
   "Menos observabilidad",
   "Mayor costo de red"
  ],
  "correcta": 1,
  "explicacion": "Cada beneficio tiene un costo o condición.",
  "id": 175,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "edge-computing",
  "diap": 15,
  "pregunta": "Un cierre contable con escrituras coordinadas en una base central se ejecutaría…",
  "opciones": [
   "En el edge",
   "En la CDN",
   "En el dispositivo",
   "Cerca de la base central"
  ],
  "correcta": 3,
  "explicacion": "Las escrituras coordinadas y la consistencia condicionan la ubicación.",
  "id": 176,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "edge-computing",
  "diap": 17,
  "pregunta": "Resultado de la PoC Workers vs Render: la mediana bajó entre…",
  "opciones": [
   "5% y 10%",
   "27% y 38%",
   "50% y 60%",
   "80% y 90%"
  ],
  "correcta": 1,
  "explicacion": "27,39 % a 38,35 % menos en la p50, sin errores.",
  "id": 177,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "edge-computing",
  "diap": 18,
  "pregunta": "Conclusión del mazo: la ubicación del cómputo se elige con…",
  "opciones": [
   "Requisitos y mediciones",
   "La moda del mercado",
   "El proveedor más barato",
   "Siempre lo más cerca"
  ],
  "correcta": 0,
  "explicacion": "Acercar ayuda; las dependencias condicionan.",
  "id": 178,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "graphql",
  "diap": 3,
  "pregunta": "¿Cuántos endpoints expone normalmente una API GraphQL?",
  "opciones": [
   "Uno por recurso",
   "Uno por versión",
   "Uno solo (/graphql)",
   "Uno por tipo del schema"
  ],
  "correcta": 2,
  "explicacion": "Un único endpoint para toda la API.",
  "id": 179,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "graphql",
  "diap": 4,
  "pregunta": "¿Qué empresa creó GraphQL en 2012?",
  "opciones": [
   "Facebook",
   "GitHub",
   "Netflix",
   "Google"
  ],
  "correcta": 0,
  "explicacion": "Para su app móvil, que hacía demasiadas peticiones REST.",
  "id": 180,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "graphql",
  "diap": 5,
  "pregunta": "Funciones que conectan cada campo del schema con las fuentes de datos reales:",
  "opciones": [
   "Introspección",
   "Resolvers",
   "Mutations",
   "Directivas"
  ],
  "correcta": 1,
  "explicacion": "Los 4 pilares: esquema y tipos, consultas declarativas, resolvers, introspección.",
  "id": 181,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "graphql",
  "diap": 5,
  "pregunta": "Capacidad de GraphQL de consultar su propio esquema (autocompletado, herramientas):",
  "opciones": [
   "Federation",
   "Resolvers",
   "Batching",
   "Introspección"
  ],
  "correcta": 3,
  "explicacion": "La API se autodescribe.",
  "id": 182,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "graphql",
  "diap": 10,
  "pregunta": "Problema típico de REST que GraphQL evita:",
  "opciones": [
   "Caché HTTP",
   "Over-fetching y under-fetching",
   "Tipado fuerte",
   "Un solo endpoint"
  ],
  "correcta": 1,
  "explicacion": "El cliente elige exactamente los campos que necesita.",
  "id": 183,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "graphql",
  "diap": 8,
  "pregunta": "Desventaja de GraphQL según el material:",
  "opciones": [
   "Caché HTTP más compleja y problema N+1",
   "No admite relaciones",
   "Requiere versionar /v1, /v2",
   "Sin tipado"
  ],
  "correcta": 0,
  "explicacion": "Además: curva de aprendizaje, consultas profundas costosas, overhead.",
  "id": 184,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "graphql",
  "diap": 12,
  "pregunta": "¿Cuándo es preferible REST frente a GraphQL?",
  "opciones": [
   "Muchos datos anidados",
   "Clientes con necesidades distintas",
   "CRUD simple y caché HTTP importante",
   "Redes lentas"
  ],
  "correcta": 2,
  "explicacion": "REST: recursos simples, caché nativa, menor complejidad.",
  "id": 185,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "graphql",
  "diap": 10,
  "pregunta": "¿Cómo evoluciona habitualmente una API GraphQL?",
  "opciones": [
   "Con /v1 y /v2",
   "Con un endpoint nuevo",
   "Duplicando el schema",
   "Evolucionando el esquema, sin versionar"
  ],
  "correcta": 3,
  "explicacion": "REST suele versionar en la URL; GraphQL evoluciona el schema.",
  "id": 186,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "graphql",
  "diap": 11,
  "pregunta": "Para un autor y sus libros, REST usó 2 peticiones; GraphQL usó…",
  "opciones": [
   "1",
   "2",
   "3",
   "Depende del resolver"
  ],
  "correcta": 0,
  "explicacion": "Relaciones anidadas en una sola petición.",
  "id": 187,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "graphql",
  "diap": 4,
  "pregunta": "¿Desde 2018 quién gobierna GraphQL?",
  "opciones": [
   "Meta",
   "La GraphQL Foundation",
   "Apollo",
   "La CNCF"
  ],
  "correcta": 1,
  "explicacion": "Facebook lo cedió para asegurar gobernanza neutral.",
  "id": 188,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "mcp",
  "diap": 2,
  "pregunta": "Analogía con la que se presenta MCP:",
  "opciones": [
   "El TCP/IP de los agentes",
   "El USB-C para la IA",
   "El REST de los LLM",
   "El Docker de los modelos"
  ],
  "correcta": 1,
  "explicacion": "Una interfaz única universal para conectar asistentes con herramientas.",
  "id": 189,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "mcp",
  "diap": 3,
  "pregunta": "Con 3 asistentes y 3 herramientas, ¿cuántas integraciones hay con MCP?",
  "opciones": [
   "9",
   "3",
   "1",
   "6"
  ],
  "correcta": 3,
  "explicacion": "Sin estándar son N×M = 9; con MCP, N+M = 6.",
  "id": 190,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "mcp",
  "diap": 4,
  "pregunta": "Componente MCP que mantiene una relación 1:1 con un servidor específico:",
  "opciones": [
   "MCP Client",
   "MCP Host",
   "MCP Server",
   "MCP Gateway"
  ],
  "correcta": 0,
  "explicacion": "El Host (p. ej. Claude Desktop, VS Code) orquesta varios clientes.",
  "id": 191,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "mcp",
  "diap": 5,
  "pregunta": "¿Qué estándar de mensajería usa MCP?",
  "opciones": [
   "gRPC",
   "GraphQL",
   "JSON-RPC 2.0",
   "SOAP"
  ],
  "correcta": 2,
  "explicacion": "Con transportes stdio (local) y Streamable HTTP (remoto).",
  "id": 192,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "mcp",
  "diap": 6,
  "pregunta": "Primitiva MCP de datos contextuales de solo lectura (p. ej. el README de un repo):",
  "opciones": [
   "Tools",
   "Resources",
   "Prompts",
   "Elicitation"
  ],
  "correcta": 1,
  "explicacion": "Tools ejecutan acciones; Prompts son plantillas; Elicitation pide validación al usuario.",
  "id": 193,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "mcp",
  "diap": 9,
  "pregunta": "Diferencia MCP vs A2A:",
  "opciones": [
   "MCP conecta agente-herramienta; A2A coordina agente-agente",
   "Son lo mismo",
   "A2A conecta herramientas; MCP coordina agentes",
   "MCP es propietario; A2A es abierto"
  ],
  "correcta": 0,
  "explicacion": "A2A: negociación, delegación y colaboración entre IAs.",
  "id": 194,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "mcp",
  "diap": 7,
  "pregunta": "Cambio de la especificación 2026-07-28 de MCP:",
  "opciones": [
   "De JSON-RPC a gRPC",
   "De stdio a WebSockets",
   "De abierto a propietario",
   "De conexión stateful a mensajería stateless"
  ],
  "correcta": 3,
  "explicacion": "Metadatos en cada petición (_meta): escalamiento horizontal transparente.",
  "id": 195,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "mcp",
  "diap": 10,
  "pregunta": "Riesgo de seguridad de MCP mencionado en los trade-offs:",
  "opciones": [
   "SQL injection",
   "Tool poisoning y suplantación",
   "XSS",
   "Clickjacking"
  ],
  "correcta": 1,
  "explicacion": "Además, ~120 ms de overhead por llamada.",
  "id": 196,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "mcp",
  "diap": 11,
  "pregunta": "En la PoC, al cambiar de Llama 3.1 8B a Claude, ¿qué cambió?",
  "opciones": [
   "El servidor MCP",
   "El protocolo",
   "Solo el cliente del Host",
   "El transporte"
  ],
  "correcta": 2,
  "explicacion": "Portabilidad: independiente del modelo de IA subyacente.",
  "id": 197,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "mcp",
  "diap": 2,
  "pregunta": "¿Quién gobierna hoy MCP?",
  "opciones": [
   "Agentic AI Foundation (Linux Foundation)",
   "Anthropic en exclusiva",
   "OpenAI",
   "W3C"
  ],
  "correcta": 0,
  "explicacion": "Creado por Anthropic y transferido como estándar abierto.",
  "id": 198,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "microfrontends",
  "diap": 3,
  "pregunta": "Micro Frontends divide una aplicación en…",
  "opciones": [
   "Componentes React separados",
   "Unidades funcionales independientes desplegables",
   "Capas técnicas",
   "Páginas estáticas"
  ],
  "correcta": 1,
  "explicacion": "No son simplemente componentes React separados.",
  "id": 199,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "microfrontends",
  "diap": 5,
  "pregunta": "Pieza que orquesta la experiencia final, el enrutamiento y los layouts globales:",
  "opciones": [
   "Remote",
   "Event bus",
   "Shared dependencies",
   "Shell / Host"
  ],
  "correcta": 3,
  "explicacion": "Los remotes implementan los dominios funcionales.",
  "id": 200,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "microfrontends",
  "diap": 6,
  "pregunta": "En integración dinámica (runtime), el Shell…",
  "opciones": [
   "Descarga los remotes en tiempo de ejecución",
   "Compila los remotes en build-time",
   "Copia el código fuente",
   "Usa iframes obligatoriamente"
  ],
  "correcta": 0,
  "explicacion": "En la PoC con @module-federation/vite.",
  "id": 201,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "microfrontends",
  "diap": 7,
  "pregunta": "¿Cómo comparten información los MFE sin dependencia directa en la PoC?",
  "opciones": [
   "Imports cruzados",
   "Una BD compartida",
   "Un event bus",
   "Variables globales"
  ],
  "correcta": 2,
  "explicacion": "Eventos como MOTOR_TASK_SELECTED y EEG_WINDOW_READY.",
  "id": 202,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "microfrontends",
  "diap": 8,
  "pregunta": "Frase clave del mazo sobre la complejidad en Micro Frontends:",
  "opciones": [
   "La elimina",
   "No la elimina, la redistribuye",
   "La duplica",
   "La traslada al backend"
  ],
  "correcta": 1,
  "explicacion": "Gana autonomía y despliegue independiente; cuesta integración y gobernanza.",
  "id": 203,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "microfrontends",
  "diap": 10,
  "pregunta": "¿Quién introdujo públicamente el término 'micro frontends' (Technology Radar, 2016)?",
  "opciones": [
   "ThoughtWorks",
   "Zalando",
   "Single-spa",
   "Spotify"
  ],
  "correcta": 0,
  "explicacion": "Cam Jackson dio la definición moderna en 2019.",
  "id": 204,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "microfrontends",
  "diap": 10,
  "pregunta": "Creador de Module Federation:",
  "opciones": [
   "Cam Jackson",
   "Luca Mezzalira",
   "Joel Denning",
   "Zackary Jackson"
  ],
  "correcta": 3,
  "explicacion": "Facilitó compartir módulos entre builds independientes en runtime.",
  "id": 205,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "microfrontends",
  "diap": 5,
  "pregunta": "En la anatomía de MFE, la definición estricta de props, tipos y eventos son los…",
  "opciones": [
   "Remotes",
   "Contracts",
   "Layouts",
   "Shared dependencies"
  ],
  "correcta": 1,
  "explicacion": "Shared dependencies = librerías comunes compartidas en runtime.",
  "id": 206,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "microfrontends",
  "diap": 19,
  "pregunta": "Prueba de tolerancia a fallos en la PoC:",
  "opciones": [
   "El fallo de un remote no tumba toda la app",
   "El Shell se reinicia solo",
   "Todos los MFE fallan juntos",
   "Se recompila el bundle"
  ],
  "correcta": 0,
  "explicacion": "Aislamiento de fallos: un remote caído ≠ caída total.",
  "id": 207,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "microfrontends",
  "diap": 4,
  "pregunta": "Característica del frontend monolítico frente a MFE:",
  "opciones": [
   "Despliegues separados",
   "Límites funcionales definidos",
   "Un único ciclo de despliegue",
   "Aplicaciones independientes"
  ],
  "correcta": 2,
  "explicacion": "El monolito: un proyecto, alto acoplamiento potencial, un despliegue.",
  "id": 208,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "monolitos-modulares",
  "diap": 3,
  "pregunta": "Diferencia clave entre monolito tradicional y modular:",
  "opciones": [
   "El modular tiene varias unidades de despliegue",
   "El modular se organiza por áreas de negocio",
   "El tradicional usa DDD",
   "El modular no tiene BD"
  ],
  "correcta": 1,
  "explicacion": "El tradicional se organiza por capas técnicas.",
  "id": 209,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "monolitos-modulares",
  "diap": 5,
  "pregunta": "¿Cuántas unidades de despliegue tiene un monolito modular?",
  "opciones": [
   "Una",
   "Una por módulo",
   "Una por dominio y subdominio",
   "Depende del equipo"
  ],
  "correcta": 0,
  "explicacion": "Despliegue único, partición por dominios, módulos autocontenidos, límites claros.",
  "id": 210,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "monolitos-modulares",
  "diap": 7,
  "pregunta": "Riesgo del patrón de interacción peer-to-peer entre módulos:",
  "opciones": [
   "Lógica concentrada",
   "Un punto único de falla",
   "Erosión de límites por acoplamiento",
   "Latencia de red"
  ],
  "correcta": 2,
  "explicacion": "Con mediador, el riesgo es que todos dependan del mediador.",
  "id": 211,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "monolitos-modulares",
  "diap": 7,
  "pregunta": "Riesgo del patrón mediador entre módulos:",
  "opciones": [
   "Erosión de límites",
   "Duplicación de datos",
   "Despliegues separados",
   "Lógica concentrada en el mediador"
  ],
  "correcta": 3,
  "explicacion": "Todos terminan dependiendo del mediador.",
  "id": 212,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "monolitos-modulares",
  "diap": 8,
  "pregunta": "Topología de datos con mayor independencia y mayor complejidad:",
  "opciones": [
   "Datos por módulo",
   "Base compartida",
   "Caché global",
   "Un solo esquema"
  ],
  "correcta": 0,
  "explicacion": "La base compartida es la opción frecuente y simple.",
  "id": 213,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "monolitos-modulares",
  "diap": 9,
  "pregunta": "Trade-off del monolito modular:",
  "opciones": [
   "Escala cada módulo por separado",
   "No permite escalar módulos de forma independiente",
   "Alta tolerancia a fallos",
   "Costo de infra alto"
  ],
  "correcta": 1,
  "explicacion": "Una falla grave puede afectar toda la aplicación.",
  "id": 214,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "monolitos-modulares",
  "diap": 10,
  "pregunta": "¿Cuándo NO usar un monolito modular?",
  "opciones": [
   "Tiempo y presupuesto limitados",
   "Equipos de dominio",
   "Dirección arquitectónica incierta",
   "Alta escalabilidad o elasticidad"
  ],
  "correcta": 3,
  "explicacion": "Tampoco con alto nivel de tolerancia a fallos.",
  "id": 215,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "monolitos-modulares",
  "diap": 2,
  "pregunta": "¿Quién escribió en 1972 sobre los criterios para descomponer sistemas en módulos?",
  "opciones": [
   "Eric Evans",
   "David Parnas",
   "Simon Brown",
   "Martin Fowler"
  ],
  "correcta": 1,
  "explicacion": "On the Criteria To Be Used in Decomposing Systems into Modules (CACM).",
  "id": 216,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "monolitos-modulares",
  "diap": 9,
  "pregunta": "Según el mazo, el monolito modular puede servir como…",
  "opciones": [
   "Reemplazo definitivo de microservicios",
   "Estilo solo para startups",
   "Puente hacia microservicios",
   "Alternativa a DDD"
  ],
  "correcta": 2,
  "explicacion": "Evolución: puente hacia microservicios.",
  "id": 217,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "monolitos-modulares",
  "diap": 11,
  "pregunta": "En el caso práctico 'Flujo Tarjetas', ¿cómo se comunican cards y card-fulfillment?",
  "opciones": [
   "Eventos de dominio",
   "BD compartida",
   "Llamadas HTTP",
   "Archivos"
  ],
  "correcta": 0,
  "explicacion": "PhysicalCardRequested y ActivationCodeGenerated.",
  "id": 218,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "open-telemetry",
  "diap": 2,
  "pregunta": "Las tres señales de OpenTelemetry son…",
  "opciones": [
   "Alerts, dashboards, SLOs",
   "Traces, metrics, logs",
   "CPU, memoria, red",
   "Spans, samples, sinks"
  ],
  "correcta": 1,
  "explicacion": "Traces: recorrido; metrics: mediciones; logs: eventos.",
  "id": 219,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "open-telemetry",
  "diap": 2,
  "pregunta": "¿OpenTelemetry es un backend de observabilidad?",
  "opciones": [
   "Sí, reemplaza a Jaeger",
   "Sí, almacena y visualiza",
   "No: recopila, procesa y exporta telemetría",
   "Solo para métricas"
  ],
  "correcta": 2,
  "explicacion": "Envía datos a distintos backends (Prometheus, Jaeger, Elastic…).",
  "id": 220,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "open-telemetry",
  "diap": 3,
  "pregunta": "OpenTelemetry nació en 2019 de la fusión de…",
  "opciones": [
   "OpenTracing y OpenCensus",
   "Jaeger y Zipkin",
   "Prometheus y Grafana",
   "Elastic y Kibana"
  ],
  "correcta": 0,
  "explicacion": "Bajo la CNCF.",
  "id": 221,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "open-telemetry",
  "diap": 5,
  "pregunta": "Operación individual dentro de un trace, con duración y atributos:",
  "opciones": [
   "Context",
   "Sample",
   "Metric",
   "Span"
  ],
  "correcta": 3,
  "explicacion": "Un trace es el recorrido completo; un span, una operación.",
  "id": 222,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "open-telemetry",
  "diap": 5,
  "pregunta": "Concepto que controla cuánto dato de telemetría se recopila o conserva:",
  "opciones": [
   "Instrumentación",
   "Sampling",
   "Contexto",
   "Exporter"
  ],
  "correcta": 1,
  "explicacion": "Menos sampling = más información y mayor costo.",
  "id": 223,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "open-telemetry",
  "diap": 7,
  "pregunta": "Componente de OTel que recibe, procesa, filtra y exporta telemetría:",
  "opciones": [
   "API",
   "SDK",
   "Collector",
   "Backend"
  ],
  "correcta": 2,
  "explicacion": "Aplicación → API/SDK → Collector → Backend.",
  "id": 224,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "open-telemetry",
  "diap": 8,
  "pregunta": "Beneficio de OTel frente a vendor lock-in:",
  "opciones": [
   "Instrumentas una vez y cambias de backend",
   "Incluye su propio backend",
   "Elimina la necesidad de logs",
   "Solo funciona con un proveedor"
  ],
  "correcta": 0,
  "explicacion": "Estándar neutral.",
  "id": 225,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "open-telemetry",
  "diap": 14,
  "pregunta": "La pregunta '¿por qué está ocurriendo este comportamiento?' corresponde a…",
  "opciones": [
   "Monitoring",
   "Alerting",
   "Logging",
   "Observability"
  ],
  "correcta": 3,
  "explicacion": "Monitoring: ¿funciona dentro de lo esperado?",
  "id": 226,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "open-telemetry",
  "diap": 13,
  "pregunta": "Trade-off de 'más instrumentación' en OTel:",
  "opciones": [
   "Menos visibilidad",
   "Más overhead",
   "Menos almacenamiento",
   "Menos infraestructura"
  ],
  "correcta": 1,
  "explicacion": "Mayor visibilidad a cambio de más overhead.",
  "id": 227,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "open-telemetry",
  "diap": 6,
  "pregunta": "'¿Qué pasó con esta solicitud?' se responde principalmente con…",
  "opciones": [
   "Traces",
   "Metrics",
   "Logs",
   "Health checks"
  ],
  "correcta": 0,
  "explicacion": "Permiten seguir el recorrido y localizar latencias.",
  "id": 228,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "platform-architecture",
  "diap": 2,
  "pregunta": "Beneficio de Platform Architecture para quien crea un servicio:",
  "opciones": [
   "Escribe su propia seguridad",
   "Elige su stack libremente",
   "Solo escribe lógica de negocio",
   "No necesita despliegue"
  ],
  "correcta": 2,
  "explicacion": "Menos carga cognitiva: lo transversal vive en la plataforma.",
  "id": 229,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "platform-architecture",
  "diap": 3,
  "pregunta": "Patrón de Chris Richardson: librería con lo transversal (logs, métricas, errores):",
  "opciones": [
   "Microservice Chassis",
   "Sidecar",
   "Service mesh",
   "Strangler fig"
  ],
  "correcta": 0,
  "explicacion": "En la PoC, el chasis en Node.js/Express.",
  "id": 230,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "platform-architecture",
  "diap": 3,
  "pregunta": "Libro de Skelton y Pais: la plataforma reduce la carga cognitiva de los equipos.",
  "opciones": [
   "Accelerate",
   "Release It!",
   "Building Microservices",
   "Team Topologies"
  ],
  "correcta": 3,
  "explicacion": "Team Topologies, 2019.",
  "id": 231,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "platform-architecture",
  "diap": 5,
  "pregunta": "¿Cuál NO es una de las 4 propiedades de Platform Architecture?",
  "opciones": [
   "Simplicidad",
   "Elasticidad",
   "Mantenibilidad",
   "Evolutividad"
  ],
  "correcta": 1,
  "explicacion": "Son simplicidad, resiliencia, mantenibilidad y evolutividad.",
  "id": 232,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "platform-architecture",
  "diap": 12,
  "pregunta": "Trade-off del API Gateway único (ADR 0001):",
  "opciones": [
   "Seguridad distinta por servicio",
   "Punto único de falla y un salto extra",
   "Más código en cada servicio",
   "Sin rate limiting"
  ],
  "correcta": 1,
  "explicacion": "Mitigación: réplicas y balanceador.",
  "id": 233,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "platform-architecture",
  "diap": 13,
  "pregunta": "Trade-off del chasis compartido (ADR 0002):",
  "opciones": [
   "Un cambio incompatible afecta a todos",
   "Cada servicio tarda días en crearse",
   "No hay métricas",
   "Mayor libertad de stack"
  ],
  "correcta": 0,
  "explicacion": "Mitigación: versionado semántico y CI.",
  "id": 234,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "platform-architecture",
  "diap": 2,
  "pregunta": "En la PoC, los timeouts del gateway bajaron la espera con users caído de…",
  "opciones": [
   "5 s a 1 s",
   "30 s a 10 s",
   "75 s a ~4 s",
   "120 s a 60 s"
  ],
  "correcta": 2,
  "explicacion": "504 en ~4 s en lugar de esperar 75 s.",
  "id": 235,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "platform-architecture",
  "diap": 17,
  "pregunta": "Regla práctica: una función entra a la plataforma cuando…",
  "opciones": [
   "Es nueva y experimental",
   "Varía mucho entre servicios",
   "La pide un solo equipo",
   "Su reutilización es alta y su variabilidad baja"
  ],
  "correcta": 3,
  "explicacion": "No conviene con 1–2 servicios o producto en exploración.",
  "id": 236,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "platform-architecture",
  "diap": 19,
  "pregunta": "Conclusión: Platform Architecture cambia ___ por ___.",
  "opciones": [
   "Flexibilidad por consistencia",
   "Consistencia por flexibilidad",
   "Costo por velocidad",
   "Seguridad por rendimiento"
  ],
  "correcta": 0,
  "explicacion": "Separar plataforma de aplicaciones.",
  "id": 237,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "platform-architecture",
  "diap": 7,
  "pregunta": "Portal interno de desarrolladores liberado por Spotify en 2020:",
  "opciones": [
   "Zuul",
   "Backstage",
   "Kong",
   "Envoy"
  ],
  "correcta": 1,
  "explicacion": "Zuul es el gateway de Netflix; Kong, el gateway de la PoC.",
  "id": 238,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "policy-as-code",
  "diap": 2,
  "pregunta": "Policy as Code expresa una regla en un formato que…",
  "opciones": [
   "Solo un humano interpreta",
   "Un motor puede evaluar y convertir en decisión",
   "Se guarda en un PDF",
   "Reemplaza al sistema que aplica"
  ],
  "correcta": 1,
  "explicacion": "La regla se vuelve una condición evaluable.",
  "id": 239,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "policy-as-code",
  "diap": 7,
  "pregunta": "En Policy as Code, el componente que analiza la entrada y responde es el…",
  "opciones": [
   "PEP",
   "Policy gate",
   "PDP",
   "Pipeline"
  ],
  "correcta": 2,
  "explicacion": "PDP = motor de decisión; PEP = punto de aplicación que permite o bloquea.",
  "id": 240,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "policy-as-code",
  "diap": 3,
  "pregunta": "Frase clave sobre los roles en Policy as Code:",
  "opciones": [
   "El motor decide; el sistema ejecuta la decisión",
   "El motor decide y ejecuta",
   "El sistema decide; el motor registra",
   "El responsable ejecuta cada caso"
  ],
  "correcta": 0,
  "explicacion": "API, Kubernetes, pipeline o aplicación aplican el resultado.",
  "id": 241,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "policy-as-code",
  "diap": 5,
  "pregunta": "¿En qué lenguaje se escriben las reglas de OPA?",
  "opciones": [
   "HCL",
   "CEL",
   "YAML",
   "Rego"
  ],
  "correcta": 3,
  "explicacion": "Kyverno usa YAML/CEL; Sentinel es de HashiCorp.",
  "id": 242,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "policy-as-code",
  "diap": 5,
  "pregunta": "Las tres decisiones que devuelve OPA en la PoC:",
  "opciones": [
   "ALLOW, WARNING, DENY",
   "PASS, FAIL, SKIP",
   "OK, RETRY, ABORT",
   "GRANT, AUDIT, REVOKE"
  ],
  "correcta": 0,
  "explicacion": "Permitir, advertir, bloquear.",
  "id": 243,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "policy-as-code",
  "diap": 9,
  "pregunta": "Motor de políticas del ecosistema HashiCorp (Terraform, Vault):",
  "opciones": [
   "Kyverno",
   "Cedar",
   "Sentinel",
   "Gatekeeper"
  ],
  "correcta": 2,
  "explicacion": "Cedar y AWS Verified Permissions: autorización de aplicaciones.",
  "id": 244,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "policy-as-code",
  "diap": 7,
  "pregunta": "'Shift left' en Policy as Code significa…",
  "opciones": [
   "Revisar seguridad antes del despliegue",
   "Mover reglas al cliente",
   "Aplicar políticas en producción",
   "Delegar a otro equipo"
  ],
  "correcta": 0,
  "explicacion": "Policy gate = control automático dentro del pipeline.",
  "id": 245,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "policy-as-code",
  "diap": 15,
  "pregunta": "En la PoC, ¿qué pasa con SSH 22 abierto a 0.0.0.0/0?",
  "opciones": [
   "WARNING",
   "Se ignora",
   "Se corrige solo",
   "DENY: detiene el workflow"
  ],
  "correcta": 3,
  "explicacion": "WARNING (p. ej. nombre sin prefijo) queda visible pero no falla por sí solo.",
  "id": 246,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "policy-as-code",
  "diap": 10,
  "pregunta": "Desventaja de Policy as Code según el material:",
  "opciones": [
   "Decisiones inconsistentes",
   "Falsos positivos y exceso de alertas",
   "Sin evidencia para auditoría",
   "Cambios no trazables"
  ],
  "correcta": 1,
  "explicacion": "También: curva de Rego, dependencia del formato de entrada, excepciones eternas.",
  "id": 247,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "policy-as-code",
  "diap": 4,
  "pregunta": "Año en que OPA alcanzó el estado de proyecto graduado en la CNCF:",
  "opciones": [
   "2016",
   "2018",
   "2021",
   "2024"
  ],
  "correcta": 2,
  "explicacion": "Comienza en 2016, entra a CNCF en 2018, graduado en 2021.",
  "id": 248,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "rag-and-vector-databases",
  "diap": 4,
  "pregunta": "¿Qué significa RAG?",
  "opciones": [
   "Retrieval-Augmented Generation",
   "Random Access Graph",
   "Reasoning And Grounding",
   "Ranked Answer Generation"
  ],
  "correcta": 0,
  "explicacion": "Retrieval busca, Augmented junta con la pregunta, Generation responde.",
  "id": 249,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "rag-and-vector-databases",
  "diap": 3,
  "pregunta": "¿Qué problema resuelve RAG en un bot institucional?",
  "opciones": [
   "Reducir el tamaño del modelo",
   "Usar datos privados y vigentes, evitando respuestas falsas",
   "Eliminar el prompt",
   "Entrenar el modelo desde cero"
  ],
  "correcta": 1,
  "explicacion": "Respuestas acertadas con información interna y actualizada.",
  "id": 250,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "rag-and-vector-databases",
  "diap": 7,
  "pregunta": "En la Fase 1 (indexación), ¿qué paso parte el texto en piezas pequeñas?",
  "opciones": [
   "Embedding",
   "Retrieval",
   "Chunking",
   "Reranking"
  ],
  "correcta": 2,
  "explicacion": "Documents → Chunking → Embedding → Vector Database.",
  "id": 251,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "rag-and-vector-databases",
  "diap": 7,
  "pregunta": "En la Fase 2, la pregunta del usuario se convierte en vector…",
  "opciones": [
   "Con un modelo distinto al de los documentos",
   "Solo si es larga",
   "No se convierte",
   "En el mismo espacio vectorial de los chunks"
  ],
  "correcta": 3,
  "explicacion": "Así se pueden comparar por similitud.",
  "id": 252,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "rag-and-vector-databases",
  "diap": 13,
  "pregunta": "¿Cuál NO es una medida de distancia entre vectores mencionada?",
  "opciones": [
   "Similitud coseno",
   "Distancia de Levenshtein",
   "Producto punto",
   "Euclidiana"
  ],
  "correcta": 1,
  "explicacion": "Levenshtein es distancia de edición entre cadenas, no entre vectores.",
  "id": 253,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "rag-and-vector-databases",
  "diap": 12,
  "pregunta": "El resultado del retrieval en la Vector DB son los…",
  "opciones": [
   "Top K chunks",
   "Pesos del modelo",
   "Tokens de salida",
   "Prompts del sistema"
  ],
  "correcta": 0,
  "explicacion": "Los K fragmentos más similares a la pregunta.",
  "id": 254,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "rag-and-vector-databases",
  "diap": 15,
  "pregunta": "En la etapa Augmentation, el prompt al LLM combina…",
  "opciones": [
   "Solo la pregunta",
   "Solo los documentos",
   "Top K chunks + instrucciones + pregunta",
   "Los embeddings crudos"
  ],
  "correcta": 2,
  "explicacion": "El LLM genera la respuesta grounded en ese contexto.",
  "id": 255,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "rag-and-vector-databases",
  "diap": 5,
  "pregunta": "Paper de 2020 (Patrick Lewis) que dio origen al término RAG:",
  "opciones": [
   "Attention Is All You Need",
   "Textbooks Are All You Need",
   "Millions of Tiny Databases",
   "RAG for Knowledge-Intensive NLP Tasks"
  ],
  "correcta": 3,
  "explicacion": "FAISS (Facebook, 2017) es la búsqueda de similitud eficiente previa.",
  "id": 256,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "rag-and-vector-databases",
  "diap": 10,
  "pregunta": "¿Cuál es un criterio para elegir el modelo de embedding según el material?",
  "opciones": [
   "Idioma del texto",
   "Color de la interfaz",
   "Número de usuarios",
   "Versión de Python"
  ],
  "correcta": 0,
  "explicacion": "También largo del texto, modalidad del dato, infraestructura y costos.",
  "id": 257,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "rag-and-vector-databases",
  "diap": 17,
  "pregunta": "Trade-off: subir el Top-K da mayor recall pero…",
  "opciones": [
   "Elimina el ruido",
   "Más ruido y contexto en el prompt",
   "Menos contexto",
   "Sin efecto"
  ],
  "correcta": 1,
  "explicacion": "Top-K bajo da menos ruido pero puede perder información relevante.",
  "id": 258,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "slm",
  "diap": 2,
  "pregunta": "Según el material, un SLM tiene menos de…",
  "opciones": [
   "1 mil millones de parámetros",
   "100 millones de parámetros",
   "10 mil millones de parámetros",
   "100 mil millones de parámetros"
  ],
  "correcta": 2,
  "explicacion": "Optimizado para hardware restringido o local.",
  "id": 259,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "slm",
  "diap": 2,
  "pregunta": "Técnica que reduce la precisión de FP16 a INT8/INT4 (GGUF, GPTQ, AWQ):",
  "opciones": [
   "LoRA",
   "Destilación",
   "Curaduría sintética",
   "Cuantización post-entrenamiento"
  ],
  "correcta": 3,
  "explicacion": "Reduce la huella en VRAM un 60–70 %.",
  "id": 260,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "slm",
  "diap": 2,
  "pregunta": "Técnica en que un LLM 'profesor' entrena a un SLM 'estudiante':",
  "opciones": [
   "Destilación de conocimiento",
   "LoRA",
   "Cuantización",
   "RAG"
  ],
  "correcta": 0,
  "explicacion": "Conserva rendimiento con menor tamaño.",
  "id": 261,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "slm",
  "diap": 2,
  "pregunta": "LoRA permite fine-tuning en GPUs de consumo porque…",
  "opciones": [
   "Elimina capas del modelo",
   "Congela el modelo base y entrena matrices pequeñas",
   "Cuantiza a INT4",
   "Usa datos sintéticos"
  ],
  "correcta": 1,
  "explicacion": "Low-Rank Adaptation (Hu et al., 2021).",
  "id": 262,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "slm",
  "diap": 3,
  "pregunta": "Modelo de 1.3B que mostró el valor de datos sintéticos curados (2023):",
  "opciones": [
   "LLaMA",
   "Gemma",
   "Phi-1",
   "Mistral"
  ],
  "correcta": 2,
  "explicacion": "'Textbooks Are All You Need'.",
  "id": 263,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "slm",
  "diap": 6,
  "pregunta": "Trade-off de disponibilidad de un SLM local:",
  "opciones": [
   "Depende de APIs externas",
   "Sin SLA externo y riesgo de Out of Memory local",
   "Latencia de red alta",
   "Costo por token"
  ],
  "correcta": 1,
  "explicacion": "Ganancia: funciona 100% offline.",
  "id": 264,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "slm",
  "diap": 6,
  "pregunta": "Trade-off de escalabilidad de un SLM local:",
  "opciones": [
   "No escala elásticamente ante picos (hardware cap)",
   "Costo por token impredecible",
   "Requiere internet",
   "SLA del proveedor"
  ],
  "correcta": 0,
  "explicacion": "Ganancia: costos fijos e infraestructura predecible.",
  "id": 265,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "slm",
  "diap": 6,
  "pregunta": "Limitación de exactitud (accuracy) de un SLM que suele requerir…",
  "opciones": [
   "Más GPUs",
   "Cuantización",
   "Un API Gateway",
   "Integración con RAG"
  ],
  "correcta": 3,
  "explicacion": "Memoria paramétrica limitada.",
  "id": 266,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "slm",
  "diap": 4,
  "pregunta": "Herramienta de Gerganov para inferencia optimizada en C++ (CPU/GPU):",
  "opciones": [
   "vLLM",
   "llama.cpp",
   "Ollama",
   "Hugging Face"
  ],
  "correcta": 1,
  "explicacion": "Ollama/vLLM: despliegue local y orquestación.",
  "id": 267,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "slm",
  "diap": 7,
  "pregunta": "Caso real: SLM on-device de ~3B parámetros para tareas 100% locales:",
  "opciones": [
   "SoftBank",
   "Bayer",
   "Apple Intelligence",
   "Infosys"
  ],
  "correcta": 2,
  "explicacion": "SoftBank: manuales en iPhones; Bayer: E.L.Y. con Phi.",
  "id": 268,
  "modulo": "4-tendencias-de-arquitectura"
 },
 {
  "mazo": "1-fundamentos-de-estilos",
  "diap": 5,
  "pregunta": "¿Qué diferencia a un estilo de un patrón de arquitectura?",
  "opciones": [
   "Son sinónimos exactos",
   "El patrón es más general que el estilo",
   "El estilo es la estructura general; el patrón resuelve algo puntual dentro",
   "El estilo solo describe la base de datos"
  ],
  "correcta": 2,
  "explicacion": "Estilo = organización general de UI, backend y datos; los patrones son estructuras de nivel inferior dentro de un estilo.",
  "id": 269,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "1-fundamentos-de-estilos",
  "diap": 6,
  "pregunta": "En la jerarquía del curso, CQRS dentro de microservicios es un…",
  "opciones": [
   "Estilo de arquitectura",
   "Patrón de diseño",
   "Patrón de arquitectura",
   "Cuanto arquitectónico"
  ],
  "correcta": 2,
  "explicacion": "Estilo (Microservices) → patrón de arquitectura (CQRS, Event forward) → patrones de diseño (Builder, Factory…).",
  "id": 270,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "1-fundamentos-de-estilos",
  "diap": 9,
  "pregunta": "¿Cómo se llama la ausencia de estructura arquitectónica perceptible?",
  "opciones": [
   "Big Ball of Mud",
   "Arquitectura unitaria",
   "Antipatrón sumidero",
   "Monolito distribuido"
  ],
  "correcta": 0,
  "explicacion": "Big Ball of Mud: antipatrón de Foote y Yoder (1997), código espagueti sin estructura.",
  "id": 271,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "1-fundamentos-de-estilos",
  "diap": 13,
  "pregunta": "¿Dónde sobreviven hoy las arquitecturas unitarias?",
  "opciones": [
   "Aplicaciones web de alto tráfico",
   "Plataformas SaaS multi-tenant",
   "Sistemas basados en eventos",
   "Sistemas embebidos y entornos muy restringidos"
  ],
  "correcta": 3,
  "explicacion": "Existen pocas arquitecturas unitarias fuera de los sistemas embebidos y otros entornos muy restringidos.",
  "id": 272,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "1-fundamentos-de-estilos",
  "diap": 18,
  "pregunta": "Clasificación de estilos: monolítico vs. distribuido según…",
  "opciones": [
   "Lenguaje de programación",
   "Número de unidades de despliegue",
   "Número de bases de datos",
   "Tamaño del equipo"
  ],
  "correcta": 1,
  "explicacion": "Monolítico = una sola unidad de despliegue; distribuido = varias unidades conectadas por protocolos remotos.",
  "id": 273,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "1-fundamentos-de-estilos",
  "diap": 20,
  "pregunta": "¿Cuál de estos estilos es MONOLÍTICO?",
  "opciones": [
   "Microkernel",
   "Basada en servicios",
   "Basada en eventos",
   "Basada en el espacio"
  ],
  "correcta": 0,
  "explicacion": "Monolíticos: capas, pipeline, microkernel. Distribuidos: servicios, eventos, espacio, SOA, microservicios.",
  "id": 274,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "1-fundamentos-de-estilos",
  "diap": 21,
  "pregunta": "¿Quién acuñó las falacias de la computación distribuida?",
  "opciones": [
   "Martin Fowler y James Lewis",
   "L. Peter Deutsch y colegas de Sun (1994)",
   "Richards y Ford",
   "Foote y Yoder"
  ],
  "correcta": 1,
  "explicacion": "L. Peter Deutsch y otros colegas de Sun Microsystems, 1994.",
  "id": 275,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "1-fundamentos-de-estilos",
  "diap": 28,
  "pregunta": "La falacia 'el costo de transporte es cero' se refiere a…",
  "opciones": [
   "El dinero en hardware, gateways, firewalls y red",
   "La latencia de cada llamada",
   "El ancho de banda consumido",
   "El costo de serializar JSON en CPU"
  ],
  "correcta": 0,
  "explicacion": "No es latencia: es el costo real en dinero de la infraestructura extra que exige lo distribuido.",
  "id": 276,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "1-fundamentos-de-estilos",
  "diap": 25,
  "pregunta": "Pasar de monolito a distribuido aumenta la superficie de ataque.",
  "opciones": [
   "Verdadero",
   "Falso"
  ],
  "correcta": 0,
  "explicacion": "Falacia #4: cada endpoint de cada unidad desplegada debe protegerse; la superficie crece en magnitudes.",
  "id": 277,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "1-fundamentos-de-estilos",
  "diap": 24,
  "pregunta": "¿Qué falacia agravan las APIs 'conversadoras' entre microservicios?",
  "opciones": [
   "Solo hay un administrador",
   "La topología nunca cambia",
   "El ancho de banda es infinito",
   "La red es homogénea"
  ],
  "correcta": 2,
  "explicacion": "Falacia #3: la comunicación entre servicios consume ancho de banda y afecta latencia y confiabilidad.",
  "id": 278,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "2-monoliticos",
  "diap": 5,
  "pregunta": "¿Cuál es el cuanto arquitectónico de cualquier estilo monolítico?",
  "opciones": [
   "Uno por módulo",
   "Uno por capa",
   "Depende de la BD",
   "1"
  ],
  "correcta": 3,
  "explicacion": "Monolítico = una sola unidad de despliegue → quantum = 1: escala y falla como un todo.",
  "id": 279,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "2-monoliticos",
  "diap": 8,
  "pregunta": "El monolito modular particiona el código por…",
  "opciones": [
   "Capa técnica",
   "Dominio",
   "Plugin",
   "Filtro"
  ],
  "correcta": 1,
  "explicacion": "Monolito modular = partición por dominio; capas = partición técnica.",
  "id": 280,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "2-monoliticos",
  "diap": 11,
  "pregunta": "Regla de un módulo bien delimitado:",
  "opciones": [
   "Todos los módulos comparten tablas",
   "Lo interno se importa libremente",
   "Se permiten ciclos si son pocos",
   "Sin JOIN contra esquemas de otros módulos"
  ],
  "correcta": 3,
  "explicacion": "Datos propios: nada de JOIN entre esquemas; solo API pública; sin ciclos; un equipo dueño.",
  "id": 281,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "2-monoliticos",
  "diap": 15,
  "pregunta": "¿Qué herramienta usa Shopify para verificar límites entre paquetes?",
  "opciones": [
   "Packwerk",
   "Spring Modulith",
   "ArchUnit",
   "Tach"
  ],
  "correcta": 0,
  "explicacion": "Shopify: Packwerk (Ruby). Spring Modulith/ArchUnit = Java, Tach = Python.",
  "id": 282,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "2-monoliticos",
  "diap": 22,
  "pregunta": "Antipatrón: peticiones que cruzan capas sin lógica de negocio.",
  "opciones": [
   "Big Ball of Mud",
   "Sumidero (sinkhole)",
   "Monolito distribuido",
   "Trampa de entidad"
  ],
  "correcta": 1,
  "explicacion": "Sumidero: aceptable si ≤ 20 % de las peticiones (regla 80-20); si es mayor, abrir capas o cambiar de estilo.",
  "id": 283,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "2-monoliticos",
  "diap": 22,
  "pregunta": "¿Qué significa que una capa sea CERRADA?",
  "opciones": [
   "La petición no puede saltarla",
   "Ninguna otra capa puede llamarla",
   "No tiene acceso a la BD",
   "Solo se despliega una vez"
  ],
  "correcta": 0,
  "explicacion": "Cerrada = no se puede omitir → aislamiento de capas. Abierta = se puede saltar (p. ej. servicios compartidos).",
  "id": 284,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "2-monoliticos",
  "diap": 25,
  "pregunta": "Estilo ideal para aislar reglas por cliente, país o producto:",
  "opciones": [
   "Capas",
   "Microkernel",
   "Tuberías y filtros",
   "Monolito modular"
  ],
  "correcta": 1,
  "explicacion": "Microkernel: núcleo mínimo + plugins que aíslan la variación y el código volátil.",
  "id": 285,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "2-monoliticos",
  "diap": 27,
  "pregunta": "En una arquitectura de asistente de IA con MCP, los servidores MCP son…",
  "opciones": [
   "El sistema central",
   "El registro",
   "Los filtros de un pipeline",
   "Los plugins del microkernel"
  ],
  "correcta": 3,
  "explicacion": "Host de IA = sistema central; servidores MCP = plugins; descubrimiento = registro; protocolo = contrato.",
  "id": 286,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "2-monoliticos",
  "diap": 30,
  "pregunta": "En tuberías y filtros, el filtro que evalúa y enruta datos es el…",
  "opciones": [
   "Transformador",
   "Productor",
   "Tester",
   "Consumidor"
  ],
  "correcta": 2,
  "explicacion": "Productor (origen), Transformador (map), Tester (filter/enruta), Consumidor (destino).",
  "id": 287,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "2-monoliticos",
  "diap": 32,
  "pregunta": "Prime Video bajó >90 % el costo de su monitor de video al…",
  "opciones": [
   "Migrar a microservicios",
   "Unir etapas distribuidas en un solo proceso",
   "Usar Kafka entre etapas",
   "Agregar más Step Functions"
  ],
  "correcta": 1,
  "explicacion": "Un pipeline lógico no exige un pipeline distribuido.",
  "id": 288,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "2-monoliticos",
  "diap": 34,
  "pregunta": "De los monolíticos, ¿cuál tiene mejor modularidad y despliegue (★★★)?",
  "opciones": [
   "Capas",
   "Monolito modular",
   "Tuberías y filtros",
   "Microkernel"
  ],
  "correcta": 3,
  "explicacion": "Microkernel: ★★★ en modularidad, mantenibilidad, testabilidad, despliegue y evolución.",
  "id": 289,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 7,
  "pregunta": "Una BD compartida por todos los servicios deja el sistema en…",
  "opciones": [
   "Un cuanto por servicio",
   "1 cuanto arquitectónico",
   "Cero cuantos",
   "Un cuanto por tabla"
  ],
  "correcta": 1,
  "explicacion": "Una BD o UI compartida colapsa todo a 1 cuanto (acoplamiento estático).",
  "id": 290,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 12,
  "pregunta": "¿Cuántos servicios de dominio suele tener la arquitectura basada en servicios?",
  "opciones": [
   "4–12 (≈7)",
   "1–3",
   "20–50",
   "Uno por entidad"
  ],
  "correcta": 0,
  "explicacion": "Servicios de grano grueso: 4–12 por aplicación, ≈7 en promedio, típicamente 1 BD compartida.",
  "id": 291,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 17,
  "pregunta": "Ventaja de Basada en Servicios sobre microservicios:",
  "opciones": [
   "Mayor elasticidad",
   "Transacciones ACID dentro del servicio",
   "Un despliegue por entidad",
   "Persistencia políglota"
  ],
  "correcta": 1,
  "explicacion": "Grano grueso → ACID local y consistencia fuerte; microservicios → BASE y sagas.",
  "id": 292,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 27,
  "pregunta": "En SOA, ¿qué componente concentra la lógica y se vuelve cuello de botella?",
  "opciones": [
   "El API gateway",
   "El sidecar",
   "El broker de eventos",
   "El ESB / motor de orquestación"
  ],
  "correcta": 3,
  "explicacion": "Todas las solicitudes pasan por el ESB; el equipo del ESB se vuelve fuerza política y cuello de botella.",
  "id": 293,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 31,
  "pregunta": "Filosofía de microservicios frente a la reutilización:",
  "opciones": [
   "Maximizar la reutilización",
   "Preferir duplicación al acoplamiento",
   "Un modelo canónico compartido",
   "Lógica en un ESB inteligente"
  ],
  "correcta": 1,
  "explicacion": "SOA maximiza reutilización (acopla); microservicios prefieren duplicar: endpoints inteligentes, tuberías tontas.",
  "id": 294,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 39,
  "pregunta": "¿Cuál es un INTEGRADOR de granularidad (motivo para unir servicios)?",
  "opciones": [
   "Volatilidad del código",
   "Transacciones de BD",
   "Tolerancia a fallos",
   "Seguridad"
  ],
  "correcta": 1,
  "explicacion": "Integradores: transacciones, flujo/coreografía, código compartido, relaciones de datos. El resto son desintegradores.",
  "id": 295,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 42,
  "pregunta": "Monitoreo, logging y circuit breaker comunes en cada servicio se resuelven con…",
  "opciones": [
   "Sidecar / service mesh",
   "Un ESB",
   "Una librería de entidades",
   "Un mediador de eventos"
  ],
  "correcta": 0,
  "explicacion": "Reutilización operacional: sidecar mantenido por plataforma; los sidecars conectados forman el service mesh.",
  "id": 296,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 46,
  "pregunta": "Necesitar transacciones entre microservicios suele indicar…",
  "opciones": [
   "Granularidad excesiva",
   "Falta de un ESB",
   "Que falta Kafka",
   "Que se requiere 2PC"
  ],
  "correcta": 0,
  "explicacion": "Si es inevitable: saga con transacciones compensatorias.",
  "id": 297,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 49,
  "pregunta": "5 servicios síncronos en cadena al 99,9 % dan ≈…",
  "opciones": [
   "99,9 %",
   "99,5 %",
   "99,99 %",
   "95 %"
  ],
  "correcta": 1,
  "explicacion": "0,999^5 ≈ 0,995: las cadenas síncronas largas son un antipatrón.",
  "id": 298,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 53,
  "pregunta": "'AplicarPago' enviado a un único receptor es un…",
  "opciones": [
   "Evento de notificación",
   "Comando",
   "Evento de transferencia de estado",
   "Event sourcing"
  ],
  "correcta": 1,
  "explicacion": "Comando = 'haz esto', un receptor, alto acoplamiento. Evento = hecho en pasado, n suscriptores.",
  "id": 299,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 59,
  "pregunta": "Proceso de negocio con estado y manejo de errores controlado: topología…",
  "opciones": [
   "Broker",
   "Mediador",
   "Broadcast",
   "Peer-to-peer"
  ],
  "correcta": 1,
  "explicacion": "Mediador: control del flujo, errores y recuperabilidad. Broker: difusión y máximo rendimiento.",
  "id": 300,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 56,
  "pregunta": "Desventaja de la topología broker:",
  "opciones": [
   "Baja escalabilidad",
   "Nadie conoce el estado global del flujo",
   "Baja capacidad de respuesta",
   "Alto acoplamiento entre procesadores"
  ],
  "correcta": 1,
  "explicacion": "Broker: muy desacoplado y escalable, pero sin control del flujo ni manejo central de errores.",
  "id": 301,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 70,
  "pregunta": "Estilo distribuido MÁS caro ($$$$$) según el comparativo:",
  "opciones": [
   "SOA",
   "EDA",
   "Microservicios",
   "Basada en servicios"
  ],
  "correcta": 2,
  "explicacion": "Costo: SBA $$, EDA $$$, SOA $$$$, Microservicios $$$$$.",
  "id": 302,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 70,
  "pregunta": "¿Qué estilo tiene 5★ en capacidad de respuesta?",
  "opciones": [
   "Microservicios",
   "SOA",
   "EDA",
   "Basada en servicios"
  ],
  "correcta": 2,
  "explicacion": "EDA 5★ en respuesta, evolutividad y tolerancia a fallos; microservicios solo 2★ en respuesta.",
  "id": 303,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 71,
  "pregunta": "Dominios que NO necesitan desplegarse ni escalar por separado →",
  "opciones": [
   "Microservicios",
   "Monolito modular",
   "SOA",
   "Basada en servicios"
  ],
  "correcta": 1,
  "explicacion": "Árbol de decisión: sin necesidad de despliegue/escala separada → monolito modular.",
  "id": 304,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "3-distribuidos",
  "diap": 71,
  "pregunta": "ACID entre dominios y presupuesto moderado →",
  "opciones": [
   "Microservicios",
   "Basada en servicios",
   "EDA con broker",
   "SOA"
  ],
  "correcta": 1,
  "explicacion": "Árbol de decisión: ACID entre dominios + presupuesto moderado → Basada en Servicios.",
  "id": 305,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "4-seleccion",
  "diap": 4,
  "pregunta": "Según la selección de estilos, elegir un estilo de arquitectura es…",
  "opciones": [
   "El punto de partida del diseño",
   "Una elección según la tecnología disponible",
   "La culminación del análisis de trade-offs",
   "Una tarea que se delega al proveedor"
  ],
  "correcta": 2,
  "explicacion": "No existe el mejor estilo, sino el menos malo (least worst architecture).",
  "id": 306,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "4-seleccion",
  "diap": 7,
  "pregunta": "¿Qué ilustra el caso de Prime Video (2023) sobre estilos de arquitectura?",
  "opciones": [
   "El estilo no encajaba con el problema",
   "Serverless es un estilo defectuoso",
   "Los microservicios siempre reducen costos",
   "Un monolito escala mejor en todos los casos"
  ],
  "correcta": 0,
  "explicacion": "Pasó de serverless distribuido a un solo proceso y bajó el costo ~90%.",
  "id": 307,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "4-seleccion",
  "diap": 10,
  "pregunta": "En la decisión sobre datos y servicios, ¿cuál es la regla?",
  "opciones": [
   "Una BD por servicio desde el primer día",
   "Primero los servicios y luego los datos",
   "BD única en cualquier arquitectura distribuida",
   "Partición de datos antes que partición de servicios"
  ],
  "correcta": 3,
  "explicacion": "La partición de datos guía la de servicios (decisión 2).",
  "id": 308,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "4-seleccion",
  "diap": 11,
  "pregunta": "Catálogo exige elasticidad y Pagos auditabilidad. ¿Qué sugiere contar cuantos?",
  "opciones": [
   "1 cuanto: monolito modular",
   "2+ cuantos: arquitectura distribuida",
   "1 cuanto: arquitectura en capas",
   "No influye en la elección del estilo"
  ],
  "correcta": 1,
  "explicacion": "Conjuntos distintos de características implican varios cuantos.",
  "id": 309,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "4-seleccion",
  "diap": 12,
  "pregunta": "¿Qué estrategia de datos se asocia a la arquitectura basada en servicios?",
  "opciones": [
   "BD única, esquema por módulo",
   "BD por servicio + eventos",
   "BD por dominio",
   "BD en memoria replicada"
  ],
  "correcta": 2,
  "explicacion": "Esquema por módulo es monolito modular; BD por servicio, microservicios/EDA.",
  "id": 310,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "4-seleccion",
  "diap": 13,
  "pregunta": "¿En cuál criterio la comunicación síncrona supera a la asíncrona?",
  "opciones": [
   "Depuración y trazabilidad",
   "Absorber caídas",
   "Escalabilidad y throughput",
   "Acoplamiento temporal bajo"
  ],
  "correcta": 0,
  "explicacion": "Síncrona: más simple, fácil de depurar y con consistencia inmediata.",
  "id": 311,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "4-seleccion",
  "diap": 14,
  "pregunta": "En el método de 6 pasos, ¿qué produce el filtrado de estilos con la matriz?",
  "opciones": [
   "Un único estilo definitivo",
   "Una lista de 15 características",
   "El ADR firmado",
   "2 candidatos"
  ],
  "correcta": 3,
  "explicacion": "Paso 3: matriz → 2 candidatos; luego datos, comunicación, ADR y validación.",
  "id": 312,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "4-seleccion",
  "diap": 14,
  "pregunta": "¿Con qué se documenta la decisión en el paso 5 del método de selección?",
  "opciones": [
   "Diagrama de clases + backlog",
   "ADR + fitness functions",
   "Matriz de riesgos + Gantt",
   "Spike + métricas de producción"
  ],
  "correcta": 1,
  "explicacion": "El paso 6 (validar y evolucionar) usa escenarios, spike y métricas.",
  "id": 313,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "4-seleccion",
  "diap": 16,
  "pregunta": "Sin necesidad de características distintas, plugins ni flujo secuencial, el árbol sugiere…",
  "opciones": [
   "Basada en servicios",
   "Microkernel",
   "Monolito modular",
   "Arquitectura en capas"
  ],
  "correcta": 2,
  "explicacion": "Monolito modular es la opción por defecto en 2026.",
  "id": 314,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "4-seleccion",
  "diap": 16,
  "pregunta": "Características distintas por parte, sin picos extremos, flujos reactivos ni plataforma madura:",
  "opciones": [
   "Basada en servicios",
   "Microservicios",
   "Orientada a eventos",
   "Basada en espacio"
  ],
  "correcta": 0,
  "explicacion": "Es la salida 'ninguna de las anteriores' de la rama distribuida.",
  "id": 315,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "4-seleccion",
  "diap": 18,
  "pregunta": "Servicios que se despliegan juntos y comparten BD son el antipatrón…",
  "opciones": [
   "Resume-driven",
   "Copiar a Netflix",
   "Decidir sin datos",
   "Monolito distribuido"
  ],
  "correcta": 3,
  "explicacion": "Paga el costo de distribuir sin ganar independencia.",
  "id": 316,
  "modulo": "5-estilos-de-arquitectura"
 },
 {
  "mazo": "4-seleccion",
  "diap": 20,
  "pregunta": "Al usar IA para elegir estilo, ¿quién firma el ADR?",
  "opciones": [
   "La IA que generó las opciones",
   "Un humano",
   "El proveedor de nube",
   "Nadie: no se requiere ADR"
  ],
  "correcta": 1,
  "explicacion": "La IA genera opciones; el arquitecto evalúa y decide.",
  "id": 317,
  "modulo": "5-estilos-de-arquitectura"
 }
];
