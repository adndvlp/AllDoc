---
titulo: Machine learning y evaluación
orden: 10
busqueda:
  - machine learning
  - train
  - test
  - generalización
plantilla: curso
---

## Explicación

El aprendizaje automático ajusta reglas a datos para predecir o descubrir patrones. La evaluación debe realizarse sobre observaciones no usadas para ajustar el modelo.

## Ejemplo [1] · Separar observaciones de forma reproducible

```r probar
set.seed(42)
idx <- sample(seq_len(nrow(mtcars)), 24)
c(train = nrow(mtcars[idx, ]), test = nrow(mtcars[-idx, ]))
```

Los conjuntos no comparten posiciones.

### Resultado

train=24 y test=8.

## Para recordar

Separa entrenamiento y prueba antes de aprender transformaciones.
