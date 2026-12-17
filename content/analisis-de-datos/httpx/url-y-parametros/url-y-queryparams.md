---
titulo: URL y QueryParams
orden: 50
busqueda:
  - copy_with
  - merge
  - get_list
plantilla: curso
---

## Explicación

`httpx.URL` y `httpx.QueryParams` representan URLs y parámetros como objetos. Sus operaciones de modificación devuelven nuevas instancias.

## Ejemplo [1] · Combinar parámetros y crear una URL

```python probar
q = httpx.QueryParams({"cliente": "Ana Pérez"})
u = httpx.URL(BASE + "/echo").copy_with(params=q)
print(u.params["cliente"])
print(str(u))
```

No necesitas concatenar `?` ni `&` a mano.

### Resultado

`Ana Pérez` y URL con `cliente=Ana+P%C3%A9rez`.

## Para recordar

No necesitas concatenar `?` ni `&` a mano.
