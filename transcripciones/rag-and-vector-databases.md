## 7
**Flujo RAG en dos fases:**
- **Phase 1 — Indexing your knowledge:** (1) Your Documents (PDFs, docs, websites) → (2) **Chunking** (partir el texto en piezas pequeñas) → (3) **Embedding** (mapear los chunks al espacio vectorial) → (4) **Vector Database** (almacenar para búsqueda rápida).
- **Phase 2 — Answering a question:** (5) Your Question (la escribe el usuario) → (6) **Embedding** (mapear la pregunta al *mismo* espacio vectorial) → búsqueda → (7) **Retrieval** (encontrar los chunks relevantes en la Vector Database) → (8) **Generation** (generar la respuesta usando el contexto recuperado) → (9) **Answer** (respuesta *grounded* en tu contexto).

## 11
**El espacio vectorial:** una base de datos vectorial guarda *embeddings* (representación numérica vectorial de texto, imágenes, video, audio…). Frases con significado parecido quedan cerca en el espacio: "I took my dogs for a walk" [0.037, 0.009, 0.031] y "Jan bought a painting of dogs playing cards" [0.021, 0.035, 0.042] frente a "The Degas reproduction is hanging in the den" [-0.029, 0.047, 0.056].

## 13
Tabla de ejemplo: las palabras Hombre, Mujer, Rey y Reina tienen valores en dimensiones como "Ser vivo", "Felino", "Humano", "Masculino", "Realeza", "Verbo", "Plural" (de -1 a 1). "Las palabras se sitúan en un plano multidimensional": Hombre–Rey y Mujer–Reina guardan la misma relación (la dimensión masculino/femenino).

## 17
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
