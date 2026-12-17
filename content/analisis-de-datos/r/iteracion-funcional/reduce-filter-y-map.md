---
titulo: Reduce, Filter y Map
orden: 50
busqueda:
  - reduce
  - filter
  - map
  - función de orden superior
plantilla: curso
---

## Explicación

`Reduce()` combina elementos acumulativamente; `Filter()` selecciona por predicado; `Map()` aplica una función en paralelo y devuelve lista.

## Ejemplo [1] · Combinar ventas y filtrar negativos

```r probar
Reduce(`+`, c(10, 20, 30))
Filter(function(x) x > 0, c(10, -2, 5))
```

Cada función cumple un propósito distinto.

### Resultado

`60` y `c(10, 5)`.

## Para recordar

Reduce combina; Filter selecciona; Map transforma.
