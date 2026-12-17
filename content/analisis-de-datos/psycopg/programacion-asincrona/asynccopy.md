---
titulo: AsyncCopy
orden: 60
busqueda:
  - AsyncCopy
  - Cargar dos filas async
  - Programación asíncrona
plantilla: curso
---

## Explicación

`async with cursor.copy()` permite COPY asíncrono; `write_row`, `write`, `read` y `read_row` se esperan con await.

## Ejemplo [1] · Cargar dos filas async

```python
import asyncio
async def main():
    async with await psycopg.AsyncConnection.connect(DSN) as c:
        await c.execute("CREATE TEMP TABLE carga_async (id int)")
        async with c.cursor() as s:
            async with s.copy("COPY carga_async FROM STDIN") as cp:
                await cp.write_row((1,))
                await cp.write_row((2,))
            await s.execute("SELECT COUNT(*) FROM carga_async")
            print(await s.fetchone())
asyncio.run(main())
```

El flujo de copia no debe intercalarse con otra consulta de la misma conexión.

### Resultado

`(2,)`.

## Para recordar

El flujo de copia no debe intercalarse con otra consulta de la misma conexión.

## Nota

`AsyncCopy` y `AsyncWriter` son las contrapartes asíncronas; existen writers para libpq y cola async.
