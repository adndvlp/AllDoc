---
titulo: Análisis estadístico especializado
orden: 10
busqueda:
  - PCA
  - causalidad
  - Bayes
  - supervivencia
  - NLP
plantilla: curso
---

## Explicación

Los métodos especializados responden preguntas que necesitan supuestos, estructuras de datos o modelos adicionales a una descripción de negocio.

## Ejemplo [1] · Comparar dimensiones de un análisis multivariante

```r probar
p <- prcomp(iris[, 1:4], scale. = TRUE)
dim(p$x)
```

PCA transforma variables numéricas correlacionadas en componentes ortogonales.

### Resultado

150 filas y 4 componentes principales.

## Para recordar

Elige el método por la pregunta y los supuestos, no por su complejidad.
