---
titulo: Claves naturales, sustitutas y compuestas
orden: 40
busqueda:
  - Claves naturales, sustitutas y compuestas
  - Crear clave técnica (PostgreSQL)
plantilla: curso
---

## Explicación

Una clave natural viene del negocio; una sustituta identifica una fila de forma técnica; una compuesta usa varias columnas.

## Ejemplo [1] · Crear clave técnica (PostgreSQL)

```sql
select customer_id, md5('shop:' || customer_id::text) as customer_key from {{ ref('stg_customers') }}
```

No concatenar claves sin tratar separadores, NULL y posibles colisiones.

### Resultado

Cuatro claves de texto hexadecimales estables para IDs base.

## Para recordar

No concatenar claves sin tratar separadores, NULL y posibles colisiones.
