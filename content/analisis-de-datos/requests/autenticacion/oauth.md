---
titulo: OAuth 2.0 y refresh token
orden: 60
busqueda:
  - OAuth2
  - access token
  - refresh token
plantilla: curso
---

## Explicación

OAuth 2.0 permite obtener tokens de acceso según un flujo autorizado. Requests puede enviarlos, pero no gestiona por sí solo todo el flujo.

## Ejemplo [1] · Preparar el uso de un access token

```python probar
token = "demo-token"
r = requests.get(BASE + "/private", headers={"Authorization": f"Bearer {token}"}, timeout=5)
print(r.status_code)
```

Renueva el token siguiendo el proveedor; no inventes endpoints ni scopes.

### Resultado

200; solo se simula el uso del token, no su emisión ni renovación.

## Para recordar

Renueva el token siguiendo el proveedor; no inventes endpoints ni scopes.

## Nota

Para flujos reales consulta la documentación del proveedor y, si procede, requests-oauthlib.
