---
titulo: División segura
orden: 40
busqueda:
  - División segura
  - evitar división entre cero
  - funciones numericas
plantilla: curso
---

## Explicación

`try_divide()` devuelve NULL si el divisor es cero; es útil para ratios con denominadores variables.

## Ejemplo [1] · Evitar división entre cero

```python
spark.range(1).select(F.try_divide(F.lit(10), F.lit(0)).alias("ratio")).show()
```

### Resultado

NULL.

## Para recordar

NULL no equivale a cero; decide cómo informar un ratio indefinido.
