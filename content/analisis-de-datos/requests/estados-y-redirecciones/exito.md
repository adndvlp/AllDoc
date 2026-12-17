---
titulo: 200, 201, 202 y 204
orden: 20
busqueda:
  - 200 201 202 204
  - no content
plantilla: curso
---

## Explicación

200 indica éxito, 201 creación, 202 aceptación sin completar necesariamente y 204 éxito sin cuerpo.

## Ejemplo [1] · Comprobar una respuesta sin contenido

```python probar
r = requests.get(BASE + "/status/204", timeout=5)
print(r.status_code, r.content == b"")
```

No llames json() sobre un 204 vacío.

### Resultado

204 True.

## Para recordar

No llames json() sobre un 204 vacío.
