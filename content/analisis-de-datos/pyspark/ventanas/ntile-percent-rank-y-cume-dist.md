---
titulo: NTILE, PERCENT_RANK y CUME_DIST
orden: 70
busqueda:
  - NTILE
  - PERCENT_RANK y CUME_DIST
  - dividir pedidos en dos niveles
  - ventanas
plantilla: curso
---

## Explicación

ntile distribuye filas en grupos numerados; percent_rank mide rango relativo; cume_dist mide proporción acumulada incluyendo empates.

## Ejemplo [1] · Dividir pedidos en dos niveles

```python
w = Window.orderBy("amount","order_id")
orders.select("order_id",F.ntile(2).over(w).alias("bucket")).orderBy("bucket","order_id").show()
```

### Resultado

Grupo 1: 102,104,105; grupo 2: 101,103,106.

## Para recordar

No confundas posición relativa con porcentaje del importe total.
