---
titulo: Offset y limit
orden: 30
busqueda:
  - offset
  - limit
  - desplazamiento
plantilla: curso
---

## Explicación

Offset señala cuántos registros omitir y limit el máximo que se solicita.

## Ejemplo [1] · Avanzar de dos en dos

```python probar
filas = []
with demo() as c:
    offset = 0
    while True:
        d = c.get("/pedidos", params={"offset": offset, "limit": 2}).raise_for_status().json()
        filas.extend(d["items"])
        if d["next_cursor"] is None:
            break
        offset += len(d["items"])
print(len(filas))
```

Los cambios de datos durante la paginación pueden producir omisiones o duplicados.

### Resultado

`4`.

## Para recordar

Los cambios de datos durante la paginación pueden producir omisiones o duplicados.
