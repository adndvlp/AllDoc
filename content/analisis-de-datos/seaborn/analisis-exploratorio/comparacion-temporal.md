---
titulo: Comparación temporal
orden: 40
busqueda:
  - Comparación temporal
  - Identificar evolución de ingresos diarios
plantilla: curso
---

## Explicación

Una comparación temporal exige fechas ordenadas y una agregación consistente.

## Ejemplo [1] · Identificar evolución de ingresos diarios

```python probar
sns.lineplot(data=ventas, x="fecha", y="ingresos", estimator="sum", errorbar=None, marker="o")
```

Se usa la misma métrica para cada día.

### Resultado

Tendencia creciente de 400 a 640.

## Para recordar

Si cada fecha tiene varias filas, define si quieres suma o media.
