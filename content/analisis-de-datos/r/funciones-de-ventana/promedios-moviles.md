---
titulo: Promedios móviles
orden: 60
busqueda:
  - rolling mean
  - moving average
  - frame
plantilla: curso
---

## Explicación

Una ventana móvil usa un subconjunto de observaciones cercanas; `slider::slide_dbl()` permite definir cuántas anteriores y posteriores.

## Ejemplo [1] · Calcular media móvil de tres periodos

```r probar
slider::slide_dbl(c(10, 20, 30, 40), mean, .before = 2, .complete = TRUE)
```

Los dos primeros no tienen tres observaciones.

### Resultado

`c(NA, NA, 20, 30)`.

## Para recordar

Aclara si permites ventanas incompletas.

## Nota

Requiere slider.
