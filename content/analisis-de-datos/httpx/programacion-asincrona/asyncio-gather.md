---
titulo: asyncio.gather()
orden: 30
busqueda:
  - gather
  - múltiples peticiones
plantilla: curso
---

## Explicación

Ejecuta varias corutinas concurrentemente y devuelve sus resultados en el orden de los argumentos.

## Ejemplo [1] · Obtener tres pedidos

```python probar
async def main():
    async with demo_async() as c:
        rs = await asyncio.gather(*(c.get(f"/pedidos/{i}") for i in (1, 3, 4)))
        print([r.json()["id"] for r in rs])
asyncio.run(main())
```

El orden de finalización puede ser distinto del orden de resultados.

### Resultado

`[1, 3, 4]`.

## Para recordar

El orden de finalización puede ser distinto del orden de resultados.
