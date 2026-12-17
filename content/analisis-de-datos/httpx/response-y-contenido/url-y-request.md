---
titulo: url y request
orden: 70
busqueda:
  - request.method
  - URL final
plantilla: curso
---

## Explicación

`response.url` identifica la URL de la petición asociada y `response.request` permite inspeccionarla.

## Ejemplo [1] · Inspeccionar una petición

```python probar
with demo() as c:
    r = c.get("/pedidos/1")
    print(r.request.method, r.url.path)
```

Después de seguir redirecciones se refiere a la petición final.

### Resultado

`GET /pedidos/1`.

## Para recordar

Después de seguir redirecciones se refiere a la petición final.
