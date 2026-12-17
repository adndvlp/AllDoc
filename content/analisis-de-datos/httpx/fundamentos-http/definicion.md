---
titulo: Fundamentos HTTP
orden: 10
busqueda:
  - HTTPX
  - API
  - request
  - response
  - qué es
plantilla: curso
---

## Explicación

HTTP es el protocolo de intercambio entre un cliente y un servidor. HTTPX permite construir peticiones y leer respuestas en Python.

## Ejemplo [1] · Consultar un pedido

```python probar
with demo() as c:
    r = c.get("/pedidos/1")
    print(r.status_code, r.json()["importe"])
```

El cliente solicita; el servidor responde.

### Resultado

`200 800`.

## Para recordar

El cliente solicita; el servidor responde.
