---
titulo: Correlación y covarianza
orden: 60
busqueda:
  - cor
  - cov
  - Pearson
  - Spearman
plantilla: curso
---

## Explicación

`cor()` mide asociación lineal (Pearson) o monotónica (Spearman); `cov()` estima covarianza.

## Ejemplo [1] · Medir asociación lineal

```r probar
cor(c(1, 2, 3), c(10, 20, 30))
```

Ambos vectores crecen proporcionalmente.

### Resultado

`1`.

## Para recordar

Correlación no implica causalidad.
