---
titulo: Bearer Token
orden: 30
busqueda:
  - authorization bearer token
plantilla: curso
---

## Explicación

El encabezado Authorization: Bearer transporta un token de acceso.

## Ejemplo [1] · Autenticar con un token

```python probar
r = requests.get(BASE + "/private", headers={"Authorization": "Bearer demo-token"}, timeout=5)
print(r.status_code)
```

No registres ni publiques tokens.

### Resultado

200\.

## Para recordar

No registres ni publiques tokens.
