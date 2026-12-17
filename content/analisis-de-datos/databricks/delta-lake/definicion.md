---
titulo: Delta Lake
orden: 10
busqueda:
  - delta
  - parquet
  - _delta_log
  - ACID
plantilla: curso
---

## Explicación

Delta Lake registra cambios de una tabla en un log transaccional y usa archivos de datos columnares. Permite lecturas consistentes y operaciones como MERGE y Time Travel.

## Ejemplo [1] · Identificar el formato de orders

```sql
DESCRIBE DETAIL orders;
```

### Resultado

Una fila con format=delta y metadatos de la tabla, incluidos ubicación y número de archivos.

## Para recordar

Delta es un formato de tabla; Parquet es un formato de archivo.
