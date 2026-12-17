---
titulo: aread() y aclose()
orden: 40
busqueda:
  - send stream=True
  - cierre async
plantilla: curso
---

## Explicación

`aread` lee el cuerpo completo; `aclose` libera el stream. Con `send(stream=True)` debes garantizar el cierre manual.

## Ejemplo [1] · Leer una respuesta manualmente

```python probar
async def main():
    async with demo_async() as c:
        r = await c.send(c.build_request("GET", "/csv"), stream=True)
        try:
            await r.aread()
            print(r.text.splitlines()[0])
        finally:
            await r.aclose()
asyncio.run(main())
```

Prefiere `async with` si no necesitas administrar manualmente el ciclo de vida.

### Resultado

`id,importe`.

## Para recordar

Prefiere `async with` si no necesitas administrar manualmente el ciclo de vida.
