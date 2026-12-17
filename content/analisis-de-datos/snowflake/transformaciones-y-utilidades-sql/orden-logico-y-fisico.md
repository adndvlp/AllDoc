---
titulo: Orden lógico y físico
orden: 70
busqueda:
  - Orden lógico y físico
  - consultar un plan
plantilla: curso
---

## Explicación

FROM/JOIN, WHERE, GROUP BY, HAVING, ventanas, QUALIFY, DISTINCT, ORDER BY y LIMIT describen el procesamiento lógico; el optimizador decide el plan real.

## Ejemplo [1] · Consultar un plan

```sql
EXPLAIN USING TEXT SELECT CUSTOMER_ID,SUM(AMOUNT) FROM ORDERS WHERE STATUS='completed' GROUP BY 1;
```

### Resultado

Plan compilado con operaciones de lectura, filtro y agregación; detalles pueden cambiar.

## Para recordar

No deduzcas el plan físico solo del orden textual.
