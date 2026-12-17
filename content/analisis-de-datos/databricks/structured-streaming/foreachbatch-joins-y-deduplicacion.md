---
titulo: foreachBatch, joins y deduplicación
orden: 70
busqueda:
  - foreachBatch
  - streaming join
  - dropDuplicatesWithinWatermark
plantilla: curso
---

## Explicación

foreachBatch aplica lógica a cada microbatch; los joins de streaming y la deduplicación requieren gestionar estado y tiempo según el tipo de unión.

## Ejemplo [1] · Planear un merge por microbatch

1. Define una función que reciba batch_df y batch_id.
2. Deduplica por clave y orden de evento dentro del lote.
3. Aplica MERGE en Delta con lógica idempotente.
4. Conecta la función con foreachBatch y un checkpoint único.

### Resultado

Reejecutar un microbatch no duplica pedidos cuando las reglas de merge son idempotentes.

## Para recordar

foreachBatch ofrece ejecución al menos una vez: haz idempotente la escritura.
