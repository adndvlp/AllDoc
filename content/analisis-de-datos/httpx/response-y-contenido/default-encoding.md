---
titulo: default_encoding
orden: 100
busqueda:
  - default_encoding
  - latin-1
  - charset
plantilla: curso
---

## Explicación

Configura la codificación de respaldo para respuestas de texto que no indican charset. Acepta un nombre de codificación o una función de detección.

## Ejemplo [1] · Leer texto sin charset declarado

```python probar
transport = httpx.MockTransport(lambda req: httpx.Response(200, content=bytes([99, 97, 102, 233])))
with httpx.Client(transport=transport, default_encoding="latin-1") as c:
    print(c.get(BASE).text)
```

Un charset explícito de Content-Type tiene prioridad.

### Resultado

`café`.

## Para recordar

Un charset explícito de Content-Type tiene prioridad.
