---
titulo: Autenticación personalizada
orden: 90
busqueda:
  - custom auth
  - sync_auth_flow
  - async_auth_flow
plantilla: curso
---

## Explicación

Subclasifica `httpx.Auth` y define `auth_flow` para modificar o encadenar peticiones.

## Ejemplo [1] · Añadir un header desde Auth

```python probar
class DemoAuth(httpx.Auth):
    def auth_flow(self, request):
        request.headers["Authorization"] = "Bearer demo"
        yield request
with demo(auth=DemoAuth()) as c:
    print(c.get("/private").status_code)
```

Para autenticación con I/O específico usa los flujos sync/async correspondientes.

### Resultado

`200`.

## Para recordar

Para autenticación con I/O específico usa los flujos sync/async correspondientes.
