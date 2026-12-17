---
titulo: Late-arriving data y lookback
orden: 90
busqueda:
  - Late-arriving data y lookback
  - Releer últimos siete días (variante de inc_orders)
plantilla: curso
---

## Explicación

Una ventana de revisión vuelve a procesar fechas recientes para capturar registros que llegan tarde.

## Ejemplo [1] · Releer últimos siete días (variante de inc_orders)

```sql
{{ config(materialized='incremental', unique_key='order_id', incremental_strategy='delete+insert') }}
select * from {{ ref('stg_orders') }}
{% if is_incremental() %}
where updated_at >= (select coalesce(max(updated_at),timestamp '1900-01-01') - interval '7 days' from {{ this }})
{% endif %}
```

Combinar solapamiento con clave y estrategia de actualización; no cubre atrasos ilimitados.

### Resultado

Una fila con timestamp dentro del solapamiento se reprocesa aunque sea anterior al máximo; se mantienen claves únicas.

## Para recordar

Combinar solapamiento con clave y estrategia de actualización; no cubre atrasos ilimitados.
