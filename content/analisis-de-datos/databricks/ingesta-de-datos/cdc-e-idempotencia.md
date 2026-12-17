---
titulo: CDC e idempotencia
orden: 80
busqueda:
  - CDC
  - incremental
  - checkpoint
  - idempotence
plantilla: curso
---

## Explicación

Change Data Capture identifica inserciones, actualizaciones y eliminaciones en origen. La idempotencia evita efectos duplicados al reprocesar la misma entrada.

## Ejemplo [1] · Diseñar un reintento sin duplicar pedidos

1. Recibe dos veces el evento `order_id=101, amount=110`.
2. Aplica MERGE por order_id sobre una copia de orders.
3. Repite el mismo evento y cuenta filas con ese ID.

### Resultado

Sigue existiendo una sola fila para 101 con monto 110.

## Para recordar

La clave de negocio y el orden de cambios importan más que el nombre del archivo.
