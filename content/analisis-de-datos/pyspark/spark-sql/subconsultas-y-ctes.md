---
titulo: Subconsultas y CTEs
orden: 30
busqueda:
  - Subconsultas y CTEs
  - filtrar gasto por encima del promedio
  - spark sql
plantilla: curso
---

## Explicación

Una subconsulta usa el resultado de otra consulta; WITH nombra resultados lógicos dentro de una sentencia.

## Ejemplo [1] · Filtrar gasto por encima del promedio

```python
spark.sql("""WITH spend AS (SELECT customer_id,SUM(amount) AS total FROM orders GROUP BY customer_id) SELECT * FROM spend WHERE total > (SELECT AVG(total) FROM spend) ORDER BY customer_id""").show()
```

### Resultado

(2,1000),(3,900).

## Para recordar

Un CTE no implica persistencia ni materialización obligatoria.
