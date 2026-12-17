---
titulo: Cursor
orden: 40
busqueda:
  - next_cursor
  - cursor pagination
plantilla: curso
---

## Explicación

El cursor es un token que el servidor entrega para continuar; trátalo como opaco, aunque parezca un número.

## Ejemplo [1] · Recorrer usando el cursor devuelto

```python probar
filas, cursor = [], None
with demo() as c:
    while True:
        params = {"cursor": cursor} if cursor is not None else {}
        d = c.get("/pedidos", params=params).raise_for_status().json()
        filas.extend(d["items"])
        cursor = d["next_cursor"]
        if cursor is None:
            break
print([x["id"] for x in filas])
```

No fabriques ni incrementes el cursor.

### Resultado

`[1, 2, 3, 4]`.

## Para recordar

No fabriques ni incrementes el cursor.
