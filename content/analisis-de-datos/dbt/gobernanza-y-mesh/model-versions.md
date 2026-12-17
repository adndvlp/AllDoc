---
titulo: Model versions
orden: 50
busqueda:
  - Model versions
  - Versionar un modelo de laboratorio (models/versioned_orders.yml)
plantilla: curso
---

## Explicación

Permiten coexistir versiones de una interfaz y elegir latest_version para refs sin versión explícita.

## Ejemplo [1] · Versionar un modelo de laboratorio (models/versioned_orders.yml)

```yaml
models:
  - name: versioned_orders
    latest_version: 2
    versions:
      - v: 1
      - v: 2
```

Publicar cambios incompatibles como una nueva versión en vez de romper consumidores.

### Resultado

Crear models/versioned_orders_v1.sql con select order_id from {{ ref('fct_orders') }} y _v2.sql con select order_id, amount from {{ ref('fct_orders') }}. ref('versioned_orders', version=1) devuelve una columna; sin versión usa v2.

## Para recordar

Publicar cambios incompatibles como una nueva versión en vez de romper consumidores.
