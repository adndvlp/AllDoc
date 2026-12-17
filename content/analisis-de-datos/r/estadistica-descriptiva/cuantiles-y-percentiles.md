---
titulo: Cuantiles y percentiles
orden: 40
busqueda:
  - quantile
  - percentil
  - cuartil
  - IQR
plantilla: curso
---

## Explicación

`quantile()` estima puntos de corte de una distribución; `IQR()` calcula Q3−Q1.

## Ejemplo [1] · Calcular percentiles

```r probar
quantile(c(10, 20, 30, 40, 50), c(.25, .5, .75))
```

Se usa el método por defecto de R.

### Resultado

25%=20, 50%=30, 75%=40.

## Para recordar

Indica el método de cuantiles si comparas con otros sistemas.
