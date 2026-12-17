---
titulo: Notebooks y desarrollo
orden: 10
busqueda:
  - notebook
  - cell
  - Python
  - SQL
  - Scala
  - R
plantilla: curso
---

## Explicación

Un notebook combina celdas de código, documentación y resultados; permite explorar datos y desarrollar transformaciones.

## Ejemplo [1] · Ejecutar una celda de exploración

```python
display(spark.table('customers').orderBy('customer_id'))
```

### Resultado

Se muestran los 5 clientes del dataset compartido.

## Para recordar

La sesión y el lenguaje de la celda importan.
