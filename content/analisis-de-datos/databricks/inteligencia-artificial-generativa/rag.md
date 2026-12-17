---
titulo: RAG
orden: 50
busqueda:
  - RAG
  - retrieval
  - chunks
  - grounded answers
plantilla: curso
---

## Explicación

Retrieval-Augmented Generation recupera evidencia externa y la incorpora al contexto de generación. Se usa para responder con información específica del dominio.

## Ejemplo [1] · Responder con políticas de devolución

1. Divide documentos de prueba en fragmentos con referencia de origen.
2. Indexa y recupera fragmentos relevantes a una pregunta.
3. Pasa esos fragmentos al modelo y pide citar la fuente.

### Resultado

Una respuesta con referencias verificables si la recuperación y generación son correctas.

## Para recordar

RAG reduce algunas alucinaciones, pero no las elimina.
