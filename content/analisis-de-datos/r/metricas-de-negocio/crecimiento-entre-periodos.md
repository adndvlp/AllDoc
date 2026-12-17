---
titulo: Crecimiento entre periodos
orden: 30
busqueda:
  - MoM
  - YoY
  - crecimiento
  - lag
plantilla: curso
---

## Explicación

El crecimiento relativo compara el valor actual con el anterior, dividiendo la diferencia por el anterior.

## Ejemplo [1] · Comparar ingresos mensuales

```r probar
pedidos |> filter(estado == "completado") |> mutate(mes = format(fecha, "%Y-%m")) |> group_by(mes) |> summarise(total = sum(monto), .groups = "drop") |> arrange(mes) |> mutate(crecimiento = total / lag(total) - 1)
```

Abril tiene 75% menos ingresos que marzo.

### Resultado

Marzo: 600 y NA; abril: 150 y -0.75.

## Para recordar

Si el periodo anterior es cero o falta, el crecimiento relativo no está definido.
