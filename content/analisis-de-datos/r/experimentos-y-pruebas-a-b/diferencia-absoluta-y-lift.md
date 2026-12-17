---
titulo: Diferencia absoluta y lift
orden: 20
busqueda:
  - uplift
  - lift
  - puntos porcentuales
plantilla: curso
---

## Explicación

La diferencia de tasas mide puntos porcentuales; el lift relativo divide el cambio por la tasa de referencia.

## Ejemplo [1] · Comparar dos tasas

```r probar
a <- .20
b <- .25
c(puntos = 100 * (b - a), lift_pct = 100 * (b - a) / a)
```

La referencia es A.

### Resultado

5 puntos porcentuales y 25% de aumento relativo.

## Para recordar

5 puntos porcentuales no son lo mismo que 5% relativo.
