---
titulo: Cancelación y plazo total
orden: 50
busqueda:
  - cancel
  - wait_for
  - TimeoutError
plantilla: curso
---

## Explicación

Una tarea asíncrona puede cancelarse; `asyncio.wait_for` limita el tiempo total esperado de una operación y solicita cancelación al vencer.

## Ejemplo [1] · Cancelar una espera simulada

```python probar
async def main():
    try:
        await asyncio.wait_for(asyncio.sleep(1), timeout=0.01)
    except asyncio.TimeoutError:
        print("plazo agotado")
asyncio.run(main())
```

No confundas este plazo con los timeouts por fase de HTTPX.

### Resultado

`plazo agotado`.

## Para recordar

No confundas este plazo con los timeouts por fase de HTTPX.
