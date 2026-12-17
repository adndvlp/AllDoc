---
titulo: unique
orden: 20
busqueda:
  - unique
  - Validar identificadores (models/schema.yml)
plantilla: curso
---

## Explicación

Comprueba que un campo no tenga valores no nulos repetidos.

## Ejemplo [1] · Validar identificadores (models/schema.yml)

```yaml
models:
  - name: stg_orders
    columns:
      - name: order_id
        data_tests: [unique]
```

Combinar con not_null para una clave primaria lógica.

### Resultado

dbt test --select stg_orders pasa: cinco IDs distintos.

## Para recordar

Combinar con not_null para una clave primaria lógica.
