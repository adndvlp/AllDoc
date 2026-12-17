---
titulo: Transacciones en dos fases
orden: 110
busqueda:
  - Transacciones en dos fases
  - Crear e inspeccionar un identificador de transacción
  - Transacciones
plantilla: curso
---

## Explicación

Two-phase commit coordina una confirmación entre participantes mediante preparar y confirmar o revertir. Usa `xid`, `tpc_begin`, `tpc_prepare`, `tpc_commit`, `tpc_rollback` y `tpc_recover`.

## Ejemplo [1] · Crear e inspeccionar un identificador de transacción

```python
with psycopg.connect(DSN) as c:
    xid = c.xid(42, "lote-ventas", "postgres-a")
    print(xid.format_id, xid.gtrid, xid.bqual)
```

No dejar transacciones preparadas huérfanas; requieren un coordinador y recuperación.

### Resultado

`42 lote-ventas postgres-a`.

## Para recordar

No dejar transacciones preparadas huérfanas; requieren un coordinador y recuperación.

## Nota

La preparación real requiere `max_prepared_transactions` mayor que cero; el ejemplo no prepara ninguna transacción.
