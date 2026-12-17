---
titulo: Semantic models y entities
orden: 20
busqueda:
  - Semantic models y entities
  - Definir pedidos en sintaxis clásica (models/semantic_orders.yml)
plantilla: curso
---

## Explicación

Un modelo semántico declara entidades y dimensiones sobre un modelo físico; las entidades primary, foreign, unique y natural representan identidades y relaciones.

## Ejemplo [1] · Definir pedidos en sintaxis clásica (models/semantic_orders.yml)

```yaml
semantic_models:
  - name: orders
    model: ref('fct_orders')
    defaults:
      agg_time_dimension: order_date
    entities:
      - {name: order, type: primary, expr: order_id}
      - {name: customer, type: foreign, expr: customer_id}
    dimensions:
      - name: order_date
        type: time
        type_params: {time_granularity: day}
      - {name: status, type: categorical}
    measures:
      - {name: order_revenue, agg: sum, expr: amount}
      - {name: order_count, agg: count, expr: order_id}
```

La clave debe corresponder al grain real, no solo a un nombre de columna.

### Resultado

En Core 1.10 el recurso declara dos medidas, fecha diaria y entidades pedido/cliente. Ejecutar parse para validar la estructura.

## Para recordar

La clave debe corresponder al grain real, no solo a un nombre de columna.

## Nota

Sintaxis clásica; para consultar métricas hace falta un motor MetricFlow y adaptador soportados, no solo dbt-postgres.
