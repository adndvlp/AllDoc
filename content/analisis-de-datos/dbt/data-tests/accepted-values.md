---
titulo: accepted_values
orden: 50
busqueda:
  - accepted_values
  - Restringir estados válidos
plantilla: curso
---

## Explicación

Comprueba que los valores no nulos pertenezcan a un conjunto permitido.

## Ejemplo [1] · Restringir estados válidos

```yaml
models:
  - name: stg_orders
    columns:
      - name: status
        data_tests:
          - accepted_values:
              arguments:
                values: ['completed','cancelled']
```

No reemplaza not_null.

### Resultado

Pasa para los cinco pedidos.

## Para recordar

No reemplaza not_null.
