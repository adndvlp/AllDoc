---
titulo: Agrupar y resumir
orden: 10
busqueda:
  - GROUP BY
  - summarise
  - agrupación
plantilla: curso
---

## Explicación

`group_by()` define grupos; `summarise()` reduce cada grupo a una fila de resumen.

## Ejemplo [1] · Calcular gasto por cliente

```r probar
pedidos |> group_by(cliente_id) |> summarise(total = sum(monto), .groups = "drop")
```

Cada cliente tiene su propia suma.

### Resultado

Filas `(1,300)`, `(2,400)`, `(3,200)`.

## Para recordar

Agrupar no reduce filas hasta que aplicas un resumen.
