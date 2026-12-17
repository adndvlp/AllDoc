---
titulo: Accept y Content-Type
orden: 20
busqueda:
  - negociación de contenido
  - MIME
  - media type
plantilla: curso
---

## Explicación

Accept indica formatos que acepta el cliente; Content-Type describe el formato del cuerpo enviado o recibido.

## Ejemplo [1] · Enviar JSON y pedir JSON

```python probar
with demo() as c:
    r = c.post("/echo", json={"id": 1}, headers={"Accept": "application/json"})
    print(r.json()["accept"], r.json()["content_type"])
```

Pedir JSON no garantiza que el servidor lo devuelva.

### Resultado

`application/json application/json`.

## Para recordar

Pedir JSON no garantiza que el servidor lo devuelva.
