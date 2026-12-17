---
titulo: apply
orden: 20
busqueda:
  - apply
  - MARGIN
  - filas
  - columnas
plantilla: curso
---

## Explicación

`apply()` aplica una función a márgenes de una matriz o array.

## Ejemplo [1] · Sumar columnas

```r probar
apply(matrix(1:4, nrow = 2), 2, sum)
```

Cada columna se suma por separado.

### Resultado

`c(3, 7)`.

## Para recordar

1 son filas; 2 son columnas.

## Nota

Un data frame mixto puede convertirse a matriz de texto: usa otras funciones para tablas heterogéneas.
