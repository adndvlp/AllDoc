---
titulo: Batch, streaming e incremental
orden: 40
busqueda:
  - batch
  - streaming
  - incremental
  - microbatch
plantilla: curso
---

## Explicación

Batch procesa un conjunto acotado; streaming consume eventos continuamente o en microbatches. Incremental significa procesar cambios en lugar de recomputar todo.

## Ejemplo [1] · Elegir frecuencia de procesamiento

1. Recibe un CSV de pedidos diario.
2. Programa una ingesta incremental nocturna.
3. Para eventos en tiempo real, usa una fuente de streaming y un checkpoint.

### Resultado

Dos alternativas: una ejecución diaria finita y una consulta que sigue recibiendo eventos.

## Para recordar

Incremental no implica ejecución continua.
