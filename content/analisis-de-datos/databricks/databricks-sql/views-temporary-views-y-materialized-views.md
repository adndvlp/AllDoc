---
titulo: Views, temporary views y materialized views
orden: 260
busqueda:
  - create view
  - temp view
  - materialized view
  - refresh
plantilla: curso
---

## Explicación

Una vista guarda una consulta; una temporary view dura lo que su sesión permite. Una materialized view mantiene resultados físicos mediante refresh gestionado.

## Ejemplo [1] · Crear una vista de pedidos completados

```sql
CREATE OR REPLACE VIEW v_completed AS SELECT * FROM orders WHERE status='completed';
SELECT COUNT(*) AS n FROM v_completed;
```

### Resultado

n=6.

## Para recordar

Una vista normal no almacena una copia de sus filas.

## Nota

La creación y actualización de materialized views requiere compute/servicio compatible; se amplía en pipelines.
