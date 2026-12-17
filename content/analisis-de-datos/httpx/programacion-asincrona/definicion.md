---
titulo: Programación asíncrona
orden: 10
busqueda:
  - async
  - await
  - asyncio
  - concurrencia
plantilla: curso
---

## Explicación

AsyncClient permite esperar operaciones de red sin bloquear el bucle de eventos. La concurrencia ayuda cuando hay varias esperas de I/O.

## Ejemplo [1] · Consultar un pedido de forma asíncrona

```python probar
async def main():
    async with demo_async() as c:
        r = await c.get("/pedidos/1")
        print(r.json()["importe"])
asyncio.run(main())
```

No hace más rápidos automáticamente los cálculos intensivos de CPU.

### Resultado

`800`.

## Para recordar

No hace más rápidos automáticamente los cálculos intensivos de CPU.
