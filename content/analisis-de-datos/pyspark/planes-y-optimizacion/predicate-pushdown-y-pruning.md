---
titulo: Predicate pushdown y pruning
orden: 30
busqueda:
  - Predicate pushdown y pruning
  - inspeccionar lectura selectiva
  - planes y optimizacion
plantilla: curso
---

## Explicación

Pushdown intenta aplicar filtros en la fuente; column pruning lee solo columnas necesarias; partition pruning omite particiones de archivos irrelevantes.

## Ejemplo [1] · Inspeccionar lectura selectiva

```python
spark.read.parquet(str(base / "orders.parquet")).where("amount > 300").select("order_id").explain("formatted")
```

### Resultado

El escaneo normalmente muestra esquema de lectura reducido y filtros enviados o evaluados según la fuente.

## Para recordar

El soporte depende de la fuente, filtros y plan.
