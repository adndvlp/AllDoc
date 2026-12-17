---
titulo: Árboles y random forest
orden: 40
busqueda:
  - rpart
  - random forest
  - ranger
  - árbol
plantilla: curso
---

## Explicación

Un árbol divide observaciones mediante reglas; random forest combina muchos árboles para estabilizar predicciones.

## Ejemplo [1] · Ajustar un árbol a datos de ejemplo

```r
m <- rpart::rpart(Species ~ ., data = iris, method = "class")
length(predict(m, iris[1:5, ], type = "class"))
```

Cada fila recibe una clase; aquí solo se muestra la interfaz. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

`5` predicciones categóricas.

## Para recordar

Evalúa profundidad, complejidad y desempeño fuera de muestra.

## Nota

Requiere rpart; ranger permite ajustar random forests.
