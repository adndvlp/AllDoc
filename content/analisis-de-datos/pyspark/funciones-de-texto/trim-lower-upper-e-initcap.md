---
titulo: trim, lower, upper e initcap
orden: 20
busqueda:
  - trim
  - lower
  - upper e initcap
  - limpiar texto de entrada
  - funciones de texto
plantilla: curso
---

## Explicación

Normalizan espacios extremos o capitalización; ltrim y rtrim actúan sobre un extremo.

## Ejemplo [1] · Limpiar texto de entrada

```python
spark.range(1).select(F.lower(F.trim(F.lit("  MX  "))).alias("country")).show()
```

### Resultado

mx.

## Para recordar

Limpiar no equivale a validar.
