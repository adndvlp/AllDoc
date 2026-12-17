---
titulo: ACID y concurrencia optimista
orden: 20
busqueda:
  - ACID
  - optimistic concurrency control
  - commit
  - snapshot
plantilla: curso
---

## Explicación

Delta valida las transacciones antes de confirmar una nueva versión. Los conflictos concurrentes pueden hacer fallar una operación en lugar de mezclar cambios incompatibles.

## Ejemplo [1] · Observar una escritura confirmada

```sql
CREATE OR REPLACE TABLE lab_tx AS SELECT * FROM orders;
UPDATE lab_tx SET amount=110 WHERE order_id=101;
DESCRIBE HISTORY lab_tx;
```

### Resultado

Aparece una operación UPDATE posterior a la creación o reemplazo de la copia.

## Para recordar

Un commit de tabla no equivale a una transacción arbitraria de varias tablas.
