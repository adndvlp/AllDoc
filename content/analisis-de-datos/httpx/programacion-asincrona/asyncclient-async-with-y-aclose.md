---
titulo: AsyncClient, async with y aclose()
orden: 20
busqueda:
  - cliente asíncrono
  - cerrar
plantilla: curso
---

## Explicación

Usa `async with` para liberar el cliente o llama a `await c.aclose()` en finally.

## Ejemplo [1] · Cerrar un cliente explícitamente

```python probar
async def main():
    c = demo_async()
    try:
        print((await c.get("/pedidos/1")).status_code)
    finally:
        await c.aclose()
    print(c.is_closed)
asyncio.run(main())
```

Reutiliza el cliente; evita crear uno por petición en un bucle.

### Resultado

`200` y `True`.

## Para recordar

Reutiliza el cliente; evita crear uno por petición en un bucle.
