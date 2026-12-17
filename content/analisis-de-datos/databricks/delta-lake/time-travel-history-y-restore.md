---
titulo: Time Travel, HISTORY y RESTORE
orden: 30
busqueda:
  - VERSION AS OF
  - TIMESTAMP AS OF
  - DESCRIBE HISTORY
  - RESTORE
plantilla: curso
---

## Explicación

El historial identifica versiones; Time Travel consulta un snapshot anterior; RESTORE crea una nueva versión con el estado de una anterior.

## Ejemplo [1] · Leer el valor antes de un UPDATE

```sql
CREATE TABLE lab_history_once USING DELTA AS SELECT order_id,amount FROM orders;
UPDATE lab_history_once SET amount=110 WHERE order_id=101;
SELECT amount FROM lab_history_once VERSION AS OF 0 WHERE order_id=101;
```

VERSION AS OF 0 consulta el snapshot inicial sin revertir la tabla actual.

### Resultado

100.00, suponiendo que la tabla no existía y la creación fue la versión 0.

## Para recordar

La historia no garantiza que todos los archivos antiguos sigan disponibles.

## Nota

Usa un nombre nuevo o borra solo esa copia antes de repetir; RESTORE TABLE lab_history_once TO VERSION AS OF 0 recupera el contenido previo como nueva versión.
