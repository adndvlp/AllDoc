---
titulo: Backfill e idempotencia
orden: 110
busqueda:
  - Backfill e idempotencia
  - Reprocesar todo en laboratorio
plantilla: curso
---

## Explicación

Backfill reprocesa historia; idempotencia significa que mismas entradas y lógica producen el mismo estado tras repetir.

## Ejemplo [1] · Reprocesar todo en laboratorio

```bash
dbt run --select inc_orders --full-refresh
dbt run --select inc_orders
```

No avanzar marcas de agua sin considerar correcciones antiguas.

### Resultado

Cinco filas con los mismos valores al repetir sin cambios; comprobar count(*) y count(distinct order_id).

## Para recordar

No avanzar marcas de agua sin considerar correcciones antiguas.
