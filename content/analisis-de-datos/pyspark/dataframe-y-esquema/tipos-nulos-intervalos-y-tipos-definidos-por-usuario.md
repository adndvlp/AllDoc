---
titulo: Tipos nulos, intervalos y tipos definidos por usuario
orden: 70
busqueda:
  - Tipos nulos
  - intervalos y tipos definidos por usuario
  - tipar una columna inicialmente nula
  - dataframe y esquema
plantilla: curso
---

## Explicación

NullType representa valores sin tipo concreto; los intervalos describen duración; UserDefinedType permite representar objetos de dominio con un tipo SQL subyacente.

## Ejemplo [1] · Tipar una columna inicialmente nula

```python
spark.range(1).select(F.lit(None).cast("string").alias("comment")).printSchema()
```

### Resultado

comment string nullable.

## Para recordar

Para almacenamiento persistente, convierte NullType a un tipo concreto.
