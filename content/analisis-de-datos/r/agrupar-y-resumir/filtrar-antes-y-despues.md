---
titulo: Filtrar antes y después
orden: 40
busqueda:
  - WHERE
  - HAVING
  - filtrar grupos
plantilla: curso
---

## Explicación

`filter()` antes de summarise filtra filas originales; después filtra los resultados agregados.

## Ejemplo [1] · Mostrar clientes con gasto completado mayor a 200

```r probar
pedidos |> filter(estado == "completado") |>
  group_by(cliente_id) |> summarise(total = sum(monto), .groups = "drop") |>
  filter(total > 200)
```

El último filtro opera sobre el total.

### Resultado

Filas `(1,300)`, `(2,400)`.

## Para recordar

El lugar del filtro cambia el universo del cálculo.
