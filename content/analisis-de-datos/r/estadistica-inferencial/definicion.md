---
titulo: Estadística inferencial
orden: 10
busqueda:
  - inferencia
  - hipótesis nula
  - p-value
  - intervalo
plantilla: curso
---

## Explicación

La inferencia usa una muestra y supuestos para estimar parámetros o contrastar hipótesis de una población.

## Ejemplo [1] · Contrastar una media contra una referencia

```r probar
t.test(c(8, 9, 10, 11, 12), mu = 10)$p.value
```

La media observada coincide con la referencia.

### Resultado

`1`.

## Para recordar

El valor p no es la probabilidad de que la hipótesis nula sea verdadera.
