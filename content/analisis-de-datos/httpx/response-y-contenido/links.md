---
titulo: links
orden: 90
busqueda:
  - Link
  - rel next
  - pagination
plantilla: curso
---

## Explicación

`response.links` interpreta los enlaces del encabezado Link, útiles para paginación.

## Ejemplo [1] · Leer el enlace siguiente

```python probar
with demo() as c:
    r = c.get("/pedidos")
    print(r.links["next"]["url"])
```

Consulta la existencia de `next` antes de continuar.

### Resultado

`https://ventas.example/pedidos?offset=2&limit=2`.

## Para recordar

Consulta la existencia de `next` antes de continuar.
