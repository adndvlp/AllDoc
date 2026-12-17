---
titulo: round y bround
orden: 20
busqueda:
  - round y bround
  - comparar reglas de empate
  - funciones numericas
plantilla: curso
---

## Explicación

`round` redondea HALF_UP; `bround` usa HALF_EVEN, que en empates elige el valor par.

## Ejemplo [1] · Comparar reglas de empate

```python
spark.range(1).select(F.round(F.lit(2.5)).alias("r"), F.bround(F.lit(2.5)).alias("b")).show()
```

### Resultado

r=3.0, b=2.0.

## Para recordar

Elige la regla exigida por el negocio.
