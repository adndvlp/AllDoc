---
titulo: lag y lead
orden: 30
busqueda:
  - LAG
  - LEAD
  - anterior
  - siguiente
plantilla: curso
---

## Explicación

`lag()` recupera valores previos; `lead()` siguientes, según orden actual o `order_by`.

## Ejemplo [1] · Comparar cada importe con el anterior

```r probar
pedidos |> arrange(fecha, id) |> mutate(anterior = lag(monto)) |> pull(anterior)
```

Se desplaza una posición.

### Resultado

`c(NA, 100, 200, 300, 150, 50)`.

## Para recordar

El primer lag y último lead suelen ser NA.
