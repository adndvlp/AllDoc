---
titulo: Request y Response explícitos
orden: 10
busqueda:
  - httpx.Request
  - httpx.Response
  - objetos
plantilla: curso
---

## Explicación

`Request` representa una petición preparada y `Response` una respuesta. Son útiles para inspección, pruebas y transportes.

## Ejemplo [1] · Construir una petición sin enviarla

```python probar
req = httpx.Request("GET", BASE + "/pedidos/1")
print(req.method, req.url.path)
```

Crear Request no realiza ninguna llamada de red.

### Resultado

`GET /pedidos/1`.

## Para recordar

Crear Request no realiza ninguna llamada de red.
