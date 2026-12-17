---
titulo: AsyncServerCursor y variantes
orden: 40
busqueda:
  - AsyncServerCursor y variantes
  - Leer un lote async
  - Programación asíncrona
plantilla: curso
---

## Explicación

Un cursor async nombrado es un AsyncServerCursor; también existen AsyncClientCursor, AsyncRawCursor y AsyncRawServerCursor.

## Ejemplo [1] · Leer un lote async

```python
import asyncio
async def main():
    async with await psycopg.AsyncConnection.connect(DSN) as c:
        async with c.cursor(name="async_lote") as s:
            await s.execute("SELECT id FROM pedidos ORDER BY id")
            print(await s.fetchmany(2))
asyncio.run(main())
```

Los cursores de servidor recuperan resultados por lotes.

### Resultado

`[(101,), (102,)]`.

## Para recordar

Los cursores de servidor recuperan resultados por lotes.
