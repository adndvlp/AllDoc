---
titulo: GROUP BY, HAVING y agregaciones condicionales
orden: 100
busqueda:
  - group by
  - having
  - count_if
  - filtros
  - ratio
plantilla: curso
---

## Explicación

GROUP BY define grupos; HAVING filtra grupos después de agregarlos. count_if o SUM(CASE...) calculan métricas bajo condiciones.

## Ejemplo [1] · Contar pedidos por cliente

```sql
SELECT customer_id, COUNT(*) AS n, COUNT_IF(status='completed') AS completos
FROM orders GROUP BY customer_id HAVING COUNT(*) >= 2 ORDER BY customer_id;
```

HAVING elimina los grupos de un solo pedido; COUNT_IF calcula la cantidad completada sin quitar los cancelados del denominador.

### Resultado

(1,3,2), (2,2,2), (3,2,1).

## Para recordar

WHERE filtra filas; HAVING filtra resultados de grupo.
