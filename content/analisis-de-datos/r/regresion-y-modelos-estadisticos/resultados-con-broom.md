---
titulo: Resultados con broom
orden: 50
busqueda:
  - broom
  - tidy
  - glance
  - augment
plantilla: curso
---

## Explicación

`tidy()` convierte coeficientes a tabla; `glance()` resume el modelo; `augment()` añade predicciones y residuos.

## Ejemplo [1] · Extraer coeficientes en tabla

```r probar
m <- lm(mpg ~ wt, data = mtcars)
broom::tidy(m) |> select(term, estimate)
```

Cada término ocupa una fila.

### Resultado

Intercepto aproximadamente 37.285 y wt -5.344.

## Para recordar

No confundas el formato tabular con la validación del modelo.

## Nota

Requiere broom; mtcars es un dataset incluido en R.
