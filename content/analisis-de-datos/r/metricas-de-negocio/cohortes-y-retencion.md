---
titulo: Cohortes y retención
orden: 40
busqueda:
  - cohort
  - retention
  - churn
plantilla: curso
---

## Explicación

Una cohorte agrupa clientes por fecha de inicio; la retención mide qué proporción sigue activa en un periodo posterior.

## Ejemplo [1] · Medir retorno de una cohorte de marzo

```r probar
marzo <- unique(pedidos$cliente_id[pedidos$fecha < as.Date("2026-04-01") & pedidos$estado == "completado"])
abril <- unique(pedidos$cliente_id[pedidos$fecha >= as.Date("2026-04-01") & pedidos$fecha < as.Date("2026-05-01") & pedidos$estado == "completado"])
length(intersect(marzo, abril)) / length(marzo)
```

La cohorte se define aquí por actividad en marzo, no por primera compra.

### Resultado

`0.5`: vuelve Luis, de dos clientes activos en marzo.

## Para recordar

El denominador de cada cohorte debe ser fijo y explícito.
