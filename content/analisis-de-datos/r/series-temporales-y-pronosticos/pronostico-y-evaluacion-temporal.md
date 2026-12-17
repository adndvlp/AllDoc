---
titulo: Pronóstico y evaluación temporal
orden: 30
busqueda:
  - forecast
  - ARIMA
  - ETS
  - holdout temporal
plantilla: curso
---

## Explicación

Un pronóstico estima valores futuros; modelos ETS y ARIMA representan patrones temporales distintos.

## Ejemplo [1] · Pronosticar una serie con suavizamiento simple

```r probar
x <- ts(c(100, 100, 100, 100, 100))
fit <- HoltWinters(x, alpha = .5, beta = FALSE, gamma = FALSE)
as.numeric(predict(fit, n.ahead = 2))
```

El nivel constante permanece igual.

### Resultado

Dos pronósticos de 100.

## Para recordar

Evalúa con periodos posteriores a los de entrenamiento, sin fuga de futuro.
