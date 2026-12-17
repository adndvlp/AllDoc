---
titulo: Chi-cuadrada y Fisher
orden: 40
busqueda:
  - chi cuadrada
  - Fisher
  - independencia
plantilla: curso
---

## Explicación

`chisq.test()` contrasta independencia en tablas de contingencia; `fisher.test()` ofrece una prueba exacta útil con conteos pequeños.

## Ejemplo [1] · Contrastar asociación en una tabla 2×2

```r probar
x <- matrix(c(30, 20, 30, 20), nrow = 2)
chisq.test(x)$p.value
```

Las dos columnas tienen proporciones idénticas.

### Resultado

`1`.

## Para recordar

Revisa las frecuencias esperadas y el diseño de muestreo.
