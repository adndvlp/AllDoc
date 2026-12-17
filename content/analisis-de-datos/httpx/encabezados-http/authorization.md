---
titulo: Authorization
orden: 40
busqueda:
  - Bearer
  - token
  - credenciales
plantilla: curso
---

## Explicación

Este encabezado transporta credenciales según el esquema de autenticación.

## Ejemplo [1] · Enviar un token de prueba

```python probar
with demo() as c:
    r = c.get("/private", headers={"Authorization": "Bearer demo"})
    print(r.status_code)
```

Nunca registres un token real en logs.

### Resultado

`200`.

## Para recordar

Nunca registres un token real en logs.
