---
titulo: source()
orden: 20
busqueda:
  - source()
  - Leer pedidos de origen
plantilla: curso
---

## Explicación

Devuelve una referencia a una tabla declarada como source y registra una dependencia.

## Ejemplo [1] · Leer pedidos de origen

```sql
select order_id from {{ source('shop','orders') }} order by order_id
```

El primer argumento es el nombre de la fuente, no el esquema físico.

### Resultado

101, 102, 103, 104, 105.

## Para recordar

El primer argumento es el nombre de la fuente, no el esquema físico.
