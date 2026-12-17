---
titulo: Nulos y offset
orden: 30
busqueda:
  - Nulos y offset
  - mostrar la segunda página
  - ordenamiento y limites
plantilla: curso
---

## Explicación

`asc_nulls_last()` y `desc_nulls_first()` controlan nulos; `offset()` descarta las primeras n filas.

## Ejemplo [1] · Mostrar la segunda página

```python
orders.orderBy("order_id").offset(2).limit(2).select("order_id").show()
```

### Resultado

103,104.

## Para recordar

Offset tiene sentido con orden explícito; disponible desde Spark 3.4.
