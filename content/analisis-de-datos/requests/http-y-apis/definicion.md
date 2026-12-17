---
titulo: HTTP y APIs
orden: 10
busqueda:
  - HTTP
  - API
  - request
  - response
  - consumir API
plantilla: curso
---

## Explicación

HTTP permite a un cliente pedir recursos a un servidor. Requests construye la petición y devuelve un objeto Response.

## Ejemplo [1] · Consultar un pedido

```python probar
r = requests.get(BASE + "/orders/101", timeout=5)
print(r.status_code, r.json()["amount"])
```

La petición y la respuesta son objetos distintos.

### Resultado

200 800.

## Para recordar

La petición y la respuesta son objetos distintos.
