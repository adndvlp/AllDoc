---
titulo: Semantic Layer y MetricFlow
orden: 10
busqueda:
  - Semantic Layer y MetricFlow
  - Consultar una métrica común
plantilla: curso
---

## Explicación

La capa semántica define métricas y relaciones de negocio encima de modelos para generar consultas coherentes.

## Ejemplo [1] · Consultar una métrica común

```text
fct_orders → modelo semántico orders → métrica revenue → agrupación por mes
```

La capa semántica define métricas y relaciones de negocio encima de modelos para generar consultas coherentes.

### Resultado

Enero 350, febrero 150 en los datos base; requiere configuración y entorno MetricFlow compatible.

## Para recordar

MetricFlow construye SQL a partir de métricas y dimensiones; no sustituye modelos físicos.
