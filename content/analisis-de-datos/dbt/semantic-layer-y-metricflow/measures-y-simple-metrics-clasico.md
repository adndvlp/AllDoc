---
titulo: Measures y simple metrics (clásico)
orden: 30
busqueda:
  - Measures y simple metrics (clásico)
  - Publicar ingresos y número de pedidos (añadir al YAML clásico)
plantilla: curso
---

## Explicación

Una measure define agregación y expresión; una simple metric publica esa agregación como métrica consultable.

## Ejemplo [1] · Publicar ingresos y número de pedidos (añadir al YAML clásico)

```yaml
metrics:
  - name: revenue
    label: Revenue
    type: simple
    type_params: {measure: order_revenue}
  - name: orders_count
    label: Orders
    type: simple
    type_params: {measure: order_count}
```

Las measures se reemplazan por simple metrics directas en la nueva especificación.

### Resultado

Métricas esperadas sin agrupación: revenue=500 y orders_count=4 en plataforma compatible.

## Para recordar

Las measures se reemplazan por simple metrics directas en la nueva especificación.
