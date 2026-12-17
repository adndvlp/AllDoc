---
titulo: Validación cruzada y tuning
orden: 60
busqueda:
  - cross validation
  - folds
  - tuning
  - leakage
plantilla: curso
---

## Explicación

La validación cruzada separa varias particiones de entrenamiento y evaluación; el tuning elige hiperparámetros usando solo datos de entrenamiento.

## Ejemplo [1] · Crear cinco particiones

```r
set.seed(42)
f <- rsample::vfold_cv(iris, v = 5, strata = Species)
nrow(f)
```

Cada partición tiene un conjunto de análisis y otro de evaluación. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

`5`.

## Para recordar

Reserva un conjunto final que no participe en el ajuste ni en el tuning.

## Nota

Requiere rsample.
