---
titulo: relationships
orden: 40
busqueda:
  - relationships
  - Validar relación pedido-cliente
plantilla: curso
---

## Explicación

Comprueba que los valores no nulos de una columna existan en otra relación.

## Ejemplo [1] · Validar relación pedido-cliente

```yaml
models:
  - name: stg_orders
    columns:
      - name: customer_id
        data_tests:
          - relationships:
              arguments:
                to: ref('stg_customers')
                field: customer_id
```

Añadir not_null si la FK lógica también debe ser obligatoria.

### Resultado

Pasa; los cinco pedidos apuntan a clientes existentes.

## Para recordar

Añadir not_null si la FK lógica también debe ser obligatoria.
