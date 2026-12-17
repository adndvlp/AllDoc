---
titulo: AsyncSession y async_sessionmaker()
orden: 20
busqueda:
  - AsyncSession y async_sessionmaker()
  - Consultar un valor en una sesión asíncrona
plantilla: curso
---

## Explicación

AsyncSession ofrece operaciones ORM asíncronas; async_sessionmaker crea sesiones configuradas.

## Ejemplo [1] · Consultar un valor en una sesión asíncrona

```python
import asyncio
from sqlalchemy.ext.asyncio import create_async_engine,async_sessionmaker
async def main():
    e=create_async_engine("sqlite+aiosqlite://")
    Fabrica=async_sessionmaker(e,expire_on_commit=False)
    async with Fabrica() as s:
        print(await s.scalar(text("SELECT 2")))
    await e.dispose()
asyncio.run(main())
```

await execute(), commit() y rollback() cuando corresponda. Ejecuta este ejemplo en Python local con `sqlalchemy[asyncio]` y `aiosqlite`.

### Resultado

2

## Para recordar

await execute(), commit() y rollback() cuando corresponda.

## Nota

Requiere aiosqlite; usa un script independiente.
