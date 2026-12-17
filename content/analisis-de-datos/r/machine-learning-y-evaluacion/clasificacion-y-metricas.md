---
titulo: Clasificación y métricas
orden: 30
busqueda:
  - confusion matrix
  - accuracy
  - precision
  - recall
  - F1
  - AUC
plantilla: curso
---

## Explicación

Una clasificación predice categorías. Exactitud, precisión, recall, F1 y ROC AUC capturan aspectos distintos del rendimiento.

## Ejemplo [1] · Calcular precisión y recall

```r probar
real <- c(1, 1, 0, 0)
pred <- c(1, 0, 1, 0)
tp <- sum(real == 1 & pred == 1)
c(precision = tp / sum(pred == 1), recall = tp / sum(real == 1))
```

Hay un verdadero positivo de dos positivos predichos y dos positivos reales.

### Resultado

Ambos 0.5.

## Para recordar

En clases desbalanceadas, accuracy sola puede resultar engañosa.
