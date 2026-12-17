---
titulo: Funciones de fecha y texto
orden: 170
busqueda:
  - date_format
  - datediff
  - trim
  - upper
  - lower
plantilla: curso
---

## Explicación

Las expresiones PySpark permiten convertir fechas, extraer componentes y limpiar cadenas de forma distribuida.

## Ejemplo [1] · Extraer año y mes del pedido

```python
spark.table('orders').select('order_id',F.date_format('order_date','yyyy-MM').alias('mes')).orderBy('order_id').show(2)
```

### Resultado

101 y 102 pertenecen a 2026-08.

## Para recordar

Evita bucles Python para transformaciones columnares.
