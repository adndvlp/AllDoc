---
titulo: Staging
orden: 40
busqueda:
  - Staging
  - Normalizar estado de pedidos
plantilla: curso
---

## Explicación

Estandariza entradas con nombres, tipos y limpieza básica, normalmente cerca de la fuente.

## Ejemplo [1] · Normalizar estado de pedidos

```sql
select order_id, lower(trim(status)) as status from {{ source('shop','orders') }}
```

Mantener una granularidad compatible con el origen.

### Resultado

Cinco filas; 104 queda cancelled, las demás completed.

## Para recordar

Mantener una granularidad compatible con el origen.
