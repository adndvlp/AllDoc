---
titulo: WSGITransport
orden: 40
busqueda:
  - WSGI
  - Flask
  - pruebas
plantilla: curso
---

## Explicación

Conecta un cliente síncrono directamente a una aplicación WSGI de Python, sin servidor de red.

## Ejemplo [1] · Consultar una aplicación WSGI mínima

```python probar
def app(environ, start_response):
    start_response("200 OK", [("Content-Type", "text/plain")])
    return [b"ventas"]
with httpx.Client(transport=httpx.WSGITransport(app=app), base_url="http://test") as c:
    print(c.get("/").text)
```

Úsalo para aplicaciones WSGI, no ASGI.

### Resultado

`ventas`.

## Para recordar

Úsalo para aplicaciones WSGI, no ASGI.
