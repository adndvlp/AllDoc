---
titulo: Matrices
orden: 20
busqueda:
  - matrix
  - filas
  - columnas
  - dim
plantilla: curso
---

## Explicación

`matrix()` crea una estructura bidimensional; `nrow()`, `ncol()` y `dim()` inspeccionan dimensiones.

## Ejemplo [1] · Construir ventas por sucursal

```r probar
m <- matrix(1:6, nrow = 2, byrow = TRUE)
m
```

`byrow` cambia el orden de llenado.

### Resultado

Filas `(1,2,3)` y `(4,5,6)`.

## Para recordar

R rellena matrices por columnas salvo `byrow = TRUE`.
