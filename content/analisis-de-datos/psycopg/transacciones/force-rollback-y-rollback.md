---
titulo: force_rollback y Rollback
orden: 70
busqueda:
  - force_rollback y Rollback
  - Probar una escritura sin guardarla
  - Transacciones
plantilla: curso
---

## Explicación

`force_rollback=True` revierte al salir del bloque incluso sin error; `Rollback` solicita la reversión del contexto.

## Ejemplo [1] · Probar una escritura sin guardarla

```python
with psycopg.connect(DSN, autocommit=True) as c:
    with c.transaction(force_rollback=True):
        c.execute("UPDATE pedidos SET estado='completed' WHERE id=104")
    print(c.execute("SELECT estado FROM pedidos WHERE id=104").fetchone())
```

Útiles para ensayos o para cancelar un bloque deliberadamente.

### Resultado

`('cancelled',)`.

## Para recordar

Útiles para ensayos o para cancelar un bloque deliberadamente.
