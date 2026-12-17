---
titulo: Clustering
orden: 50
busqueda:
  - kmeans
  - clustering
  - segmentación
plantilla: curso
---

## Explicación

El clustering agrupa observaciones sin una etiqueta objetivo; k-means minimiza distancias cuadráticas a centros.

## Ejemplo [1] · Separar dos grupos claros

```r probar
x <- matrix(c(0, 0, 1, 1, 10, 10, 11, 11), ncol = 2, byrow = TRUE)
m <- kmeans(x, centers = x[c(1, 3), ])
sort(as.integer(table(m$cluster)))
```

Cada grupo contiene dos puntos.

### Resultado

`c(2, 2)`.

## Para recordar

Escala variables cuando sus unidades sean incompatibles.

## Nota

Los números de etiqueta no tienen significado ordinal.
