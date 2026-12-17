---
titulo: DigestAuth
orden: 50
busqueda:
  - DigestAuth
  - WWW-Authenticate
  - "401"
plantilla: curso
---

## Explicación

Digest responde a un desafío de autenticación del servidor; no requiere construir manualmente el header de respuesta al desafío.

## Ejemplo [1] · Responder a un desafío simulado

```python probar
def digest_handler(req):
    if req.headers.get("Authorization", "").startswith("Digest "):
        return httpx.Response(200)
    return httpx.Response(401, headers={"WWW-Authenticate": 'Digest realm="demo", nonce="abc", algorithm=MD5, qop="auth"'})
with httpx.Client(transport=httpx.MockTransport(digest_handler), auth=httpx.DigestAuth("user", "demo")) as c:
    print(c.get(BASE).status_code)
```

Digest no reemplaza HTTPS ni protege todo el cuerpo.

### Resultado

`200`; el mock solo comprueba el esquema, no valida credenciales.

## Para recordar

Digest no reemplaza HTTPS ni protege todo el cuerpo.
