---
titulo: Predicción y residuos
orden: 30
busqueda:
  - predict
  - residuals
  - fitted
  - diagnóstico
plantilla: curso
---

## Explicación

`predict()` calcula valores ajustados o para nuevos datos; `residuals()` devuelve observado menos ajustado en lm.

## Ejemplo [1] · Predecir ingreso para cinco unidades

```r probar
m <- lm(ingreso ~ unidades, data = data.frame(unidades = 1:4, ingreso = 10*(1:4)))
predict(m, newdata = data.frame(unidades = 5))
```

El modelo extrapola una unidad fuera del rango observado.

### Resultado

`50` aproximadamente.

## Para recordar

Inspecciona residuos y evita extrapolar sin justificación.
