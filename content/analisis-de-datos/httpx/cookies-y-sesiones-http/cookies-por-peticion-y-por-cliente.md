---
titulo: Cookies por petición y por cliente
orden: 20
busqueda:
  - cookies
  - client.cookies
  - response.cookies
plantilla: curso
---

## Explicación

`cookies` permite inicializar valores; un cliente conserva cookies de las respuestas.

## Ejemplo [1] · Inicializar cookies y leer una nueva

```python probar
with demo(cookies={"region": "mx"}) as c:
    r = c.get("/login")
    print(r.cookies.get("session"), c.cookies.get("region"))
```

Prefiere configuración del cliente para evitar ambigüedad en sesiones.

### Resultado

`demo mx`.

## Para recordar

Prefiere configuración del cliente para evitar ambigüedad en sesiones.
