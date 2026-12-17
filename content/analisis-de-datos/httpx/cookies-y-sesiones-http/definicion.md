---
titulo: Cookies y sesiones HTTP
orden: 10
busqueda:
  - Cookie
  - Set-Cookie
  - sesión
plantilla: curso
---

## Explicación

Las cookies son valores que el servidor puede establecer y que el cliente devuelve cuando corresponden al dominio y ruta.

## Ejemplo [1] · Mantener una sesión simulada

```python probar
with demo() as c:
    c.get("/login")
    print(c.get("/echo").json()["cookie"])
```

Usa un cliente para conservar cookies entre peticiones.

### Resultado

`session=demo`.

## Para recordar

Usa un cliente para conservar cookies entre peticiones.
