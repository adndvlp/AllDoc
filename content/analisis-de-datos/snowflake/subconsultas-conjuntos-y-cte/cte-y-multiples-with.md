---
titulo: CTE y múltiples WITH
orden: 40
busqueda:
  - CTE y múltiples WITH
  - contar clientes con ventas de al menos 300
plantilla: curso
---

## Explicación

WITH define resultados con nombre para una sola sentencia; los CTE posteriores pueden leer los anteriores.

## Ejemplo [1] · Contar clientes con ventas de al menos 300

```sql
WITH s AS (SELECT CUSTOMER_ID,SUM(AMOUNT) AS TOTAL FROM ORDERS WHERE STATUS='completed' GROUP BY 1), f AS (SELECT * FROM s WHERE TOTAL>=300) SELECT COUNT(*) FROM f;
```

### Resultado

4\.

## Para recordar

No presupongas que se materializan físicamente.
