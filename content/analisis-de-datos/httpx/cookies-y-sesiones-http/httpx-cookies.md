---
titulo: httpx.Cookies
orden: 30
busqueda:
  - cookie jar
  - CookieConflict
  - dominio
  - path
plantilla: curso
---

## Explicación

Permite gestionar valores con `set`, `get` y `delete`, teniendo en cuenta dominio y ruta.

## Ejemplo [1] · Guardar y borrar una cookie

```python probar
cookies = httpx.Cookies()
cookies.set("region", "mx", domain="ventas.example", path="/")
print(cookies.get("region", domain="ventas.example", path="/"))
cookies.delete("region", domain="ventas.example", path="/")
print(len(cookies))
```

Un mismo nombre puede existir para distintos dominios.

### Resultado

`mx` y `0`.

## Para recordar

Un mismo nombre puede existir para distintos dominios.
