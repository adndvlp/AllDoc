---
titulo: config() y precedencia
orden: 20
busqueda:
  - config() y precedencia
  - Sobrescribir el default view
plantilla: curso
---

## Explicación

Un config del modelo SQL tiene prioridad sobre configuración de proyecto y propiedades del mismo recurso en el caso habitual.

## Ejemplo [1] · Sobrescribir el default view

```sql
{{ config(materialized='table') }}
select * from {{ ref('stg_orders') }}
```

Preferir defaults por carpeta y excepciones locales.

### Resultado

lab_example se construye como tabla pese al default de proyecto view.

## Para recordar

Preferir defaults por carpeta y excepciones locales.
