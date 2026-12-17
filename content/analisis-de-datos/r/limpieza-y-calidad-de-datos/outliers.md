---
titulo: Outliers
orden: 60
busqueda:
  - outlier
  - IQR
  - boxplot
  - anomalía
plantilla: curso
---

## Explicación

Un valor extremo puede ser un error o un evento real; el rango intercuartílico permite marcar candidatos a revisión.

## Ejemplo [1] · Detectar un importe extremo

```r probar
x <- c(10, 11, 12, 13, 100)
q <- quantile(x, c(.25, .75))
x[x > q[2] + 1.5 * IQR(x)]
```

Se usa el umbral superior del criterio IQR.

### Resultado

`100`.

## Para recordar

Marcar no significa eliminar.
