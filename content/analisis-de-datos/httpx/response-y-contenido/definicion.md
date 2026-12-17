---
titulo: Response y contenido
orden: 10
busqueda:
  - response
  - respuesta
  - leer datos
plantilla: curso
---

## Explicación

Cada petición devuelve un objeto `httpx.Response` con estado, encabezados, contenido y metadatos.

## Ejemplo [1] · Leer una respuesta

```python probar
with demo() as c:
    r = c.get("/pedidos/1")
    print(r.status_code, r.json()["cliente"])
```

El contenido de una respuesta puede no ser JSON.

### Resultado

`200 Ana`.

## Para recordar

El contenido de una respuesta puede no ser JSON.
