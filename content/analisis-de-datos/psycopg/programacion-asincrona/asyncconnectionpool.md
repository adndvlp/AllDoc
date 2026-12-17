---
titulo: AsyncConnectionPool
orden: 70
busqueda:
  - AsyncConnectionPool
  - Pedir una conexión al pool async
  - Programación asíncrona
plantilla: curso
---

## Explicación

El pool asíncrono presta AsyncConnection a tareas concurrentes. La apertura, espera y cierre usan las operaciones async correspondientes.

## Ejemplo [1] · Pedir una conexión al pool async

```python
import asyncio
from psycopg_pool import AsyncConnectionPool
async def main():
    async with AsyncConnectionPool(DSN, min_size=1, max_size=2, open=False) as pool:
        await pool.wait()
        async with pool.connection() as c:
            s = await c.execute("SELECT COUNT(*) FROM clientes")
            print(await s.fetchone())
asyncio.run(main())
```

Una conexión por tarea cuando necesitas consultas o transacciones independientes.

### Resultado

`(4,)`.

## Para recordar

Una conexión por tarea cuando necesitas consultas o transacciones independientes.

## Nota

También existe AsyncNullConnectionPool para limitar conexiones sin conservarlas ociosas.
