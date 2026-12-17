---
titulo: Spark SQL
orden: 10
busqueda:
  - Spark SQL
  - consultar pedidos
  - spark sql
plantilla: curso
---

## Explicación

`spark.sql()` ejecuta consultas SQL y devuelve DataFrames, usando el mismo motor de expresiones y optimización que el DataFrame API.

## Ejemplo [1] · Consultar pedidos

```python
orders.createOrReplaceTempView("orders")
spark.sql("SELECT COUNT(*) AS n FROM orders").show()
```

### Resultado

n=6.

## Para recordar

Puedes alternar SQL y DataFrames sin exportar datos.
