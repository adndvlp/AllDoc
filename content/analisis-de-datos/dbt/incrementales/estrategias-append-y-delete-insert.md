---
titulo: Estrategias append y delete+insert
orden: 40
busqueda:
  - Estrategias append y delete+insert
  - Elegir estrategia de actualización
plantilla: curso
---

## Explicación

append añade filas sin reemplazarlas; delete+insert elimina coincidencias de la clave e inserta nuevas versiones.

## Ejemplo [1] · Elegir estrategia de actualización

```sql
{{ config(materialized='incremental', unique_key='order_id', incremental_strategy='delete+insert') }}
select * from {{ ref('stg_orders') }}
```

append solo sirve si el filtro no reenvía filas o si el modelo admite duplicados.

### Resultado

Una segunda carga con las mismas claves conserva cinco filas con entradas únicas.

## Para recordar

append solo sirve si el filtro no reenvía filas o si el modelo admite duplicados.
