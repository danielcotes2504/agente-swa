# rag-and-vector-databases

Fuente: `resources/4-tendencias-de-arquitectura/rag-and-vector-databases.pdf` · 18 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/rag-and-vector-databases/p-01.png`

RAG & BASES DE DATOS
VECTORIALES
Por: Karen Lucianna Conde


---

## Diapositiva 2

Problema
Supón que quieres conocer informacion especifica de
la universidad Javeriana. Ejemplo, politica de asistencia.
Y le vas a preguntar al bot de asistencia de la
universidad.

¿Cómo asegurar una respuesta acertada?


---

## Diapositiva 3

Necesitamos
• Considerar de datos privados o internos
• Garantizar la vigencia de la información
• Evitar que se de una respuesrta con información
falsa, inadecuada o incorrecta


---

## Diapositiva 4

¿Qué es RAG?
Retrival
Búsqueda en la base de datos de documentos privados

Augmented
Juntar la información encontrada con la pregunta

Generation
El modelo forma una respuesta con ambos elementos


---

## Diapositiva 5

Origen del RAG
2017

FAISS
Efficient Similarity Search
(Facebook)

2020

RAG for KnowledgeIntensive NLP Tasks
(Patrick Lewis)

2022 - 2023

2024 - 2026

LLMs + Vector Databases

Advanced / Agentic RAG
•
Hybrid search
•
Reranking
•
Query rewriting
•
Multi-step retrieval


---

## Diapositiva 6 [VISUAL]

> Imagen: `img/rag-and-vector-databases/p-06.png`

¿Cómo funciona la
tecnica RAG?


---

## Diapositiva 7 [VISUAL]

> Imagen: `img/rag-and-vector-databases/p-07.png`

_(sin texto)_

**Contenido visual (transcrito de la imagen):**

**Flujo RAG en dos fases:**
- **Phase 1 — Indexing your knowledge:** (1) Your Documents (PDFs, docs, websites) → (2) **Chunking** (partir el texto en piezas pequeñas) → (3) **Embedding** (mapear los chunks al espacio vectorial) → (4) **Vector Database** (almacenar para búsqueda rápida).
- **Phase 2 — Answering a question:** (5) Your Question (la escribe el usuario) → (6) **Embedding** (mapear la pregunta al *mismo* espacio vectorial) → búsqueda → (7) **Retrieval** (encontrar los chunks relevantes en la Vector Database) → (8) **Generation** (generar la respuesta usando el contexto recuperado) → (9) **Answer** (respuesta *grounded* en tu contexto).


---

## Diapositiva 8

Fase 1: Ingesta de Documentos Previa
CHUNKING

EMBEDDING
MODEL
Documen
t

Indexing

(210, - 3.2, 0.51,
....)
(147,- 693, 5.11,
....)
(0.24 , 0.83, 3.4,
....)

VECTOR DB


---

## Diapositiva 9

Index
ID

VECTOR

TEXT

METADATA

001

(233, -12, 0.45, 133,...)

Chunk 1

HR

002

(-3.14, 17, 1009, 1, ...)

Chunk 2

Legal

003

(1.05, -756, 32, 40, ...)

Chunk 3

IT


---

## Diapositiva 10 [VISUAL]

> Imagen: `img/rag-and-vector-databases/p-10.png`

Criterios para elegir tu modelo
de Embedding:
• Idioma
• Largo del texto
• Modalidad del dato
• Infraestructura y
Costos


---

## Diapositiva 11 [VISUAL]

> Imagen: `img/rag-and-vector-databases/p-11.png`

El Espacio Vectorial

**Contenido visual (transcrito de la imagen):**

**El espacio vectorial:** una base de datos vectorial guarda *embeddings* (representación numérica vectorial de texto, imágenes, video, audio…). Frases con significado parecido quedan cerca en el espacio: "I took my dogs for a walk" [0.037, 0.009, 0.031] y "Jan bought a painting of dogs playing cards" [0.021, 0.035, 0.042] frente a "The Degas reproduction is hanging in the den" [-0.029, 0.047, 0.056].


---

## Diapositiva 12 [VISUAL]

> Imagen: `img/rag-and-vector-databases/p-12.png`

Retrieval
VECTOR DB

Resultado
TOP K CHUNKS


---

## Diapositiva 13 [VISUAL]

> Imagen: `img/rag-and-vector-databases/p-13.png`

Vector search
Distancia entre vectores :
• Similitud Coseno
• Producto Punto
• Euclidiana

(Reciprocal Rank Fusion &
Re -Ranking)

**Contenido visual (transcrito de la imagen):**

Tabla de ejemplo: las palabras Hombre, Mujer, Rey y Reina tienen valores en dimensiones como "Ser vivo", "Felino", "Humano", "Masculino", "Realeza", "Verbo", "Plural" (de -1 a 1). "Las palabras se sitúan en un plano multidimensional": Hombre–Rey y Mujer–Reina guardan la misma relación (la dimensión masculino/femenino).


---

## Diapositiva 14 [VISUAL]

> Imagen: `img/rag-and-vector-databases/p-14.png`

Fase 2: Respondiendo una
pregunta


---

## Diapositiva 15 [VISUAL]

> Imagen: `img/rag-and-vector-databases/p-15.png`

Augmentation
TOP K CHUNKS

DOCUMENTS

INSTRUCTIONS

LLM PROMPT

QUERY


---

## Diapositiva 16 [VISUAL]

> Imagen: `img/rag-and-vector-databases/p-16.png`

Generation

Augmented
Prompt

LLM

ANSWER


---

## Diapositiva 17 [VISUAL]

> Imagen: `img/rag-and-vector-databases/p-17.png`

Trade -offs

**Contenido visual (transcrito de la imagen):**

**Trade-offs** (en la diapositiva la tabla está recortada: solo se ve la columna Decisión y el inicio de Beneficio):

| Decisión | Beneficio (visible) |
|---|---|
| Chunks pequeños | Retrieval… |
| Chunks grandes | Más con(texto)… |
| Top-K alto | Mayor r(ecall)… |
| Top-K bajo | Menos r(uido)… |
| Vector search | Captura… |
| Hybrid search | Combina… |
| Reranking | Mejora r(elevancia)… |
| Más contexto | Más info(rmación)… |
| Vector DB administrada | Fácil de… |
| Vector DB propia | Mayor c(ontrol)… |

_Nota (no está en la diapositiva):_ las palabras entre paréntesis son una reconstrucción probable del texto cortado.


---

## Diapositiva 18 [VISUAL]

> Imagen: `img/rag-and-vector-databases/p-18.png`

¡Gracias por
su atención!
