---
titulo: Distribuciones discretas
orden: 20
busqueda:
  - binomial
  - Poisson
  - dbinom
  - ppois
plantilla: curso
---

## Explicación

La binomial modela éxitos en ensayos independientes de probabilidad fija; Poisson modela conteos bajo ciertas hipótesis.

## Ejemplo [1] · Probabilidad de dos conversiones en tres visitas

```r probar
dbinom(2, size = 3, prob = 0.5)
```

Calcula exactamente dos éxitos.

### Resultado

`0.375`.

## Para recordar

Usa una distribución acorde al proceso generador.
