---
titulo: SQLAlchemy asyncio
orden: 10
busqueda:
  - Definición
  - Ejecutar SQL asíncrono con SQLite
plantilla: curso
---

## Explicación

AsyncEngine y AsyncConnection permiten usar drivers asíncronos mediante await. Requieren un driver compatible con asyncio.

## Ejemplo [1] · Ejecutar SQL asíncrono con SQLite

```python
import asyncio
from sqlalchemy.ext.asyncio import create_async_engine
async def main():
    e=create_async_engine("sqlite+aiosqlite:///:memory:")
    async with e.connect() as c:
        print((await c.execute(text("SELECT 1"))).scalar_one())
    await e.dispose()
asyncio.run(main())
```

AsyncSession no debe compartirse entre tareas concurrentes. Ejecuta este ejemplo en Python local con `sqlalchemy[asyncio]` y `aiosqlite`.

### Resultado

1

## Para recordar

AsyncSession no debe compartirse entre tareas concurrentes.

## Nota

Requiere pip install aiosqlite. Ejecuta como script; en un notebook con loop activo usa await main().
