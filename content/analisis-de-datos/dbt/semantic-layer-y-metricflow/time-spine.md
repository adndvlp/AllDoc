---
titulo: Time spine
orden: 80
busqueda:
  - Time spine
  - Crear models/time_spine.sql para un laboratorio PostgreSQL
plantilla: curso
---

## Explicación

Una relación de fechas consecutivas permite análisis temporal y periodos sin eventos.

## Ejemplo [1] · Crear models/time_spine.sql para un laboratorio PostgreSQL

```sql
{{ config(materialized='table') }}
select d::date as date_day
from generate_series(date '2026-01-01',date '2026-02-28',interval '1 day') as t(d)
```

Debe cubrir el rango de datos y la granularidad requerida.

### Resultado

59 días; para MetricFlow declarar además time_spine.standard_granularity_column: date_day en propiedades del modelo y granularity: day en la columna según versión.

## Para recordar

Debe cubrir el rango de datos y la granularidad requerida.
