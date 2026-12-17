---
titulo: Autenticación y credenciales
orden: 10
busqueda:
  - auth
  - token
  - API key
plantilla: curso
---

## Explicación

La autenticación acredita quién realiza la petición. La API especifica si necesita una clave, usuario o token.

## Ejemplo [1] · Consultar un recurso protegido

```python probar
r = requests.get(BASE + "/private", headers={"X-API-Key": "demo-key"}, timeout=5)
print(r.json()["access"])
```

No envíes credenciales reales a servicios de prueba.

### Resultado

True.

## Para recordar

No envíes credenciales reales a servicios de prueba.
