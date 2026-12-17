---
titulo: Ciclo TPC y recuperación
orden: 120
busqueda:
  - Ciclo TPC y recuperación
  - Ensayar el ciclo sin dejar cambios preparados
  - Transacciones
plantilla: curso
---

## Explicación

Tras `tpc_begin(xid)` se ejecutan operaciones; `tpc_prepare()` deja la transacción preparada. `tpc_recover()` enumera las pendientes y se resuelven con `tpc_commit(xid)` o `tpc_rollback(xid)`.

## Ejemplo [1] · Ensayar el ciclo sin dejar cambios preparados

```python
from uuid import uuid4
with psycopg.connect(DSN) as c:
    xid = c.xid(42, uuid4().hex, "demo")
    c.tpc_begin(xid)
    c.execute("SELECT 1")
    c.tpc_rollback()
    print(c.info.transaction_status.name)
```

Una transacción preparada puede sobrevivir al cierre de la conexión.

### Resultado

`IDLE` después de revertir.

## Para recordar

Una transacción preparada puede sobrevivir al cierre de la conexión.

## Nota

No ejecutar `tpc_prepare()` en un servidor no configurado; en una prueba real, garantizar recuperación aunque se pierda la sesión. No usar commit/rollback ordinarios dentro de TPC.
