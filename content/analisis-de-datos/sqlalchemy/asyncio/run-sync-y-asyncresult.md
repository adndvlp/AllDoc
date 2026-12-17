---
titulo: run_sync() y AsyncResult
orden: 30
busqueda:
  - run_sync() y AsyncResult
  - Crear tablas con un motor asíncrono
plantilla: curso
---

## Explicación

run_sync() permite invocar APIs síncronas adaptadas, como create_all(); stream() devuelve AsyncResult para iterar asíncronamente.

## Ejemplo [1] · Crear tablas con un motor asíncrono

```python
import asyncio
from sqlalchemy.ext.asyncio import create_async_engine
async def main():
    e=create_async_engine("sqlite+aiosqlite://")
    async with e.begin() as c:
        await c.run_sync(metadata.create_all)
        async with c.stream(text("SELECT 1")) as r:
            async for row in r:
                print(tuple(row))
    await e.dispose()
asyncio.run(main())
```

No uses run_sync() para código bloqueante ajeno a SQLAlchemy. Ejecuta este ejemplo en Python local con `sqlalchemy[asyncio]` y `aiosqlite`.

### Resultado

(1,)

## Para recordar

No uses run_sync() para código bloqueante ajeno a SQLAlchemy.

## Nota

Requiere aiosqlite y la preparación compartida para metadata. Las tablas se crean en otro motor, sin datos.
