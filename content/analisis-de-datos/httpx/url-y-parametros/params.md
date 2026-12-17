---
titulo: params
orden: 30
busqueda:
  - query string
  - filtros
  - diccionario
plantilla: curso
---

## Explicación

`params` acepta pares clave-valor que HTTPX incorpora en la query de la URL.

## Ejemplo [1] · Enviar filtros y límite

```python probar
with demo() as c:
    r = c.get("/pedidos", params={"estado": "completed", "limit": 1})
    print(r.url)
```

El servidor decide el significado de cada parámetro.

### Resultado

`https://ventas.example/pedidos?estado=completed&limit=1`.

## Para recordar

El servidor decide el significado de cada parámetro.
