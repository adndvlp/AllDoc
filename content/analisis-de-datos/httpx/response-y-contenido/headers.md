---
titulo: headers
orden: 60
busqueda:
  - response.headers
  - content-type
plantilla: curso
---

## Explicación

La respuesta ofrece los encabezados enviados por el servidor.

## Ejemplo [1] · Consultar formato y campo opcional

```python probar
with demo() as c:
    r = c.get("/csv")
    print(r.headers.get("content-type"), r.headers.get("x-total"))
```

Usa `.get()` si el encabezado puede faltar.

### Resultado

`text/csv; charset=utf-8 None`.

## Para recordar

Usa `.get()` si el encabezado puede faltar.
