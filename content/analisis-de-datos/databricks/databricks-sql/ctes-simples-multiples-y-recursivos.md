---
titulo: CTEs simples, múltiples y recursivos
orden: 150
busqueda:
  - WITH
  - CTE
  - recursive CTE
plantilla: curso
---

## Explicación

WITH define resultados con nombre durante una sentencia. Puedes encadenar CTEs; la variante recursiva usa un caso base y un paso recursivo.

## Ejemplo [1] · Filtrar gastos agregados

```sql
WITH gastos AS (SELECT customer_id, SUM(amount) AS total FROM orders WHERE status='completed' GROUP BY customer_id)
SELECT * FROM gastos WHERE total >= 200 ORDER BY customer_id;
```

### Resultado

(1,300.00), (2,450.00).

## Para recordar

El CTE no es una tabla persistente ni garantiza materialización.

## Nota

WITH RECURSIVE requiere una versión compatible; consulta el límite de recursión.
