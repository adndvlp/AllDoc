---
titulo: ANOVA
orden: 50
busqueda:
  - ANOVA
  - aov
  - F test
plantilla: curso
---

## Explicación

`aov()` ajusta un modelo de análisis de varianza para comparar medias entre grupos.

## Ejemplo [1] · Comparar tres grupos

```r probar
x <- data.frame(grupo = factor(rep(LETTERS[1:3], each = 3)), y = c(1,2,3,4,5,6,7,8,9))
summary(aov(y ~ grupo, data = x))
```

Se compara variación entre grupos con variación interna.

### Resultado

Estadístico F=27, grados de libertad 2 y 6.

## Para recordar

Un resultado global significativo no identifica qué pares difieren.
