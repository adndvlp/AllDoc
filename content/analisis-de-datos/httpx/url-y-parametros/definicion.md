---
titulo: URL y parámetros
orden: 10
busqueda:
  - path
  - query
  - params
  - url
plantilla: curso
---

## Explicación

La ruta identifica el recurso y los parámetros de consulta ajustan la selección solicitada.

## Ejemplo [1] · Filtrar pedidos

```python probar
with demo() as c:
    r = c.get("/pedidos", params={"estado": "completed", "limit": 10})
    print([x["id"] for x in r.json()["items"]])
```

No construyas manualmente cadenas con valores sin codificar.

### Resultado

`[1, 3, 4]`.

## Para recordar

No construyas manualmente cadenas con valores sin codificar.
