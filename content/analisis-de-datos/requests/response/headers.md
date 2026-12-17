---
titulo: headers
orden: 60
busqueda:
  - response headers
  - content length
plantilla: curso
---

## Explicación

response.headers permite consultar metadatos recibidos sin distinguir mayúsculas.

## Ejemplo [1] · Leer el tipo de contenido

```python probar
r = requests.get(BASE + "/csv", timeout=5)
print(r.headers.get("content-type"))
```

Usa get si un encabezado podría faltar.

### Resultado

text/csv; charset=utf-8.

## Para recordar

Usa get si un encabezado podría faltar.
