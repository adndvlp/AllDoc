---
titulo: base_url
orden: 30
busqueda:
  - URL base
  - rutas relativas
plantilla: curso
---

## Explicación

Permite resolver rutas relativas contra una URL base del cliente.

## Ejemplo [1] · Configurar una URL base

```python probar
with httpx.Client(base_url=BASE, transport=httpx.MockTransport(handler)) as c:
    print(c.get("/pedidos/1").url)
```

Evita repetir el mismo host en cada petición.

### Resultado

`https://ventas.example/pedidos/1`.

## Para recordar

Evita repetir el mismo host en cada petición.
