---
titulo: Regresión y modelos estadísticos
orden: 10
busqueda:
  - formula
  - lm
  - glm
  - regresión
plantilla: curso
---

## Explicación

Un modelo relaciona una respuesta con variables explicativas bajo supuestos explícitos. En R, la fórmula `y ~ x` describe esa relación.

## Ejemplo [1] · Ajustar una recta

```r probar
x <- data.frame(unidades = 1:4, ingreso = c(10, 20, 30, 40))
coef(lm(ingreso ~ unidades, data = x))
```

Por cada unidad adicional el ingreso ajustado aumenta 10.

### Resultado

Intercepto aproximadamente 0 y pendiente 10.

## Para recordar

Distingue explicación, asociación y predicción.
