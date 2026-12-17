---
titulo: Páginas numeradas
orden: 20
busqueda:
  - page
  - limit
  - page size
plantilla: curso
---

## Explicación

Envía page y el tamaño definido por la API. Detén el bucle según los metadatos o la regla de terminación documentada.

## Ejemplo [1] · Recuperar todas las páginas

```python probar
filas = []
with demo() as c:
    page = 1
    while True:
        d = c.get("/pedidos", params={"page": page, "limit": 2}).raise_for_status().json()
        filas.extend(d["items"])
        if d["next_cursor"] is None:
            break
        page += 1
print([x["id"] for x in filas])
```

El índice inicial puede ser cero o uno.

### Resultado

`[1, 2, 3, 4]`.

## Para recordar

El índice inicial puede ser cero o uno.
