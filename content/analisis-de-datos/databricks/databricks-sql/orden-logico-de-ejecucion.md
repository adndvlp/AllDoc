---
titulo: Orden lógico de ejecución
orden: 310
busqueda:
  - orden lógico
  - plan físico
  - alias
  - qualify
plantilla: curso
---

## Explicación

SQL describe el resultado y su orden lógico resuelve FROM/JOIN, WHERE, GROUP BY/HAVING, expresiones y ventanas, QUALIFY, DISTINCT, ORDER BY y LIMIT. El optimizador puede elegir otro plan físico equivalente.

## Ejemplo [1] · Filtrar grupos y seleccionar el mayor

```sql
SELECT customer_id,SUM(amount) AS total FROM orders WHERE status='completed' GROUP BY customer_id HAVING SUM(amount)>=200 ORDER BY total DESC LIMIT 1;
```

### Resultado

customer_id=2,total=450.00.

## Para recordar

SELECT se escribe primero, pero WHERE filtra antes de calcular agregados.
