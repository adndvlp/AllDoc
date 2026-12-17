---
titulo: EXPLAIN y filtros
orden: 40
busqueda:
  - EXPLAIN y filtros
  - Filtrar por intervalo de fecha (PostgreSQL)
plantilla: curso
---

## Explicación

Los filtros y joins determinan qué datos examina el motor; el plan revela estrategias de acceso y estimaciones.

## Ejemplo [1] · Filtrar por intervalo de fecha (PostgreSQL)

```sql
explain select * from raw.orders where order_date >= date '2026-01-01' and order_date < date '2026-02-01';
```

Usar EXPLAIN ANALYZE con precaución: ejecuta la consulta.

### Resultado

Plan del intervalo; ejecutar sin EXPLAIN devuelve cuatro pedidos, incluidos cancelados.

## Para recordar

Usar EXPLAIN ANALYZE con precaución: ejecuta la consulta.
