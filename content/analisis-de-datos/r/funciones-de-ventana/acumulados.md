---
titulo: Acumulados
orden: 40
busqueda:
  - running total
  - acumulado
  - cumsum
plantilla: curso
---

## Explicación

`cumsum()`, `cummean()`, `cummin()` y `cummax()` mantienen el resultado acumulado por posición.

## Ejemplo [1] · Acumular pedidos completados

```r probar
pedidos |> filter(estado == "completado") |> arrange(fecha, id) |> mutate(acumulado = cumsum(monto)) |> pull(acumulado)
```

Se excluye cancelado antes de acumular.

### Resultado

`c(100, 300, 600, 650, 750)`.

## Para recordar

Ordena antes de acumular; NA puede propagarse.
