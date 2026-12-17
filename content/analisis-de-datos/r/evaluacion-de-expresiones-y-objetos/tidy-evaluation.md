---
titulo: Tidy evaluation
orden: 20
busqueda:
  - embrace
  - enquo
  - quosure
  - tidy eval
plantilla: curso
---

## Explicación

`{{ }}` permite pasar un argumento de columna a un verbo de tidyverse; `enquo()` captura una expresión y su entorno.

## Ejemplo [1] · Crear una función de resumen

```r probar
resumir <- function(tabla, columna) tabla |> summarise(total = sum({{ columna }}))
resumir(pedidos, monto)
```

La columna se proporciona sin comillas.

### Resultado

Una fila total=900.

## Para recordar

Usa `{{ columna }}` para reenviar argumentos de data masking.
