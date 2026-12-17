---
titulo: Análisis causal
orden: 20
busqueda:
  - causal inference
  - ATE
  - confounding
  - DAG
plantilla: curso
---

## Explicación

La inferencia causal intenta estimar efectos de intervenciones bajo supuestos de identificación; la asignación aleatoria ayuda a controlar confusión.

## Ejemplo [1] · Calcular una diferencia de medias experimental

```r probar
x <- data.frame(tratamiento = c(0,0,1,1), y = c(10,12,14,16))
mean(x$y[x$tratamiento == 1]) - mean(x$y[x$tratamiento == 0])
```

Es una diferencia observada; sería un estimador del efecto bajo un diseño aleatorio apropiado.

### Resultado

`4`.

## Para recordar

Una asociación observacional no es por sí sola un efecto causal.
