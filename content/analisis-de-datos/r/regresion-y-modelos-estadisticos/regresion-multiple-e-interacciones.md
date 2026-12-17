---
titulo: Regresión múltiple e interacciones
orden: 20
busqueda:
  - regresión múltiple
  - interacción
  - fórmula
plantilla: curso
---

## Explicación

`lm(y ~ x1 + x2)` añade predictores; `x1 * x2` incluye efectos principales e interacción.

## Ejemplo [1] · Ajustar dos predictores

```r probar
x <- expand.grid(precio = c(10,20), publicidad = c(0,1))
x$ventas <- 100 - 2*x$precio + 5*x$publicidad
coef(lm(ventas ~ precio + publicidad, data = x))
```

Los datos fueron construidos con esa relación exacta.

### Resultado

Intercepto 100, precio -2 y publicidad 5 (aprox.).

## Para recordar

Un coeficiente se interpreta condicionado al resto del modelo.
