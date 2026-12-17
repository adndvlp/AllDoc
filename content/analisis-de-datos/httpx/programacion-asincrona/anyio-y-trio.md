---
titulo: AnyIO y Trio
orden: 60
busqueda:
  - anyio.run
  - trio.run
  - backend
plantilla: curso
---

## Explicación

HTTPX AsyncClient puede funcionar en backends asyncio y Trio; AnyIO facilita código compatible con ambos.

## Ejemplo [1] · Ejecutar mediante AnyIO

```python probar
import anyio
async def main():
    async with demo_async() as c:
        print((await c.get("/pedidos/1")).status_code)
anyio.run(main)
```

Trio requiere instalar `trio`; no mezcles primitivas asyncio con un backend Trio.

### Resultado

`200`.

## Para recordar

Trio requiere instalar `trio`; no mezcles primitivas asyncio con un backend Trio.
