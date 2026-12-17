---
titulo: content
orden: 50
busqueda:
  - binario
  - bytes
  - descarga
plantilla: curso
---

## Explicación

`content` devuelve el cuerpo en bytes después de decodificar la compresión HTTP.

## Ejemplo [1] · Inspeccionar bytes

```python probar
with demo() as c:
    r = c.get("/csv")
    print(type(r.content).__name__, r.content[:2])
```

Útil para escribir archivos binarios sin convertirlos a texto.

### Resultado

`bytes b'id'`.

## Para recordar

Útil para escribir archivos binarios sin convertirlos a texto.
