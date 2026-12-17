---
titulo: Redirecciones
orden: 10
busqueda:
  - "301"
  - "302"
  - "307"
  - "308"
  - redirect
plantilla: curso
---

## Explicación

Una redirección indica que el cliente debe consultar otra URL; HTTPX no las sigue por defecto.

## Ejemplo [1] · Leer Location

```python probar
with demo() as c:
    r = c.get("/redirect")
    print(r.status_code, r.headers["location"])
```

Valida el destino antes de enviar credenciales a otro host.

### Resultado

`302 /pedidos/1`.

## Para recordar

Valida el destino antes de enviar credenciales a otro host.
