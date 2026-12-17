---
titulo: Pipes y dplyr
orden: 10
busqueda:
  - pipe
  - "|> "
  - tidyverse
  - cadena
plantilla: curso
---

## Explicación

El pipe `|>` pasa el resultado de una expresión a la siguiente función, normalmente como primer argumento.

## Ejemplo [1] · Calcular un total en dos pasos

```r probar
c(10, 20, 30) |> sum()
```

El vector pasa a sum.

### Resultado

`60`.

## Para recordar

Lee las operaciones de izquierda a derecha.
