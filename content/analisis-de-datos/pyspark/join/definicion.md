---
titulo: JOIN
orden: 10
busqueda:
  - JOIN
  - obtener cliente y pedido
  - join
plantilla: curso
---

## Explicación

`join()` combina filas de dos DataFrames según una condición o claves comunes.

## Ejemplo [1] · Obtener cliente y pedido

```python
orders.join(customers,"customer_id","inner").select("order_id","name").orderBy("order_id").show(2)
```

### Resultado

(101,Ana), (102,Ana).

## Para recordar

Comprueba la cardinalidad antes de sumar resultados de un join.
