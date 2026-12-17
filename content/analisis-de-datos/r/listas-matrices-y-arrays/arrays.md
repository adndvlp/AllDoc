---
titulo: Arrays
orden: 30
busqueda:
  - array
  - dimensión
  - 3D
plantilla: curso
---

## Explicación

`array()` organiza datos en dos o más dimensiones; los índices siguen el orden de `dim`.

## Ejemplo [1] · Consultar una capa

```r probar
a <- array(1:8, dim = c(2, 2, 2))
a[1, 2, 2]
```

Se extrae fila 1, columna 2, capa 2.

### Resultado

`7`.

## Para recordar

Cada dimensión necesita su propio índice.
