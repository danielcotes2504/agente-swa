## 4
Diagrama: tres entradas apuntan a **Estilo apropiado**: *Características* (¿qué atributos de calidad importan de verdad?), *Dominio* (¿qué forma tiene el problema de negocio?) y *Contexto* (equipos, datos, costos, madurez, regulación). Cita destacada: "Elegir un estilo es la culminación del análisis de trade-offs, no el punto de partida" (*least worst architecture*, Richards & Ford, 2025).

## 7
Línea de tiempo (cada estilo y el dolor que corrige):

| Año | Estilo | Para qué |
|---|---|---|
| 1990s | Cliente-servidor y capas | Separar UI, lógica y datos |
| 2000s | SOA + ESB | Reutilizar en toda la empresa |
| 2014 | Microservicios | Desplegar y escalar por dominio |
| 2017 | Serverless y EDA | Pagar por uso, reaccionar a eventos |
| 2023 | Monolito modular | Recuperar simplicidad y costo |
| 2026 | Sistemas agénticos | Software que razona y actúa |

## 8
Cinco insumos → **Decisión de estilo** → tres preguntas.

| Insumo | Detalle |
|---|---|
| Dominio | Lo que afecta la operación |
| Características | Top 3–7 atributos de calidad |
| Arquitectura de datos | Esquemas, legados, ownership |
| Factores organizacionales | Costos, presupuesto |
| Procesos y equipos | Madurez DevOps, Conway |

Salidas: (1) ¿monolito o distribuido?, (2) ¿dónde viven los datos?, (3) ¿síncrono o asíncrono?

## 9

| Encaja: problema → estilo | No encaja: problema ≠ estilo |
|---|---|
| Personalización por cliente → Microkernel (plugins) | Alta concurrencia ≠ Monolito muy acoplado |
| Miles de cálculos discretos → Basada en espacio | Formularios encadenados (seguros) ≠ Microservicios |
| Transformación secuencial (ETL) → Tuberías y filtros | Equipo pequeño sin plataforma ≠ 40 servicios |
| Reaccionar a hechos del negocio → Orientada a eventos | Transacciones fuertemente acopladas ≠ Coreografía de eventos |

## 10

| Decisión | Pregunta clave | Regla |
|---|---|---|
| 1. ¿Monolito o distribuido? | ¿Un solo conjunto de características basta para todo el sistema? | Sí → monolito (modular). No → distribuido |
| 2. ¿Dónde viven los datos? | ¿Quién es dueño de cada dato y cómo fluye entre partes? | Partición de datos antes que partición de servicios |
| 3. ¿Síncrono o asíncrono? | ¿Cada interacción necesita respuesta inmediata? | Síncrono por defecto; asíncrono cuando escala o resiliencia lo exijan |

## 11
- **Escenario A, un solo conjunto:** Disponibilidad, Seguridad y Mantenibilidad para todo el sistema → **1 cuanto** → un monolito (modular) es suficiente.
- **Escenario B, conjuntos distintos:** *Catálogo* (Escalabilidad, Elasticidad) = 1 cuanto; *Pagos* (Seguridad, Auditabilidad) = 1 cuanto → **2+ cuantos → arquitectura distribuida**.

## 12
Espectro de izquierda ("más simple · consistencia fuerte") a derecha ("más autonomía · consistencia eventual"):

| BD única | BD única, esquema por módulo | BD por dominio | BD por servicio + eventos |
|---|---|---|---|
| Capas, monolito clásico | Monolito modular | Basada en servicios | Microservicios, EDA |

## 13

| Criterio | Síncrona | Asíncrona |
|---|---|---|
| Simplicidad de diseño | **Alta** | Baja |
| Depuración y trazabilidad | **Fácil** | Difícil (requiere tracing) |
| Escalabilidad y throughput | Limitada por la cadena | **Alta** |
| Tolerancia a fallos | Fallas en cascada | **Absorbe caídas (colas)** |
| Consistencia de datos | **Inmediata** | Eventual |
| Acoplamiento temporal | Alto: ambos deben estar arriba | **Bajo** |

(En negrita, la celda resaltada como favorable.)

## 14

| Paso | Qué se hace |
|---|---|
| 1. Descubrir drivers | Top 3–7 características, no 15 |
| 2. Contar cuantos | ¿Uno o varios conjuntos? |
| 3. Filtrar estilos | Matriz → 2 candidatos |
| 4. Datos y comunicación | Dueños de datos, sync/async |
| 5. Documentar | ADR + fitness functions |
| 6. Validar y evolucionar | Escenarios, spike, métricas |

## 15
Escala 1 = débil, 5 = fuerte; en Costo, 5 = más económico. Valores orientativos, adaptados de Richards & Ford (2025).

| Estilo | Costo | Simplicidad | Escalab. | Elasticidad | Despliegue | Toler. fallos | Evolución | Rendim. |
|---|---|---|---|---|---|---|---|---|
| Capas | 5 | 5 | 1 | 1 | 1 | 1 | 1 | 2 |
| Monolito modular | 5 | 4 | 1 | 1 | 2 | 1 | 3 | 3 |
| Tuberías y filtros | 5 | 5 | 1 | 1 | 2 | 1 | 3 | 2 |
| Microkernel | 5 | 4 | 1 | 1 | 3 | 1 | 3 | 3 |
| Basada en servicios | 4 | 3 | 3 | 2 | 4 | 4 | 3 | 3 |
| Orientada a eventos | 3 | 1 | 5 | 3 | 3 | 5 | 5 | 5 |
| Basada en espacio | 1 | 1 | 5 | 5 | 3 | 3 | 3 | 5 |
| SOA orquestada | 1 | 1 | 3 | 3 | 1 | 3 | 1 | 2 |
| Microservicios | 1 | 1 | 5 | 5 | 4 | 4 | 5 | 2 |

## 16
Árbol de decisión. Raíz: **¿Las partes del sistema necesitan características distintas?**
- **No** (monolítico)
  - ¿Personalización por cliente o plugins? → Microkernel
  - ¿Procesamiento secuencial de datos? → Tuberías y filtros
  - Ninguna de las anteriores → **Monolito modular** (opción por defecto en 2026)
- **Sí** (distribuido)
  - ¿Picos extremos de concurrencia? → Basada en espacio
  - ¿Flujos reactivos de alto throughput? → Orientada a eventos
  - ¿Equipos autónomos y plataforma madura? → Microservicios
  - Ninguna de las anteriores → Basada en servicios

## 20
Flujo: **Contexto** (drivers, restricciones, equipos, presupuesto) → **IA genera** (3 opciones con trade-offs y costo) → **Tú evalúas** (matriz, datos, supuestos ocultos) → **Tú decides** (ADR firmado por un humano).
