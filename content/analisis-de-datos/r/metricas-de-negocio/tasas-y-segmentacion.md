---
titulo: Tasas y segmentación
orden: 20
busqueda:
  - tasa cancelación
  - segmentación
  - ratio
plantilla: curso
---

## Explicación

Una tasa compara una parte con su población de referencia; segmentar repite la definición por grupo.

## Ejemplo [1] · Calcular cancelación por cliente

```r probar
pedidos |> group_by(cliente_id) |> summarise(tasa = mean(estado == "cancelado"), .groups = "drop")
```

Cada tasa usa solo los pedidos de su cliente.

### Resultado

Clientes 1:0, 2:0, 3:0.5.

## Para recordar

Evita sumar porcentajes con denominadores diferentes.
