---
titulo: Extracción incremental
orden: 20
busqueda:
  - incremental
  - watermark
  - desde
plantilla: curso
---

## Explicación

Recupera registros nuevos o modificados usando un marcador de fecha, ID o cursor que admita la API.

## Ejemplo [1] · Extraer pedidos posteriores a una fecha

```python probar
with demo() as c:
    d = c.get("/pedidos", params={"desde": "2026-08-02", "limit": 10}).json()
    print([x["id"] for x in d["items"]])
```

La API de prueba usa fecha estrictamente mayor; en producción contempla empates y cambios tardíos.

### Resultado

`[3, 4]`.

## Para recordar

La API de prueba usa fecha estrictamente mayor; en producción contempla empates y cambios tardíos.
