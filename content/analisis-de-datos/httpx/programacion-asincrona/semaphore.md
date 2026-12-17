---
titulo: Semaphore
orden: 40
busqueda:
  - asyncio.Semaphore
  - concurrencia
  - límites
plantilla: curso
---

## Explicación

Limita cuántas tareas pueden acceder simultáneamente a una sección; no impone por sí mismo una tasa de peticiones por segundo.

## Ejemplo [1] · Limitar consultas simultáneas

```python probar
async def main():
    sem = asyncio.Semaphore(2)
    async with demo_async() as c:
        async def obtener(i):
            async with sem:
                return (await c.get(f"/pedidos/{i}")).json()["id"]
        print(await asyncio.gather(*(obtener(i) for i in (1, 2, 3, 4))))
asyncio.run(main())
```

Comparte el semáforo y el cliente entre tareas.

### Resultado

`[1, 2, 3, 4]`; como máximo dos tareas entran a la sección protegida.

## Para recordar

Comparte el semáforo y el cliente entre tareas.
