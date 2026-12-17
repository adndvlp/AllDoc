---
titulo: BasicAuth
orden: 40
busqueda:
  - basic authentication
  - auth tuple
plantilla: curso
---

## Explicación

HTTPX acepta `auth=(usuario, contraseña)` o `httpx.BasicAuth`. Basic codifica las credenciales, no las cifra.

## Ejemplo [1] · Comprobar el esquema Basic

```python probar
with demo(auth=httpx.BasicAuth("usuario", "demo")) as c:
    r = c.get("/echo")
    print(r.request.headers["Authorization"].split()[0])
```

Usa TLS en servicios reales.

### Resultado

`Basic`.

## Para recordar

Usa TLS en servicios reales.
