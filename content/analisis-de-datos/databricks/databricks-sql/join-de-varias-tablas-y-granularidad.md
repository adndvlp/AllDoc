---
titulo: JOIN de varias tablas y granularidad
orden: 290
busqueda:
  - multi join
  - fact
  - order_items
  - double counting
plantilla: curso
---

## Explicación

Al unir varias tablas, cada coincidencia puede multiplicar filas. Calcula métricas de línea con las líneas de pedido, no sumando el total del pedido repetido.

## Ejemplo [1] · Calcular ingresos por categoría

```sql
SELECT p.category,SUM(i.quantity*i.unit_price) AS revenue FROM order_items i
JOIN products p USING(product_id) JOIN orders o USING(order_id)
WHERE o.status='completed' GROUP BY p.category ORDER BY p.category;
```

Se suma quantity por unit_price a nivel de línea y se filtran los pedidos cancelados antes de agrupar.

### Resultado

Accessories=250.00; Hardware=700.00.

## Para recordar

Un pedido con dos líneas aparece dos veces después del JOIN.
