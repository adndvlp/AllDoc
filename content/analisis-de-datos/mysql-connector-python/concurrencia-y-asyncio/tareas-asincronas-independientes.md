---
titulo: Tareas asíncronas independientes
orden: 30
busqueda:
  - gather
  - concurrency
plantilla: curso
---

## Explicación

asyncio.gather permite esperar varias operaciones concurrentes; cada una usa su propia sesión.

## Ejemplo [1] · Consultar dos clientes en paralelo

```python
import asyncio
from mysql.connector.aio import connect
async def nombre(key):
    async with await connect(**CONFIG) as cnx:
        async with await cnx.cursor() as cur:
            await cur.execute("SELECT name FROM customers WHERE customer_id=%s", (key,))
            return (await cur.fetchall())[0][0]
async def main():
    print(await asyncio.gather(nombre(1), nombre(2)))
asyncio.run(main())
```

### Resultado

['Ana', 'Luis'].

## Para recordar

Limita concurrencia según capacidad del servidor.
