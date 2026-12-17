---
titulo: Transacciones async
orden: 50
busqueda:
  - Transacciones async
  - Revertir una escritura async
  - Programación asíncrona
plantilla: curso
---

## Explicación

`async with c.transaction()` delimita un bloque; `await c.commit()` y `await c.rollback()` controlan manualmente la transacción. Las propiedades de configuración se ajustan con métodos async.

## Ejemplo [1] · Revertir una escritura async

```python
import asyncio
async def main():
    async with await psycopg.AsyncConnection.connect(DSN) as c:
        await c.set_autocommit(True)
        async with c.transaction(force_rollback=True):
            await c.execute("UPDATE pedidos SET estado='completed' WHERE id=104")
        s = await c.execute("SELECT estado FROM pedidos WHERE id=104")
        print(await s.fetchone())
asyncio.run(main())
```

Usar `await c.set_autocommit(...)` y métodos `set_isolation_level`, `set_read_only`, `set_deferrable` cuando proceda.

### Resultado

`('cancelled',)`.

## Para recordar

Usar `await c.set_autocommit(...)` y métodos `set_isolation_level`, `set_read_only`, `set_deferrable` cuando proceda.
