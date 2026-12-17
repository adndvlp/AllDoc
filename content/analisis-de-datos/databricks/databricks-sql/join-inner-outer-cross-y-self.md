---
titulo: "JOIN: inner, outer, cross y self"
orden: 120
busqueda:
  - join
  - on
  - full outer
  - cross
  - self join
plantilla: curso
---

## Explicación

INNER conserva coincidencias; LEFT, RIGHT y FULL conservan filas sin match de los lados indicados. CROSS combina todas las filas; self join relaciona una tabla consigo misma.

## Ejemplo [1] · Encontrar clientes con y sin pedidos

```sql
SELECT c.name, COUNT(o.order_id) AS n FROM customers c
LEFT JOIN orders o ON c.customer_id=o.customer_id
GROUP BY c.name ORDER BY c.name;
```

La clave de cliente mantiene a Eva en el resultado y COUNT(o.order_id) cuenta cero cuando no hay coincidencia.

### Resultado

Ana=3, Bruno=2, Carla=2, Diego=1, Eva=0.

## Para recordar

Una relación 1:N puede multiplicar filas y montos.
