---
titulo: OAuth 2.0 y renovación
orden: 80
busqueda:
  - OAuth
  - refresh token
  - token endpoint
  - Authlib
plantilla: curso
---

## Explicación

OAuth 2.0 define flujos para obtener tokens de acceso. HTTPX transporta solicitudes y tokens, pero no implementa por sí solo todo el flujo OAuth.

## Ejemplo [1] · Usar un token ya obtenido

```python probar
def token_provider(req):
    return httpx.Response(200, json={"access_token": "demo", "token_type": "Bearer"})
with httpx.Client(transport=httpx.MockTransport(token_provider)) as auth_client:
    token = auth_client.post(BASE + "/token", data={"grant_type": "client_credentials"}).json()["access_token"]
with demo(headers={"Authorization": f"Bearer {token}"}) as c:
    print(c.get("/private").status_code)
```

El proveedor determina el flujo, caducidad y parámetros; no renueves indefinidamente ante un 401.

### Resultado

`200`; el proveedor simulado no realiza OAuth real.

## Para recordar

El proveedor determina el flujo, caducidad y parámetros; no renueves indefinidamente ante un 401.

## Nota

En una integración real registra la aplicación, autentica el cliente y sigue el contrato del proveedor. Para renovación usa el flujo autorizado, si ofrece refresh token.
