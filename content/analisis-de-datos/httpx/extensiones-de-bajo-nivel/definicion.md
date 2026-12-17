---
titulo: Extensiones de bajo nivel
orden: 10
busqueda:
  - extensions
  - httpcore
  - trace
  - low level
plantilla: curso
---

## Explicación

Las extensiones son diccionarios de datos auxiliares asociados con peticiones y respuestas. Su interpretación depende del transporte.

## Ejemplo [1] · Inspeccionar extensiones de petición

```python probar
with demo(timeout=7) as c:
    req = c.build_request("GET", "/pedidos/1")
    print(req.extensions["timeout"]["connect"])
```

Prefiere la API de alto nivel cuando exista.

### Resultado

`7`.

## Para recordar

Prefiere la API de alto nivel cuando exista.
