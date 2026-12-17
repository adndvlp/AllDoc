---
titulo: Configuración de recursos
orden: 10
busqueda:
  - Configuración de recursos
  - Configurar el nombre físico
plantilla: curso
---

## Explicación

Las configuraciones controlan ejecución y representación; las propiedades describen el recurso, columnas, tests y metadatos.

## Ejemplo [1] · Configurar el nombre físico

```sql
{{ config(alias='orders_report', materialized='table') }}
select * from {{ ref('fct_orders') }}
```

Las configuraciones se heredan y pueden sobrescribirse.

### Resultado

El modelo lab_example se referencia por su nombre lógico; la tabla física es orders_report.

## Para recordar

Las configuraciones se heredan y pueden sobrescribirse.
