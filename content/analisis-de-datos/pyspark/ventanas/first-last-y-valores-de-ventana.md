---
titulo: first, last y valores de ventana
orden: 60
busqueda:
  - first
  - last y valores de ventana
  - mostrar último importe de cada cliente
  - ventanas
plantilla: curso
---

## Explicación

`first_value` y `last_value` recuperan valores de los extremos del marco; `first` y `last` también existen como agregaciones.

## Ejemplo [1] · Mostrar último importe de cada cliente

```python
w = Window.partitionBy("customer_id").orderBy("order_date","order_id").rowsBetween(Window.unboundedPreceding,Window.unboundedFollowing)
orders.select("order_id",F.last_value("amount").over(w).alias("last_amount")).orderBy("order_id").show(2)
```

### Resultado

(101,200),(102,200).

## Para recordar

Para obtener el último de toda la partición, extiende el marco hasta unboundedFollowing.
