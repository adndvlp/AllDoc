---
titulo: NA, NaN e Inf
orden: 20
busqueda:
  - infinito
  - NaN
  - is.finite
plantilla: curso
---

## Explicación

`is.na()` detecta NA y NaN; `is.nan()` solo NaN; `is.finite()` excluye NA, NaN e infinitos.

## Ejemplo [1] · Distinguir resultados inválidos

```r probar
x <- c(NA_real_, 0/0, 1/0, 5)
is.finite(x)
```

Solo 5 es finito.

### Resultado

`c(FALSE, FALSE, FALSE, TRUE)`.

## Para recordar

`Inf` no es NA.
