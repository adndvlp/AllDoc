---
titulo: asyncio.gather
orden: 40
busqueda:
  - asyncio.gather
  - Consultar dos clientes concurrentemente
  - Concurrencia y cancelación
plantilla: curso
---

## Explicación

`gather()` espera varias corutinas; para ejecutar consultas independientes, cada corutina puede obtener una conexión distinta.

## Ejemplo [1] · Consultar dos clientes concurrentemente

```python
import asyncio
async def leer(id):
    async with await psycopg.AsyncConnection.connect(DSN) as c:
        s = await c.execute("SELECT nombre FROM clientes WHERE id=%s", (id,))
        return (await s.fetchone())[0]
async def main():
    print(await asyncio.gather(leer(1), leer(2)))
asyncio.run(main())
```

Una AsyncConnection compartida no hace simultáneas las consultas.

### Resultado

`['Ana', 'Luis']`.

## Para recordar

Una AsyncConnection compartida no hace simultáneas las consultas.
