---
titulo: Tibble y tribble
orden: 20
busqueda:
  - tibble
  - tribble
  - tidyverse
plantilla: curso
---

## Explicación

`tibble()` crea columnas; `tribble()` permite escribir filas de una tabla pequeña.

## Ejemplo [1] · Escribir una tabla por filas

```r probar
tibble::tribble(
  ~pais, ~ventas,
  "MX", 300,
  "ES", 100
)
```

Cada línea de datos representa una fila.

### Resultado

Filas `(MX,300)` y `(ES,100)`.

## Para recordar

Los nombres con `~` en tribble son encabezados.
