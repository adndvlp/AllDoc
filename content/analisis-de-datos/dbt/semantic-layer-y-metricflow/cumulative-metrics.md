---
titulo: Cumulative metrics
orden: 90
busqueda:
  - Cumulative metrics
  - Definir acumulado de ingresos (spec clásica)
plantilla: curso
---

## Explicación

Agregan una medida o métrica a través del tiempo, con ventana móvil o acumulado según configuración.

## Ejemplo [1] · Definir acumulado de ingresos (spec clásica)

```yaml
- name: cumulative_revenue
  label: Cumulative revenue
  type: cumulative
  type_params:
    measure: order_revenue
```

Requieren time spine y dimensión temporal compatible.

### Resultado

Con time spine y consulta por mes: acumulado enero 350, febrero 500; validar configuración y rango temporal en MetricFlow.

## Para recordar

Requieren time spine y dimensión temporal compatible.
