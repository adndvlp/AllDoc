---
titulo: Programación asíncrona
orden: 10
busqueda:
  - Definición
  - Consultar un dato desde asyncio
  - Programación asíncrona
plantilla: curso
---

## Explicación

La API async usa `AsyncConnection` y `AsyncCursor` para integrar operaciones PostgreSQL con un event loop, sin bloquearlo mientras espera E/S.

## Ejemplo [1] · Consultar un dato desde asyncio

```python
import asyncio
async def main():
    async with await psycopg.AsyncConnection.connect(DSN) as c:
        async with c.cursor() as s:
            await s.execute("SELECT 1")
            print(await s.fetchone())
asyncio.run(main())
```

Usar await para operaciones de E/S; cursor() crea el objeto sin await.

### Resultado

`(1,)`.

## Para recordar

Usar await para operaciones de E/S; cursor() crea el objeto sin await.

## Nota

En notebooks con event loop activo usar `await main()` en lugar de asyncio.run; en Windows revisar el loop compatible indicado en la documentación.
