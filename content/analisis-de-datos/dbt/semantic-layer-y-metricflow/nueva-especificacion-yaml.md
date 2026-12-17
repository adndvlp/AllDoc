---
titulo: Nueva especificación YAML
orden: 40
busqueda:
  - Nueva especificación YAML
  - Definir ingresos con sintaxis nueva (alternativa al YAML clásico)
plantilla: curso
---

## Explicación

Desde Core 1.12 y entornos Fusion compatibles, se pueden declarar entidades, dimensiones y métricas directamente dentro de models.

## Ejemplo [1] · Definir ingresos con sintaxis nueva (alternativa al YAML clásico)

```yaml
models:
  - name: fct_orders
    semantic_model:
      enabled: true
    agg_time_dimension: order_date
    columns:
      - name: order_id
        entity: {name: order, type: primary}
      - name: customer_id
        entity: {name: customer, type: foreign}
      - name: order_date
        granularity: day
        dimension: {type: time}
      - name: status
        dimension: {type: categorical}
    metrics:
      - name: revenue
        type: simple
        agg: sum
        expr: amount
      - name: orders_count
        type: simple
        agg: count
        expr: order_id
```

No mezclar el modelo semántico clásico y el nuevo para la misma definición.

### Resultado

Equivale a las dos métricas clásicas; revenue=500, orders_count=4. No se ejecuta en Core 1.10.

## Para recordar

No mezclar el modelo semántico clásico y el nuevo para la misma definición.
