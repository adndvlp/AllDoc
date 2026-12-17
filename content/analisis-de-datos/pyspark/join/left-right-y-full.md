---
titulo: LEFT, RIGHT y FULL
orden: 30
busqueda:
  - LEFT
  - RIGHT y FULL
  - incluir clientes sin pedidos
  - join
plantilla: curso
---

## Explicación

LEFT conserva todo lo de la izquierda; RIGHT lo de la derecha; FULL ambas. Las columnas sin coincidencia se rellenan con NULL.

## Ejemplo [1] · Incluir clientes sin pedidos

```python
customers.join(orders,"customer_id","left").where(F.col("order_id").isNull()).select("customer_id","name").orderBy("customer_id").show()
```

### Resultado

(4,Diego), (5,Sofia).

## Para recordar

Una condición posterior sobre la tabla opcional puede eliminar las filas conservadas.
