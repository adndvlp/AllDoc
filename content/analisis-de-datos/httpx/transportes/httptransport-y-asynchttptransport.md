---
titulo: HTTPTransport y AsyncHTTPTransport
orden: 20
busqueda:
  - HTTPTransport
  - AsyncHTTPTransport
  - retries
  - local_address
plantilla: curso
---

## Explicación

Son transportes de red síncrono y asíncrono; permiten configurar parámetros de bajo nivel como retries y local_address.

## Ejemplo [1] · Crear un transporte asíncrono real

```python probar
async def main():
    async with httpx.AsyncClient(transport=httpx.AsyncHTTPTransport(retries=1)) as c:
        print(c.is_closed)
asyncio.run(main())
```

Configura verify, límites y proxy en el transporte si lo construyes explícitamente.

### Resultado

`False`; no se establece una conexión.

## Para recordar

Configura verify, límites y proxy en el transporte si lo construyes explícitamente.
