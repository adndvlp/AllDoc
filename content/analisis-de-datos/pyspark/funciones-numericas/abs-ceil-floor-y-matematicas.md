---
titulo: abs, ceil, floor y matemáticas
orden: 30
busqueda:
  - abs
  - ceil
  - floor y matemáticas
  - calcular diferencias absolutas
  - funciones numericas
plantilla: curso
---

## Explicación

`abs` calcula magnitud; ceil y floor redondean a entero superior e inferior; pow, sqrt y log son operaciones matemáticas.

## Ejemplo [1] · Calcular diferencias absolutas

```python
spark.range(1).select(F.abs(F.lit(-5)).alias("a"), F.ceil(F.lit(2.1)).alias("c"), F.floor(F.lit(2.9)).alias("f")).show()
```

### Resultado

5,3,2.

## Para recordar

El dominio de la función importa.
