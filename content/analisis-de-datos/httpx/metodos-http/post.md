---
titulo: POST
orden: 30
busqueda:
  - httpx.post
  - crear
  - enviar
plantilla: curso
---

## Explicación

POST envía datos para que el servidor los procese; a menudo crea un recurso.

## Ejemplo [1] · Enviar un pedido

```python probar
with demo() as c:
    r = c.post("/pedidos", json={"importe": 100})
    print(r.status_code, r.json()["method"])
```

Un 201 es habitual al crear, pero depende de la API.

### Resultado

`201 POST`; la simulación no persiste el pedido.

## Para recordar

Un 201 es habitual al crear, pero depende de la API.
