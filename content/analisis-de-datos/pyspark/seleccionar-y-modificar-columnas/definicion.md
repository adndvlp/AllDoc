---
titulo: Seleccionar y modificar columnas
orden: 10
busqueda:
  - Seleccionar y modificar columnas
  - mostrar campos
  - seleccionar y modificar columnas
plantilla: curso
---

## Explicación

`select()` elige columnas o expresiones; `withColumn()` añade o reemplaza una columna sin modificar el DataFrame original.

## Ejemplo [1] · Mostrar campos

```python
orders.select("order_id", "amount").orderBy("order_id").show(2)
```

### Resultado

(101,500), (102,200).

## Para recordar

Las transformaciones devuelven otro DataFrame.
