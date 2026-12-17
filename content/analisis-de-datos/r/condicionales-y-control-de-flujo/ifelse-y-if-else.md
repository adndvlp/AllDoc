---
titulo: ifelse y if_else
orden: 30
busqueda:
  - condicional vectorial
  - ifelse
plantilla: curso
---

## Explicación

`ifelse()` y `dplyr::if_else()` seleccionan un valor por elemento; `if_else()` controla tipos de salida con mayor rigor.

## Ejemplo [1] · Clasificar importes

```r probar
dplyr::if_else(c(50, 200) >= 100, "alto", "bajo")
```

Se evalúa cada importe.

### Resultado

`c("bajo", "alto")`.

## Para recordar

Usa una condición por fila para clasificar columnas.
