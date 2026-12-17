---
titulo: QUALIFY
orden: 210
busqueda:
  - qualify
  - top por grupo
  - row_number
plantilla: curso
---

## Explicación

QUALIFY filtra después de calcular funciones de ventana. Permite obtener una fila por grupo sin una subconsulta adicional.

## Ejemplo [1] · Mostrar el pedido más caro de cada cliente

```sql
SELECT customer_id, order_id, amount FROM orders
QUALIFY ROW_NUMBER() OVER(PARTITION BY customer_id ORDER BY amount DESC,order_id)=1
ORDER BY customer_id;
```

ROW_NUMBER calcula primero un puesto por cliente y QUALIFY conserva el puesto 1.

### Resultado

(1,102,200), (2,104,300), (3,106,150), (4,108,100).

## Para recordar

WHERE actúa antes de las ventanas.
