---
titulo: httpx.Headers
orden: 30
busqueda:
  - get_list
  - multi_items
  - headers repetidos
plantilla: curso
---

## Explicación

Es una colección de encabezados que permite recuperar valores repetidos.

## Ejemplo [1] · Leer encabezados repetidos

```python probar
h = httpx.Headers([("X-Tag", "a"), ("X-Tag", "b")])
print(h.get_list("x-tag"))
```

No dividas encabezados complejos por comas sin conocer su sintaxis.

### Resultado

`['a', 'b']`.

## Para recordar

No dividas encabezados complejos por comas sin conocer su sintaxis.
