---
titulo: mysql.connector.aio
orden: 20
busqueda:
  - aio
  - async
  - await
  - async with
plantilla: curso
---

## Explicación

La API asíncrona permite esperar operaciones de red sin bloquear el bucle de eventos.

## Ejemplo [1] · Consultar de forma asíncrona

```python
import asyncio
from mysql.connector.aio import connect
async def main():
    async with await connect(**CONFIG) as cnx:
        async with await cnx.cursor() as cur:
            await cur.execute("SELECT COUNT(*) FROM orders")
            print(await cur.fetchall())
asyncio.run(main())
```

### Resultado

[(5,)].

## Para recordar

Usa asyncio.run en un script, no dentro de otro loop activo.

## Nota

aio está disponible desde 8.3; en notebooks con loop activo usa await main().
