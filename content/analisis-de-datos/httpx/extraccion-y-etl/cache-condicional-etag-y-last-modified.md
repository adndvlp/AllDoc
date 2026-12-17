---
titulo: "Caché condicional: ETag y Last-Modified"
orden: 90
busqueda:
  - ETag
  - If-None-Match
  - Last-Modified
  - If-Modified-Since
plantilla: curso
---

## Explicación

Un servidor puede devolver 304 si la representación no cambió. Guarda la respuesta anterior y envía su validador en la siguiente consulta.

## Ejemplo [1] · Reutilizar una respuesta sin cambios

```python probar
with demo() as c:
    anterior = c.get("/cache").raise_for_status()
    r = c.get("/cache", headers={"If-None-Match": anterior.headers["ETag"]})
    datos = anterior.json() if r.status_code == 304 else r.raise_for_status().json()
    print(r.status_code, datos["total"])
```

HTTPX no mantiene una caché HTTP automática; maneja 304 antes de raise_for_status.

### Resultado

`304 4`.

## Para recordar

HTTPX no mantiene una caché HTTP automática; maneja 304 antes de raise_for_status.
