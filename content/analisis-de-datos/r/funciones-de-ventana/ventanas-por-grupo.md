---
titulo: Ventanas por grupo
orden: 50
busqueda:
  - PARTITION BY
  - ventanas por grupo
plantilla: curso
---

## Explicación

`group_by()` antes de mutate reinicia cálculos dentro de cada grupo.

## Ejemplo [1] · Numerar pedidos por cliente

```r probar
pedidos |> arrange(cliente_id, fecha, id) |> group_by(cliente_id) |> mutate(numero = row_number()) |> ungroup() |> select(id, numero)
```

La numeración reinicia al cambiar de cliente.

### Resultado

Filas `(101,1)`, `(102,2)`, `(103,1)`, `(106,2)`, `(104,1)`, `(105,2)`.

## Para recordar

Para ventanas cronológicas ordena por fecha y clave.
