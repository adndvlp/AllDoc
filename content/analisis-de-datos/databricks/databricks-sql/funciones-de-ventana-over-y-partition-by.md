---
titulo: "Funciones de ventana: OVER y PARTITION BY"
orden: 180
busqueda:
  - over
  - partition by
  - window function
plantilla: curso
---

## Explicación

Las ventanas calculan valores sobre filas relacionadas sin reducir la cantidad de filas. PARTITION BY reinicia el cálculo por grupo.

## Ejemplo [1] · Numerar compras por cliente

```sql
SELECT customer_id, order_id, ROW_NUMBER() OVER(PARTITION BY customer_id ORDER BY order_date, order_id) AS n
FROM orders ORDER BY customer_id,n;
```

### Resultado

Cliente 1: 101→1, 102→2, 103→3; los otros clientes reinician su numeración.

## Para recordar

GROUP BY reduce filas; OVER las conserva.
