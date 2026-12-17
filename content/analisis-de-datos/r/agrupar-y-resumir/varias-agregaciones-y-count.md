---
titulo: Varias agregaciones y count
orden: 20
busqueda:
  - COUNT GROUP BY
  - n()
  - count
plantilla: curso
---

## Explicación

`summarise()` permite varios cálculos; `n()` cuenta filas del grupo y `count()` combina agrupación y conteo.

## Ejemplo [1] · Contar por estado

```r probar
pedidos |> count(estado)
```

La columna n contiene el conteo.

### Resultado

Filas cancelado=1 y completado=5.

## Para recordar

`count(x)` produce una fila por combinación agrupada.
