---
titulo: cookies
orden: 90
busqueda:
  - response.cookies
  - cookie jar
plantilla: curso
---

## Explicación

response.cookies contiene las cookies establecidas por esa respuesta.

## Ejemplo [1] · Leer una cookie de respuesta

```python probar
r = requests.get(BASE + "/login", timeout=5)
print(r.cookies.get("sid"))
```

Una sesión conserva cookies entre peticiones.

### Resultado

demo.

## Para recordar

Una sesión conserva cookies entre peticiones.
