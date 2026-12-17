---
titulo: Análisis bayesiano
orden: 30
busqueda:
  - Bayes
  - prior
  - posterior
  - Beta binomial
plantilla: curso
---

## Explicación

Actualiza una distribución previa con evidencia mediante un modelo probabilístico para obtener una distribución posterior.

## Ejemplo [1] · Actualizar una tasa de conversión

```r probar
a <- 1 + 20
b <- 1 + 80
a / (a + b)
```

Un prior Beta(1,1) y 20 éxitos de 100 dan Beta(21,81).

### Resultado

Media posterior 21/102, aproximadamente 0.2059.

## Para recordar

Explicita prior, verosimilitud y supuestos.
