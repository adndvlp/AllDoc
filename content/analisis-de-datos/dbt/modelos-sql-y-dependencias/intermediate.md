---
titulo: Intermediate
orden: 50
busqueda:
  - Intermediate
  - Aislar pedidos completados
plantilla: curso
---

## Explicación

Encapsula una transformación intermedia que simplifica modelos finales.

## Ejemplo [1] · Aislar pedidos completados

```sql
select * from {{ ref('stg_orders') }} where status='completed'
```

Extraer lógica compartida, no crear capas sin propósito.

### Resultado

Cuatro filas; 104 queda fuera.

## Para recordar

Extraer lógica compartida, no crear capas sin propósito.
