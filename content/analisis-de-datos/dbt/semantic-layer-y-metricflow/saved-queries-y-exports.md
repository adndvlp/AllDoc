---
titulo: Saved queries y exports
orden: 110
busqueda:
  - Saved queries y exports
  - Guardar consulta mensual (archivo YAML en entorno compatible)
plantilla: curso
---

## Explicación

Guardan consultas semánticas con métricas y agrupaciones; los exports persisten resultados cuando se habilitan.

## Ejemplo [1] · Guardar consulta mensual (archivo YAML en entorno compatible)

```yaml
saved_queries:
  - name: monthly_revenue
    query_params:
      metrics: [revenue]
      group_by: ["TimeDimension('metric_time', 'month')"]
```

Un saved query no es un modelo SQL ordinario.

### Resultado

La consulta semántica produce ingresos por mes; export requiere configuración adicional de tipo, nombre y entorno.

## Para recordar

Un saved query no es un modelo SQL ordinario.
