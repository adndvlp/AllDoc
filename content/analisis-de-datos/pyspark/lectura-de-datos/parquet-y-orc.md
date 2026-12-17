---
titulo: Parquet y ORC
orden: 40
busqueda:
  - Parquet y ORC
  - leer parquet
  - lectura de datos
plantilla: curso
---

## Explicación

Parquet y ORC son formatos columnares que conservan el esquema y permiten leer columnas selectivamente.

## Ejemplo [1] · Leer Parquet

```python
spark.read.parquet(str(base / "orders.parquet")).select("order_id").orderBy("order_id").show(2)
```

### Resultado

101, 102.

## Para recordar

Son opciones habituales para datos analíticos; CSV no guarda tipos.
