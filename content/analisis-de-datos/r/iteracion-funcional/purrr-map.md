---
titulo: purrr::map
orden: 40
busqueda:
  - purrr
  - map_dbl
  - map2
plantilla: curso
---

## Explicación

`map()` devuelve lista; `map_dbl()`, `map_chr()` y `map_int()` devuelven vectores del tipo indicado.

## Ejemplo [1] · Sumar varias listas de ventas

```r probar
purrr::map_dbl(list(c(10, 20), c(5, 7)), sum)
```

Cada lista se reduce a un número.

### Resultado

`c(30, 12)`.

## Para recordar

El sufijo expresa el tipo de salida.

## Nota

Requiere purrr.
