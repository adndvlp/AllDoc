---
titulo: Ratio metrics
orden: 60
busqueda:
  - Ratio metrics
  - Definir ticket medio en spec clásica (añadir a metrics)
plantilla: curso
---

## Explicación

Una ratio divide dos métricas agregadas, por ejemplo ingresos entre pedidos.

## Ejemplo [1] · Definir ticket medio en spec clásica (añadir a metrics)

```yaml
- name: average_order_value
  label: Average order value
  type: ratio
  type_params:
    numerator: revenue
    denominator: orders_count
```

Calcular ratio de agregados, no promedio de ratios sin justificación.

### Resultado

500/4 = 125 sin agrupación; enero 350/3, febrero 150/1. Nueva spec: numerator y denominator directamente en la métrica.

## Para recordar

Calcular ratio de agregados, no promedio de ratios sin justificación.
