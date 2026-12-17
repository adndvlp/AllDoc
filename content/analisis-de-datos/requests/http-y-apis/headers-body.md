---
titulo: Headers y body
orden: 50
busqueda:
  - cabeceras
  - cuerpo
  - content type
plantilla: curso
---

## Explicación

Los encabezados describen el mensaje; el body contiene los datos. Pueden existir en peticiones y respuestas.

## Ejemplo [1] · Ver el tipo y tamaño de un CSV

```python probar
r = requests.get(BASE + "/csv", timeout=5)
print(r.headers["Content-Type"], len(r.content))
```

El tipo de contenido ayuda a interpretar el body.

### Resultado

text/csv; charset=utf-8 y 26 bytes.

## Para recordar

El tipo de contenido ayuda a interpretar el body.
