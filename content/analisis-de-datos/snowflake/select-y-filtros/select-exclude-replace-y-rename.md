---
titulo: SELECT EXCLUDE, REPLACE y RENAME
orden: 30
busqueda:
  - SELECT EXCLUDE, REPLACE y RENAME
  - omitir cupón y cambiar importe visible
plantilla: curso
---

## Explicación

Snowflake amplía SELECT * para excluir, sustituir expresiones o renombrar columnas del resultado.

## Ejemplo [1] · Omitir cupón y cambiar importe visible

```sql
SELECT * EXCLUDE COUPON REPLACE (AMOUNT*2 AS AMOUNT) RENAME AMOUNT AS DOBLE FROM ORDERS WHERE ORDER_ID=101;
```

### Resultado

Una fila sin COUPON; DOBLE=200, ORDER_ID=101 y demás columnas originales.

## Para recordar

No modifica la tabla original; EXCLUDE precede a REPLACE/RENAME.
