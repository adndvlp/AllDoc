---
titulo: Hooks asíncronos
orden: 40
busqueda:
  - async hook
  - event_hooks
plantilla: curso
---

## Explicación

AsyncClient requiere funciones hook asíncronas.

## Ejemplo [1] · Registrar un estado asíncronamente

```python probar
async def registrar(r):
    print(r.status_code)
async def main():
    async with demo_async(event_hooks={"response": [registrar]}) as c:
        await c.get("/pedidos/1")
asyncio.run(main())
```

Usa await r.aread() si el hook necesita cargar el cuerpo.

### Resultado

`200`.

## Para recordar

Usa await r.aread() si el hook necesita cargar el cuerpo.
