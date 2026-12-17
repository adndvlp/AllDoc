---
titulo: coalesce y nullif
orden: 30
busqueda:
  - coalesce y nullif
  - normalizar cupones ausentes
  - nulos y condicionales
plantilla: curso
---

## Explicación

`F.coalesce()` devuelve el primer valor no nulo; `F.nullif()` devuelve NULL cuando dos expresiones son iguales.

## Ejemplo [1] · Normalizar cupones ausentes

```python
orders.select("order_id", F.coalesce("coupon", F.lit("none")).alias("coupon_label")).orderBy("order_id").show(2)
```

### Resultado

(101,none), (102,SAVE).

## Para recordar

No confundas F.coalesce con DataFrame.coalesce de particiones.
