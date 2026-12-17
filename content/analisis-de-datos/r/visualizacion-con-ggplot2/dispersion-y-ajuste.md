---
titulo: Dispersión y ajuste
orden: 50
busqueda:
  - scatter plot
  - regresión
  - geom_smooth
plantilla: curso
---

## Explicación

`geom_point()` muestra pares numéricos; `geom_smooth()` añade un ajuste.

## Ejemplo [1] · Relacionar precio e importe simulado

```r probar
x <- data.frame(precio = c(10, 20, 30), ingreso = c(20, 40, 60))
ggplot2::ggplot(x, ggplot2::aes(precio, ingreso)) + ggplot2::geom_point() + ggplot2::geom_smooth(method = "lm", se = FALSE)
```

lm ajusta una recta.

### Resultado

Tres puntos alineados y recta con pendiente 2.

## Para recordar

Un ajuste visual no establece causalidad.
