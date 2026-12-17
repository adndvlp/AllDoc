---
titulo: Intervalos de confianza
orden: 20
busqueda:
  - confidence interval
  - t.test
  - error estándar
plantilla: curso
---

## Explicación

Un intervalo de confianza cuantifica la incertidumbre de una estimación mediante un procedimiento con cobertura nominal.

## Ejemplo [1] · Estimar la media de una muestra

```r probar
round(t.test(c(8, 9, 10, 11, 12))$conf.int, 2)
```

Se utiliza el intervalo t para una media.

### Resultado

Límites aproximados 8.04 y 11.96.

## Para recordar

Un intervalo del 95% no garantiza que el parámetro esté dentro de este intervalo concreto.
