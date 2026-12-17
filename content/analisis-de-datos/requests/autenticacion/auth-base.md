---
titulo: Autenticación personalizada y AuthBase
orden: 80
busqueda:
  - custom auth
  - AuthBase
plantilla: curso
---

## Explicación

Una subclase de AuthBase modifica la petición preparada para implementar un esquema de autenticación.

## Ejemplo [1] · Añadir automáticamente una clave

```python probar
class ApiKey(requests.auth.AuthBase):
    def __call__(self, request):
        request.headers["X-API-Key"] = "demo-key"
        return request
r = requests.get(BASE + "/private", auth=ApiKey(), timeout=5)
print(r.status_code)
```

Usa esquemas oficiales y no implementes criptografía improvisada.

### Resultado

200\.

## Para recordar

Usa esquemas oficiales y no implementes criptografía improvisada.
