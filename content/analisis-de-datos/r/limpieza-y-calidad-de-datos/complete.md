---
titulo: complete
orden: 40
busqueda:
  - complete
  - fechas faltantes
  - combinaciones
plantilla: curso
---

## Explicación

`complete()` hace explícitas combinaciones ausentes de variables; puede rellenarlas con valores indicados.

## Ejemplo [1] · Completar meses sin ventas

```r probar
tibble::tibble(mes = c(1, 3), ventas = c(100, 200)) |> complete(mes = 1:3, fill = list(ventas = 0))
```

Se crea el mes 2 bajo el supuesto de cero ventas.

### Resultado

Filas `(1,100)`, `(2,0)`, `(3,200)`.

## Para recordar

Distingue cero observado de ausencia de registro.
