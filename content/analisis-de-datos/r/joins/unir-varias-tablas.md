---
titulo: Unir varias tablas
orden: 50
busqueda:
  - joins múltiples
  - revenue
  - granularity
plantilla: curso
---

## Explicación

Se pueden encadenar joins; cada paso cambia las columnas y puede cambiar el número de filas.

## Ejemplo [1] · Calcular ingresos por categoría completada

```r probar
detalle |> inner_join(pedidos, by = c("pedido_id" = "id")) |>
  inner_join(productos, by = c("producto_id" = "id")) |>
  filter(estado == "completado") |> group_by(categoria) |>
  summarise(ingreso = sum(cantidad * precio_unitario), .groups = "drop")
```

Se suman importes de línea, no el monto repetido del pedido.

### Resultado

Accesorios 450 y Pantallas 300.

## Para recordar

Suma a la granularidad correcta: no repitas el total de un pedido por cada producto.
