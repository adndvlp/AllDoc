---
titulo: dbt-utils
orden: 40
busqueda:
  - dbt-utils
  - Generar clave de cliente
plantilla: curso
---

## Explicación

Incluye macros para operaciones comunes, como claves sustitutas y tests de combinaciones únicas.

## Ejemplo [1] · Generar clave de cliente

```sql
select customer_id, {{ dbt_utils.generate_surrogate_key(['customer_id']) }} as sk from {{ ref('stg_customers') }}
```

Usar namespace del paquete y declarar primero la dependencia.

### Resultado

Cuatro claves estables y distintas con los datos base; requiere dbt-utils instalado.

## Para recordar

Usar namespace del paquete y declarar primero la dependencia.
