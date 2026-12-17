---
titulo: Model contracts
orden: 40
busqueda:
  - Model contracts
  - Fijar estructura de un modelo de una columna
plantilla: curso
---

## Explicación

Un contrato enforced comprueba que los nombres y tipos definidos correspondan a la salida del modelo.

## Ejemplo [1] · Fijar estructura de un modelo de una columna

```yaml
models:
  - name: lab_contract
    config:
      materialized: table
      contract:
        enforced: true
    columns:
      - name: order_id
        data_type: integer
```

No reemplaza pruebas de unicidad o relaciones; soporte de constraints varía.

### Resultado

Con models/lab_contract.sql = select order_id from {{ ref('stg_orders') }}, se construyen cinco filas; si se añade una columna no declarada, falla.

## Para recordar

No reemplaza pruebas de unicidad o relaciones; soporte de constraints varía.
