---
titulo: Widgets y parámetros
orden: 30
busqueda:
  - dbutils.widgets
  - parameters
  - :param
plantilla: curso
---

## Explicación

Los widgets permiten introducir valores para reutilizar un notebook sin editar su lógica. Los parameter markers enlazan valores a consultas SQL.

## Ejemplo [1] · Filtrar pedidos por estado

```python
dbutils.widgets.dropdown('estado', 'completed', ['completed', 'cancelled'])
estado = dbutils.widgets.get('estado')
display(spark.sql('SELECT * FROM orders WHERE status = :estado', args={'estado': estado}))
```

### Resultado

Con completed aparecen 6 pedidos; con cancelled aparecen 2.

## Para recordar

No concatenes texto de usuario dentro de SQL.

## Nota

Ejecuta en un notebook compatible con widgets y parameter markers.
