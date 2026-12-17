---
titulo: GROUP BY y HAVING
orden: 10
busqueda:
  - GROUP BY y HAVING
  - contar pedidos por cliente
  - group by y having
plantilla: curso
---

## Explicación

`groupBy()` divide filas por claves y `agg()` calcula valores por grupo. El resultado contiene una fila por combinación de claves.

## Ejemplo [1] · Contar pedidos por cliente

```python
orders.groupBy("customer_id").count().orderBy("customer_id").show()
```

### Resultado

(1,2), (2,2), (3,2).

## Para recordar

La clave de agrupación decide la granularidad.
