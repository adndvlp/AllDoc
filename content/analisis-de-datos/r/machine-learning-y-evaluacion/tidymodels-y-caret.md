---
titulo: tidymodels y caret
orden: 70
busqueda:
  - tidymodels
  - recipes
  - parsnip
  - workflows
  - caret
plantilla: curso
---

## Explicación

tidymodels separa recetas, especificación de modelo, workflows y evaluación; caret ofrece otra interfaz para entrenar y validar modelos.

## Ejemplo [1] · Crear un workflow de regresión

```r
rec <- recipes::recipe(mpg ~ wt, data = mtcars)
mod <- parsnip::linear_reg() |> parsnip::set_engine("lm")
w <- workflows::workflow() |> workflows::add_recipe(rec) |> workflows::add_model(mod)
fit <- parsnip::fit(w, data = mtcars)
predict(fit, new_data = data.frame(wt = 3))
```

El workflow reúne fórmula y modelo. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Predicción de mpg aproximadamente 21.25.

## Para recordar

Aprende preprocesamiento solo con el conjunto de entrenamiento.

## Nota

Requiere recipes, parsnip y workflows; para evaluación real usa datos separados.
