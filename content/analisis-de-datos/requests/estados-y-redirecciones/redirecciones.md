---
titulo: 301, 302, 303, 307, 308
orden: 60
busqueda:
  - redirect
  - Location
  - 301 302 303 307 308
plantilla: curso
---

## Explicación

301 y 308 son permanentes; 302 y 307 temporales; 303 orienta a consultar otro recurso. 307 y 308 preservan método y cuerpo.

## Ejemplo [1] · Seguir una redirección

```python probar
r = requests.get(BASE + "/redirect", timeout=5)
print(r.status_code, r.url.endswith("/orders/101"))
```

Requests sigue redirecciones por defecto excepto HEAD.

### Resultado

200 True.

## Para recordar

Requests sigue redirecciones por defecto excepto HEAD.
