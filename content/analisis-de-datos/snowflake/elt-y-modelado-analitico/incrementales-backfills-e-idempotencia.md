---
titulo: Incrementales, backfills e idempotencia
orden: 60
busqueda:
  - Incrementales, backfills e idempotencia
  - reprocesar febrero
plantilla: curso
---

## Explicación

Una carga incremental procesa datos nuevos o modificados; un backfill reprocesa periodos anteriores.

## Ejemplo [1] · Reprocesar febrero

```sql
CREATE OR REPLACE TABLE DEMO_MART LIKE ORDERS;
BEGIN;
DELETE FROM DEMO_MART WHERE ORDER_DATE>='2026-02-01' AND ORDER_DATE<'2026-03-01';
INSERT INTO DEMO_MART SELECT * FROM ORDERS WHERE ORDER_DATE>='2026-02-01' AND ORDER_DATE<'2026-03-01';
COMMIT;
SELECT COUNT(*) FROM DEMO_MART;
```

### Resultado

4 filas de febrero. Repetir únicamente el bloque BEGIN–COMMIT mantiene 4, si la fuente no cambia.

## Para recordar

Un mismo lote repetido debe producir el mismo estado final; usa claves y límites de periodo, no solo timestamps de llegada.
