# mcp

Fuente: `resources/4-tendencias-de-arquitectura/mcp.pdf` · 12 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/mcp/p-01.png`

ARQUITECTURA & ESTÁNDARES DE IA

Model Context Protocol
Fundamentos, comparación, trade-offs y prueba de concepto

Presentado por: Diego Fernando Arboleda


---

## Diapositiva 2

01. CONCEPTO FUNDAMENTAL

Conectando Modelos de IA con el Mundo

Estandarización

Hardware Analogía

Ecosistema

Interfaz Única Universal

"El USB-C para la IA"

Gobernanza Neutral

Permite que cualquier asistente compatible se conecte

Estandariza la conexión física y lógica de la misma

Creado por Anthropic y transferido a la Agentic AI

directamente con cualquier servidor MCP sin

forma que el estándar USB-C unificó la conectividad de

Foundation (Linux Foundation) como estándar abierto.

conectores propietarios.

dispositivos.


---

## Diapositiva 3

02. EL DESAFÍO DE INTEGRACIÓN

El Problema de Integración N × M

Sin Estándar (Integración Fragmentada)
Cada asistente requiere conectores individuales. 3 asistentes × 3
herramientas = 9 integraciones hechas a medida.

Asistente A

Asistente B

Con MCP (Capa Unificada)
Cualquier asistente interactúa mediante el estándar. 3 asistentes + 3
herramientas = 6 conexiones unificadas.

Asistente C

Postgres DB

ESTÁNDAR
MCP

GitHub API

Slack / Tools


---

## Diapositiva 4

03. COMPONENTES DEL PROTOCOLO

Componentes del Ecosistema MCP
CONTENEDOR DE IA

CONEXIÓN DEDICADA

PROVEEDOR DE RECURSOS

MCP Host

MCP Client

MCP Server

Aplicación que orquesta la IA y coordina los clientes
MCP (ej. Claude Desktop, VS Code o sistemas
personalizados).

Mantiene la relación 1:1 con un servidor específico
dentro del contexto activo de la sesión del Host.

Expone herramientas, datos o prompts. Funciona como
proceso local (stdio) o servidor remoto (Streamable
HTTP).

Claude / VS Code

Protocol Handler

Local / Cloud


---

## Diapositiva 5

04. ESPECIFICACIÓN TÉCNICA

Estructura de Comunicación en MCP

ESTÁNDAR MENSAJERÍA

JSON-RPC 2.0

Transporte Stdio
Diseñado para servidores locales ejecutados en la misma máquina mediante
entrada/salida estándar.

MCP adopta JSON-RPC 2.0 para estructurar de forma estricta las peticiones, respuestas y
eventos asíncronos.

Streamable HTTP
{"jsonrpc": "2.0", "method": "tools/call", "params": {...}}

Optimizado para servicios distribuidos en la nube usando endpoints HTTP con
capacidad de streaming.


---

## Diapositiva 6

05. BLOQUES DE CONSTRUCCIÓN

Las Primitivas Básicas de MCP

Tools
Acciones ejecutables en el sistema real.

search_repositories()

Resources
Datos contextuales de solo lectura.
READ ME.md del repo

Prompts

Elicitation

Plantillas parametrizables reutilizables.

Validación interactiva con el usuario.

resum ir_repositorio(repo)

¿Leer repo privado?


---

## Diapositiva 7

06. EVOLUCIÓN DEL ESTÁNDAR

Arquitectura Stateless (Especificación 2026-07-28)

ESPECIFICACIÓN ANTERIOR

ESPECIFICACIÓN ACTUAL

Conexión Stateful

Mensajería Stateless

Requería handshake inicial (initialize). La sesión retenía estado interno, dificultando el

Metadatos autocontenidos en cada petición (_meta). Permite escalamiento horizontal

balanceo de carga masivo.

transparente en servidores remotos.


---

## Diapositiva 8 [VISUAL]

> Imagen: `img/mcp/p-08.png`

07. ANÁLISIS COMPARATIVO

MCP vs. Alternativas Existentes

Enfoque

Alcance

Interoperabilidad

Orientado a LLM

Function Calling Nativo

Modelo

Baja (Propietario)

Sí (Sin Estándar)

Frameworks (LangChain)

Orquestación interna

Media (Lock-in)

Sí

REST / OpenAPI

APIs para desarrolladores

Alta (Universal)

No (Humano/App)

MCP (Estándar Abierto)

Conexión N×M IA

Alta (Universal)

Sí (Propósito Central)

Función local

Tools


---

## Diapositiva 9

08. ARQUITECTURA AGÉNTICA

MCP vs. Protocolo A2A (Agent-to-Agent)

Protocolo MCP

Protocolo A2A

Conecta Agente

Coordina Agente

Herramienta / Fuente de Datos. Facilita la ejecución de

acciones directas y consulta de información.
Acceso a Contexto

Agente. Permite la negociación, delegación de tareas y

colaboración entre múltiples IAs.
Orquestación Multi-Agente


---

## Diapositiva 10

09. TRADE-OFFS

Ventajas vs. Costos Operativos

Beneficios Principales
Solución N×M: Elimina la duplicación de conectores.
Portabilidad: Independiente del modelo de IA subyacente.
Gobernanza Neutral: Resguardado por Linux Foundation.

Desafíos a Considerar
Overhead de Latencia: ~120ms adicionales por llamada.
Vulnerabilidades: Riesgos de Tool Poisoning y suplantación.
Complejidad: Traslada la complejidad al mantenimiento del protocolo.


---

## Diapositiva 11

10. IMPLEMENTACIÓN PRÁCTICA

Arquitectura PoC: GitHub Read-Only

// Flujo de comunicación (demo web)

Resultados de la Prueba
Se cambió el LLM de Llama 3.1 8B (local) a Claude (API) sin tocar el servidor MCP:

HOST Python · FastAPI + WebSocket (host_github_web.py)

solo cambió el cliente del Host.
↓ LLM (Claude API)
Docker MCP Server (github-mcp-server --read-only)

↓ MCP Stdio
Fallas vistas en Llama 3.1 8B: narraba la tool en vez de llamarla y listó 1 de 11 repos
(perPage=1). El Host corrige las estructurales; las de juicio exigen un LLM más capaz o
un prompt más preciso.

La interfaz web quedó 100% Claude (sin Ollama); el script de consola con Ollama
se conserva como evidencia comparativa.


---

## Diapositiva 12

CONCLUSIÓN

El Futuro Interoperable de la IA
MCP sienta las bases para conectar modelos y herramientas con un estándar abierto, seguro y escalable.

¿Preguntas o comentarios?
