---
titulo: microbatch y event_time
orden: 60
busqueda:
  - microbatch y event_time
  - Configurar lotes diarios (ejemplo alternativo)
plantilla: curso
---

## Explicación

Divide datos temporales en lotes para procesar intervalos de forma independiente.

## Ejemplo [1] · Configurar lotes diarios (ejemplo alternativo)

```sql
{{ config(materialized='incremental', incremental_strategy='microbatch', event_time='order_date', begin='2026-01-01', batch_size='day') }}
select * from {{ ref('stg_orders') }}
```

Requiere adaptador compatible y una columna temporal; no es solo un filtro is_incremental.

### Resultado

En un entorno compatible, dbt construye lotes diarios; requiere configurar event_time también en padres que deban filtrarse, y revisar rango de backfill antes de ejecutar.

## Para recordar

Requiere adaptador compatible y una columna temporal; no es solo un filtro is_incremental.

## Nota

Consultar matriz de estrategias y versión; evitar usar este ejemplo sin acotar el rango de ejecución.
