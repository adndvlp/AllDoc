---
titulo: Dependencias explícitas y dinámicas
orden: 30
busqueda:
  - Dependencias explícitas y dinámicas
  - Registrar un padre aunque se use en una rama
plantilla: curso
---

## Explicación

dbt normalmente detecta ref/source durante parse; una referencia escondida por un condicional puede requerir una dependencia explícita.

## Ejemplo [1] · Registrar un padre aunque se use en una rama

```sql
-- depends_on: {{ ref('stg_orders') }}
{% if execute %}
select count(*) as n from {{ ref('stg_orders') }}
{% else %}
select 0 as n
{% endif %}
```

Usar comentario SQL, no comentario Jinja, para una referencia explícita.

### Resultado

El DAG registra stg_orders y la ejecución devuelve n=5.

## Para recordar

Usar comentario SQL, no comentario Jinja, para una referencia explícita.
