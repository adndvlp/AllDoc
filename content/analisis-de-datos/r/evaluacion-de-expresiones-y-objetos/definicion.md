---
titulo: Evaluación de expresiones y objetos
orden: 10
busqueda:
  - NSE
  - data masking
  - tidy evaluation
plantilla: curso
---

## Explicación

R permite que una función reciba expresiones sin evaluarlas inmediatamente. dplyr usa data masking para interpretar nombres de columnas dentro de verbos.

## Ejemplo [1] · Referirse explícitamente a una columna

```r probar
limite <- 200
pedidos |> filter(.data$monto >= .env$limite) |> pull(id)
```

.data busca en la tabla y .env en el entorno.

### Resultado

`c(102, 103)`.

## Para recordar

Distingue un nombre de columna de una variable del entorno.
