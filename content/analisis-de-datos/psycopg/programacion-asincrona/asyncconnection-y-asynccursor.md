---
titulo: AsyncConnection y AsyncCursor
orden: 20
busqueda:
  - AsyncConnection y AsyncCursor
  - Recuperar varios clientes
  - Programación asíncrona
plantilla: curso
---

## Explicación

Sus métodos de consulta, recuperación y transacciones tienen equivalentes asíncronos; el contexto de conexión es `async with await connect(...)`.

## Ejemplo [1] · Recuperar varios clientes

```python
import asyncio
async def main():
    async with await psycopg.AsyncConnection.connect(DSN) as c:
        async with c.cursor() as s:
            await s.execute("SELECT nombre FROM clientes ORDER BY id LIMIT 2")
            print(await s.fetchall())
asyncio.run(main())
```

No olvidar await antes de execute o fetch.

### Resultado

`[('Ana',), ('Luis',)]`.

## Para recordar

No olvidar await antes de execute o fetch.
