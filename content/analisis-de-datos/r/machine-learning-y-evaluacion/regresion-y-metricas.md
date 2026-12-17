---
titulo: Regresión y métricas
orden: 20
busqueda:
  - MAE
  - RMSE
  - R2
  - predicción
plantilla: curso
---

## Explicación

MAE mide error absoluto medio; RMSE penaliza más los errores grandes; R² describe ajuste según la definición utilizada.

## Ejemplo [1] · Calcular error de predicción

```r probar
real <- c(100, 200)
pred <- c(90, 220)
c(MAE = mean(abs(real - pred)), RMSE = sqrt(mean((real - pred)^2)))
```

Los errores absolutos son 10 y 20.

### Resultado

MAE=15, RMSE≈15.81.

## Para recordar

Compara modelos con la misma muestra de evaluación.
