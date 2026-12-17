---
titulo: Factores y categorías
orden: 10
busqueda:
  - factor
  - levels
  - categórico
plantilla: curso
---

## Explicación

Un factor representa categorías con niveles definidos; un factor ordenado añade una relación de orden.

## Ejemplo [1] · Crear categorías de estado

```r probar
factor(c("bajo", "alto", "bajo"), levels = c("bajo", "alto"))
```

`levels` fija el catálogo.

### Resultado

Tres valores con niveles bajo y alto.

## Para recordar

Los niveles no son los valores numéricos de las etiquetas.
