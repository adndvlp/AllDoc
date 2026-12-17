---
titulo: Secuencias y repetición
orden: 20
busqueda:
  - seq
  - rep
  - rango
plantilla: curso
---

## Explicación

`:` y `seq()` generan secuencias; `rep()` repite valores.

## Ejemplo [1] · Generar semanas

```r probar
seq(2, 8, by = 2)
rep(c("A", "B"), each = 2)
```

`each` repite cada elemento.

### Resultado

`c(2, 4, 6, 8)` y `c("A", "A", "B", "B")`.

## Para recordar

`seq()` controla paso y longitud.
