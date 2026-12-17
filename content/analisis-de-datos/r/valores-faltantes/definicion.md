---
titulo: Valores faltantes
orden: 10
busqueda:
  - NA
  - "NULL"
  - NaN
  - missing
plantilla: curso
---

## Explicación

`NA` representa un valor faltante; `NULL` representa ausencia de objeto o componente; `NaN` es un resultado numérico indefinido.

## Ejemplo [1] · Detectar países faltantes

```r probar
is.na(clientes$pais)
```

La posición TRUE corresponde a Pedro.

### Resultado

`c(FALSE, FALSE, FALSE, TRUE, FALSE)`.

## Para recordar

No uses `x == NA`; usa `is.na(x)`.
