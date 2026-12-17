---
titulo: Líneas y series temporales
orden: 30
busqueda:
  - line chart
  - tendencia
  - fecha
plantilla: curso
---

## Explicación

`geom_line()` conecta observaciones según x; `group` define series independientes.

## Ejemplo [1] · Graficar ingresos de dos meses

```r probar
x <- pedidos |> filter(estado == "completado") |> mutate(mes = format(fecha, "%Y-%m")) |> group_by(mes) |> summarise(total = sum(monto), .groups = "drop")
ggplot2::ggplot(x, ggplot2::aes(mes, total, group = 1)) + ggplot2::geom_line() + ggplot2::geom_point()
```

group=1 conecta los dos meses discretos.

### Resultado

Línea de marzo 600 a abril 150.

## Para recordar

Agrega a la granularidad deseada antes de conectar puntos.
