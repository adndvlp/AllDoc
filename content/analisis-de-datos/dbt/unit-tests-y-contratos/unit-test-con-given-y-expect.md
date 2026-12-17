---
titulo: Unit test con given y expect
orden: 20
busqueda:
  - Unit test con given y expect
  - Probar el filtro de pedidos (models/unit_tests.yml)
plantilla: curso
---

## Explicación

given suministra datos simulados a las referencias; expect declara las filas esperadas.

## Ejemplo [1] · Probar el filtro de pedidos (models/unit_tests.yml)

```yaml
unit_tests:
  - name: only_completed
    model: int_completed_orders
    given:
      - input: ref('stg_orders')
        rows:
          - {order_id: 1, status: completed}
          - {order_id: 2, status: cancelled}
    expect:
      rows:
        - {order_id: 1, status: completed}
```

Incluir todas las referencias directas del modelo.

### Resultado

Con staging existente para inferir tipos, dbt test --select only_completed pasa.

## Para recordar

Incluir todas las referencias directas del modelo.
