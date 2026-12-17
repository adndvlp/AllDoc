---
titulo: select, selectExpr y alias
orden: 50
busqueda:
  - select
  - selectExpr
  - alias
  - col
plantilla: curso
---

## Explicación

select proyecta columnas y expresiones de Spark; selectExpr usa expresiones SQL como texto. alias cambia un nombre sin cambiar el valor.

## Ejemplo [1] · Mostrar identificador y monto

```python
spark.table('orders').select(F.col('order_id').alias('id'),'amount').orderBy('id').show(2)
```

### Resultado

(101,100.00), (102,200.00).

## Para recordar

Una expresión Spark no se evalúa como un valor Python individual.
